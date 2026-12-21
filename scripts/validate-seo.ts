// Checks the built site (out/) for the new single-language pages: each page is indexable,
// has one H1, its own title, description and canonical, valid JSON-LD that matches the page,
// internal links that land on live pages, and the sitemap, robots.txt and llms.txt agree.
// The old /cs/, /en/ and /cz/ pages must not be built any more; they are redirects now.

import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { expandSeoRedirectRules, nonRegistryHtmlRoutes } from "../config/seo-redirects";
import { newSitePages } from "../config/site-migration";
import { siteConfig } from "../src/lib/site";

const out = path.resolve(process.cwd(), "out");
const errors: string[] = [];
const fail = (message: string) => errors.push(message);

const legalPaths = nonRegistryHtmlRoutes.map((route) => route.path as string);
const livePaths = new Set<string>([...newSitePages, ...legalPaths]);
const redirectSources = new Set(expandSeoRedirectRules().map((rule) => rule.source as string));
const absolute = (p: string) => `${siteConfig.siteUrl}${p}`;

function decode(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;| /g, " ");
}

function htmlFor(pagePath: string) {
  const file = path.join(out, pagePath, "index.html");
  if (!existsSync(file)) {
    fail(`${pagePath}: missing ${path.relative(process.cwd(), file)}`);
    return null;
  }
  return readFileSync(file, "utf8");
}

function visibleText(html: string) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

type JsonNode = Record<string, unknown>;

for (const pagePath of newSitePages) {
  const html = htmlFor(pagePath);
  if (!html) continue;
  const label = pagePath;

  if (!/<html[^>]+lang="cs"/.test(html)) fail(`${label}: <html> is not lang="cs".`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(`${label}: expected exactly one <h1>.`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) fail(`${label}: missing <title>.`);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!description || description.length < 70) fail(`${label}: missing or too short meta description.`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== absolute(pagePath)) fail(`${label}: canonical is '${canonical}', expected '${absolute(pagePath)}'.`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail(`${label}: page is noindex.`);

  // JSON-LD: parses, describes this URL, and its FAQ questions are visible on the page.
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (scripts.length !== 1) fail(`${label}: expected one JSON-LD script, found ${scripts.length}.`);
  const text = visibleText(html);
  for (const [, raw] of scripts) {
    let data: { "@graph"?: JsonNode[] };
    try {
      data = JSON.parse(raw);
    } catch (error) {
      fail(`${label}: JSON-LD does not parse (${(error as Error).message}).`);
      continue;
    }
    const graph = data["@graph"] ?? [];
    const webPage = graph.find((node) => node["@id"] === `${absolute(pagePath)}#webpage`);
    if (!webPage) fail(`${label}: JSON-LD has no web page node for this URL.`);
    if (!graph.some((node) => node["@type"] === "Person") || !graph.some((node) => node["@type"] === "ProfessionalService")) {
      fail(`${label}: JSON-LD is missing the Person or ProfessionalService node.`);
    }
    for (const node of graph) {
      if (node["@type"] !== "FAQPage") continue;
      for (const question of (node.mainEntity as JsonNode[]) ?? []) {
        const name = String(question.name);
        if (!text.includes(name)) fail(`${label}: FAQ question in JSON-LD is not visible on the page: '${name}'.`);
      }
    }
    const crumbs = (webPage?.breadcrumb as JsonNode | undefined)?.itemListElement as JsonNode[] | undefined;
    for (const crumb of crumbs ?? []) {
      const item = String(crumb.item).replace(siteConfig.siteUrl, "");
      if (!livePaths.has(item)) fail(`${label}: breadcrumb points at '${item}', which is not a live page.`);
    }
  }

  // Internal links must land on a live page or a real file, never on a redirect or an old page.
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const target = decode(href);
    if (!target.startsWith("/") || target.startsWith("//")) continue;
    const pathname = target.split(/[?#]/)[0];
    if (!pathname) continue;
    if (redirectSources.has(pathname)) fail(`${label}: link '${target}' goes through a redirect.`);
    else if (!livePaths.has(pathname) && !existsSync(path.join(out, pathname))) {
      fail(`${label}: link '${target}' does not lead to a live page or file.`);
    }
  }
  for (const [, src] of html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) {
    if (!existsSync(path.join(out, decode(src).split("?")[0]))) fail(`${label}: image '${src}' is missing from out/.`);
  }
}

// Old pages are redirects now and must not be built.
for (const legacy of ["cs", "en", "cz"]) {
  const dir = path.join(out, legacy);
  if (existsSync(dir) && statSync(dir).isDirectory()) fail(`out/${legacy}/ still exists; old pages must not be built.`);
}

// sitemap.xml: exactly the live pages.
const sitemapFile = path.join(out, "sitemap.xml");
if (!existsSync(sitemapFile)) {
  fail("out/sitemap.xml is missing.");
} else {
  const urls = [...readFileSync(sitemapFile, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
  const expected = [...livePaths].map(absolute).sort();
  const actual = [...urls].sort();
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    const missing = expected.filter((u) => !actual.includes(u));
    const extra = actual.filter((u) => !expected.includes(u));
    fail(`sitemap.xml does not match the live pages. Missing: ${missing.join(", ") || "-"}; extra: ${extra.join(", ") || "-"}.`);
  }
}

const robots = existsSync(path.join(out, "robots.txt")) ? readFileSync(path.join(out, "robots.txt"), "utf8") : "";
if (!robots.includes(`Sitemap: ${siteConfig.siteUrl}/sitemap.xml`)) fail("robots.txt does not point to the sitemap.");
if (/Disallow:\s*\/\s*$/m.test(robots)) fail("robots.txt blocks the whole site.");

const llms = existsSync(path.join(out, "llms.txt")) ? readFileSync(path.join(out, "llms.txt"), "utf8") : "";
for (const pagePath of newSitePages) {
  if (!llms.includes(`(${absolute(pagePath)})`)) fail(`llms.txt does not list ${pagePath}.`);
}
if (/\/cs\/|\/en\//.test(llms)) fail("llms.txt still lists old /cs/ or /en/ pages.");

if (errors.length > 0) {
  console.error(`SEO validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(
  `SEO validation passed: ${newSitePages.length} pages, ${legalPaths.length} legal pages, ` +
    `${redirectSources.size} redirect sources; titles, canonicals, JSON-LD, internal links, sitemap, robots.txt and llms.txt.`,
);
