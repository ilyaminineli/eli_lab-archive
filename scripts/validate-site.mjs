import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAGE_SEO, SITE_URL } from "./seo-config.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = new URL(SITE_URL);
const errors = [];
const warnings = [];
const read = (file) => fs.readFile(path.join(ROOT, file), "utf8");
const exists = async (file) => {
  try {
    await fs.access(path.join(ROOT, file));
    return true;
  } catch {
    return false;
  }
};
const decode = (value) =>
  String(value ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
function attrs(tag) {
  const output = {};
  for (const match of tag.matchAll(
    /([^\s=\/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
  )) {
    output[match[1].toLowerCase()] = decode(match[2] ?? match[3] ?? "");
  }
  return output;
}
function tags(html, name) {
  return html.match(new RegExp("<" + name + "\\b[^>]*>", "gi")) || [];
}
function meta(html, name, attribute) {
  return (
    tags(html, "meta")
      .map(attrs)
      .find((item) => item[attribute || "name"] === name)?.content || ""
  );
}
function titleOf(html) {
  const lower = html.toLowerCase();
  const start = lower.indexOf("<title");
  if (start < 0) return "";
  const end = lower.indexOf(">", start);
  const close = lower.indexOf("</title>", end + 1);
  if (end < 0 || close < 0) return "";
  return decode(
    html
      .slice(end + 1, close)
      .replace(/<[^>]*>/g, "")
      .trim(),
  );
}
function idsOf(html) {
  const found = new Set();
  const allTags = [
    ...tags(html, "a"),
    ...tags(html, "main"),
    ...tags(html, "section"),
    ...tags(html, "div"),
    ...tags(html, "h1"),
    ...tags(html, "h2"),
    ...tags(html, "span"),
  ];
  for (const tag of allTags) {
    const item = attrs(tag);
    if (item.id) found.add(item.id);
    if (item.name) found.add(item.name);
  }
  return found;
}
function canonicalTags(html) {
  return tags(html, "link")
    .map(attrs)
    .filter((item) => (item.rel || "").toLowerCase() === "canonical");
}
function canonicalFor(route) {
  return route === "index.html" ? SITE_URL : new URL(route, SITE_URL).href;
}
function addError(message) {
  errors.push(message);
}

const manifest = JSON.parse(await read("data/works.json"));
const publicWorks = manifest.works.filter(
  (work) => work.visibility !== "private",
);
const privateIds = manifest.works
  .filter((work) => work.visibility === "private")
  .map((work) => work.id);
const publicIds = new Set(publicWorks.map((work) => work.id));
const relations = JSON.parse(await read("data/relations.json"));
const entityIds = new Set([
  ...(relations.people || []).map((item) => item.id),
  ...(relations.groups || []).map((item) => item.id),
  ...(relations.places || []).map((item) => item.id),
]);

const htmlFiles = [];
async function walk(dir) {
  for (const entry of await fs.readdir(path.join(ROOT, dir), {
    withFileTypes: true,
  })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) await walk(relative);
    else if (entry.name.toLowerCase().endsWith(".html"))
      htmlFiles.push(relative);
  }
}
await walk(".");
htmlFiles.sort();
const htmlByFile = new Map();
for (const file of htmlFiles) htmlByFile.set(file, await read(file));

const uniqueTitles = new Map();
const uniqueDescriptions = new Map();
const canonicalSeen = new Map();
for (const [route, metadata] of Object.entries(PAGE_SEO)) {
  const html = htmlByFile.get(route);
  if (!html) {
    addError("Missing metadata route: " + route);
    continue;
  }
  const title = titleOf(html);
  const description = meta(html, "description", "name");
  const canonical = canonicalTags(html);
  if (title !== metadata.title) addError(route + ": title mismatch.");
  if (description !== metadata.description)
    addError(route + ": description mismatch.");
  if (description.length < 70 || description.length > 180)
    addError(route + ": description length outside 70–180 characters.");
  if (canonical.length !== 1)
    addError(
      route + ": expected one canonical link, found " + canonical.length + ".",
    );
  else {
    const expected = canonicalFor(route);
    if (canonical[0].href !== expected)
      addError(route + ": canonical URL mismatch.");
    if (canonicalSeen.has(expected))
      addError(
        "Duplicate canonical " +
          expected +
          " on " +
          route +
          " and " +
          canonicalSeen.get(expected),
      );
    canonicalSeen.set(expected, route);
  }
  const expectedRobots = metadata.indexable ? "index,follow" : "noindex,follow";
  if (meta(html, "robots", "name") !== expectedRobots)
    addError(route + ": robots directive mismatch.");
  if (meta(html, "og:title", "property") !== metadata.title)
    addError(route + ": Open Graph title mismatch.");
  if (meta(html, "og:description", "property") !== metadata.description)
    addError(route + ": Open Graph description mismatch.");
  if (meta(html, "og:url", "property") !== canonicalFor(route))
    addError(route + ": Open Graph URL mismatch.");
  if (meta(html, "og:site_name", "property") !== "eli_lab — Digital Archive")
    addError(route + ": Open Graph site name mismatch.");
  if (meta(html, "twitter:title", "name") !== metadata.title)
    addError(route + ": Twitter title mismatch.");
  if (meta(html, "twitter:description", "name") !== metadata.description)
    addError(route + ": Twitter description mismatch.");
  if (!meta(html, "twitter:card", "name"))
    addError(route + ": missing Twitter card type.");
  const htmlTag = (html.match(/<html\b[^>]*>/i) || [""])[0];
  if (attrs(htmlTag).lang !== "en") addError(route + ": missing lang=en.");
  const mainTag = (html.match(/<main\b[^>]*>/i) || [""])[0];
  const mainId = attrs(mainTag).id;
  if (!mainTag || !mainId) addError(route + ": main landmark missing an id.");
  const skipTag = tags(html, "a")
    .map((tag) => ({ tag, attrs: attrs(tag) }))
    .find((item) =>
      (item.attrs.class || "").split(/\s+/).includes("skip-link"),
    );
  if (!skipTag) addError(route + ": missing skip link.");
  else if (skipTag.attrs.href !== "#" + mainId)
    addError(route + ": skip link target mismatch.");
  if (metadata.indexable && !metadata.dynamic) {
    if (uniqueTitles.has(title))
      addError(
        "Duplicate indexable title on " +
          route +
          " and " +
          uniqueTitles.get(title),
      );
    uniqueTitles.set(title, route);
    if (uniqueDescriptions.has(description))
      addError(
        "Duplicate indexable description on " +
          route +
          " and " +
          uniqueDescriptions.get(description),
      );
    uniqueDescriptions.set(description, route);
  }
}

for (const route of Object.keys(PAGE_SEO))
  if (!htmlByFile.has(route))
    addError("Page manifest points to missing file " + route);
for (const file of htmlFiles)
  if (!PAGE_SEO[file])
    warnings.push(
      "HTML file is not registered in page metadata config: " + file,
    );

let internalReferencesChecked = 0;
let fragmentsChecked = 0;
for (const [file, html] of htmlByFile) {
  const currentUrl =
    file === "index.html" ? SITE_URL : new URL(file, SITE_URL).href;
  const referenceTags = [
    ...tags(html, "a"),
    ...tags(html, "link"),
    ...tags(html, "script"),
    ...tags(html, "img"),
    ...tags(html, "iframe"),
    ...tags(html, "source"),
    ...tags(html, "video"),
    ...tags(html, "audio"),
    ...tags(html, "form"),
  ];
  for (const tag of referenceTags) {
    const item = attrs(tag);
    for (const key of ["href", "src", "poster", "action"]) {
      const raw = String(item[key] || "").trim();
      if (
        !raw ||
        raw.startsWith("#") ||
        /^(https?:|mailto:|tel:|data:|blob:|javascript:|\/\/)/i.test(raw)
      )
        continue;
      let target;
      try {
        target = new URL(raw, currentUrl);
      } catch {
        addError(file + ": malformed internal URL " + raw);
        continue;
      }
      if (
        target.origin !== BASE.origin ||
        !target.pathname.startsWith(BASE.pathname)
      )
        continue;
      let relative;
      try {
        relative = decodeURIComponent(
          target.pathname.slice(BASE.pathname.length),
        );
      } catch {
        addError(file + ": invalid URL encoding " + raw);
        continue;
      }
      if (!relative) relative = "index.html";
      if (relative.endsWith("/")) relative += "index.html";
      relative = path.posix.normalize(relative);
      if (!(await exists(relative))) {
        addError(
          file +
            ": broken internal " +
            key +
            " reference " +
            raw +
            " (missing " +
            relative +
            ")",
        );
        continue;
      }
      internalReferencesChecked++;
      if (
        target.hash &&
        relative.endsWith(".html") &&
        htmlByFile.has(relative)
      ) {
        const fragment = decodeURIComponent(target.hash.slice(1));
        if (!idsOf(htmlByFile.get(relative)).has(fragment))
          addError(
            file + ": missing fragment #" + fragment + " in " + relative + ".",
          );
        fragmentsChecked++;
      }
      if (relative === "pgs/record.html" && target.searchParams.has("id")) {
        const id = target.searchParams.get("id");
        if (!publicIds.has(id))
          addError(
            file + ": record link points to unknown or private work " + id,
          );
      }
      if (relative === "pgs/entity.html" && target.searchParams.has("id")) {
        const id = target.searchParams.get("id");
        if (!entityIds.has(id) && !publicIds.has(id))
          addError(file + ": entity link points to unknown id " + id);
      }
    }
  }
}

async function validateCss(dir) {
  for (const entry of await fs.readdir(path.join(ROOT, dir), {
    withFileTypes: true,
  })) {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== ".git" && entry.name !== "node_modules")
        await validateCss(relative);
    } else if (entry.name.endsWith(".css")) {
      const css = await read(relative);
      for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
        const value = match[1].trim();
        if (!value || /^(https?:|data:|\/\/)/i.test(value)) continue;
        const target = path.posix.normalize(
          path.posix.join(
            path.posix.dirname(relative),
            value.split("?")[0].split("#")[0],
          ),
        );
        if (!(await exists(target)))
          addError(relative + ": broken CSS url() reference " + value);
      }
    }
  }
}
await validateCss(".");

const sitemap = await read("sitemap.xml");
const sitemapUrls = [...sitemap.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map(
  (match) => decode(match[1].trim()),
);
const expectedStatic = Object.entries(PAGE_SEO)
  .filter((entry) => entry[1].indexable && !entry[1].dynamic)
  .map((entry) => canonicalFor(entry[0]));
const expectedWorks = publicWorks.map((work) => {
  const url = new URL("pgs/record.html", SITE_URL);
  url.searchParams.set("id", work.id);
  return url.href;
});
const expectedUrls = [...expectedStatic, ...expectedWorks];
if (new Set(sitemapUrls).size !== sitemapUrls.length)
  addError("sitemap.xml contains duplicate URLs.");
if (sitemapUrls.length !== expectedUrls.length)
  addError(
    "sitemap.xml URL count is " +
      sitemapUrls.length +
      "; expected " +
      expectedUrls.length +
      ".",
  );
for (const url of expectedUrls)
  if (!sitemapUrls.includes(url)) addError("sitemap.xml missing " + url);
for (const url of sitemapUrls)
  if (!expectedUrls.includes(url))
    addError("sitemap.xml includes unregistered URL " + url);
for (const id of privateIds) {
  const url = new URL("pgs/record.html", SITE_URL);
  url.searchParams.set("id", id);
  if (sitemapUrls.includes(url.href))
    addError("Private work in sitemap: " + id);
}
const robots = await read("robots.txt");
if (!robots.includes(new URL("sitemap.xml", SITE_URL).href))
  addError("robots.txt does not list sitemap.xml.");

console.log(
  JSON.stringify(
    {
      htmlPages: htmlFiles.length,
      metadataPages: Object.keys(PAGE_SEO).length,
      indexableStaticPages: expectedStatic.length,
      publicWorks: publicWorks.length,
      privateWorksExcluded: privateIds.length,
      sitemapUrls: sitemapUrls.length,
      internalReferencesChecked,
      fragmentsChecked,
      errors: errors.length,
      warnings: warnings.length,
      errorDetails: errors,
      warningDetails: warnings,
    },
    null,
    2,
  ),
);
if (errors.length) process.exitCode = 1;
