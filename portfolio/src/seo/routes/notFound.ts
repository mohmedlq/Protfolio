import type { RouteSeoConfig } from "../types";

export const notFoundSeo: RouteSeoConfig = {
  title: "404 — Page Not Found | Mohamed Ebrahim Adam",
  description:
    "The page you requested does not exist. Return to the homepage or browse the featured engineering case studies.",
  path: "/404",
  image: "/og/home.png",
  imageAlt: "Mohamed Ebrahim Adam — Full-Stack Developer portfolio preview",
  indexable: false,
  robots: "noindex, nofollow",
  ogType: "website",
  locale: "en_US",
  siteName: "Mohamed Ebrahim Adam",
};
