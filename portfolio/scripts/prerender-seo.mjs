import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { earthSpaceSeo } from "../src/seo/routes/earthSpace.ts";
import { homeSeo } from "../src/seo/routes/home.ts";
import { mathSeo } from "../src/seo/routes/math.ts";
import { notFoundSeo } from "../src/seo/routes/notFound.ts";
import { PROJECT_SLUGS, projectSeoBySlug } from "../src/seo/routes/projects.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

const DEFAULT_SITE_URL = "https://mohamed-adam.dev";
const SITE_URL = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, "");
const DEFAULT_SITE_NAME = "Mohamed Ebrahim Adam";
const DEFAULT_LOCALE = "en_US";
const DEFAULT_OG_IMAGE = "/og/home.png";
const DEFAULT_TWITTER_CARD = "summary_large_image";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replaceAll("</script", "<\\/script");
}

function normalizePath(rawPath) {
  const clean = String(rawPath || "/").split(/[?#]/)[0].trim();
  if (!clean || clean === "/") {
    return "/";
  }
  const withLeadingSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

function toAbsoluteUrl(pathOrUrl) {
  const trimmed = String(pathOrUrl || "").trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalizedPath = normalizePath(trimmed);
  return normalizedPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
}

function stripDefaultSeoTags(html) {
  return html
    .replace(/<title(?:\s+[^>]*)?>[\s\S]*?<\/title>\s*/gi, "")
    .replace(/<meta\b[^>]*\bname=["'](?:description|robots|twitter:[^"']+)["'][^>]*>\s*/gi, "")
    .replace(/<meta\b[^>]*\bproperty=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(
      /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*\bdata-seo-jsonld[^>]*>[\s\S]*?<\/script>\s*/gi,
      "",
    );
}

function updateHtmlAttributes(html, route) {
  let updated = html;
  if (route.lang) {
    updated = updated.replace(/(<html\b[^>]*\blang=["'])[^"']*(["'])/i, `$1${escapeHtml(route.lang)}$2`);
  }
  if (route.dir) {
    updated = updated.replace(/(<html\b[^>]*\bdir=["'])[^"']*(["'])/i, `$1${escapeHtml(route.dir)}$2`);
  }
  return updated;
}

function buildSeoHeadTags(route) {
  const canonicalUrl = toAbsoluteUrl(route.path);
  const ogImageUrl = toAbsoluteUrl(route.image || DEFAULT_OG_IMAGE);
  const robotsValue =
    route.robots ?? (route.indexable ? "index, follow" : "noindex, nofollow");
  const ogType = route.ogType ?? "website";
  const locale = route.locale ?? DEFAULT_LOCALE;
  const siteName = route.siteName ?? DEFAULT_SITE_NAME;

  const lines = [
    `    <title data-seo-managed="true">${escapeHtml(route.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(route.description)}" data-seo-managed="true" />`,
    `    <meta name="robots" content="${escapeHtml(robotsValue)}" data-seo-managed="true" />`,
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" data-seo-managed="true" />`,
    `    <meta property="og:title" content="${escapeHtml(route.title)}" data-seo-managed="true" />`,
    `    <meta property="og:description" content="${escapeHtml(route.description)}" data-seo-managed="true" />`,
    `    <meta property="og:type" content="${escapeHtml(ogType)}" data-seo-managed="true" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" data-seo-managed="true" />`,
    `    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" data-seo-managed="true" />`,
  ];

  if (route.imageAlt) {
    lines.push(
      `    <meta property="og:image:alt" content="${escapeHtml(route.imageAlt)}" data-seo-managed="true" />`,
    );
  }

  lines.push(
    `    <meta property="og:locale" content="${escapeHtml(locale)}" data-seo-managed="true" />`,
    `    <meta property="og:site_name" content="${escapeHtml(siteName)}" data-seo-managed="true" />`,
    `    <meta name="twitter:card" content="${escapeHtml(DEFAULT_TWITTER_CARD)}" data-seo-managed="true" />`,
    `    <meta name="twitter:title" content="${escapeHtml(route.title)}" data-seo-managed="true" />`,
    `    <meta name="twitter:description" content="${escapeHtml(route.description)}" data-seo-managed="true" />`,
    `    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" data-seo-managed="true" />`,
  );

  if (route.imageAlt) {
    lines.push(
      `    <meta name="twitter:image:alt" content="${escapeHtml(route.imageAlt)}" data-seo-managed="true" />`,
    );
  }

  if (route.jsonLd) {
    lines.push(
      `    <script type="application/ld+json" data-seo-jsonld="true" data-seo-managed="true">${escapeJsonLd(route.jsonLd)}</script>`,
    );
  }

  return lines.join("\n");
}

function renderRouteHtml(baseTemplate, route) {
  let html = stripDefaultSeoTags(baseTemplate);
  html = updateHtmlAttributes(html, route);
  const seoTags = buildSeoHeadTags(route);

  if (/<meta\b[^>]*\bname=["']viewport["'][^>]*>/i.test(html)) {
    return html.replace(
      /(<meta\b[^>]*\bname=["']viewport["'][^>]*>)/i,
      `$1\n${seoTags}`,
    );
  }

  return html.replace(/<\/head>/i, `${seoTags}\n  </head>`);
}

function writeFileEnsuringDir(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

function outputPathForRoute(route) {
  if (route.path === "/404") {
    return path.join(DIST_DIR, "404.html");
  }
  const normalized = normalizePath(route.path);
  if (normalized === "/") {
    return path.join(DIST_DIR, "index.html");
  }
  return path.join(DIST_DIR, normalized.slice(1), "index.html");
}

function buildSitemapXml(routes) {
  const urls = routes
    .filter((route) => route.indexable)
    .map((route) => `  <url>\n    <loc>${escapeHtml(toAbsoluteUrl(route.path))}</loc>\n  </url>`)
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

function buildRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const baseTemplate = fs.readFileSync(TEMPLATE_PATH, "utf8");

  const publicRoutes = [
    homeSeo,
    ...PROJECT_SLUGS.map((slug) => projectSeoBySlug[slug]),
    mathSeo,
    earthSpaceSeo,
  ].filter((route) => route.indexable);

  const allRoutesToRender = [...publicRoutes, notFoundSeo];

  for (const route of allRoutesToRender) {
    const outPath = outputPathForRoute(route);
    const rendered = renderRouteHtml(baseTemplate, route);
    writeFileEnsuringDir(outPath, rendered);
    console.log(`[prerender-seo] ${route.path} -> ${path.relative(ROOT_DIR, outPath)}`);
  }

  const sitemapPath = path.join(DIST_DIR, "sitemap.xml");
  const robotsPath = path.join(DIST_DIR, "robots.txt");

  writeFileEnsuringDir(sitemapPath, buildSitemapXml(publicRoutes));
  writeFileEnsuringDir(robotsPath, buildRobotsTxt());

  console.log(
    `[prerender-seo] Generated ${publicRoutes.length} indexable routes, 404.html, sitemap.xml, and robots.txt (site: ${SITE_URL})`,
  );
}

main();
