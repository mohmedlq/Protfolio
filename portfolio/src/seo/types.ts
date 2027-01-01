export interface RouteSeoConfig {
  title: string;
  description: string;
  path: string;
  image: string; // path like "/og/home.png" or absolute URL
  imageAlt?: string;
  indexable: boolean;
  robots?: string; // defaults to "index, follow" if indexable else "noindex, nofollow"
  ogType?: "website" | "article" | "profile";
  locale?: string; // e.g. "en_US" or "ar_SA"
  siteName?: string;
  lang?: "en" | "ar";
  dir?: "ltr" | "rtl";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}
