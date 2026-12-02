import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PAGE_SEO, SITE_URL } from "./seo-config.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => fs.readFile(path.join(ROOT, file), "utf8");
const write = (file, value) =>
  fs.writeFile(path.join(ROOT, file), value, "utf8");
const escapeHTML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
const escapeXML = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&apos;",
      })[char],
  );
function readAttributes(tag) {
  const output = {};
  for (const match of tag.matchAll(
    /([^\s=\/]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
  )) {
    output[match[1].toLowerCase()] = match[2] ?? match[3] ?? "";
  }
  return output;
}
function insertBeforeHeadEnd(html, fragment) {
  const index = html.toLowerCase().lastIndexOf("</head>");
  if (index < 0) throw new Error("Missing </head>.");
  return html.slice(0, index) + fragment + html.slice(index);
}
function publicUrl(route) {
  return route === "index.html" ? SITE_URL : new URL(route, SITE_URL).href;
}
function replaceTitle(html, title) {
  const lower = html.toLowerCase();
  const start = lower.indexOf("<title");
  if (start < 0)
    return insertBeforeHeadEnd(
      html,
      "<title>" + escapeHTML(title) + "</title>\n",
    );
  const openEnd = lower.indexOf(">", start);
  const closeStart = lower.indexOf("</title>", openEnd + 1);
  if (openEnd < 0 || closeStart < 0)
    throw new Error("Malformed <title> element.");
  return (
    html.slice(0, start) +
    "<title>" +
    escapeHTML(title) +
    "</title>" +
    html.slice(closeStart + 8)
  );
}
function removeMeta(html, name, attribute) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    if (readAttributes(tag)[attribute] === name) html = html.replace(tag, "");
  }
  return html;
}
function setMeta(html, attribute, name, value) {
  html = removeMeta(html, name, attribute);
  return insertBeforeHeadEnd(
    html,
    "    <meta " +
      attribute +
      '="' +
      escapeHTML(name) +
      '" content="' +
      escapeHTML(value) +
      '" />\n',
  );
}
function setCanonical(html, url) {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const attrs = readAttributes(tag);
    if ((attrs.rel || "").toLowerCase() === "canonical")
      html = html.replace(tag, "");
  }
  return insertBeforeHeadEnd(
    html,
    '    <link rel="canonical" href="' + escapeHTML(url) + '" />\n',
  );
}
function setLanguage(html) {
  const match = html.match(/<html\b[^>]*>/i);
  if (!match) throw new Error("Missing <html> element.");
  const tag = match[0];
  if (/\blang\s*=/.test(tag)) {
    return html.replace(
      tag,
      tag.replace(/\blang\s*=\s*(["'])[^"']*\1/i, 'lang="en"'),
    );
  }
  return html.replace(tag, tag.replace(/>$/, ' lang="en">'));
}
function addSkipNavigation(html) {
  let mainTag = (html.match(/<main\b[^>]*>/i) || [])[0];
  if (!mainTag) throw new Error("Missing <main> landmark.");
  let mainId = readAttributes(mainTag).id;
  if (!mainId) {
    mainId = "main-content";
    const next = mainTag.replace(/<main\b/i, '<main id="main-content"');
    html = html.replace(mainTag, next);
    mainTag = next;
  }
  const skipTags = (html.match(/<a\b[^>]*>/gi) || []).filter((tag) =>
    (readAttributes(tag).class || "").split(/\s+/).includes("skip-link"),
  );
  if (skipTags.length) {
    const tag = skipTags[0];
    if (readAttributes(tag).href !== "#" + mainId) {
      const next = tag.replace(
        /\bhref\s*=\s*(["'])[^"']*\1/i,
        'href="#' + mainId + '"',
      );
      html = html.replace(tag, next);
    }
    return html;
  }
  const bodyTag = (html.match(/<body\b[^>]*>/i) || [])[0];
  if (!bodyTag) throw new Error("Missing <body> element.");
  const link =
    '\n    <a class="skip-link" href="#' +
    escapeHTML(mainId) +
    '">Skip to main content</a>';
  return html.replace(bodyTag, bodyTag + link);
}

const manifest = JSON.parse(await read("data/works.json"));
if (!Array.isArray(manifest.works))
  throw new Error("data/works.json has no works array.");
const publicWorks = manifest.works.filter(
  (work) => work.visibility !== "private",
);
const privateWorks = manifest.works.filter(
  (work) => work.visibility === "private",
);
const allIds = manifest.works.map((work) => work.id);
if (new Set(allIds).size !== allIds.length)
  throw new Error("Duplicate work IDs in data/works.json.");
for (const work of publicWorks) {
  if (!work.id || !work.title || !String(work.description || "").trim()) {
    throw new Error(
      "Public work missing id, title or description: " +
        (work.id || "(unknown)"),
    );
  }
}

const generated = [];
for (const [route, metadata] of Object.entries(PAGE_SEO)) {
  let html = await read(route);
  html = replaceTitle(html, metadata.title);
  html = setLanguage(html);
  html = addSkipNavigation(html);
  const canonical = publicUrl(route);
  html = setMeta(html, "name", "description", metadata.description);
  html = setMeta(html, "name", "author", "Ilya Minin (eli_lab)");
  html = setMeta(
    html,
    "name",
    "robots",
    metadata.indexable ? "index,follow" : "noindex,follow",
  );
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:site_name", "eli_lab — Digital Archive");
  html = setMeta(html, "property", "og:title", metadata.title);
  html = setMeta(html, "property", "og:description", metadata.description);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "name", "twitter:title", metadata.title);
  html = setMeta(html, "name", "twitter:description", metadata.description);
  const hasImage = (html.match(/<meta\b[^>]*>/gi) || []).some(
    (tag) => readAttributes(tag).property === "og:image",
  );
  html = setMeta(
    html,
    "name",
    "twitter:card",
    hasImage ? "summary_large_image" : "summary",
  );
  html = setCanonical(html, canonical);
  await write(route, html);
  generated.push(route);
}

const staticUrls = Object.entries(PAGE_SEO)
  .filter((entry) => entry[1].indexable && !entry[1].dynamic)
  .map((entry) => publicUrl(entry[0]));
const workUrls = publicWorks.map((work) => {
  const url = new URL("pgs/record.html", SITE_URL);
  url.searchParams.set("id", work.id);
  return url.href;
});
const urls = [...staticUrls, ...workUrls];
if (new Set(urls).size !== urls.length)
  throw new Error("Duplicate sitemap URLs generated.");
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(
    (url) => "  <url>\n    <loc>" + escapeXML(url) + "</loc>\n  </url>",
  ),
  "</urlset>",
  "",
].join("\n");
await write("sitemap.xml", sitemap);

let robots = "";
try {
  robots = await read("robots.txt");
} catch {}
const lines = robots
  .split(/\r?\n/)
  .filter((line) => !/^\s*Sitemap:/i.test(line));
if (!lines.some((line) => /^\s*User-agent:/i.test(line)))
  lines.unshift("User-agent: *");
if (!lines.some((line) => /^\s*Allow:/i.test(line))) lines.push("Allow: /");
lines.push("Sitemap: " + new URL("sitemap.xml", SITE_URL).href);
await write("robots.txt", lines.join("\n").replace(/\n*$/, "\n"));

console.log(
  JSON.stringify(
    {
      updatedPages: generated.length,
      publicWorks: publicWorks.length,
      privateWorksExcluded: privateWorks.length,
      staticSitemapUrls: staticUrls.length,
      workSitemapUrls: workUrls.length,
      totalSitemapUrls: urls.length,
    },
    null,
    2,
  ),
);
