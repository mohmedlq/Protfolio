import { useEffect } from "react";
import {
  DEFAULT_LOCALE,
  DEFAULT_OG_IMAGE,
  DEFAULT_TWITTER_CARD,
  SITE_NAME,
  toAbsoluteUrl,
} from "./constants";
import type { RouteSeoConfig } from "./types";

const MANAGED_ATTR = "data-seo-managed";
const JSON_LD_ATTR = "data-seo-jsonld";

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string | undefined,
): void {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));

  if (!content) {
    existing.forEach((node) => node.remove());
    return;
  }

  let target = existing[0];
  if (!target) {
    target = document.createElement("meta");
    target.setAttribute(attribute, key);
    document.head.appendChild(target);
  }

  target.setAttribute("content", content);
  target.setAttribute(MANAGED_ATTR, "true");

  // Ensure no duplicate tags remain in <head>.
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function upsertCanonical(href: string): void {
  const existing = Array.from(
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  );

  let target = existing[0];
  if (!target) {
    target = document.createElement("link");
    target.setAttribute("rel", "canonical");
    document.head.appendChild(target);
  }

  target.setAttribute("href", href);
  target.setAttribute(MANAGED_ATTR, "true");

  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function upsertJsonLd(serializedJsonLd: string | undefined): void {
  const existing = Array.from(
    document.head.querySelectorAll<HTMLScriptElement>(
      `script[type="application/ld+json"][${JSON_LD_ATTR}]`,
    ),
  );

  if (!serializedJsonLd) {
    existing.forEach((node) => node.remove());
    return;
  }

  let target = existing[0];
  if (!target) {
    target = document.createElement("script");
    target.setAttribute("type", "application/ld+json");
    target.setAttribute(JSON_LD_ATTR, "true");
    document.head.appendChild(target);
  }

  target.textContent = serializedJsonLd;
  target.setAttribute(MANAGED_ATTR, "true");

  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

export function useSeo(config: RouteSeoConfig): void {
  const jsonLdSerialized = config.jsonLd ? JSON.stringify(config.jsonLd) : undefined;

  useEffect(() => {
    const canonicalUrl = toAbsoluteUrl(config.path);
    const ogImageUrl = toAbsoluteUrl(config.image || DEFAULT_OG_IMAGE);
    const robotsValue =
      config.robots ?? (config.indexable ? "index, follow" : "noindex, nofollow");
    const ogType = config.ogType ?? "website";
    const locale = config.locale ?? DEFAULT_LOCALE;
    const siteName = config.siteName ?? SITE_NAME;

    document.title = config.title;

    if (config.lang) {
      document.documentElement.lang = config.lang;
    }
    if (config.dir) {
      document.documentElement.dir = config.dir;
    }

    upsertMeta("name", "description", config.description);
    upsertMeta("name", "robots", robotsValue);
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta("property", "og:title", config.title);
    upsertMeta("property", "og:description", config.description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", ogImageUrl);
    upsertMeta("property", "og:image:alt", config.imageAlt);
    upsertMeta("property", "og:locale", locale);
    upsertMeta("property", "og:site_name", siteName);

    // Twitter / X
    upsertMeta("name", "twitter:card", DEFAULT_TWITTER_CARD);
    upsertMeta("name", "twitter:title", config.title);
    upsertMeta("name", "twitter:description", config.description);
    upsertMeta("name", "twitter:image", ogImageUrl);
    upsertMeta("name", "twitter:image:alt", config.imageAlt);

    // Structured data
    upsertJsonLd(jsonLdSerialized);
  }, [
    config.title,
    config.description,
    config.path,
    config.image,
    config.imageAlt,
    config.indexable,
    config.robots,
    config.ogType,
    config.locale,
    config.siteName,
    config.lang,
    config.dir,
    jsonLdSerialized,
  ]);
}
