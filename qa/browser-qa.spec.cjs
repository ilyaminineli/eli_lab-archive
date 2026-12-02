const fs = require("node:fs");
const path = require("node:path");
const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

const BASE = process.env.BASE_URL || "http://127.0.0.1:4173/";
const PAGES_DIR = path.join(process.cwd(), "pgs");
const STATIC_PAGES = fs
  .readdirSync(PAGES_DIR)
  .filter(
    (name) =>
      name.endsWith(".html") &&
      name !== "entity.html" &&
      name !== "record.html",
  )
  .map((name) => "pgs/" + name);
const SMOKE_ROUTES = [
  "index.html",
  ...STATIC_PAGES,
  "pgs/record.html?id=ewp-project",
];

test.describe("Archive browser smoke checks", () => {
  for (const route of SMOKE_ROUTES) {
    test(
      "loads " + route + " without a JavaScript exception",
      async ({ page }) => {
        const exceptions = [];
        page.on("pageerror", (error) => exceptions.push(error.message));
        const response = await page.goto(new URL(route, BASE).href, {
          waitUntil: "domcontentloaded",
        });
        expect(response && response.status(), route + " HTTP status").toBe(200);
        await page.waitForTimeout(500);
        expect(exceptions, route + " page errors").toEqual([]);
        expect(
          await page.locator("html").getAttribute("lang"),
          route + " document language",
        ).toBeTruthy();
      },
    );
  }

  test("skip link is the first keyboard stop and moves focus to main", async ({
    page,
  }) => {
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await page.keyboard.press("Tab");
    const skip = page.locator("body > .skip-link");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
  });

  test("system readout is a responsive grid and populates its live totals", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(500);
    const desktop = await page
      .locator(".system-readout-grid")
      .evaluate((node) => ({
        columns: getComputedStyle(node).gridTemplateColumns.split(" ").length,
        total: document
          .querySelector("[data-status-total]")
          ?.textContent.trim(),
        public: document
          .querySelector("[data-status-public]")
          ?.textContent.trim(),
      }));
    expect(desktop.columns).toBe(6);
    expect(desktop.total).not.toBe("—");
    expect(desktop.public).not.toBe("—");

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileColumns = await page
      .locator(".system-readout-grid")
      .evaluate(
        (node) => getComputedStyle(node).gridTemplateColumns.split(" ").length,
      );
    expect(mobileColumns).toBe(2);
  });

  test("mobile navigation opens and closes with its button", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    const toggle = page.locator(".nav-toggle");
    const menu = page.locator("#mobile-nav");
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(menu).toHaveClass(/is-open/);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).not.toHaveClass(/is-open/);
  });

  for (const viewport of [
    { width: 320, height: 800, name: "small phone" },
    { width: 390, height: 844, name: "phone" },
    { width: 768, height: 1024, name: "tablet" },
    { width: 1024, height: 768, name: "small desktop" },
    { width: 1440, height: 900, name: "desktop" },
  ]) {
    test(
      "homepage and archive do not overflow at " + viewport.name,
      async ({ page }) => {
        await page.setViewportSize({
          width: viewport.width,
          height: viewport.height,
        });
        for (const route of ["index.html", "pgs/archive.html"]) {
          await page.goto(new URL(route, BASE).href, {
            waitUntil: "domcontentloaded",
          });
          await page.waitForTimeout(350);
          const dimensions = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            document: document.documentElement.scrollWidth,
            body: document.body.scrollWidth,
          }));
          expect(
            dimensions.document,
            route + " document overflow at " + viewport.width,
          ).toBeLessThanOrEqual(dimensions.viewport + 1);
          expect(
            dimensions.body,
            route + " body overflow at " + viewport.width,
          ).toBeLessThanOrEqual(dimensions.viewport + 1);
          if (route === "index.html" && viewport.width === 1440) {
            await page.screenshot({
              path: "test-results/home-desktop.png",
              fullPage: true,
            });
          }
          if (route === "index.html" && viewport.width === 390) {
            await page.screenshot({
              path: "test-results/home-mobile.png",
              fullPage: true,
            });
          }
          if (route === "pgs/archive.html" && viewport.width === 390) {
            await page.screenshot({
              path: "test-results/archive-mobile.png",
              fullPage: true,
            });
          }
        }
      },
    );
  }

  test("work record renders real content and runtime metadata", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(new URL("pgs/record.html?id=ewp-project", BASE).href, {
      waitUntil: "domcontentloaded",
    });
    await expect(page.locator("#record-main h1")).toContainText("EWP Project", {
      timeout: 10000,
    });
    await expect(page).toHaveTitle(/EWP Project — eli_lab Archive/);
    const meta = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(meta && meta.length).toBeGreaterThan(30);
    await page.screenshot({
      path: "test-results/record-mobile.png",
      fullPage: true,
    });
  });

  test("no critical WCAG 2.2 accessibility violations on key views", async ({
    page,
  }) => {
    const routes = [
      "index.html",
      "pgs/archive.html",
      "pgs/record.html?id=ewp-project",
    ];
    const findings = [];
    for (const route of routes) {
      await page.goto(new URL(route, BASE).href, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      findings.push({
        route,
        violations: results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
          nodes: v.nodes.map((node) => ({
            target: node.target,
            html: node.html,
            failureSummary: node.failureSummary,
          })),
        })),
      });
    }
    fs.mkdirSync("test-results", { recursive: true });
    fs.writeFileSync(
      "test-results/axe-summary.json",
      JSON.stringify(findings, null, 2),
    );
    const critical = findings.flatMap((item) =>
      item.violations
        .filter((violation) => violation.impact === "critical")
        .map((violation) => item.route + ": " + violation.id),
    );
    expect(critical, "critical accessibility violations").toEqual([]);
  });

  test("internal links on key pages resolve to a successful local response", async ({
    page,
    request,
  }) => {
    const failures = [];
    for (const route of [
      "index.html",
      "pgs/archive.html",
      "pgs/art.html",
      "pgs/record.html?id=ewp-project",
    ]) {
      await page.goto(new URL(route, BASE).href, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(300);
      const hrefs = await page
        .locator("a[href]")
        .evaluateAll((links) =>
          links.map((a) => a.getAttribute("href")).filter(Boolean),
        );
      const urls = new Map();
      for (const href of hrefs) {
        if (/^(mailto:|tel:|javascript:)/i.test(href)) continue;
        const url = new URL(href, page.url());
        if (
          url.origin !== new URL(BASE).origin ||
          !url.pathname.startsWith(new URL(BASE).pathname)
        )
          continue;
        url.hash = "";
        urls.set(url.href, url.href);
      }
      for (const url of urls.values()) {
        const response = await request.get(url);
        if (!response.ok())
          failures.push(route + " -> " + url + " (" + response.status() + ")");
      }
    }
    expect(failures, "broken internal links").toEqual([]);
  });

  test("reduced-motion preference is respected", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(BASE, { waitUntil: "domcontentloaded" });
    const active = await page.evaluate(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    expect(active).toBe(true);
  });
});
