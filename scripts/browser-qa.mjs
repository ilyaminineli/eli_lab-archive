import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs/promises";
import { PAGE_SEO, SITE_URL } from "./seo-config.mjs";

const BASE = (process.env.BASE_URL || "http://127.0.0.1:4173/").replace(
  /\/?$/,
  "/",
);
const OUTPUT = process.env.QA_OUTPUT || "qa-artifacts";
const LOCAL_ORIGIN = new URL(BASE).origin;
await fs.mkdir(OUTPUT, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = {
  startedAt: new Date().toISOString(),
  baseUrl: BASE,
  staticChecks: [],
  recordChecks: [],
  axe: [],
  screenshots: [],
  failures: [],
  warnings: [],
};
const fail = (type, route, viewport, detail) =>
  report.failures.push({ type, route, viewport, detail });
const canonicalFor = (route) =>
  route === "index.html" ? SITE_URL : new URL(route, SITE_URL).href;

async function testStatic(route, viewportName, viewport, runAxe) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: viewportName !== "desktop",
    hasTouch: viewportName !== "desktop",
  });
  const page = await context.newPage();
  const routeUrl = new URL(route, BASE).href;
  const resourceErrors = [];
  const pageErrors = [];
  page.on("response", (response) => {
    try {
      const url = new URL(response.url());
      if (
        url.origin === LOCAL_ORIGIN &&
        response.request().method() !== "HEAD" &&
        response.status() >= 400
      )
        resourceErrors.push({ url: response.url(), status: response.status() });
    } catch {}
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  let response;
  try {
    response = await page.goto(routeUrl, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page.waitForTimeout(200);
    await page.evaluate(() =>
      Promise.race([
        document.fonts?.ready || Promise.resolve(),
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]),
    );
  } catch (error) {
    fail("navigation", route, viewportName, String(error));
    await context.close();
    return;
  }

  const data = await page.evaluate(() => {
    const main = document.querySelector("main");
    const skip = document.querySelector(".skip-link");
    const canonical = Array.from(
      document.querySelectorAll('link[rel="canonical"]'),
    ).map((link) => link.href);
    const brokenImages = Array.from(document.images)
      .filter((image) => {
        try {
          return (
            new URL(image.src).origin === location.origin &&
            !(image.complete && image.naturalWidth > 0)
          );
        } catch {
          return false;
        }
      })
      .map((image) => image.src);
    const unnamed = Array.from(
      document.querySelectorAll("a,button,input,select,textarea"),
    )
      .filter((element) => {
        const labels = element.labels
          ? Array.from(element.labels)
              .map((label) => label.innerText)
              .join(" ")
          : "";
        const text = (
          element.innerText ||
          element.value ||
          labels ||
          ""
        ).trim();
        return (
          !text &&
          !element.getAttribute("aria-label") &&
          !element.getAttribute("title") &&
          !element.querySelector?.("img[alt]")
        );
      })
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        html: element.outerHTML.slice(0, 180),
      }));
    const untitledFrames = Array.from(document.querySelectorAll("iframe"))
      .filter((frame) => !(frame.getAttribute("title") || "").trim())
      .map((frame) => frame.src);
    return {
      title: document.title,
      description:
        document.querySelector('meta[name="description"]')?.content || "",
      canonical,
      ogUrl: document.querySelector('meta[property="og:url"]')?.content || "",
      robots: document.querySelector('meta[name="robots"]')?.content || "",
      lang: document.documentElement.lang,
      mainCount: document.querySelectorAll("main").length,
      mainId: main?.id || "",
      skipHref: skip?.getAttribute("href") || "",
      skipTarget: !!(
        skip?.getAttribute("href") &&
        document.querySelector(skip.getAttribute("href"))
      ),
      h1Count: document.querySelectorAll("h1").length,
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      brokenImages,
      unnamedControls: unnamed,
      untitledFrames,
    };
  });

  const metadata = PAGE_SEO[route];
  report.staticChecks.push({
    route,
    viewport: viewportName,
    status: response?.status(),
    ...data,
    resourceErrors,
    pageErrors,
  });
  if (response?.status() !== 200)
    fail("http-status", route, viewportName, response?.status());
  if (!data.title) fail("missing-title", route, viewportName, null);
  if (data.description.length < 70 || data.description.length > 180)
    fail("description-length", route, viewportName, data.description.length);
  if (data.canonical.length !== 1 || data.canonical[0] !== canonicalFor(route))
    fail("canonical", route, viewportName, data.canonical);
  if (data.ogUrl !== canonicalFor(route))
    fail("og-url", route, viewportName, data.ogUrl);
  if (data.robots !== (metadata.indexable ? "index,follow" : "noindex,follow"))
    fail("robots", route, viewportName, data.robots);
  if (data.lang !== "en")
    fail("document-language", route, viewportName, data.lang);
  if (data.mainCount !== 1 || !data.mainId)
    fail("main-landmark", route, viewportName, {
      count: data.mainCount,
      id: data.mainId,
    });
  if (data.skipHref !== "#" + data.mainId || !data.skipTarget)
    fail("skip-link", route, viewportName, {
      href: data.skipHref,
      mainId: data.mainId,
      target: data.skipTarget,
    });
  if (metadata.indexable && !metadata.dynamic && data.h1Count !== 1)
    fail("heading-structure", route, viewportName, data.h1Count);
  if (data.documentWidth > viewport.width + 1)
    fail("horizontal-overflow", route, viewportName, {
      viewport: viewport.width,
      document: data.documentWidth,
    });
  if (data.brokenImages.length)
    fail("broken-local-images", route, viewportName, data.brokenImages);
  if (data.unnamedControls.length)
    fail("unnamed-controls", route, viewportName, data.unnamedControls);
  if (data.untitledFrames.length)
    fail("untitled-iframe", route, viewportName, data.untitledFrames);
  if (resourceErrors.length)
    fail("internal-resource-errors", route, viewportName, resourceErrors);
  if (pageErrors.length)
    fail("javascript-errors", route, viewportName, pageErrors);

  const filename =
    route
      .replace(/^pgs\//, "")
      .replace(/\.html$/, "")
      .replace(/\//g, "-") || "home";
  const screenshot = OUTPUT + "/" + filename + "-" + viewportName + ".png";
  try {
    await page.screenshot({
      path: screenshot,
      fullPage: true,
      animations: "disabled",
      timeout: 30000,
    });
    report.screenshots.push(screenshot);
  } catch (error) {
    report.warnings.push({
      route,
      viewport: viewportName,
      type: "screenshot",
      detail: String(error),
    });
  }

  await page.keyboard.press("Tab");
  const firstFocus = await page.evaluate(() => ({
    className: document.activeElement?.className || "",
    href: document.activeElement?.getAttribute?.("href") || "",
    outlineStyle: getComputedStyle(document.activeElement).outlineStyle,
    outlineWidth: getComputedStyle(document.activeElement).outlineWidth,
    top: Math.round(document.activeElement?.getBoundingClientRect?.().top || 0),
  }));
  if (!String(firstFocus.className).split(/\s+/).includes("skip-link"))
    fail("first-keyboard-focus", route, viewportName, firstFocus);
  if (
    firstFocus.outlineStyle === "none" ||
    firstFocus.outlineWidth === "0px" ||
    firstFocus.top < 0
  )
    fail("keyboard-focus-visibility", route, viewportName, firstFocus);

  if (viewportName !== "desktop") {
    const toggle = page.locator(".nav-toggle");
    if (await toggle.count()) {
      try {
        await toggle.click();
        const expanded = await toggle.getAttribute("aria-expanded");
        const opened = await page
          .locator("#mobile-nav")
          .evaluate((element) => element.classList.contains("is-open"));
        if (expanded !== "true" || !opened)
          fail("mobile-navigation", route, viewportName, { expanded, opened });
      } catch (error) {
        fail(
          "mobile-navigation-interaction",
          route,
          viewportName,
          String(error),
        );
      }
    }
  }

  if (runAxe) {
    try {
      const result = await new AxeBuilder({ page })
        .exclude("iframe")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const violations = result.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes
          .slice(0, 10)
          .map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
      }));
      report.axe.push({ route, viewport: viewportName, violations });
      for (const violation of violations)
        fail("axe-" + violation.impact, route, viewportName, violation);
    } catch (error) {
      report.warnings.push({
        route,
        viewport: viewportName,
        type: "axe-error",
        detail: String(error),
      });
    }
  }
  await context.close();
}

const requestContext = await browser.newContext();
const manifestResponse = await requestContext.request.get(
  new URL("data/works.json", BASE).href,
);
if (!manifestResponse.ok()) throw new Error("Could not load data/works.json.");
const manifest = await manifestResponse.json();
const publicWorks = manifest.works.filter(
  (work) => work.visibility !== "private",
);
await requestContext.close();

for (const route of Object.keys(PAGE_SEO)) {
  const metadata = PAGE_SEO[route];
  await testStatic(route, "desktop", { width: 1440, height: 1000 }, false);
  await testStatic(
    route,
    "mobile-390",
    { width: 390, height: 844 },
    Boolean(metadata.indexable && !metadata.dynamic),
  );
  if (
    [
      "index.html",
      "pgs/archive.html",
      "pgs/art.html",
      "pgs/audio.html",
      "pgs/software.html",
      "pgs/network.html",
      "pgs/cv.html",
    ].includes(route)
  ) {
    await testStatic(route, "mobile-320", { width: 320, height: 740 }, false);
  }
}

const samples = publicWorks
  .filter((work) => work.id && work.title && work.description)
  .slice(0, 6);
for (let index = 0; index < samples.length; index++) {
  const work = samples[index];
  const route = "pgs/record.html?id=" + encodeURIComponent(work.id);
  const url = new URL("pgs/record.html", BASE);
  url.searchParams.set("id", work.id);
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  const resourceErrors = [];
  const pageErrors = [];
  page.on("response", (response) => {
    try {
      if (
        new URL(response.url()).origin === LOCAL_ORIGIN &&
        response.request().method() !== "HEAD" &&
        response.status() >= 400
      )
        resourceErrors.push({ url: response.url(), status: response.status() });
    } catch {}
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  try {
    const response = await page.goto(url.href, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page.waitForSelector("#record-main h1", { timeout: 12000 });
    const data = await page.evaluate(() => ({
      title: document.title,
      description:
        document.querySelector('meta[name="description"]')?.content || "",
      canonical: document.querySelector('link[rel="canonical"]')?.href || "",
      robots: document.querySelector('meta[name="robots"]')?.content || "",
      schema: (() => {
        try {
          return JSON.parse(
            document.querySelector("script[data-record-schema]")?.textContent ||
              "null",
          );
        } catch {
          return null;
        }
      })(),
      h1: document.querySelector("#record-main h1")?.textContent?.trim() || "",
    }));
    const expectedCanonical = new URL("pgs/record.html", SITE_URL);
    expectedCanonical.searchParams.set("id", work.id);
    if (response?.status() !== 200)
      fail("record-http-status", route, "desktop", response?.status());
    if (data.title !== work.title + " — eli_lab Archive")
      fail("record-title", route, "desktop", data.title);
    if (!data.description || data.description.length > 160)
      fail("record-description", route, "desktop", data.description.length);
    if (data.canonical !== expectedCanonical.href)
      fail("record-canonical", route, "desktop", {
        expected: expectedCanonical.href,
        actual: data.canonical,
      });
    if (data.robots !== "index,follow")
      fail("record-robots", route, "desktop", data.robots);
    if (
      !data.schema ||
      data.schema.name !== work.title ||
      data.schema.url !== expectedCanonical.href
    )
      fail("record-jsonld", route, "desktop", data.schema);
    if (!data.h1) fail("record-heading", route, "desktop", null);
    if (resourceErrors.length)
      fail("record-resource-errors", route, "desktop", resourceErrors);
    if (pageErrors.length)
      fail("record-javascript-errors", route, "desktop", pageErrors);

    if (index < 3) {
      const shot = OUTPUT + "/record-" + work.id + "-desktop.png";
      await page.screenshot({
        path: shot,
        fullPage: true,
        animations: "disabled",
        timeout: 30000,
      });
      report.screenshots.push(shot);
      const mobile = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      });
      const mobilePage = await mobile.newPage();
      await mobilePage.goto(url.href, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });
      await mobilePage.waitForSelector("#record-main h1", { timeout: 12000 });
      const widths = await mobilePage.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: innerWidth,
      }));
      if (widths.document > widths.viewport + 1)
        fail("record-mobile-overflow", route, "mobile-390", widths);
      const axe = await new AxeBuilder({ page: mobilePage })
        .exclude("iframe")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      if (axe.violations.length) {
        const violations = axe.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes
            .slice(0, 10)
            .map((node) => ({
              target: node.target,
              summary: node.failureSummary,
            })),
        }));
        report.axe.push({ route, viewport: "record-mobile-390", violations });
        for (const violation of violations)
          fail(
            "record-axe-" + violation.impact,
            route,
            "mobile-390",
            violation,
          );
      } else
        report.axe.push({
          route,
          viewport: "record-mobile-390",
          violations: [],
        });
      const mobileShot = OUTPUT + "/record-" + work.id + "-mobile-390.png";
      await mobilePage.screenshot({
        path: mobileShot,
        fullPage: true,
        animations: "disabled",
        timeout: 30000,
      });
      report.screenshots.push(mobileShot);
      await mobile.close();
    }
    report.recordChecks.push({ id: work.id, status: response?.status() });
  } catch (error) {
    fail("record-render", route, "desktop", String(error));
  }
  await context.close();
}
await browser.close();

report.finishedAt = new Date().toISOString();
report.axeViolationCount = report.axe.reduce(
  (total, scan) => total + scan.violations.length,
  0,
);
await fs.writeFile(
  OUTPUT + "/browser-qa-report.json",
  JSON.stringify(report, null, 2),
);
const summary = [
  "# eli_lab archive browser QA",
  "- Static routes: " + Object.keys(PAGE_SEO).length,
  "- Static viewport checks: " + report.staticChecks.length,
  "- Public work records checked: " + report.recordChecks.length,
  "- axe scans: " + report.axe.length,
  "- axe violations: " + report.axeViolationCount,
  "- Failures: " + report.failures.length,
  "- Warnings: " + report.warnings.length,
  "- Screenshots: " + report.screenshots.length,
  "",
  "## Failures",
  ...(report.failures.length
    ? report.failures.map(
        (item) =>
          "- " +
          item.type +
          " — " +
          item.route +
          " (" +
          item.viewport +
          "): " +
          JSON.stringify(item.detail),
      )
    : ["- None"]),
  "",
  "## Axe findings",
  ...report.axe.flatMap((scan) =>
    scan.violations.map(
      (item) =>
        "- " +
        item.impact +
        " / " +
        item.id +
        " — " +
        scan.route +
        ": " +
        item.help,
    ),
  ),
];
await fs.writeFile(OUTPUT + "/browser-qa-summary.md", summary.join("\n"));
console.log(
  JSON.stringify(
    {
      staticRoutes: Object.keys(PAGE_SEO).length,
      staticChecks: report.staticChecks.length,
      recordChecks: report.recordChecks.length,
      axeScans: report.axe.length,
      axeViolations: report.axeViolationCount,
      failures: report.failures.length,
      warnings: report.warnings.length,
      screenshots: report.screenshots.length,
    },
    null,
    2,
  ),
);
if (report.failures.length) process.exitCode = 1;
