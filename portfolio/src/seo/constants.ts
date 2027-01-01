/**
 * Canonical site origin used for canonical URLs, Open Graph URLs/images,
 * sitemap.xml, and robots.txt.
 *
 * Set `VITE_SITE_URL` in your deployment environment (e.g. Vercel/Netlify/CI)
 * to override the fallback placeholder domain below.
 */
const DEFAULT_SITE_URL = "https://mohamed-adam.dev";

function resolveSiteUrl(): string {
  const fromVite =
    typeof import.meta !== "undefined" && import.meta.env
      ? import.meta.env.VITE_SITE_URL
      : undefined;

  const fromNode = (
    globalThis as {
      process?: { env?: Record<string, string | undefined> };
    }
  ).process?.env?.VITE_SITE_URL;

  const raw = (fromVite || fromNode || DEFAULT_SITE_URL).trim();
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Mohamed Ebrahim Adam";
export const DEFAULT_LOCALE = "en_US";
export const DEFAULT_OG_IMAGE = "/og/home.png";
export const DEFAULT_TWITTER_CARD = "summary_large_image";

export function normalizePath(path: string): string {
  const clean = (path || "/").split(/[?#]/)[0].trim();
  if (!clean || clean === "/") {
    return "/";
  }
  const withLeadingSlash = clean.startsWith("/") ? clean : `/${clean}`;
  return withLeadingSlash.replace(/\/+$/, "") || "/";
}

export function toAbsoluteUrl(pathOrUrl: string, baseUrl: string = SITE_URL): string {
  const trimmed = (pathOrUrl || "").trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const normalizedBase = baseUrl.replace(/\/+$/, "");
  const normalizedPath = normalizePath(trimmed);
  return normalizedPath === "/" ? `${normalizedBase}/` : `${normalizedBase}${normalizedPath}`;
}
