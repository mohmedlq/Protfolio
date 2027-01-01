import type { RouteSeoConfig } from "../types";

export const homeSeo: RouteSeoConfig = {
  title: "Mohamed Ebrahim Adam | Full-Stack Developer",
  description:
    "Full-stack developer focused on ASP.NET Core, C#, React, and TypeScript. Explore real-world software including Mowathib, Nashat, DVLD, and AI API.",
  path: "/",
  image: "/og/home.png",
  imageAlt:
    "Mohamed Ebrahim Adam — Full-Stack Developer specializing in ASP.NET Core, C#, React, and TypeScript",
  indexable: true,
  robots: "index, follow",
  ogType: "website",
  locale: "en_US",
  siteName: "Mohamed Ebrahim Adam",
  lang: "en",
  dir: "ltr",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Mohamed Ebrahim Adam",
      alternateName: "محمد إبراهيم آدم",
      jobTitle: "Full-Stack Developer",
      description:
        "Full-stack developer focused on ASP.NET Core, C#, Entity Framework Core, PostgreSQL, SQL Server, React, and TypeScript.",
      email: "mailto:mohmedissa365@gmail.com",
      sameAs: [
        "https://github.com/mohmedlq",
        "https://www.linkedin.com/in/mohamed-ibrahim-issa-86b960372",
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "SA",
      },
      knowsAbout: [
        "ASP.NET Core",
        "C#",
        "Entity Framework Core",
        "ADO.NET",
        "REST APIs",
        "React",
        "TypeScript",
        "PostgreSQL",
        "SQL Server",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Mohamed Ebrahim Adam",
      alternateName: "محمد إبراهيم آدم",
      inLanguage: ["en", "ar"],
      author: {
        "@type": "Person",
        name: "Mohamed Ebrahim Adam",
      },
    },
  ],
};
