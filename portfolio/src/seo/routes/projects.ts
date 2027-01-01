import type { RouteSeoConfig } from "../types";

export const PROJECT_SLUGS = ["mowathib", "nashat", "dvld", "ai-api"] as const;

export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

const AUTHOR_SCHEMA = {
  "@type": "Person",
  name: "Mohamed Ebrahim Adam",
  url: "https://github.com/mohmedlq",
  sameAs: [
    "https://github.com/mohmedlq",
    "https://www.linkedin.com/in/mohamed-ibrahim-issa-86b960372",
  ],
};

const SITE_NAME = "Mohamed Ebrahim Adam";

export const projectSeoBySlug: Record<string, RouteSeoConfig> = {
  mowathib: {
    title: "Mowathib — School Attendance Management System | Mohamed Ebrahim Adam",
    description:
      "Case study for Mowathib, a full-stack school attendance management system built with ASP.NET Core, C#, Entity Framework Core, PostgreSQL, React, TypeScript, and TanStack Query.",
    path: "/projects/mowathib",
    image: "/og/projects-mowathib.png",
    imageAlt:
      "Mowathib school attendance management system case study graphic in dark olive-charcoal, sage olive, and muted bronze",
    indexable: true,
    robots: "index, follow",
    ogType: "article",
    locale: "en_US",
    siteName: SITE_NAME,
    lang: "en",
    dir: "ltr",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Mowathib",
      alternateName: "School Attendance Management System",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      description:
        "A school attendance system for daily records, student enrollments, role-based access, attendance history, and reports.",
      author: AUTHOR_SCHEMA,
      creator: AUTHOR_SCHEMA,
      keywords: [
        "ASP.NET Core",
        "C#",
        "Entity Framework Core",
        "PostgreSQL",
        "React",
        "TypeScript",
        "TanStack Query",
        "School Attendance System",
      ],
      featureList: [
        "Daily attendance recording by class and date",
        "Student enrollment and attendance history tracking",
        "Role-based access control for school staff",
        "Attendance reporting and analytics",
      ],
      award:
        "Certificate of Appreciation from Prince Abdulmajeed bin Abdulaziz High School",
    },
  },
  nashat: {
    title: "Nashat — School Activities & Reporting System | Mohamed Ebrahim Adam",
    description:
      "Case study for Nashat, an Arabic-first web platform for planning school activities, preparing morning broadcasts and reports with AI assistance, and exporting print-ready PDFs.",
    path: "/projects/nashat",
    image: "/og/projects-nashat.png",
    imageAlt:
      "Nashat school activities and reporting system case study graphic in dark olive-charcoal, sage olive, and muted bronze",
    indexable: true,
    robots: "index, follow",
    ogType: "article",
    locale: "en_US",
    siteName: SITE_NAME,
    lang: "en",
    dir: "ltr",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Nashat",
      alternateName: "School Activities and Reporting System",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      url: "https://nashat-seven.vercel.app/",
      description:
        "A web app for planning school activities, preparing broadcasts and reports with AI assistance, and exporting print-ready PDFs.",
      author: AUTHOR_SCHEMA,
      creator: AUTHOR_SCHEMA,
      inLanguage: "ar",
      keywords: [
        "ASP.NET Core",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "REST API",
        "AI Integration",
        "PDF Generation",
      ],
      featureList: [
        "Activity planning workspace",
        "Morning broadcast library organized by school level",
        "AI-assisted drafting for broadcasts and reports",
        "Print-ready PDF report export",
      ],
    },
  },
  dvld: {
    title: "DVLD System — Driving & Vehicle Licensing System | Mohamed Ebrahim Adam",
    description:
      "Case study for DVLD, a C# and SQL Server 3-tier desktop application for managing driver applications, tests, license issuance, renewals, replacements, and detention workflows.",
    path: "/projects/dvld",
    image: "/og/projects-dvld.png",
    imageAlt:
      "DVLD driving and vehicle licensing system case study graphic in dark olive-charcoal, sage olive, and muted bronze",
    indexable: true,
    robots: "index, follow",
    ogType: "article",
    locale: "en_US",
    siteName: SITE_NAME,
    lang: "en",
    dir: "ltr",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: "DVLD System",
      alternateName: "Driving and Vehicle Licensing System",
      programmingLanguage: ["C#", "SQL"],
      runtimePlatform: ".NET Windows Forms",
      codeRepository:
        "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
      description:
        "A C# desktop application for managing driver applications, tests, license issuance, renewals, and related services using a 3-tier architecture and SQL Server.",
      author: AUTHOR_SCHEMA,
      creator: AUTHOR_SCHEMA,
      keywords: [
        "C#",
        ".NET",
        "Windows Forms",
        "SQL Server",
        "ADO.NET",
        "3-Tier Architecture",
        "OOP",
      ],
    },
  },
  "ai-api": {
    title: "AI API — Multi-Provider AI Integration API | Mohamed Ebrahim Adam",
    description:
      "Case study for AI API, an ASP.NET Core Web API providing a unified interface for Google Gemini, Groq, and Cloudflare with JSON schema-guided responses and configurable generation settings.",
    path: "/projects/ai-api",
    image: "/og/projects-ai-api.png",
    imageAlt:
      "AI API multi-provider integration backend graphic in dark olive-charcoal, sage olive, and muted bronze",
    indexable: true,
    robots: "index, follow",
    ogType: "article",
    locale: "en_US",
    siteName: SITE_NAME,
    lang: "en",
    dir: "ltr",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: "AI API",
      alternateName: "Multi-Provider AI Integration API",
      programmingLanguage: ["C#"],
      runtimePlatform: "ASP.NET Core Web API",
      codeRepository: "https://github.com/mohmedlq/Ai_Generation_API",
      description:
        "A unified ASP.NET Core Web API for sending prompts to multiple AI providers (Google Gemini, Groq, and Cloudflare) with configurable JSON schema, temperature, and token limits.",
      author: AUTHOR_SCHEMA,
      creator: AUTHOR_SCHEMA,
      keywords: [
        "ASP.NET Core Web API",
        "C#",
        "Google Gemini",
        "Groq",
        "Cloudflare",
        "JSON Schema",
        "AI Integration",
      ],
    },
  },
};

export function getProjectSeo(slug?: string): RouteSeoConfig {
  if (slug && slug in projectSeoBySlug) {
    return projectSeoBySlug[slug];
  }

  return {
    title: "Project Not Found | Mohamed Ebrahim Adam",
    description:
      "The requested project case study could not be found on Mohamed Ebrahim Adam's portfolio.",
    path: slug ? `/projects/${slug}` : "/projects",
    image: "/og/home.png",
    imageAlt: "Mohamed Ebrahim Adam portfolio",
    indexable: false,
    robots: "noindex, nofollow",
    ogType: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    lang: "en",
    dir: "ltr",
  };
}
