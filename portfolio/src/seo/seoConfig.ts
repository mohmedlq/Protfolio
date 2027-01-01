import { normalizePath } from "./constants";
import { earthSpaceSeo } from "./routes/earthSpace";
import { homeSeo } from "./routes/home";
import { mathSeo } from "./routes/math";
import { notFoundSeo } from "./routes/notFound";
import { getProjectSeo, PROJECT_SLUGS, projectSeoBySlug } from "./routes/projects";
import type { RouteSeoConfig } from "./types";

export const ALL_PUBLIC_ROUTES: RouteSeoConfig[] = [
  homeSeo,
  ...PROJECT_SLUGS.map((slug) => projectSeoBySlug[slug]),
  mathSeo,
  earthSpaceSeo,
].filter((route) => route.indexable);

export const NOT_FOUND_ROUTE: RouteSeoConfig = notFoundSeo;

export function getRouteSeo(pathname: string): RouteSeoConfig {
  const path = normalizePath(pathname);

  if (path === "/") {
    return homeSeo;
  }

  if (path === "/math") {
    return mathSeo;
  }

  if (path === "/earth-space") {
    return earthSpaceSeo;
  }

  if (path.startsWith("/projects/")) {
    const slug = path.slice("/projects/".length).split("/")[0];
    return getProjectSeo(slug);
  }

  return notFoundSeo;
}
