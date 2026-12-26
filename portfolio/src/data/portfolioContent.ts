import type { Language } from "../context/PreferencesContext";

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type ProjectArchitectureLayer = {
  layer: string;
  components: string[];
  responsibility: string;
};

export type ProjectDecision = {
  choice: string;
  rationale: string;
};

export type ProjectChallenge = {
  title: string;
  detail: string;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  featured: boolean;
  status: string;
  role: string;
  contributionScope: string;
  oneLine: string;
  summary: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  gallery?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  diagramKey?: "mowathib" | "nashat" | "training-center" | "dvld";
  caseStudy: {
    problem: string[];
    solution: string[];
    architectureIntro: string;
    architectureLayers: ProjectArchitectureLayer[];
    decisions: ProjectDecision[];
    challenges: ProjectChallenge[];
    results: string[];
    honestyNote?: string;
    traction?: {
      metrics: { value: string; label: string; detail: string }[];
      proofImages: {
        src: string;
        alt: string;
        caption: string;
        link?: { label: string; url: string };
      }[];
    };
  };
};

export type AdditionalWorkItem = {
  name: string;
  category: string;
  status: string;
  summary: string;
  tech: string[];
};

export type SkillCategory = {
  index: string;
  title: string;
  summary: string;
  items: string[];
};

export type EngineeringPrinciple = {
  title: string;
  detail: string;
};

export type PortfolioCopy = {
  metaTitle: string;
  skipToContent: string;
  brandName: string;
  nav: NavItem[];
  controls: {
    openMenu: string;
    closeMenu: string;
    activeLabel: string;
    switchToArabic: string;
    switchToEnglish: string;
    switchToDark: string;
    switchToLight: string;
    quickJump: string;
    quickJumpHint: string;
  };
  palette: {
    placeholder: string;
    noResults: string;
    sectionsGroup: string;
    projectsGroup: string;
    actionsGroup: string;
    toggleTheme: string;
    toggleLanguage: string;
    copyEmail: string;
    emailCopied: string;
    downloadCv: string;
    closeHint: string;
    navigateHint: string;
    selectHint: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightWords: string[];
    bodyPrefix: string;
    bodyStack: string;
    bodySuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaGithub: string;
    cardHeader: string;
    remoteReady: string;
    localTimeLabel: string;
    primaryStackLabel: string;
    primaryStackValue: string;
    focusLabel: string;
    focusValue: string;
    recentLabel: string;
    recentValue: string;
    locationLabel: string;
    locationValue: string;
    shortcutTip: string;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    additionalEyebrow: string;
    additionalTitle: string;
    additionalIntro: string;
    foundationalEyebrow: string;
    roleContributionLabel: string;
    roleLabel: string;
    stackLabel: string;
    readCaseStudy: string;
    caseStudyShort: string;
    liveApp: string;
    github: string;
    sourceCode: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    allTab: string;
    filterAriaLabel: string;
    categories: SkillCategory[];
  };
  about: {
    eyebrow: string;
    headline: string;
    locationNote: string;
    paragraphs: string[];
    principles: EngineeringPrinciple[];
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    sendEmail: string;
    copyEmail: string;
    emailCopied: string;
    copiedAnnouncement: string;
    downloadCv: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    whatsapp: string;
  };
  footer: {
    copyright: string;
    github: string;
    linkedin: string;
    email: string;
    backToTop: string;
  };
  caseStudy: {
    skipToContent: string;
    backToWork: string;
    eyebrowPrefix: string;
    openLiveApp: string;
    viewRepository: string;
    statusLabel: string;
    roleLabel: string;
    technologiesLabel: string;
    onThisPage: string;
    toc: { id: string; label: string }[];
    problemEyebrow: string;
    problemTitle: string;
    solutionEyebrow: string;
    solutionTitle: string;
    myContribution: string;
    architectureEyebrow: string;
    architectureTitle: string;
    decisionsEyebrow: string;
    decisionsTitle: string;
    challengesEyebrow: string;
    challengesTitle: string;
    challengePrefix: string;
    resultsEyebrow: string;
    resultsTitle: string;
    noteLabel: string;
    allProjects: string;
    nextCaseStudy: string;
    notFoundCode: string;
    notFoundTitle: string;
    notFoundBody: string;
    returnToWork: string;
  };
  notFound: {
    code: string;
    title: string;
    body: string;
    goHome: string;
    viewWork: string;
  };
  diagrams: {
    systemFlow: string;
    feedsInto: string;
    mowathibTitle: string;
    mowathibBadge: string;
    mowathibCaption: string;
    nashatTitle: string;
    trainingTitle: string;
    dvldTitle: string;
  };
  projects: Project[];
  additionalWork: AdditionalWorkItem[];
};

export const CONTACTS = {
  name: "Mohamed Ebrahim Adam",
  nameAr: "محمد إبراهيم آدم",
  email: "mohmedissa365@gmail.com",
  github: "https://github.com/mohmedlq",
  githubHandle: "github.com/mohmedlq",
  linkedin: "https://www.linkedin.com/in/mohamed-ibrahim-issa-86b960372",
  linkedinLabel: "linkedin.com/in/mohamed-ibrahim-issa",
  whatsapp: "https://wa.me/966577117504",
  phone: "+966 57 711 7504",
  phoneHref: "tel:+966577117504",
};

const enContent: PortfolioCopy = {
  metaTitle: "Mohamed Ebrahim Adam | Full-Stack Developer",
  skipToContent: "Skip to main content",
  brandName: "Mohamed Ebrahim Adam",
  nav: [
    { id: "home", label: "Home", href: "/#home" },
    { id: "work", label: "Work", href: "/#work" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "about", label: "About", href: "/#about" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],
  controls: {
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    activeLabel: "Active",
    switchToArabic: "Switch language to Arabic",
    switchToEnglish: "Switch language to English",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    quickJump: "Quick Jump",
    quickJumpHint: "Ctrl K",
  },
  palette: {
    placeholder: "Jump to a section, project, or action...",
    noResults: "No matching command found.",
    sectionsGroup: "Sections",
    projectsGroup: "Case Studies",
    actionsGroup: "Quick Actions",
    toggleTheme: "Toggle Light / Dark Theme",
    toggleLanguage: "Switch to Arabic (العربية)",
    copyEmail: "Copy Email Address",
    emailCopied: "Email Copied!",
    downloadCv: "Download CV (PDF)",
    closeHint: "Esc to close",
    navigateHint: "Arrow keys to navigate",
    selectHint: "Enter to select",
  },
  hero: {
    eyebrow: "Mohamed Ebrahim Adam · Full-Stack Developer",
    headline: "I build practical software that solves real-world problems.",
    highlightWords: ["practical", "software"],
    bodyPrefix: "Full-stack developer focused on ",
    bodyStack: "ASP.NET Core, C#, React, and TypeScript",
    bodySuffix:
      ". I design structured backends, relational databases, and clear web interfaces for operational tools people actually use, from school attendance systems to activity reporting platforms.",
    ctaPrimary: "Explore My Work",
    ctaSecondary: "Get In Touch",
    ctaGithub: "View GitHub",
    cardHeader: "ENGINEERING PROFILE",
    remoteReady: "Remote Ready",
    localTimeLabel: "RIYADH TIME",
    primaryStackLabel: "PRIMARY STACK",
    primaryStackValue: "ASP.NET Core, C#, EF Core, PostgreSQL, React, TypeScript",
    focusLabel: "ENGINEERING FOCUS",
    focusValue:
      "Backend architecture, relational data modeling, REST APIs, and full-stack product delivery.",
    recentLabel: "RECENT PLATFORMS",
    recentValue: "Mowathib (Attendance) & Nashat (School Activities)",
    locationLabel: "LOCATION",
    locationValue: "Saudi Arabia (Available Remote)",
    shortcutTip: "Press Ctrl+K anywhere to jump quickly or switch theme.",
  },
  work: {
    eyebrow: "01 / SELECTED WORK",
    title: "Featured Systems & Products",
    intro:
      "Real operational tools and backend systems built around concrete workflows, clear data models, and maintainable architecture.",
    additionalEyebrow: "BACKEND & DESKTOP SYSTEMS",
    additionalTitle: "Additional Completed Projects",
    additionalIntro:
      "Completed open-source systems focused on layered architecture, relational databases, and strict domain rules.",
    foundationalEyebrow: "FOUNDATIONAL ENGINEERING",
    roleContributionLabel: "ROLE & CONTRIBUTION",
    roleLabel: "Role",
    stackLabel: "TECHNOLOGY STACK",
    readCaseStudy: "Read Case Study",
    caseStudyShort: "Case Study",
    liveApp: "Live Application",
    github: "GitHub",
    sourceCode: "Source Code",
  },
  skills: {
    eyebrow: "02 / TECHNICAL CAPABILITIES",
    title: "Tools & Engineering Stack",
    intro:
      "My work centers on backend architecture with C# and ASP.NET Core, relational data design in PostgreSQL and SQL Server, and type-safe React frontends.",
    allTab: "All",
    filterAriaLabel: "Filter technical capabilities",
    categories: [
      {
        index: "01",
        title: "Backend",
        summary:
          "Designing APIs, business logic, authentication, and maintainable server architectures.",
        items: [
          "C#",
          "ASP.NET Core",
          "Entity Framework Core",
          "ADO.NET",
          "REST APIs",
          "Dependency Injection",
          "Clean & 3-Tier Architecture",
        ],
      },
      {
        index: "02",
        title: "Frontend",
        summary:
          "Building responsive, type-safe interfaces connected cleanly to backend services.",
        items: [
          "React",
          "TypeScript",
          "JavaScript",
          "TanStack Query",
          "Tailwind CSS",
          "HTML5 & CSS3",
        ],
      },
      {
        index: "03",
        title: "Databases",
        summary:
          "Relational schema modeling, query optimization, and reliable data integrity.",
        items: [
          "PostgreSQL",
          "SQL Server",
          "SQL (T-SQL)",
          "Relational Design",
          "Stored Procedures & Triggers",
          "Query Optimization",
        ],
      },
      {
        index: "04",
        title: "Engineering",
        summary:
          "Foundational software design practices for readable, long-lived codebases.",
        items: [
          "Object-Oriented Programming",
          "SOLID Principles",
          "Database Design",
          "Software Architecture",
          "API Design",
          "Data Structures & Algorithms",
        ],
      },
    ],
  },
  about: {
    eyebrow: "03 / ABOUT",
    headline: "I care about how software holds up once real people rely on it.",
    locationNote: "BASED IN SAUDI ARABIA · AVAILABLE FOR REMOTE ROLES",
    paragraphs: [
      "I am Mohamed Ebrahim Adam, a full-stack developer with a strong foundation in backend engineering. My core background is in C#, ASP.NET Core, Entity Framework Core, SQL Server, and PostgreSQL, where I focus on designing clean APIs, sound relational schemas, and clear domain boundaries.",
      "Over time, I expanded into React, TypeScript, and TanStack Query so I can carry a product from database schema all the way to the screen a user interacts with every day. Working across both sides makes API contracts tighter and avoids unnecessary handoff friction.",
      "Most of my recent work has focused on practical administrative software, including school attendance tracking in Mowathib and school activity reporting in Nashat. I enjoy taking messy manual processes, modeling the underlying rules accurately, and turning them into dependable tools.",
    ],
    principles: [
      {
        title: "Model the real workflow first",
        detail:
          "Good software starts by understanding the actual people, constraints, and edge cases before choosing tables or endpoints.",
      },
      {
        title: "Keep architecture legible",
        detail:
          "Clear boundaries between UI, API contracts, domain logic, and persistence make systems easier to debug and extend months later.",
      },
      {
        title: "Prefer dependable simplicity",
        detail:
          "Choose proven tools, explicit types, and well-indexed relational queries over unnecessary abstraction.",
      },
    ],
  },
  contact: {
    eyebrow: "04 / CONTACT",
    title: "Let's discuss a role, project, or technical problem.",
    intro:
      "If you are hiring for a backend or full-stack role, or want to talk through one of the systems above, email is the fastest way to reach me.",
    sendEmail: "Send an Email",
    copyEmail: "Copy Email",
    emailCopied: "Email Copied",
    copiedAnnouncement: "Email address copied to clipboard.",
    downloadCv: "Download CV",
    emailLabel: "EMAIL",
    githubLabel: "GITHUB",
    linkedinLabel: "LINKEDIN",
    phoneLabel: "PHONE / WHATSAPP",
    locationLabel: "LOCATION",
    locationValue: "Saudi Arabia (Available Remote)",
    whatsapp: "WhatsApp",
  },
  footer: {
    copyright: "Mohamed Ebrahim Adam. Built with React, TypeScript, and Motion.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    backToTop: "Back to top",
  },
  caseStudy: {
    skipToContent: "Skip to case study content",
    backToWork: "Back to Selected Work",
    eyebrowPrefix: "CASE STUDY",
    openLiveApp: "Open Live App",
    viewRepository: "View Repository",
    statusLabel: "STATUS",
    roleLabel: "ROLE",
    technologiesLabel: "PRIMARY TECHNOLOGIES",
    onThisPage: "ON THIS PAGE",
    toc: [
      { id: "problem", label: "01. The Problem" },
      { id: "solution", label: "02. The Solution" },
      { id: "architecture", label: "03. Architecture" },
      { id: "decisions", label: "04. Technical Decisions" },
      { id: "challenges", label: "05. Engineering Challenges" },
      { id: "results", label: "06. Scope & Outcomes" },
    ],
    problemEyebrow: "01 / THE PROBLEM",
    problemTitle: "Operational Context",
    solutionEyebrow: "02 / THE SOLUTION",
    solutionTitle: "What Was Built",
    myContribution: "MY CONTRIBUTION",
    architectureEyebrow: "03 / ARCHITECTURE",
    architectureTitle: "System Structure",
    decisionsEyebrow: "04 / TECHNICAL DECISIONS",
    decisionsTitle: "Key Technology Choices",
    challengesEyebrow: "05 / ENGINEERING CHALLENGES",
    challengesTitle: "Problems Solved in Implementation",
    challengePrefix: "CHALLENGE",
    resultsEyebrow: "06 / SCOPE & OUTCOMES",
    resultsTitle: "Verified Outcomes",
    noteLabel: "NOTE:",
    allProjects: "All Projects",
    nextCaseStudy: "NEXT CASE STUDY",
    notFoundCode: "404",
    notFoundTitle: "Project case study not found.",
    notFoundBody:
      "The project link you followed does not match any case study in this portfolio.",
    returnToWork: "Return to Selected Work",
  },
  notFound: {
    code: "ERROR 404",
    title: "Page not found.",
    body: "The page you requested does not exist. You can return to the homepage or browse the featured engineering case studies.",
    goHome: "Go to Homepage",
    viewWork: "View Selected Work",
  },
  diagrams: {
    systemFlow: "SYSTEM FLOW",
    feedsInto: "feeds into",
    mowathibTitle: "SYSTEM SCHEMATIC / MOWATHIB",
    mowathibBadge: "4-LAYER ARCHITECTURE",
    mowathibCaption: "Architecture schematic (private school deployment)",
    nashatTitle: "NASHAT WORKFLOW PIPELINE",
    trainingTitle: "TRAINING CENTER 3-TIER ARCHITECTURE",
    dvldTitle: "DVLD 3-TIER DESKTOP ARCHITECTURE",
  },
  projects: [
    {
      slug: "mowathib",
      index: "01",
      name: "Mowathib",
      subtitle: "School Attendance Management Platform",
      category: "Full-Stack Web Platform",
      featured: true,
      status: "Active Product",
      role: "Full-Stack Developer",
      contributionScope:
        "Backend architecture, relational database modeling and query optimization, role-based access control, and React frontend workflows.",
      oneLine:
        "Operational school attendance platform covering daily tracking, enrollments, role-based access, history, and reporting.",
      summary:
        "Built around real school administrative workflows rather than a generic CRUD demo. Mowathib organizes student enrollments, daily attendance recording, role-scoped permissions, longitudinal attendance history, and structured reports on top of an optimized ASP.NET Core and PostgreSQL backend.",
      tech: [
        "ASP.NET Core",
        "C#",
        "Entity Framework Core",
        "PostgreSQL",
        "React",
        "TypeScript",
        "TanStack Query",
      ],
      image: "/Images/mowathib-landing.jpg",
      imageAlt: "Mowathib landing page with live interactive attendance preview",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/mowathib-landing.jpg",
          alt: "Mowathib landing page showcasing real-time school attendance management",
          caption: "Landing Page",
        },
        {
          src: "/Images/mowathib-dashboard.png",
          alt: "Mowathib live monitoring dashboard with class pulse heatmap and daily attendance rate",
          caption: "Live Monitoring Dashboard",
        },
        {
          src: "/Images/mowathib-reports.jpg",
          alt: "Mowathib reports and analytics center with weekly discipline trends and absence breakdowns",
          caption: "Reports & Analytics Center",
        },
        {
          src: "/Images/mowathib-years.png",
          alt: "Mowathib academic years and 18-week schedule management view",
          caption: "Academic Years & Weeks",
        },
      ],
      diagramKey: "mowathib",
      caseStudy: {
        problem: [
          "Schools track daily attendance across multiple grades, classes, and academic periods, yet many still rely on disconnected spreadsheets or paper sheets. That makes it slow to audit attendance history, verify student enrollment status, or prepare timely reports for administration.",
          "Any reliable platform for this workflow has to enforce strict boundaries between user roles while keeping daily attendance entry fast and dependable.",
        ],
        solution: [
          "Mowathib centralizes student records, class enrollments, and daily attendance sessions into one web application. Staff log in with role-appropriate permissions, record or review attendance by class and date, and consult attendance history without manual reconciliation.",
          "On the frontend, React with TypeScript and TanStack Query manages server state, caching, and predictable data synchronization so staff can move between classes and reports smoothly.",
        ],
        architectureIntro:
          "The system is structured as a decoupled client-server architecture with clear separation between presentation, API contracts, domain logic, and relational persistence.",
        architectureLayers: [
          {
            layer: "Client Application",
            components: ["React", "TypeScript", "TanStack Query"],
            responsibility:
              "Role-aware views for attendance entry, student and enrollment management, history lookup, and server-state caching.",
          },
          {
            layer: "API & Access Layer",
            components: [
              "ASP.NET Core",
              "Role-Based Access Control",
              "REST Endpoints",
            ],
            responsibility:
              "Request validation, authentication, role-scoped authorization policies, and structured response contracts.",
          },
          {
            layer: "Domain & Data Access",
            components: ["C#", "Entity Framework Core", "Query Optimization"],
            responsibility:
              "Enrollment and attendance business rules, targeted projections, and efficient relational queries.",
          },
          {
            layer: "Database",
            components: ["PostgreSQL", "Relational Schema", "Indexing"],
            responsibility:
              "Normalized storage for students, enrollments, attendance records, and historical reporting queries.",
          },
        ],
        decisions: [
          {
            choice: "ASP.NET Core and C# for the backend",
            rationale:
              "Strong static typing, mature dependency injection, and built-in authorization primitives make role-based workflows explicit and easier to maintain.",
          },
          {
            choice: "PostgreSQL with Entity Framework Core",
            rationale:
              "Attendance and enrollment data are inherently relational. PostgreSQL provides strong relational integrity and indexing support, while EF Core enables maintainable, strongly typed data access.",
          },
          {
            choice: "React, TypeScript, and TanStack Query on the frontend",
            rationale:
              "Separating server state from local UI state reduces stale data bugs across attendance views and keeps data fetching declarative.",
          },
        ],
        challenges: [
          {
            title: "Modeling enrollment history alongside daily attendance",
            detail:
              "Students can move classes or change enrollment status across terms. Keeping attendance tied to clean enrollment relationships ensures historical reports remain accurate without corrupting past records.",
          },
          {
            title: "Backend query performance for attendance history and reporting",
            detail:
              "Attendance tables grow continuously over an academic year. Structuring queries with explicit projections and appropriate database access patterns avoids unnecessary data loading during reporting.",
          },
          {
            title: "Enforcing role boundaries consistently",
            detail:
              "Different school staff need different levels of visibility and write access. Authorization rules are enforced at the API layer rather than relying only on hidden UI controls.",
          },
        ],
        results: [
          "Unified student management, enrollment tracking, attendance recording, history review, and reporting into a single structured platform.",
          "Established a maintainable full-stack codebase with strict TypeScript contracts on the client and layered ASP.NET Core services backed by PostgreSQL.",
          "Officially recognized with a Certificate of Appreciation from Prince Abdulmajeed bin Abdulaziz High School, signed by Principal Musaed bin Mubasher Al-Shehri and stamped with the school's official seal.",
        ],
        traction: {
          metrics: [
            { value: "1448H", label: "Official Recognition", detail: "Certificate of Appreciation" },
            { value: "Verified", label: "Principal & Seal", detail: "Prince Abdulmajeed High School" },
          ],
          proofImages: [
            {
              src: "/Images/mowathib-certificate.jpg",
              alt: "Official Certificate of Appreciation for developing Mowathib, signed by the school principal and stamped with the school seal",
              caption: "Official Certificate of Appreciation (Prince Abdulmajeed bin Abdulaziz High School, signed & sealed)",
            },
          ],
        },
        honestyNote:
          "Mowathib is an active private platform. Live deployment URLs and source repository links are kept private.",
      },
    },
    {
      slug: "nashat",
      index: "02",
      name: "Nashat",
      subtitle: "School Activities and Reporting Platform",
      category: "Full-Stack Web Platform",
      featured: true,
      status: "Live Web Platform",
      role: "Full-Stack Developer",
      contributionScope:
        "End-to-end full-stack implementation including REST API design, AI-assisted content drafting workflows, PDF output preparation, and React frontend.",
      oneLine:
        "Web platform that helps schools plan activities, draft morning broadcasts and reports with AI assistance, and export print-ready PDFs.",
      summary:
        "Created to remove repetitive manual formatting in school activity administration. Nashat brings activity planning, broadcast libraries, AI-assisted drafting, and print-ready PDF report generation into a single Arabic-first web workflow.",
      tech: [
        "ASP.NET Core",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "REST API",
        "AI Integration",
        "PDF Generation",
      ],
      liveUrl: "https://nashat-seven.vercel.app/",
      image: "/Images/nashat-landing.png",
      imageAlt:
        "Nashat web application landing interface for school activity content and report generation",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/nashat-landing.png",
          alt: "Nashat landing page for school activity content, broadcasts, and reports",
          caption: "Landing Page",
        },
        {
          src: "/Images/nashat-assistant.png",
          alt: "Nashat AI-assisted content workspace with quick templates for reports and morning broadcasts",
          caption: "AI Content Workspace",
        },
        {
          src: "/Images/nashat-reports.jpg",
          alt: "Nashat school activity reports library with filterable national and school templates",
          caption: "Reports Library",
        },
        {
          src: "/Images/nashat-broadcasts.jpg",
          alt: "Nashat morning broadcasts library organized by grade level",
          caption: "Broadcasts Library",
        },
      ],
      diagramKey: "nashat",
      caseStudy: {
        problem: [
          "School activity coordinators spend hours every week drafting recurring morning broadcasts, documenting school events, and manually formatting reports for printing and submission.",
          "The work is repetitive and fragmented across word processors, templates, and chat tools, making it hard to keep a consistent structure.",
        ],
        solution: [
          "Nashat consolidates school activity planning, a library of morning broadcasts, report generation, and an AI-assisted content helper into one dedicated platform.",
          "Users can generate structured drafts, edit the text to match their school's exact context, and produce clean, print-ready PDF documents directly from the same workspace.",
        ],
        architectureIntro:
          "Nashat connects a responsive React and TypeScript web client to an ASP.NET Core REST API that coordinates content generation, activity templates, and document preparation.",
        architectureLayers: [
          {
            layer: "Web Workspace",
            components: ["React", "TypeScript", "Tailwind CSS"],
            responsibility:
              "Arabic RTL interface for browsing broadcast libraries, editing generated drafts, and previewing print-ready layouts.",
          },
          {
            layer: "Application API",
            components: ["ASP.NET Core", "REST API"],
            responsibility:
              "Handles activity content requests, validation, prompt structuring, and business logic for report workflows.",
          },
          {
            layer: "AI & Document Pipeline",
            components: ["AI Content Integration", "PDF Generation"],
            responsibility:
              "Assists staff in drafting school activities and reports, then formats the finalized content into printable PDF documents.",
          },
        ],
        decisions: [
          {
            choice: "Dedicated workflow UI instead of a generic chat box",
            rationale:
              "School coordinators need predictable outputs (reports, broadcasts, activity outlines). Structured inputs and editable templates produce far more usable results than open-ended chat.",
          },
          {
            choice: "ASP.NET Core REST API paired with React and TypeScript",
            rationale:
              "Keeps AI integration logic and validation cleanly encapsulated on the server while giving the browser a responsive editing and preview experience.",
          },
          {
            choice: "Built-in print-ready PDF output",
            rationale:
              "School documentation is routinely printed or archived officially. Treating PDF export as a first-class step removes the need to copy text back into external editors.",
          },
        ],
        challenges: [
          {
            title: "Keeping AI-assisted drafts structured and editable",
            detail:
              "Raw generated text rarely fits official school formats without cleanup. Structuring prompts around clear sections and allowing immediate inline editing keeps the user in full control of the final document.",
          },
          {
            title: "RTL typography and print layout consistency",
            detail:
              "Arabic school reports require reliable right-to-left alignment and clean pagination when exported to PDF so printed output matches what the coordinator reviewed on screen.",
          },
        ],
        results: [
          "Deployed live at nashat-seven.vercel.app for school activity content and report workflows.",
          "Reached 4,500+ total users, including 3,009 visitors and 11,191 page views in the first month alone (1.3K visitors to /generator, 1.2K to /, and 1K to /reports).",
          "Shared organically on X by @HsM0help (educational account for teachers), earning 11.3K views, 155 likes, 61 bookmarks, and 29 reposts.",
        ],
        traction: {
          metrics: [
            { value: "4,500+", label: "Total Users", detail: "3,009 in the first month" },
            { value: "11,191", label: "Page Views", detail: "First month (Vercel Analytics)" },
            { value: "11.3K", label: "X Post Views", detail: "Organic share by @HsM0help" },
            { value: "155 / 61", label: "Likes / Bookmarks", detail: "29 reposts on X" },
          ],
          proofImages: [
            {
              src: "/Images/nashat-analytics.jpg",
              alt: "Vercel Analytics showing 3,009 visitors and 11,191 page views in 30 days for nashat-seven.vercel.app",
              caption: "Vercel Analytics (30-day period: 3,009 visitors, 11,191 page views)",
            },
            {
              src: "/Images/nashat-x-proof.png",
              alt: "X post by @HsM0help sharing Nashat with 11.3K views, 155 likes, 61 bookmarks, and 29 reposts",
              caption: "Organic share on X by @HsM0help (155 likes, 61 bookmarks, 11.3K views)",
              link: {
                label: "View post on X",
                url: "https://x.com/HsM0help/status/2110658711861481637",
              },
            },
          ],
        },
        honestyNote:
          "The application is deployed publicly, while the source repository remains private.",
      },
    },
    {
      slug: "training-center",
      index: "03",
      name: "Training Center Backend",
      subtitle: "Course and Enrollment Management API",
      category: "Backend API System",
      featured: false,
      status: "Completed Backend",
      role: "Backend Developer",
      contributionScope:
        "Designed and implemented the complete REST API, 3-Tier Architecture, Entity Framework Core data layer, and SQL Server schema.",
      oneLine:
        "Structured ASP.NET Core REST API for managing training center students, instructors, courses, and enrollments.",
      summary:
        "A backend management system built to demonstrate clean separation of concerns using 3-Tier Architecture and SOLID principles. Exposes documented Swagger REST endpoints for course lifecycles, instructor assignments, student records, and enrollment operations.",
      tech: [
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "SQL Server",
        "REST API",
        "3-Tier Architecture",
        "SOLID",
      ],
      githubUrl: "https://github.com/mohmedlq/TrainingCenter-Backend",
      image: "/Images/training.png",
      imageAlt:
        "Swagger UI documentation showing Courses and Enrollments REST API endpoints for Training Center Backend",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "training-center",
      caseStudy: {
        problem: [
          "Training centers coordinate interlocking entities: students, instructors, courses, and enrollments. Without a well-structured backend contract, business rules leak into controllers or client code and become difficult to extend.",
        ],
        solution: [
          "Built a dedicated ASP.NET Core REST API organized in a 3-Tier Architecture. Courses, instructors, students, and enrollments are exposed through clear CRUD and lookup endpoints (such as filtering courses by code, instructor, or status, and querying enrollments by student or course) documented with Swagger UI.",
        ],
        architectureIntro:
          "Organized into three explicit layers so HTTP routing, domain validation, and SQL Server persistence evolve independently.",
        architectureLayers: [
          {
            layer: "API Presentation Layer",
            components: [
              "ASP.NET Core Controllers",
              "DTOs",
              "Swagger / OpenAPI",
            ],
            responsibility:
              "Exposes REST endpoints for courses, enrollments, students, and instructors with clear HTTP status codes.",
          },
          {
            layer: "Business Logic Layer",
            components: ["C# Services", "SOLID Interfaces", "Domain Validation"],
            responsibility:
              "Encapsulates enrollment rules, course status checks, and coordination between entities.",
          },
          {
            layer: "Data Access & Storage",
            components: ["Entity Framework Core", "SQL Server"],
            responsibility:
              "Manages relational mappings, foreign-key integrity, and database queries.",
          },
        ],
        decisions: [
          {
            choice: "3-Tier Architecture with SOLID principles",
            rationale:
              "Separating controllers, business logic, and data access keeps each unit focused and prepares the API for frontend consumption without tightly coupling to database models.",
          },
          {
            choice: "Swagger / OpenAPI documentation",
            rationale:
              "Provides a verifiable, interactive contract for testing endpoints like /api/Enrollments and /api/CoursesController directly.",
          },
        ],
        challenges: [
          {
            title: "Designing clean relational boundaries for enrollments",
            detail:
              "Enrollments connect students and courses with status and lifecycle rules. Exposing dedicated lookup routes by student and by course keeps client queries straightforward.",
          },
        ],
        results: [
          "Delivered a complete, open-source backend repository with documented REST endpoints for courses, enrollments, students, and instructors.",
        ],
      },
    },
    {
      slug: "dvld",
      index: "04",
      name: "DVLD System",
      subtitle: "Driving and Vehicle License Department",
      category: "Desktop Management System",
      featured: false,
      status: "Completed Desktop System",
      role: "Backend & System Developer",
      contributionScope:
        "Full desktop application implementation, 3-Tier business and data access layers, SQL Server database design, and ADO.NET integration.",
      oneLine:
        "Enterprise-style C# desktop system for managing applicants, driving examinations, local and international licenses, renewals, and detentions.",
      summary:
        "A comprehensive .NET desktop management system modeling real licensing department workflows. Covers applicant registration, test scheduling, issuing local and international licenses, handling lost or damaged replacements, renewals, and detained license release workflows.",
      tech: [
        "C#",
        ".NET",
        "SQL Server",
        "ADO.NET",
        "3-Tier Architecture",
        "OOP",
      ],
      githubUrl: "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
      image: "/Images/Dvld.png",
      imageAlt:
        "DVLD desktop management system dashboard showing license counts and issuing, replacement, and management services",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "dvld",
      caseStudy: {
        problem: [
          "Driver licensing workflows involve strict multi-step prerequisites: an applicant cannot receive a local license without passing required tests, cannot obtain an international license without an active local license, and cannot renew a detained license without resolving the detention.",
        ],
        solution: [
          "Built a full C# and .NET desktop system backed by SQL Server and ADO.NET that enforces these real-world rules across application intake, examinations, local and international issuance, replacements for lost or damaged licenses, renewals, and detention management.",
        ],
        architectureIntro:
          "Implemented with a strict 3-Tier Architecture separating desktop forms, object-oriented business classes, and parameterized ADO.NET data access.",
        architectureLayers: [
          {
            layer: "Desktop UI Layer",
            components: [".NET Windows Forms", "Service Dashboards"],
            responsibility:
              "Guides operators through issuing, replacement, examination, and license management workflows.",
          },
          {
            layer: "Business Logic Layer",
            components: ["C# OOP Entities", "Workflow Validation"],
            responsibility:
              "Enforces licensing prerequisites, expiration checks, test pass requirements, and detention rules.",
          },
          {
            layer: "Data Access Layer",
            components: ["ADO.NET", "SQL Server"],
            responsibility:
              "Executes parameterized queries against a normalized relational database of people, applications, tests, drivers, and licenses.",
          },
        ],
        decisions: [
          {
            choice: "ADO.NET with explicit SQL Server queries",
            rationale:
              "Working directly with ADO.NET and SQL Server builds deep understanding of relational schemas, connection management, and parameterized queries without ORM abstraction.",
          },
          {
            choice: "Strict 3-Tier separation",
            rationale:
              "Keeps complex licensing business rules decoupled from UI event handlers so validation logic stays reusable across multiple forms.",
          },
        ],
        challenges: [
          {
            title: "Coordinating stateful multi-step licensing rules",
            detail:
              "Every service type (new local, international, replacement, renewal, detention) depends on prior application and license state. Modeling these checks inside the business layer prevented invalid transitions.",
          },
        ],
        results: [
          "Completed a multi-module desktop system covering the full lifecycle of driver licensing operations, published on GitHub.",
        ],
      },
    },
  ],
  additionalWork: [
    {
      name: "Banking Management System",
      category: "Systems & OOP Project",
      status: "Completed",
      summary:
        "C++ console banking application featuring separate employee and customer portals, authentication, deposits, withdrawals, transfers, and persistent file-based storage.",
      tech: ["C++", "OOP", "File Persistence"],
    },
  ],
};

const arContent: PortfolioCopy = {
  metaTitle: "محمد إبراهيم آدم | مطور برمجيات Full-Stack",
  skipToContent: "انتقل إلى المحتوى الرئيسي",
  brandName: "محمد إبراهيم آدم",
  nav: [
    { id: "home", label: "الرئيسية", href: "/#home" },
    { id: "work", label: "الأعمال", href: "/#work" },
    { id: "skills", label: "المهارات", href: "/#skills" },
    { id: "about", label: "عني", href: "/#about" },
    { id: "contact", label: "تواصل", href: "/#contact" },
  ],
  controls: {
    openMenu: "فتح قائمة التنقل",
    closeMenu: "إغلاق قائمة التنقل",
    activeLabel: "نشط",
    switchToArabic: "التبديل إلى اللغة العربية",
    switchToEnglish: "Switch language to English",
    switchToDark: "التبديل إلى الوضع الداكن",
    switchToLight: "التبديل إلى الوضع الفاتح",
    quickJump: "انتقال سريع",
    quickJumpHint: "Ctrl K",
  },
  palette: {
    placeholder: "ابحث عن قسم أو مشروع أو إجراء...",
    noResults: "ما لقيت نتائج تطابق بحثك.",
    sectionsGroup: "أقسام الموقع",
    projectsGroup: "تفاصيل المشاريع",
    actionsGroup: "إجراءات سريعة",
    toggleTheme: "تبديل المظهر (داكن / فاتح)",
    toggleLanguage: "التبديل إلى الإنجليزية (English)",
    copyEmail: "نسخ البريد الإلكتروني",
    emailCopied: "تم النسخ!",
    downloadCv: "تحميل السيرة الذاتية (PDF)",
    closeHint: "Esc للإغلاق",
    navigateHint: "الأسهم للتنقل",
    selectHint: "Enter للفتح",
  },
  hero: {
    eyebrow: "محمد إبراهيم آدم · مطور برمجيات متكامل",
    headline: "أبني برمجيات عملية تخدم الناس فعليا.",
    highlightWords: ["برمجيات", "عملية"],
    bodyPrefix: "أركز في عملي على ",
    bodyStack: "ASP.NET Core و C# و React و TypeScript",
    bodySuffix:
      "، من تصميم قواعد البيانات والـ APIs حتى بناء واجهات ويب سريعة وواضحة. أهتم بالأنظمة التي تحل مشاكل حقيقية في أرض الواقع، مثل متابعة حضور المدارس وتنظيم الأنشطة والتقارير.",
    ctaPrimary: "تصفح المشاريع",
    ctaSecondary: "تواصل معي",
    ctaGithub: "حسابي على GitHub",
    cardHeader: "نبذة تقنية سريعة",
    remoteReady: "متاح عن بعد",
    localTimeLabel: "توقيت الرياض",
    primaryStackLabel: "التقنيات الأساسية",
    primaryStackValue: "ASP.NET Core, C#, EF Core, PostgreSQL, React, TypeScript",
    focusLabel: "مجال التركيز",
    focusValue:
      "بناء الأنظمة الخلفية (Backend)، تصميم قواعد البيانات، واجهات REST API، وتطوير منتجات الويب كاملة.",
    recentLabel: "أحدث أعمالي",
    recentValue: "مواظب (إدارة الحضور) ونشاط (الأنشطة المدرسية)",
    locationLabel: "الموقع",
    locationValue: "السعودية (متاح للعمل عن بعد)",
    shortcutTip: "اضغط Ctrl+K للانتقال السريع بين الأقسام أو تبديل المظهر.",
  },
  work: {
    eyebrow: "01 / أعمالي",
    title: "مشاريع ومنتجات بنيتها من الصفر",
    intro:
      "نماذج من أنظمة ومنصات حقيقية ركزت فيها على فهم المشكلة أولا، ثم بناء بنية برمجية متماسكة وسهلة التطوير.",
    additionalEyebrow: "أنظمة خلفية وسطح مكتب",
    additionalTitle: "مشاريع أخرى مكتملة",
    additionalIntro:
      "مشاريع مفتوحة المصدر ركزت فيها على فصل الطبقات وتنظيم قواعد البيانات وتطبيق قواعد العمل بدقة.",
    foundationalEyebrow: "مشاريع تأسيسية",
    roleContributionLabel: "دوري في المشروع",
    roleLabel: "الدور",
    stackLabel: "التقنيات المستخدمة",
    readCaseStudy: "تفاصيل المشروع",
    caseStudyShort: "التفاصيل",
    liveApp: "معاينة الموقع",
    github: "GitHub",
    sourceCode: "الكود المصدري",
  },
  skills: {
    eyebrow: "02 / المهارات التقنية",
    title: "الأدوات التي أعمل بها يوميا",
    intro:
      "نقطة قوتي الأساسية في الـ Backend باستخدام C# و ASP.NET Core وقواعد البيانات مثل PostgreSQL و SQL Server، وأبني الواجهات الأمامية بـ React و TypeScript.",
    allTab: "الكل",
    filterAriaLabel: "تصفية المهارات حسب المجال",
    categories: [
      {
        index: "01",
        title: "Backend",
        summary: "بناء الـ APIs ومنطق النظام والصلاحيات وهيكلة خوادم نظيفة يسهل تطويرها.",
        items: [
          "C#",
          "ASP.NET Core",
          "Entity Framework Core",
          "ADO.NET",
          "REST APIs",
          "Dependency Injection",
          "Clean & 3-Tier Architecture",
        ],
      },
      {
        index: "02",
        title: "Frontend",
        summary: "واجهات ويب حديثة ومتجاوبة ومربوطة بشكل سليم مع خدمات الـ Backend.",
        items: [
          "React",
          "TypeScript",
          "JavaScript",
          "TanStack Query",
          "Tailwind CSS",
          "HTML5 & CSS3",
        ],
      },
      {
        index: "03",
        title: "Databases",
        summary: "تصميم الجداول والعلاقات وضبط الفهارس وتحسين سرعة الاستعلامات.",
        items: [
          "PostgreSQL",
          "SQL Server",
          "SQL (T-SQL)",
          "Relational Design",
          "Stored Procedures & Triggers",
          "Query Optimization",
        ],
      },
      {
        index: "04",
        title: "Engineering",
        summary: "الأسس الهندسية التي تضمن كودا مقروءا وقابلا للصيانة على المدى الطويل.",
        items: [
          "Object-Oriented Programming",
          "SOLID Principles",
          "Database Design",
          "Software Architecture",
          "API Design",
          "Data Structures & Algorithms",
        ],
      },
    ],
  },
  about: {
    eyebrow: "03 / عني",
    headline: "المهم عندي ليس كتابة الكود فقط، بل أن يعمل النظام بثبات عندما يستخدمه الناس يوميا.",
    locationNote: "مقيم في السعودية · متاح للعمل عن بعد",
    paragraphs: [
      "أنا محمد إبراهيم آدم، مطور برمجيات متكامل بدأت شغفي من عالم الـ Backend. خبرتي الأساسية في C# و ASP.NET Core و Entity Framework Core إلى جانب PostgreSQL و SQL Server، وأركز فيها على تصميم قواعد بيانات واضحة و APIs منظمة تحافظ على سلامة منطق العمل.",
      "بعد ذلك توسعت إلى React و TypeScript و TanStack Query حتى أستطيع بناء المنتج بالكامل من قاعدة البيانات إلى شاشة المستخدم. هذا الفهم للجانبين يختصر الكثير من التعقيد ويجعل التكامل بين الواجهة والخلفية أمتن.",
      "معظم أعمالي الأخيرة موجهة لاحتياجات إدارية حقيقية، مثل متابعة الحضور والغياب في مواظب، وتسهيل أعمال النشاط والتقارير المدرسية في نشاط. أستمتع بتحويل الإجراءات اليدوية المبعثرة إلى أدوات رقمية مرتبة ومريحة.",
    ],
    principles: [
      {
        title: "افهم المشكلة قبل الكود",
        detail:
          "أفضل الأنظمة تبدأ بفهم طريقة عمل الناس فعليا والحالات الاستثنائية قبل تصميم الجداول أو المسارات.",
      },
      {
        title: "فصل واضح بين الطبقات",
        detail:
          "عندما تكون حدود الواجهة والـ API ومنطق العمل وقواعد البيانات واضحة، تصبح الصيانة والتوسع أسهل بكثير.",
      },
      {
        title: "بساطة مدروسة",
        detail:
          "أفضل استخدام أدوات مجربة وأنواع صريحة واستعلامات محسنة بدلا من التعقيد الذي لا يضيف قيمة حقيقية.",
      },
    ],
  },
  contact: {
    eyebrow: "04 / تواصل",
    title: "عندك مشروع أو فرصة عمل أو نقاش تقني؟",
    intro:
      "إذا كنت تبحث عن مطور Backend أو Full-Stack، أو حاب تستفسر عن أي من المشاريع المعروضة، يسعدني تواصلك عبر البريد الإلكتروني.",
    sendEmail: "راسلني عبر البريد",
    copyEmail: "نسخ البريد",
    emailCopied: "تم النسخ",
    copiedAnnouncement: "تم نسخ البريد الإلكتروني بنجاح.",
    downloadCv: "تحميل السيرة الذاتية",
    emailLabel: "البريد الإلكتروني",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    phoneLabel: "الجوال / واتساب",
    locationLabel: "الموقع",
    locationValue: "السعودية (متاح عن بعد)",
    whatsapp: "واتساب",
  },
  footer: {
    copyright: "محمد إبراهيم آدم · مبني بـ React و TypeScript و Motion.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "البريد",
    backToTop: "للأعلى",
  },
  caseStudy: {
    skipToContent: "انتقل إلى محتوى دراسة الحالة",
    backToWork: "العودة إلى الأعمال المختارة",
    eyebrowPrefix: "دراسة حالة",
    openLiveApp: "فتح التطبيق المباشر",
    viewRepository: "عرض المستودع",
    statusLabel: "الحالة",
    roleLabel: "الدور",
    technologiesLabel: "التقنيات الرئيسية",
    onThisPage: "في هذه الصفحة",
    toc: [
      { id: "problem", label: "01. المشكلة" },
      { id: "solution", label: "02. الحل" },
      { id: "architecture", label: "03. المعمارية" },
      { id: "decisions", label: "04. القرارات التقنية" },
      { id: "challenges", label: "05. التحديات الهندسية" },
      { id: "results", label: "06. النطاق والنتائج" },
    ],
    problemEyebrow: "01 / المشكلة",
    problemTitle: "السياق التشغيلي",
    solutionEyebrow: "02 / الحل",
    solutionTitle: "ما تم بناؤه",
    myContribution: "مساهمتي",
    architectureEyebrow: "03 / المعمارية",
    architectureTitle: "هيكلة النظام",
    decisionsEyebrow: "04 / القرارات التقنية",
    decisionsTitle: "أهم الاختيارات التقنية",
    challengesEyebrow: "05 / التحديات الهندسية",
    challengesTitle: "مشاكل تم حلها أثناء التنفيذ",
    challengePrefix: "تحدي",
    resultsEyebrow: "06 / النطاق والنتائج",
    resultsTitle: "النتائج الموثقة",
    noteLabel: "ملاحظة:",
    allProjects: "كل المشاريع",
    nextCaseStudy: "دراسة الحالة التالية",
    notFoundCode: "404",
    notFoundTitle: "دراسة الحالة غير موجودة.",
    notFoundBody: "رابط المشروع الذي اتبعته لا يطابق أي دراسة حالة في هذا الموقع.",
    returnToWork: "العودة إلى الأعمال المختارة",
  },
  notFound: {
    code: "خطأ 404",
    title: "الصفحة غير موجودة.",
    body: "الصفحة التي طلبتها غير موجودة. يمكنك العودة إلى الصفحة الرئيسية أو استعراض دراسات الحالة الهندسية.",
    goHome: "العودة للرئيسية",
    viewWork: "استعراض الأعمال",
  },
  diagrams: {
    systemFlow: "تدفق النظام",
    feedsInto: "يتغذى إلى",
    mowathibTitle: "مخطط النظام / مواظب",
    mowathibBadge: "معمارية من 4 طبقات",
    mowathibCaption: "مخطط المعمارية (نشر مدرسي خاص)",
    nashatTitle: "مسار عمل منصة نشاط",
    trainingTitle: "معمارية مركز التدريب (3-Tier)",
    dvldTitle: "معمارية نظام التراخيص DVLD (3-Tier)",
  },
  projects: [
    {
      slug: "mowathib",
      index: "01",
      name: "مواظب | Mowathib",
      subtitle: "منصة إدارة حضور وغياب الطلاب",
      category: "منصة ويب متكاملة",
      featured: true,
      status: "منتج نشط",
      role: "مطور Full-Stack",
      contributionScope:
        "هندسة الخلفية، تصميم قاعدة البيانات العلائقية وتحسين الاستعلامات، نظام الصلاحيات المبني على الأدوار، وواجهات React.",
      oneLine:
        "منصة تشغيلية لإدارة حضور المدارس تغطي التسجيل اليومي، القيود، الصلاحيات، السجل التاريخي، والتقارير.",
      summary:
        "مبنية حول تدفقات عمل مدرسية حقيقية وليس مجرد مثال CRUD تقليدي. ينظم مواظب تسجيل الطلاب، رصد الحضور اليومي، الصلاحيات حسب الدور، سجل الحضور التاريخي، والتقارير المنظمة فوق خلفية ASP.NET Core و PostgreSQL محسنة.",
      tech: [
        "ASP.NET Core",
        "C#",
        "Entity Framework Core",
        "PostgreSQL",
        "React",
        "TypeScript",
        "TanStack Query",
      ],
      image: "/Images/mowathib-landing.jpg",
      imageAlt: "Mowathib landing page with live interactive attendance preview",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/mowathib-landing.jpg",
          alt: "Mowathib landing page showcasing real-time school attendance management",
          caption: "Landing Page",
        },
        {
          src: "/Images/mowathib-dashboard.png",
          alt: "Mowathib live monitoring dashboard with class pulse heatmap and daily attendance rate",
          caption: "Live Monitoring Dashboard",
        },
        {
          src: "/Images/mowathib-reports.jpg",
          alt: "Mowathib reports and analytics center with weekly discipline trends and absence breakdowns",
          caption: "Reports & Analytics Center",
        },
        {
          src: "/Images/mowathib-years.png",
          alt: "Mowathib academic years and 18-week schedule management view",
          caption: "Academic Years & Weeks",
        },
      ],
      diagramKey: "mowathib",
      caseStudy: {
        problem: [
          "ترصد المدارس الحضور اليومي عبر صفوف وفصول وفترات دراسية متعددة، لكن العديد منها لا يزال يعتمد على ملفات Excel متفرقة أو كشوف ورقية، مما يصعب مراجعة السجل التاريخي أو إعداد التقارير الإدارية في وقتها.",
          "أي منصة موثوقة لهذا السياق يجب أن تفرض حدودا صارمة بين أدوار المستخدمين مع إبقاء عملية الرصد اليومية سريعة وموثوقة.",
        ],
        solution: [
          "يوحد مواظب سجلات الطلاب وقيود الفصول وجلسات الحضور اليومية في تطبيق ويب واحد. يسجل الموظفون الدخول بصلاحيات تناسب أدوارهم لرصد الحضور ومراجعة السجلات دون مطابقة يدوية.",
          "في الواجهة الأمامية، يتولى React مع TypeScript و TanStack Query إدارة حالة الخادم والتخزين المؤقت والمزامنة المتوقعة بين الفصول والتقارير.",
        ],
        architectureIntro:
          "يتبع النظام معمارية منفصلة بين العميل والخادم مع فصل واضح بين طبقة العرض وعقود الـ API ومنطق الأعمال والتخزين العلائقي.",
        architectureLayers: [
          {
            layer: "تطبيق العميل",
            components: ["React", "TypeScript", "TanStack Query"],
            responsibility:
              "واجهات مخصصة حسب الدور لرصد الحضور، إدارة الطلاب والقيود، البحث في السجل، والتخزين المؤقت لحالة الخادم.",
          },
          {
            layer: "طبقة الـ API والصلاحيات",
            components: [
              "ASP.NET Core",
              "Role-Based Access Control",
              "REST Endpoints",
            ],
            responsibility:
              "التحقق من الطلبات، المصادقة، سياسات الصلاحيات حسب الدور، وعقود الاستجابة المنظمة.",
          },
          {
            layer: "منطق الأعمال والوصول للبيانات",
            components: ["C#", "Entity Framework Core", "Query Optimization"],
            responsibility:
              "قواعد القيد والحضور، الاستعلامات المحددة (Projections)، وتحسين أداء الاستعلامات العلائقية.",
          },
          {
            layer: "قاعدة البيانات",
            components: ["PostgreSQL", "Relational Schema", "Indexing"],
            responsibility:
              "تخزين معياري للطلاب والقيود وسجلات الحضور مع فهرسة مناسبة للتقارير التاريخية.",
          },
        ],
        decisions: [
          {
            choice: "ASP.NET Core و C# للنظام الخلفي",
            rationale:
              "الأنواع الصارمة وحقن التبعيات وأدوات الصلاحيات المدمجة تجعل قواعد الوصول حسب الدور واضحة وأسهل في الصيانة.",
          },
          {
            choice: "PostgreSQL مع Entity Framework Core",
            rationale:
              "بيانات الحضور والقيود بطبيعتها علائقية. يوفر PostgreSQL تكاملا علائقيا وفهرسة قوية، بينما يسهل EF Core كتابة استعلامات آمنة بالأنواع.",
          },
          {
            choice: "React و TypeScript و TanStack Query في الواجهة",
            rationale:
              "فصل حالة الخادم عن حالة الواجهة المحلية يقلل أخطاء البيانات القديمة في شاشات الحضور.",
          },
        ],
        challenges: [
          {
            title: "نمذجة تاريخ القيد مع الحضور اليومي",
            detail:
              "قد ينتقل الطالب بين الفصول أو تتغير حالته خلال العام. ربط الحضور بعلاقات قيد واضحة يحفظ دقة التقارير التاريخية دون إفساد السجلات السابقة.",
          },
          {
            title: "أداء استعلامات السجل والتقارير",
            detail:
              "تنمو جداول الحضور باستمرار خلال العام الدراسي. تصميم الاستعلامات بـ Projections واضحة يمنع تحميل بيانات غير لازمة أثناء توليد التقارير.",
          },
          {
            title: "تطبيق حدود الصلاحيات بثبات",
            detail:
              "يحتاج كل موظف مدرسي إلى مستوى مختلف من القراءة والتعديل، لذا تفرض القواعد في طبقة الـ API وليس بمجرد إخفاء عناصر الواجهة.",
          },
        ],
        results: [
          "دمج إدارة الطلاب والقيود ورصد الحضور ومراجعة السجل والتقارير في منصة واحدة منظمة.",
          "بناء قاعدة كود قابلة للصيانة بعقود TypeScript صارمة في العميل وخدمات ASP.NET Core متصلة بـ PostgreSQL.",
          "تكريم رسمي بشهادة شكر وتقدير من إدارة مدرسة الأمير عبد المجيد بن عبد العزيز الثانوية، موقعة من مدير المدرسة الأستاذ مساعد بن مبشر الشهري ومختومة بالختم الرسمي للمدرسة.",
        ],
        traction: {
          metrics: [
            { value: "1448هـ", label: "شهادة شكر وتقدير", detail: "تقديرا لمبادرة تطوير نظام مواظب" },
            { value: "موثّقة", label: "توقيع وختم رسمي", detail: "مدرسة الأمير عبد المجيد الثانوية" },
          ],
          proofImages: [
            {
              src: "/Images/mowathib-certificate.jpg",
              alt: "شهادة شكر وتقدير رسمية لتطوير نظام مواظب موقعة من مدير مدرسة الأمير عبد المجيد بن عبد العزيز الثانوية ومختومة بالختم الرسمي",
              caption: "شهادة شكر وتقدير رسمية (مدرسة الأمير عبد المجيد بن عبد العزيز الثانوية، موقعة ومختومة)",
            },
          ],
        },
        honestyNote:
          "مواظب منصة خاصة نشطة، لذا فإن رابط النشر المباشر ومستودع الكود غير متاحين للعامة.",
      },
    },
    {
      slug: "nashat",
      index: "02",
      name: "نَشَاط | Nashat",
      subtitle: "منصة الأنشطة والتقارير المدرسية",
      category: "منصة ويب متكاملة",
      featured: true,
      status: "منصة ويب مباشرة",
      role: "مطور Full-Stack",
      contributionScope:
        "تنفيذ متكامل يشمل تصميم REST API، تدفقات صياغة المحتوى بمساعدة الذكاء الاصطناعي، تصدير PDF للطباعة، وواجهة React.",
      oneLine:
        "منصة ويب تساعد المدارس على تخطيط الأنشطة وصياغة الإذاعات والتقارير وتصدير ملفات PDF جاهزة للطباعة.",
      summary:
        "بنيت لتقليل التنسيق اليدوي المتكرر في أعمال النشاط المدرسي. يجمع نشاط تخطيط الأنشطة، مكتبة الإذاعات الصباحية، الصياغة بمساعدة الذكاء الاصطناعي، وتوليد تقارير PDF جاهزة للطباعة في مساحة عمل عربية واحدة.",
      tech: [
        "ASP.NET Core",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "REST API",
        "AI Integration",
        "PDF Generation",
      ],
      liveUrl: "https://nashat-seven.vercel.app/",
      image: "/Images/nashat-landing.png",
      imageAlt: "واجهة منصة نشاط لإعداد المحتوى والتقارير المدرسية",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/nashat-landing.png",
          alt: "الصفحة الرئيسية لمنصة نشاط لإعداد المحتوى والتقارير المدرسية",
          caption: "الصفحة الرئيسية",
        },
        {
          src: "/Images/nashat-assistant.png",
          alt: "مساحة عمل المساعد الذكي لتوليد التقارير والإذاعات المدرسية",
          caption: "المساعد الذكي",
        },
        {
          src: "/Images/nashat-reports.jpg",
          alt: "مكتبة تقارير النشاط الطلابي والمدرسي في منصة نشاط",
          caption: "مكتبة التقارير",
        },
        {
          src: "/Images/nashat-broadcasts.jpg",
          alt: "مكتبة الإذاعات المدرسية المصنفة حسب المرحلة الدراسية",
          caption: "مكتبة الإذاعات",
        },
      ],
      diagramKey: "nashat",
      caseStudy: {
        problem: [
          "يقضي منسقو النشاط المدرسي ساعات أسبوعيا في صياغة الإذاعات الصباحية المتكررة وتوثيق الفعاليات وتنسيق التقارير يدويا للطباعة والتسليم.",
          "العمل متكرر وموزع بين محررات النصوص والقوالب وأدوات المحادثة، مما يصعب الحفاظ على تنسيق موحد.",
        ],
        solution: [
          "يوحد نشاط تخطيط الأنشطة ومكتبة الإذاعات وتوليد التقارير ومساعد صياغة المحتوى في منصة واحدة مخصصة.",
          "يمكن للمستخدمين إنشاء مسودات منظمة وتعديل النص ليناسب سياق مدرستهم وإخراج ملف PDF جاهز للطباعة مباشرة من نفس الواجهة.",
        ],
        architectureIntro:
          "يربط نشاط واجهة React و TypeScript متجاوبة بخدمة ASP.NET Core REST API تنسق توليد المحتوى وقوالب الأنشطة وإعداد المستندات.",
        architectureLayers: [
          {
            layer: "مساحة عمل الويب",
            components: ["React", "TypeScript", "Tailwind CSS"],
            responsibility:
              "واجهة عربية (RTL) لتصفح مكتبات الإذاعات وتحرير المسودات ومعاينة التنسيق قبل الطباعة.",
          },
          {
            layer: "واجهة برمجة التطبيقات",
            components: ["ASP.NET Core", "REST API"],
            responsibility:
              "تستقبل طلبات المحتوى وتنفذ التحقق وهيكلة التعليمات ومنطق إعداد التقارير.",
          },
          {
            layer: "خط الذكاء الاصطناعي والمستندات",
            components: ["AI Content Integration", "PDF Generation"],
            responsibility:
              "يساعد في صياغة مسودات الأنشطة والتقارير ثم يحول المحتوى النهائي إلى ملفات PDF قابلة للطباعة.",
          },
        ],
        decisions: [
          {
            choice: "واجهة سير عمل مخصصة بدلا من صندوق دردشة عام",
            rationale:
              "يحتاج منسقو المدارس إلى مخرجات منتظمة (تقارير وإذاعات وخطط). المدخلات المهيكلة والقوالب القابلة للتعديل تعطي نتائج عملية أكثر.",
          },
          {
            choice: "ASP.NET Core REST API مع React و TypeScript",
            rationale:
              "يحافظ على منطق التكامل والتحقق في الخادم بينما يمنح المتصفح تجربة تحرير ومعاينة سريعة.",
          },
          {
            choice: "تصدير PDF مدمج جاهز للطباعة",
            rationale:
              "تطبع التقارير المدرسية وتؤرشف رسميا بشكل متكرر، لذا يلغي التصدير المدمج الحاجة إلى النسخ لمحررات خارجية.",
          },
        ],
        challenges: [
          {
            title: "إبقاء المسودات المولدة منظمة وقابلة للتعديل",
            detail:
              "النص المولد مباشرة نادرا ما يناسب الصيغة الرسمية دون مراجعة. هيكلة التعليمات في أقسام واضحة مع تعديل فوري يبقي المستخدم متحكما بالمخرج النهائي.",
          },
          {
            title: "تناسق الخط العربي وتخطيط الطباعة (RTL)",
            detail:
              "تتطلب التقارير العربية محاذاة يمين إلى يسار دقيقة وترقيما واضحا عند التصدير إلى PDF ليطابق المطبوع ما راجعه المستخدم على الشاشة.",
          },
        ],
        results: [
          "تم نشر المنصة مباشرة على nashat-seven.vercel.app لأعمال الأنشطة والتقارير المدرسية.",
          "وصلت المنصة إلى أكثر من 4,500 مستخدم، من بينهم 3,009 زائر و 11,191 مشاهدة صفحة في الشهر الأول فقط (1.3K زائر لصفحة /generator و 1.2K للرئيسية و 1K لصفحة /reports).",
          "شاركها حساب تعليمي على منصة X (@HsM0help) بشكل عضوي وحقق المنشور 11.3K مشاهدة و 155 إعجابا و 61 حفظا (Bookmark) و 29 إعادة نشر.",
        ],
        traction: {
          metrics: [
            { value: "4,500+", label: "إجمالي المستخدمين", detail: "3,009 في الشهر الأول فقط" },
            { value: "11,191", label: "مشاهدة صفحة", detail: "الشهر الأول (Vercel Analytics)" },
            { value: "11.3K", label: "مشاهدة على X", detail: "مشاركة عضوية من @HsM0help" },
            { value: "155 / 61", label: "إعجاب / حفظ", detail: "29 إعادة نشر على X" },
          ],
          proofImages: [
            {
              src: "/Images/nashat-analytics.jpg",
              alt: "إحصائيات Vercel Analytics لمنصة نشاط تظهر 3,009 زائر و 11,191 مشاهدة صفحة خلال 30 يوما",
              caption: "إحصائيات Vercel Analytics (3,009 زائر، 11,191 مشاهدة صفحة خلال 30 يوما)",
            },
            {
              src: "/Images/nashat-x-proof.png",
              alt: "منشور على منصة X من حساب @HsM0help يشارك منصة نشاط مع 11.3K مشاهدة و 155 إعجابا و 61 حفظا",
              caption: "مشاركة عضوية على منصة X من @HsM0help (155 إعجابا، 61 حفظا، 11.3K مشاهدة)",
              link: {
                label: "عرض المنشور على X",
                url: "https://x.com/HsM0help/status/2110658711861481637",
              },
            },
          ],
        },
        honestyNote: "التطبيق منشور للعامة، بينما مستودع الكود المصدري خاص.",
      },
    },
    {
      slug: "training-center",
      index: "03",
      name: "Training Center Backend",
      subtitle: "واجهة برمجة تطبيقات لإدارة الدورات والقيود",
      category: "نظام Backend API",
      featured: false,
      status: "خلفية مكتملة",
      role: "مطور Backend",
      contributionScope:
        "تصميم وتنفيذ الـ REST API بالكامل وفق معمارية 3-Tier وطبقة Entity Framework Core ومخطط SQL Server.",
      oneLine:
        "واجهة ASP.NET Core REST API منظمة لإدارة طلاب ومدربي ودورات وتسجيلات مركز تدريبي.",
      summary:
        "نظام خلفي مبني لإبراز فصل المسؤوليات باستخدام معمارية 3-Tier ومبادئ SOLID، مع نقاط نهاية موثقة بـ Swagger UI لإدارة الدورات وتعيين المدربين وسجلات الطلاب والتسجيلات.",
      tech: [
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "SQL Server",
        "REST API",
        "3-Tier Architecture",
        "SOLID",
      ],
      githubUrl: "https://github.com/mohmedlq/TrainingCenter-Backend",
      image: "/Images/training.png",
      imageAlt: "توثيق Swagger UI لمسارات Courses و Enrollments في مشروع Training Center Backend",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "training-center",
      caseStudy: {
        problem: [
          "تنسق مراكز التدريب بين كيانات مترابطة: الطلاب والمدربون والدورات والتسجيلات. بدون عقد Backend منظم تتسرب قواعد العمل إلى الـ Controllers ويصعب التوسع.",
        ],
        solution: [
          "بناء ASP.NET Core REST API وفق معمارية 3-Tier مع نقاط نهاية واضحة للإنشاء والتعديل والبحث (مثل تصفية الدورات حسب الرمز أو المدرب أو الحالة، واسترجاع التسجيلات حسب الطالب أو الدورة) موثقة عبر Swagger UI.",
        ],
        architectureIntro:
          "مقسم إلى ثلاث طبقات صريحة بحيث تتطور مسارات HTTP ومنطق الأعمال والتخزين في SQL Server بشكل مستقل.",
        architectureLayers: [
          {
            layer: "طبقة عرض الـ API",
            components: [
              "ASP.NET Core Controllers",
              "DTOs",
              "Swagger / OpenAPI",
            ],
            responsibility:
              "توفير مسارات REST للدورات والتسجيلات والطلاب والمدربين مع رموز حالة HTTP واضحة.",
          },
          {
            layer: "طبقة منطق الأعمال",
            components: ["C# Services", "SOLID Interfaces", "Domain Validation"],
            responsibility:
              "تغليف قواعد التسجيل وفحص حالة الدورات والتنسيق بين الكيانات.",
          },
          {
            layer: "طبقة الوصول للبيانات والتخزين",
            components: ["Entity Framework Core", "SQL Server"],
            responsibility:
              "إدارة الربط العلائقي وسلامة المفاتيح الأجنبية واستعلامات قاعدة البيانات.",
          },
        ],
        decisions: [
          {
            choice: "معمارية 3-Tier مع مبادئ SOLID",
            rationale:
              "فصل الـ Controllers عن منطق الأعمال والبيانات يحافظ على تركيز كل طبقة ويهيئ الـ API لأي واجهة أمامية.",
          },
          {
            choice: "توثيق Swagger / OpenAPI",
            rationale:
              "يوفر عقدا تفاعليا موثقا لاختبار نقاط النهاية مثل /api/Enrollments و /api/CoursesController مباشرة.",
          },
        ],
        challenges: [
          {
            title: "تصميم حدود علائقية واضحة للتسجيلات",
            detail:
              "تربط التسجيلات بين الطلاب والدورات مع قواعد للحالة ودورة الحياة. توفير مسارات بحث مخصصة حسب الطالب وحسب الدورة يبسط استهلاك العميل.",
          },
        ],
        results: [
          "تسليم مستودع Backend مفتوح المصدر وموثق بالكامل لإدارة الدورات والتسجيلات والطلاب والمدربين.",
        ],
      },
    },
    {
      slug: "dvld",
      index: "04",
      name: "DVLD System",
      subtitle: "نظام إدارة رخص القيادة والمركبات",
      category: "نظام إدارة لسطح المكتب",
      featured: false,
      status: "نظام مكتمل",
      role: "مطور أنظمة و Backend",
      contributionScope:
        "تنفيذ تطبيق سطح المكتب بالكامل مع طبقات منطق الأعمال والبيانات وتصميم قاعدة بيانات SQL Server والتكامل عبر ADO.NET.",
      oneLine:
        "نظام C# لسطح المكتب لإدارة المتقدمين والاختبارات والرخص المحلية والدولية والتجديد والاحتجاز.",
      summary:
        "نظام إدارة متكامل بـ .NET يحاكي تدفقات عمل إدارة التراخيص الحقيقية، ويشمل تسجيل المتقدمين وجدولة الاختبارات وإصدار الرخص المحلية والدولية واستبدال المفقود أو التالف والتجديد وإدارة الرخص المحتجزة.",
      tech: [
        "C#",
        ".NET",
        "SQL Server",
        "ADO.NET",
        "3-Tier Architecture",
        "OOP",
      ],
      githubUrl: "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
      image: "/Images/Dvld.png",
      imageAlt: "لوحة تحكم نظام DVLD لإدارة رخص القيادة وخدمات الإصدار والاستبدال",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "dvld",
      caseStudy: {
        problem: [
          "تتضمن إجراءات رخص القيادة متطلبات مسبقة مترابطة: لا يمكن إصدار رخصة محلية قبل اجتياز الاختبارات، ولا رخصة دولية دون رخصة محلية فعالة، ولا تجديد رخصة محتجزة قبل فك الاحتجاز.",
        ],
        solution: [
          "بناء نظام سطح مكتب كامل بـ C# و .NET مع SQL Server و ADO.NET يفرض هذه القواعد الواقعية عبر تقديم الطلبات والاختبارات والإصدار المحلي والدولي والاستبدال والتجديد والاحتجاز.",
        ],
        architectureIntro:
          "منفذ بمعمارية 3-Tier صارمة تفصل شاشات سطح المكتب عن كلاسات الأعمال كائنية التوجه واستعلامات ADO.NET المعلمة.",
        architectureLayers: [
          {
            layer: "طبقة واجهة سطح المكتب",
            components: [".NET Windows Forms", "Service Dashboards"],
            responsibility:
              "توجيه الموظفين خلال إجراءات الإصدار والاستبدال والاختبارات وإدارة الرخص.",
          },
          {
            layer: "طبقة منطق الأعمال",
            components: ["C# OOP Entities", "Workflow Validation"],
            responsibility:
              "فرض شروط الترخيص وتواريخ الصلاحية واجتياز الاختبارات وقواعد الاحتجاز.",
          },
          {
            layer: "طبقة الوصول للبيانات",
            components: ["ADO.NET", "SQL Server"],
            responsibility:
              "تنفيذ استعلامات معلمة على قاعدة بيانات علائقية للأفراد والطلبات والاختبارات والسائقين والرخص.",
          },
        ],
        decisions: [
          {
            choice: "ADO.NET مع استعلامات SQL Server صريحة",
            rationale:
              "العمل المباشر مع ADO.NET يبني فهما عميقا للمخططات العلائقية وإدارة الاتصال والاستعلامات المعلمة دون تجريد ORM.",
          },
          {
            choice: "فصل صارم بنمط 3-Tier",
            rationale:
              "يبقي قواعد العمل المعقدة منفصلة عن أحداث الواجهة لإعادة استخدامها عبر عدة شاشات.",
          },
        ],
        challenges: [
          {
            title: "تنسيق قواعد الترخيص متعددة المراحل",
            detail:
              "كل نوع خدمة يعتمد على حالة الطلبات والرخص السابقة. نمذجة هذه الفحوصات في طبقة الأعمال منعت الانتقالات غير الصالحة.",
          },
        ],
        results: [
          "إكمال نظام سطح مكتب متعدد الوحدات يغطي دورة حياة عمليات رخص القيادة ونشره على GitHub.",
        ],
      },
    },
  ],
  additionalWork: [
    {
      name: "Banking Management System",
      category: "مشروع أنظمة و OOP",
      status: "مكتمل",
      summary:
        "تطبيق بنكي بلغة C++ يتضمن بوابتين منفصلتين للموظفين والعملاء مع المصادقة والإيداع والسحب والتحويل والتخزين الدائم عبر الملفات.",
      tech: ["C++", "OOP", "File Persistence"],
    },
  ],
};

export function getPortfolioContent(lang: Language): PortfolioCopy {
  return lang === "ar" ? arContent : enContent;
}
