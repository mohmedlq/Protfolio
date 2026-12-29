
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
    diagramKey?: "mowathib" | "nashat" | "dvld";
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
  additionalWork?: AdditionalWorkItem[];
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
    headline: "I build software that makes everyday work simpler.",
    highlightWords: ["practical", "software"],
    bodyPrefix: "Full-stack developer focused on ",
    bodyStack: "ASP.NET Core, C#, React, and TypeScript",
    bodySuffix:
      ". My work spans backend services, relational databases, and clear web interfaces. I focus on useful products that support real workflows, including school attendance and activity management.",
    ctaPrimary: "Explore My Work",
    ctaSecondary: "Get In Touch",
    ctaGithub: "View GitHub",
    cardHeader: "ENGINEERING PROFILE",
    remoteReady: "Available for Remote Work",
    localTimeLabel: "RIYADH TIME",
    primaryStackLabel: "PRIMARY STACK",
    primaryStackValue: "ASP.NET Core, C#, EF Core, PostgreSQL, React, TypeScript",
    focusLabel: "ENGINEERING FOCUS",
    focusValue:
      "Backend development, relational database design, REST APIs, and full-stack application development.",
    recentLabel: "RECENT PLATFORMS",
    recentValue: "Mowathib (Attendance) & Nashat (School Activities)",
    locationLabel: "LOCATION",
    locationValue: "Saudi Arabia (Available Remote)",
    shortcutTip: "Use Ctrl+K to move between sections or change the theme.",
  },
  work: {
    eyebrow: "01 / SELECTED WORK",
    title: "Selected Projects",
    intro:
      "A selection of software built to support real workflows, with an emphasis on clear data models and maintainable code.",
    additionalEyebrow: "",
    additionalTitle: "",
    additionalIntro: "",
    foundationalEyebrow: "",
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
      "I mainly work with C# and ASP.NET Core on the backend, PostgreSQL and SQL Server for relational data, and React with TypeScript for the frontend.",
    allTab: "All",
    filterAriaLabel: "Filter technical capabilities",
    categories: [
      {
        index: "01",
        title: "Backend",
        summary:
          "Building APIs, implementing business rules and authorization, and structuring maintainable backend services.",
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
          "Creating responsive interfaces with clear, reliable connections to backend services.",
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
          "Designing relational schemas, improving query performance, and maintaining data integrity.",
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
          "Applying software design principles to keep code understandable and easier to maintain.",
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
    headline: "I focus on building software people can rely on in their day-to-day work.",
    locationNote: "BASED IN SAUDI ARABIA · OPEN TO REMOTE OPPORTUNITIES",
    paragraphs: [
      "I am Mohamed Ebrahim Adam, a full-stack developer with a backend-focused background. I work mainly with C#, ASP.NET Core, Entity Framework Core, SQL Server, and PostgreSQL, building APIs and relational data models that reflect the rules of the systems they support.",
      "I later added React, TypeScript, and TanStack Query to my toolkit so I could build across the full application, from the database to the interface. Working on both sides helps me design clearer API contracts and resolve integration issues early.",
      "Recently, I have been building software for school administration: Mowathib for attendance management and Nashat for school activities and reporting. I like understanding how a process works, identifying what can be improved, and turning it into a tool that people can use reliably.",
    ],
    principles: [
      {
        title: "Understand the workflow first",
        detail:
          "Before designing tables or endpoints, I try to understand who will use the system, how the work is done, and which exceptions the software must handle.",
      },
      {
        title: "Keep the architecture clear",
        detail:
          "Separating the interface, API contracts, business logic, and data access makes the codebase easier to understand, debug, and extend.",
      },
      {
        title: "Choose simplicity that works",
        detail:
          "I prefer well-understood tools, explicit types, and efficient queries over abstractions that add complexity without solving a real problem.",
      },
    ],
  },
  contact: {
    eyebrow: "04 / CONTACT",
    title: "Have a role or project in mind? Let's talk.",
    intro:
      "For backend or full-stack opportunities, project enquiries, or technical discussions, email is the best way to reach me.",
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
    copyright: "Mohamed Ebrahim Adam.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    backToTop: "Back to top",
  },
  caseStudy: {
    skipToContent: "Skip to case study content",
    backToWork: "Back to Projects",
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
    solutionTitle: "The Implementation",
    myContribution: "MY CONTRIBUTION",
    architectureEyebrow: "03 / ARCHITECTURE",
    architectureTitle: "System Structure",
    decisionsEyebrow: "04 / TECHNICAL DECISIONS",
    decisionsTitle: "Key Technology Choices",
    challengesEyebrow: "05 / ENGINEERING CHALLENGES",
    challengesTitle: "Implementation Challenges",
    challengePrefix: "CHALLENGE",
    resultsEyebrow: "06 / SCOPE & OUTCOMES",
    resultsTitle: "Results",
    noteLabel: "NOTE:",
    allProjects: "All Projects",
    nextCaseStudy: "NEXT CASE STUDY",
    notFoundCode: "404",
    notFoundTitle: "Project case study not found.",
    notFoundBody:
      "This project page could not be found. It may have been moved or removed.",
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
    trainingTitle: "",
    dvldTitle: "DVLD 3-TIER DESKTOP ARCHITECTURE",
  },
  projects: [
    {
      slug: "mowathib",
      index: "01",
      name: "Mowathib",
      subtitle: "School Attendance Management System",
      category: "Full-Stack Web Platform",
      featured: true,
      status: "Active Product",
      role: "Full-Stack Developer",
      contributionScope:
        "Backend design, relational data modeling, query optimization, role-based permissions, and the React frontend.",
      oneLine:
        "A school attendance system for daily records, student enrollments, role-based access, attendance history, and reports.",
      summary:
        "Mowathib was developed for the day-to-day work of school staff. It brings student records, class enrollments, daily attendance, role-based permissions, and attendance reports into one platform, backed by an ASP.NET Core API and PostgreSQL database.",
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
      imageAlt: "Mowathib homepage with an interactive attendance preview",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/mowathib-landing.jpg",
          alt: "Mowathib homepage for managing school attendance",
          caption: "Homepage",
        },
        {
          src: "/Images/mowathib-dashboard.png",
          alt: "Mowathib dashboard showing class attendance and daily attendance rates",
          caption: "Attendance Dashboard",
        },
        {
          src: "/Images/mowathib-reports.jpg",
          alt: "Mowathib reports showing attendance trends and absence summaries",
          caption: "Reports and Analytics",
        },
        {
          src: "/Images/mowathib-years.png",
          alt: "Mowathib academic year and 18-week schedule settings",
          caption: "Academic Years and Weeks",
        },
      ],
      diagramKey: "mowathib",
      caseStudy: {
        problem: [
          "Schools need to track attendance across grades, classes, and academic periods. When records are spread across spreadsheets and paper forms, checking a student's history, confirming enrollment, and preparing reports can take more time than necessary.",
          "The system also needs clear access rules: each staff member should only be able to view or change the information their role allows, without slowing down daily attendance entry.",
        ],
        solution: [
          "Mowathib brings student records, class enrollments, and daily attendance into one web application. Staff can record or review attendance by class and date, then look up a student's history without matching information across separate files.",
          "The React and TypeScript frontend uses TanStack Query to fetch and cache server data, keeping attendance screens and reports in sync as staff move between classes.",
        ],
        architectureIntro:
          "Mowathib uses a client-server architecture. The frontend, API, business rules, and database each have a defined responsibility, making the system easier to maintain and extend.",
        architectureLayers: [
          {
            layer: "Client Application",
            components: ["React", "TypeScript", "TanStack Query"],
            responsibility:
              "Provides role-specific screens for recording attendance, managing students and enrollments, viewing attendance history, and caching server data.",
          },
          {
            layer: "API & Access Layer",
            components: [
              "ASP.NET Core",
              "Role-Based Access Control",
              "REST Endpoints",
            ],
            responsibility:
              "Validates incoming requests, handles authentication, applies role-based access rules, and returns consistent API responses.",
          },
          {
            layer: "Domain & Data Access",
            components: ["C#", "Entity Framework Core", "Query Optimization"],
            responsibility:
              "Applies enrollment and attendance rules, selects only the data each operation needs, and executes efficient database queries.",
          },
          {
            layer: "Database",
            components: ["PostgreSQL", "Relational Schema", "Indexing"],
            responsibility:
              "Stores student, enrollment, and attendance data in relational tables, with indexes that support history and reporting queries.",
          },
        ],
        decisions: [
          {
            choice: "ASP.NET Core and C# for the backend",
            rationale:
              "C# provides a clear type system, while ASP.NET Core includes dependency injection and authorization features that help keep role-based access rules explicit.",
          },
          {
            choice: "PostgreSQL with Entity Framework Core",
            rationale:
              "Attendance records are closely tied to students, classes, and enrollments. PostgreSQL supports these relationships and their constraints, while EF Core keeps data access strongly typed and maintainable.",
          },
          {
            choice: "React, TypeScript, and TanStack Query on the frontend",
            rationale:
              "TanStack Query manages data fetched from the API separately from local interface state, making caching and refresh behavior easier to handle across attendance screens.",
          },
        ],
        challenges: [
          {
            title: "Modeling enrollment history alongside daily attendance",
            detail:
              "A student may change classes or enrollment status during the school year. Attendance records must remain linked to the correct enrollment so that reports still reflect the student's history at the time.",
          },
          {
            title: "Backend query performance for attendance history and reporting",
            detail:
              "Attendance data grows throughout the year. Using focused projections and carefully designed queries prevents reports from loading entire records when they only need a few fields.",
          },
          {
            title: "Enforcing role boundaries consistently",
            detail:
              "School staff have different responsibilities and access needs. The API checks permissions on each protected operation instead of relying on buttons being hidden in the interface.",
          },
        ],
        results: [
          "Brought student records, enrollments, daily attendance, attendance history, and reporting together in one platform.",
          "Built a full-stack application with TypeScript on the client and an ASP.NET Core backend backed by PostgreSQL.",
          "Received a Certificate of Appreciation from Prince Abdulmajeed bin Abdulaziz High School, signed by the principal and bearing the school's official stamp.",
        ],
        traction: {
          metrics: [
            { value: "1448H", label: "School Recognition", detail: "Certificate of Appreciation" },
            { value: "Verified", label: "Signed and Stamped", detail: "Prince Abdulmajeed High School" },
          ],
          proofImages: [
            {
              src: "/Images/mowathib-certificate.jpg",
              alt: "Certificate of Appreciation for developing Mowathib, signed by the school principal and stamped by the school",
              caption: "Certificate of Appreciation · Prince Abdulmajeed bin Abdulaziz High School",
            },
          ],
        },
        honestyNote:
          "Mowathib is an active school platform. Its deployment and source code are private, so public links are not available.",
      },
    },
    {
      slug: "nashat",
      index: "02",
      name: "Nashat",
      subtitle: "School Activities and Reporting System",
      category: "Full-Stack Web Platform",
      featured: true,
      status: "Live Web Platform",
      role: "Full-Stack Developer",
      contributionScope:
        "Full-stack development, including the REST API, AI-assisted writing workflow, PDF generation, and React frontend.",
      oneLine:
        "A web app for planning school activities, preparing broadcasts and reports with AI assistance, and exporting print-ready PDFs.",
      summary:
        "Nashat helps school activity coordinators spend less time formatting documents. It brings activity planning, a library of morning broadcasts, AI-assisted drafting, and PDF report generation into one Arabic-first workspace.",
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
        "Nashat homepage for preparing school activity content and reports",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/nashat-landing.png",
          alt: "Nashat homepage for school activities, broadcasts, and reports",
          caption: "Homepage",
        },
        {
          src: "/Images/nashat-assistant.png",
          alt: "Nashat writing workspace with templates for reports and morning broadcasts",
          caption: "Writing Assistant",
        },
        {
          src: "/Images/nashat-reports.jpg",
          alt: "Nashat library of school activity report templates",
          caption: "Report Templates",
        },
        {
          src: "/Images/nashat-broadcasts.jpg",
          alt: "Nashat morning broadcast library organized by school level",
          caption: "Broadcast Library",
        },
      ],
      diagramKey: "nashat",
      caseStudy: {
        problem: [
          "School activity coordinators often spend hours preparing morning broadcasts, documenting events, and formatting reports for printing or submission.",
          "These tasks are usually spread across documents, templates, and messaging tools, so keeping everything organized and consistent takes extra effort.",
        ],
        solution: [
          "Nashat brings activity planning, a morning broadcast library, report preparation, and an AI-assisted writing tool into one workspace.",
          "Users can start with a structured draft, adapt it to their school's needs, and export the finished document as a print-ready PDF without switching between tools.",
        ],
        architectureIntro:
          "The React and TypeScript frontend communicates with an ASP.NET Core REST API, which handles content requests, activity templates, and document preparation.",
        architectureLayers: [
          {
            layer: "Web Workspace",
            components: ["React", "TypeScript", "Tailwind CSS"],
            responsibility:
              "Provides an Arabic right-to-left interface for browsing broadcasts, editing drafts, and reviewing documents before printing.",
          },
          {
            layer: "Application API",
            components: ["ASP.NET Core", "REST API"],
            responsibility:
              "Processes content requests, validates input, structures AI prompts, and applies the rules used by report workflows.",
          },
          {
            layer: "AI & Document Pipeline",
            components: ["AI Content Integration", "PDF Generation"],
            responsibility:
              "Helps prepare first drafts of activities and reports, then turns the reviewed content into printable PDF documents.",
          },
        ],
        decisions: [
          {
            choice: "Dedicated workflow UI instead of a generic chat box",
            rationale:
              "Coordinators usually need a specific document, not an open-ended conversation. Forms and templates guide the process and make the result easier to review and edit.",
          },
          {
            choice: "ASP.NET Core REST API paired with React and TypeScript",
            rationale:
              "Keeps AI integration and validation on the server, while the frontend provides a responsive place to edit and preview the result.",
          },
          {
            choice: "Built-in print-ready PDF output",
            rationale:
              "Since schools often print or archive these documents, PDF export is part of the workflow itself rather than a separate step in another editor.",
          },
        ],
        challenges: [
          {
            title: "Keeping AI-assisted drafts structured and editable",
            detail:
              "An AI draft may not match a school's format on the first try. Clear sections and direct editing let the coordinator review the wording and make the final decisions.",
          },
          {
            title: "RTL typography and print layout consistency",
            detail:
              "Arabic documents need correct right-to-left layout, readable typography, and consistent page breaks so the PDF matches what the coordinator reviewed on screen.",
          },
        ],
        results: [
          "Published at nashat-seven.vercel.app for school activity planning and report preparation.",
          "Recorded more than 4,500 users overall. During the first month, Vercel Analytics recorded 3,009 visitors and 11,191 page views, including 1.3K visitors to /generator, 1.2K to the homepage, and 1K to /reports.",
          "An education-focused account, @HsM0help, shared Nashat on X. The post received 11.3K views, 155 likes, 61 bookmarks, and 29 reposts.",
        ],
        traction: {
          metrics: [
            { value: "4,500+", label: "Total Users", detail: "Including 3,009 first-month visitors" },
            { value: "11,191", label: "Page Views", detail: "First month · Vercel Analytics" },
            { value: "11.3K", label: "X Post Views", detail: "Post shared by @HsM0help" },
            { value: "155 / 61", label: "Likes / Bookmarks", detail: "29 reposts" },
          ],
          proofImages: [
            {
              src: "/Images/nashat-analytics.jpg",
              alt: "Vercel Analytics for Nashat showing 3,009 visitors and 11,191 page views over 30 days",
              caption: "Vercel Analytics · 3,009 visitors and 11,191 page views in 30 days",
            },
            {
              src: "/Images/nashat-x-proof.png",
              alt: "X post by @HsM0help about Nashat, with 11.3K views, 155 likes, 61 bookmarks, and 29 reposts",
              caption: "Nashat shared by @HsM0help on X · 11.3K views",
              link: {
                label: "View post on X",
                url: "https://x.com/HsM0help/status/2110658711861481637",
              },
            },
          ],
        },
        honestyNote:
          "Nashat is publicly available. Its source code repository is private.",
      },
    },
    {
      slug: "dvld",
      index: "03",
      name: "DVLD System",
      subtitle: "Driving and Vehicle Licensing System",
      category: "Desktop Application",
      featured: false,
      status: "Completed Desktop System",
      role: "Backend & Desktop Developer",
      contributionScope:
        "Desktop application development, 3-tier architecture, SQL Server database design, business logic, and ADO.NET data access.",
      oneLine:
        "A C# desktop application for managing driver applications, tests, license issuance, renewals, and related services.",
      summary:
        "DVLD models the main workflows of a driver and vehicle licensing department. It covers applicant records, driving tests, local and international licenses, replacements, renewals, and license detention workflows, with the business rules handled in a dedicated layer.",
      tech: ["C#", ".NET", "Windows Forms", "SQL Server", "ADO.NET", "3-Tier Architecture", "OOP"],
      githubUrl: "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
      image: "/Images/Dvld.png",
      imageAlt: "DVLD desktop application dashboard for driver and vehicle licensing services",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "dvld",
      caseStudy: {
        problem: [
          "Driver licensing involves several connected steps. An applicant must meet the requirements for each service, and actions such as issuing or renewing a license depend on the applicant's previous records and current license status.",
          "These rules need to be enforced consistently across application handling, examinations, license issuance, and follow-up services.",
        ],
        solution: [
          "I built a C# desktop application backed by SQL Server to manage applicant records, test scheduling and results, local and international license issuance, replacements for lost or damaged licenses, renewals, and detention records.",
          "The application uses a dedicated business layer to validate service requirements before data is changed, while ADO.NET handles parameterized database operations.",
        ],
        architectureIntro:
          "The application follows a 3-tier structure that separates the Windows Forms interface, business rules, and SQL Server data access.",
        architectureLayers: [
          {
            layer: "Presentation Layer",
            components: ["C# Windows Forms", "Application Screens", "Service Dashboards"],
            responsibility:
              "Provides the screens used to manage applicants, schedule tests, issue licenses, and handle renewals and replacements.",
          },
          {
            layer: "Business Logic Layer",
            components: ["C# Classes", "OOP", "Workflow Validation"],
            responsibility:
              "Applies licensing requirements, checks test results and license status, and controls the rules for each service.",
          },
          {
            layer: "Data Access Layer",
            components: ["ADO.NET", "Parameterized SQL", "SQL Server"],
            responsibility:
              "Runs parameterized queries and manages data access for people, applications, tests, drivers, and licenses.",
          },
        ],
        decisions: [
          {
            choice: "ADO.NET with SQL Server",
            rationale:
              "Using ADO.NET made the database interactions explicit and provided direct experience with SQL queries, parameters, and connection management.",
          },
          {
            choice: "A separate business logic layer",
            rationale:
              "Keeping licensing rules outside the Windows Forms event handlers makes the code easier to maintain and prevents the interface from owning business decisions.",
          },
          {
            choice: "3-tier architecture",
            rationale:
              "Separating presentation, business logic, and data access gives each part a clear responsibility and makes the application easier to change.",
          },
        ],
        challenges: [
          {
            title: "Handling multi-step licensing requirements",
            detail:
              "Each service depends on the applicant's previous steps and current license state. The business layer checks these conditions before allowing an operation to proceed.",
          },
          {
            title: "Keeping database access separate from the interface",
            detail:
              "Using a dedicated data access layer keeps SQL operations out of form code and makes database interactions more consistent through parameterized queries.",
          },
        ],
        results: [
          "Completed a multi-module desktop application covering the main driver licensing workflows.",
          "Published the project source code on GitHub.",
        ],
        honestyNote:
          "This is a completed desktop project. The source code is available in the linked GitHub repository.",
      },
    },
    {
      slug: "ai-api",
      index: "04",
      name: "AI API",
      subtitle: "Multi-Provider AI Integration API",
      category: "Backend API",
      featured: false,
      status: "Completed API Project",
      role: "Backend Developer",
      contributionScope:
        "Designed and built an ASP.NET Core Web API for integrating AI providers, handling structured prompts, configuring generation parameters, and returning model responses.",
      oneLine:
        "A unified API for sending prompts to different AI providers and receiving responses in a requested structure.",
      summary:
        "AI API provides one integration point for working with multiple AI providers. Each request can include a prompt, a JSON schema for the expected response, a temperature value, and a token limit. The API sends the request to the selected provider and returns the generated response. Current integrations include Google Gemini, Groq, and Cloudflare, with a structure that can be extended to other compatible providers using their API credentials and connection settings.",
      tech: [
        "ASP.NET Core Web API",
        "C#",
        "Google Gemini",
        "Groq",
        "Cloudflare",
      ],
      githubUrl: "https://github.com/mohmedlq/Ai_Generation_API",
      image: "/Images/ai-api.png",
      imageAlt: "AI API project preview",
      caseStudy: {
        problem: [
          "Integrating AI models into applications often means working with different provider APIs, request formats, and configuration options. Implementing each integration separately can create duplicated code and make it harder to switch providers.",
          "Applications also need control over the generated response, including its expected structure, creativity, and maximum output length.",
        ],
        solution: [
          "Built a centralized ASP.NET Core Web API that gives client applications a consistent way to send requests to supported AI providers.",
          "A request can contain a prompt, a JSON schema describing the expected output, a temperature value, and a token limit. The API uses the selected provider's configuration to send the request and return the model response.",
        ],
        architectureIntro:
          "The API acts as an integration layer between client applications and external AI providers. It receives generation settings, selects the configured provider, and handles the provider request and response.",
        architectureLayers: [
          {
            layer: "API Layer",
            components: ["ASP.NET Core Web API", "C#", "Request Validation"],
            responsibility:
              "Receives generation requests and processes the prompt, response schema, temperature, token limit, and provider selection.",
          },
          {
            layer: "Provider Integration",
            components: ["Google Gemini", "Groq", "Cloudflare"],
            responsibility:
              "Connects to the selected provider, sends the configured generation request, and handles the returned response.",
          },
          {
            layer: "Provider Configuration",
            components: ["API Keys", "Provider Settings"],
            responsibility:
              "Stores and applies the credentials and connection settings required to communicate with each supported provider.",
          },
        ],
        decisions: [
          {
            choice: "A shared API for multiple AI providers",
            rationale:
              "A common integration layer lets client applications use supported providers through one backend contract instead of implementing each provider integration themselves.",
          },
          {
            choice: "Schema-guided response generation",
            rationale:
              "Passing a JSON schema with the request helps define the expected response shape and makes generated data easier for client applications to consume.",
          },
          {
            choice: "Configurable generation parameters",
            rationale:
              "Allowing each request to set temperature and token limits gives the calling application control over generation behavior and response length.",
          },
        ],
        challenges: [
          {
            title: "Handling provider-specific request formats",
            detail:
              "AI providers can differ in their endpoints, authentication methods, and request conventions. The integration layer keeps provider communication behind a shared API so client applications do not need to manage those differences directly.",
          },
          {
            title: "Returning responses in a predictable structure",
            detail:
              "Many application workflows need structured data rather than free-form text. Supplying a JSON schema gives the model a defined output format to follow where the selected provider supports structured generation.",
          },
        ],
        results: [
          "Built a centralized ASP.NET Core API for communicating with multiple AI providers.",
          "Made the prompt, expected JSON schema, temperature, and token limit configurable for each request.",
          "Added integrations for Google Gemini, Groq, and Cloudflare, with room to extend the API to other compatible providers.",
        ],
        honestyNote:
          "The API currently integrates Google Gemini, Groq, and Cloudflare. Adding another provider may require implementing its specific authentication and request format; an API key alone is not sufficient for every provider.",
      },
    },
  ],
  additionalWork: [],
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
    quickJump: "تنقل سريع",
    quickJumpHint: "Ctrl K",
  },
  palette: {
    placeholder: "ابحث عن قسم أو مشروع أو إجراء...",
    noResults: "لم نعثر على نتائج مطابقة.",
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
    selectHint: "اضغط Enter للاختيار",
  },
  hero: {
    eyebrow: "محمد إبراهيم آدم · مطور برمجيات متكامل",
    headline: "أطوّر برمجيات تسهّل العمل وتحل مشكلات حقيقية.",
    highlightWords: ["برمجيات", "عملية"],
    bodyPrefix: "أركز في عملي على ",
    bodyStack: "ASP.NET Core و C# و React و TypeScript",
    bodySuffix:
      "، وأعمل على تطوير الأنظمة الخلفية وقواعد البيانات وواجهات الويب. يهمني أن تكون البرمجيات مفيدة في الاستخدام اليومي، مثل أنظمة متابعة الحضور وتنظيم الأنشطة المدرسية والتقارير.",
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
      "تطوير الأنظمة الخلفية، وتصميم قواعد البيانات، وبناء REST APIs وتطبيقات ويب متكاملة.",
    recentLabel: "أحدث أعمالي",
    recentValue: "مواظب (إدارة الحضور) ونشاط (الأنشطة المدرسية)",
    locationLabel: "الموقع",
    locationValue: "السعودية (متاح للعمل عن بعد)",
    shortcutTip: "استخدم Ctrl+K للتنقل بين أقسام الموقع أو تغيير المظهر.",
  },
  work: {
    eyebrow: "01 / أعمالي",
    title: "مشاريعي",
    intro:
      "مجموعة من الأنظمة التي طورتها لمعالجة احتياجات عملية، مع الاهتمام بتنظيم الكود وسهولة صيانة النظام وتطويره.",
    additionalEyebrow: "",
    additionalTitle: "",
    additionalIntro: "",
    foundationalEyebrow: "",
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
      "أركز بشكل أساسي على تطوير Backend باستخدام C# و ASP.NET Core، وتصميم قواعد البيانات باستخدام PostgreSQL و SQL Server، إلى جانب بناء الواجهات باستخدام React و TypeScript.",
    allTab: "الكل",
    filterAriaLabel: "تصفية المهارات حسب المجال",
    categories: [
      {
        index: "01",
        title: "Backend",
        summary: "تطوير APIs وتنفيذ منطق الأعمال والصلاحيات، مع تنظيم خدمات Backend قابلة للصيانة والتوسع.",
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
        summary: "بناء واجهات ويب متجاوبة وربطها بخدمات Backend بطريقة واضحة ومنظمة.",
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
        summary: "تصميم قواعد البيانات العلائقية، وتنظيم العلاقات والفهارس، وتحسين أداء الاستعلامات.",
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
        summary: "مبادئ هندسية تساعد على كتابة كود واضح يسهل فهمه وصيانته مع مرور الوقت.",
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
    headline: "أهتم بأن يعمل البرنامج كما ينبغي عندما يعتمد عليه الناس في عملهم اليومي.",
    locationNote: "مقيم في السعودية · متاح للعمل عن بعد",
    paragraphs: [
      "أنا محمد إبراهيم آدم، مطور برمجيات Full-Stack، وخلفيتي الأساسية في تطوير Backend باستخدام C# و ASP.NET Core و Entity Framework Core، والعمل مع PostgreSQL و SQL Server. أركز على بناء APIs واضحة وقواعد بيانات تعكس منطق النظام وتحافظ على ترابط بياناته.",
      "لاحقا تعلمت React و TypeScript و TanStack Query لأتمكن من تطوير التطبيق من قاعدة البيانات حتى واجهة المستخدم. والعمل على الجانبين يساعدني على تصميم تكامل أوضح بين الواجهة والخلفية ومعالجة مشكلات الربط مبكرا.",
      "تركز مشاريعي الأخيرة على احتياجات مدرسية فعلية؛ فمواظب ينظم متابعة الحضور والغياب، ونشاط يساعد في إعداد أعمال النشاط والتقارير المدرسية. أستمتع بفهم الإجراءات اليومية وتحويل الخطوات المتفرقة إلى أدوات رقمية واضحة وسهلة الاستخدام.",
    ],
    principles: [
      {
        title: "افهم طريقة العمل أولا",
        detail:
          "قبل تصميم قاعدة البيانات أو الـ API، أحرص على فهم من سيستخدم النظام، وكيف تتم العملية، وما الحالات التي يجب أن يتعامل معها.",
      },
      {
        title: "حافظ على وضوح الطبقات",
        detail:
          "الفصل الواضح بين الواجهة والـ API ومنطق الأعمال والوصول إلى البيانات يجعل فهم النظام وصيانته وتطويره أسهل.",
      },
      {
        title: "اختر الحل الأبسط المناسب",
        detail:
          "أفضل الأدوات المعروفة والأنواع الواضحة والاستعلامات الفعالة، ولا أضيف تعقيدا ما لم يكن له سبب عملي.",
      },
    ],
  },
  contact: {
    eyebrow: "04 / تواصل",
    title: "لنتحدث عن فرصة عمل أو مشروع",
    intro:
      "للتواصل بشأن فرص Backend أو Full-Stack، أو للاستفسار عن أحد المشاريع أو مناقشة فكرة تقنية، يمكنك مراسلتي عبر البريد الإلكتروني.",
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
    copyright: "محمد إبراهيم آدم · تطوير باستخدام React و TypeScript و Motion.",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "البريد",
    backToTop: "للأعلى",
  },
  caseStudy: {
    skipToContent: "انتقل إلى محتوى دراسة الحالة",
    backToWork: "العودة إلى المشاريع",
    eyebrowPrefix: "دراسة حالة",
    openLiveApp: "زيارة التطبيق",
    viewRepository: "عرض مستودع الكود",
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
    problemTitle: "المشكلة",
    solutionEyebrow: "02 / الحل",
    solutionTitle: "تنفيذ الحل",
    myContribution: "مساهمتي",
    architectureEyebrow: "03 / المعمارية",
    architectureTitle: "بنية النظام",
    decisionsEyebrow: "04 / القرارات التقنية",
    decisionsTitle: "القرارات التقنية",
    challengesEyebrow: "05 / التحديات الهندسية",
    challengesTitle: "تحديات التنفيذ",
    challengePrefix: "تحدي",
    resultsEyebrow: "06 / النتائج",
    resultsTitle: "ما تحقق",
    noteLabel: "ملاحظة:",
    allProjects: "كل المشاريع",
    nextCaseStudy: "دراسة الحالة التالية",
    notFoundCode: "404",
    notFoundTitle: "دراسة الحالة غير موجودة.",
    notFoundBody: "تعذر العثور على صفحة المشروع. ربما نُقلت الصفحة أو أزيلت.",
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
    feedsInto: "ينتقل إلى",
    mowathibTitle: "مخطط النظام / مواظب",
    mowathibBadge: "معمارية من 4 طبقات",
    mowathibCaption: "مخطط المعمارية (نشر مدرسي خاص)",
    nashatTitle: "مسار عمل منصة نشاط",
    trainingTitle: "",
    dvldTitle: "معمارية نظام التراخيص DVLD (3-Tier)",
  },
  projects: [
    {
      slug: "mowathib",
      index: "01",
      name: "مواظب | Mowathib",
      subtitle: "نظام لإدارة حضور الطلاب وغيابهم",
      category: "منصة ويب متكاملة",
      featured: true,
      status: "منتج نشط",
      role: "مطور Full-Stack",
      contributionScope:
        "تطوير Backend، وتصميم قاعدة البيانات العلائقية وتحسين الاستعلامات، وتنفيذ الصلاحيات حسب الأدوار، وبناء واجهة React.",
      oneLine:
        "نظام مدرسي لإدارة الرصد اليومي والقيود وصلاحيات المستخدمين وسجل الحضور والتقارير.",
      summary:
        "طُوّر مواظب ليتناسب مع إجراءات العمل اليومية في المدرسة. يجمع بيانات الطلاب وقيود الفصول ورصد الحضور والصلاحيات وسجل الحضور والتقارير في نظام واحد، مع Backend مبني باستخدام ASP.NET Core وقاعدة بيانات PostgreSQL.",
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
      imageAlt: "Mowathib homepage with an interactive attendance preview",
      imageWidth: 1920,
      imageHeight: 1080,
      gallery: [
        {
          src: "/Images/mowathib-landing.jpg",
          alt: "Mowathib homepage for managing school attendance",
          caption: "Homepage",
        },
        {
          src: "/Images/mowathib-dashboard.png",
          alt: "Mowathib dashboard showing class attendance and daily attendance rates",
          caption: "Attendance Dashboard",
        },
        {
          src: "/Images/mowathib-reports.jpg",
          alt: "Mowathib reports showing attendance trends and absence summaries",
          caption: "Reports and Analytics",
        },
        {
          src: "/Images/mowathib-years.png",
          alt: "Mowathib academic year and 18-week schedule settings",
          caption: "Academic Years and Weeks",
        },
      ],
      diagramKey: "mowathib",
      caseStudy: {
        problem: [
          "تحتاج المدارس إلى متابعة حضور الطلاب عبر صفوف وفصول وفترات دراسية متعددة. وعندما تكون البيانات موزعة بين ملفات Excel والكشوف الورقية، تصبح مراجعة سجل الطالب والتأكد من قيده وإعداد التقارير عملية تستغرق وقتا وجهدا.",
          "كما يحتاج النظام إلى تحديد صلاحيات كل فئة من الموظفين بدقة، مع الحفاظ على سرعة عملية رصد الحضور اليومية.",
        ],
        solution: [
          "يجمع مواظب بيانات الطلاب وقيود الفصول وسجلات الحضور اليومية في تطبيق ويب واحد. يستطيع الموظف رصد الحضور أو مراجعته بحسب الفصل والتاريخ، والاطلاع على سجل الطالب دون الحاجة إلى مطابقة ملفات متفرقة.",
          "تعتمد الواجهة على React و TypeScript، ويستخدم TanStack Query لجلب بيانات الخادم وتخزينها مؤقتا وتحديثها عند التنقل بين شاشات الفصول والتقارير.",
        ],
        architectureIntro:
          "يعتمد مواظب على معمارية Client-Server، مع فصل مسؤوليات الواجهة وطبقة API ومنطق الأعمال وقاعدة البيانات، مما يجعل كل جزء أوضح وأسهل في الصيانة والتطوير.",
        architectureLayers: [
          {
            layer: "تطبيق العميل",
            components: ["React", "TypeScript", "TanStack Query"],
            responsibility:
              "تعرض واجهات مناسبة لكل دور، وتتيح رصد الحضور وإدارة الطلاب والقيود والبحث في السجل، مع إدارة بيانات الخادم مؤقتا.",
          },
          {
            layer: "طبقة الـ API والصلاحيات",
            components: [
              "ASP.NET Core",
              "Role-Based Access Control",
              "REST Endpoints",
            ],
            responsibility:
              "تتحقق من الطلبات، وتدير المصادقة والصلاحيات المرتبطة بكل دور، وتعيد استجابات API موحدة.",
          },
          {
            layer: "منطق الأعمال والوصول للبيانات",
            components: ["C#", "Entity Framework Core", "Query Optimization"],
            responsibility:
              "تطبق قواعد القيد والحضور، وتستخدم Projections لاختيار البيانات المطلوبة فقط، مع تحسين استعلامات قاعدة البيانات.",
          },
          {
            layer: "قاعدة البيانات",
            components: ["PostgreSQL", "Relational Schema", "Indexing"],
            responsibility:
              "تخزن بيانات الطلاب والقيود والحضور في جداول مترابطة، مع فهارس تساعد على تنفيذ استعلامات السجل والتقارير.",
          },
        ],
        decisions: [
          {
            choice: "ASP.NET Core و C# للنظام الخلفي",
            rationale:
              "يوفر C# نظام أنواع واضحا، كما يقدم ASP.NET Core أدوات مدمجة لحقن التبعيات وإدارة الصلاحيات، مما يساعد على تنظيم قواعد الوصول حسب الدور.",
          },
          {
            choice: "PostgreSQL مع Entity Framework Core",
            rationale:
              "ترتبط بيانات الحضور بالطلاب والفصول والقيود، لذلك تناسبها قاعدة بيانات علائقية مثل PostgreSQL. ويساعد EF Core على التعامل مع البيانات باستعلامات واضحة ومحددة الأنواع.",
          },
          {
            choice: "React و TypeScript و TanStack Query في الواجهة",
            rationale:
              "يفصل TanStack Query بيانات الخادم عن حالة الواجهة المحلية، ويسهل إدارة التخزين المؤقت وتحديث البيانات بين شاشات الحضور.",
          },
        ],
        challenges: [
          {
            title: "نمذجة تاريخ القيد مع الحضور اليومي",
            detail:
              "قد ينتقل الطالب إلى فصل آخر أو تتغير حالة قيده خلال العام الدراسي. لذلك يجب ربط كل سجل حضور بالقيد الصحيح حتى تظل التقارير التاريخية دقيقة.",
          },
          {
            title: "أداء استعلامات السجل والتقارير",
            detail:
              "تزداد سجلات الحضور طوال العام الدراسي. واستخدام Projections واستعلامات محددة يقلل تحميل بيانات لا تحتاجها شاشات السجل والتقارير.",
          },
          {
            title: "تطبيق حدود الصلاحيات بثبات",
            detail:
              "تختلف صلاحيات الموظفين بحسب مهامهم، لذلك يتحقق النظام من الأذونات داخل طبقة API عند تنفيذ العمليات، ولا يعتمد على إخفاء الأزرار في الواجهة فقط.",
          },
        ],
        results: [
          "جمع إدارة الطلاب والقيود ورصد الحضور ومراجعة السجلات وإعداد التقارير في منصة واحدة.",
          "تنظيم التطبيق باستخدام TypeScript في الواجهة وخدمات ASP.NET Core في الخلفية، مع PostgreSQL لتخزين البيانات.",
          "حصل المشروع على شهادة شكر وتقدير من إدارة مدرسة الأمير عبد المجيد بن عبد العزيز الثانوية، موقعة من مدير المدرسة الأستاذ مساعد بن مبشر الشهري ومختومة بالختم الرسمي.",
        ],
        traction: {
          metrics: [
            { value: "1448هـ", label: "تكريم مدرسي", detail: "شهادة شكر وتقدير على تطوير مواظب" },
            { value: "موثّقة", label: "توقيع وختم", detail: "مدرسة الأمير عبد المجيد الثانوية" },
          ],
          proofImages: [
            {
              src: "/Images/mowathib-certificate.jpg",
              alt: "شهادة شكر وتقدير لتطوير نظام مواظب، موقعة من مدير المدرسة ومختومة بالختم الرسمي",
              caption: "شهادة شكر وتقدير · مدرسة الأمير عبد المجيد بن عبد العزيز الثانوية",
            },
          ],
        },
        honestyNote:
          "مواظب منصة مدرسية نشطة وخاصة؛ لذلك لا تتوفر روابط النشر أو مستودع الكود للعامة.",
      },
    },
    {
      slug: "nashat",
      index: "02",
      name: "نَشَاط | Nashat",
      subtitle: "نظام لإدارة الأنشطة والتقارير المدرسية",
      category: "منصة ويب متكاملة",
      featured: true,
      status: "منصة ويب مباشرة",
      role: "مطور Full-Stack",
      contributionScope:
        "تطوير النظام من الواجهة إلى الخلفية، بما في ذلك REST API، ومساعد صياغة المحتوى بالذكاء الاصطناعي، وتصدير PDF، وواجهة React.",
      oneLine:
        "منصة تساعد المدارس على تخطيط الأنشطة وإعداد الإذاعات والتقارير، ثم تصديرها في ملفات PDF جاهزة للطباعة.",
      summary:
        "طُورت منصة نشاط لتقليل الوقت الذي يقضيه منسقو النشاط في تنسيق المستندات يدويا. تجمع المنصة تخطيط الأنشطة ومكتبة الإذاعات الصباحية ومساعدا لصياغة المحتوى وتصدير التقارير إلى PDF ضمن واجهة عربية واحدة.",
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
          "يقضي منسقو النشاط المدرسي وقتا طويلا في إعداد الإذاعات الصباحية وتوثيق الفعاليات وتنسيق التقارير قبل طباعتها أو تسليمها.",
          "غالبا ما تتوزع هذه المهام بين ملفات النصوص والقوالب وتطبيقات المحادثة، مما يجعل تنظيم العمل والحفاظ على تنسيق موحد أكثر صعوبة.",
        ],
        solution: [
          "تجمع منصة نشاط تخطيط الأنشطة ومكتبة الإذاعات وإعداد التقارير ومساعد صياغة المحتوى في مكان واحد.",
          "يستطيع المستخدم إنشاء مسودة منظمة وتعديلها بما يناسب مدرسته، ثم تصدير النسخة النهائية إلى PDF دون الحاجة إلى الانتقال بين أدوات مختلفة.",
        ],
        architectureIntro:
          "تتصل واجهة نشاط المبنية باستخدام React و TypeScript بخدمة ASP.NET Core REST API، التي تتولى طلبات المحتوى وقوالب الأنشطة وتجهيز المستندات.",
        architectureLayers: [
          {
            layer: "مساحة عمل الويب",
            components: ["React", "TypeScript", "Tailwind CSS"],
            responsibility:
              "توفر واجهة عربية باتجاه RTL لتصفح الإذاعات وتحرير المسودات ومراجعة شكل المستند قبل الطباعة.",
          },
          {
            layer: "واجهة برمجة التطبيقات",
            components: ["ASP.NET Core", "REST API"],
            responsibility:
              "تعالج طلبات المحتوى، وتتحقق من المدخلات، وتنظم تعليمات الذكاء الاصطناعي، وتنفذ منطق إعداد التقارير.",
          },
          {
            layer: "خط الذكاء الاصطناعي والمستندات",
            components: ["AI Content Integration", "PDF Generation"],
            responsibility:
              "يساعد المستخدم على إعداد مسودات الأنشطة والتقارير، ثم يحول المحتوى بعد مراجعته إلى ملفات PDF جاهزة للطباعة.",
          },
        ],
        decisions: [
          {
            choice: "واجهة سير عمل مخصصة بدلا من صندوق دردشة عام",
            rationale:
              "يحتاج منسق النشاط إلى مستند محدد مثل تقرير أو إذاعة أو خطة، وليس إلى محادثة مفتوحة. لذلك تساعد النماذج والقوالب على الوصول إلى نتيجة واضحة يمكن مراجعتها وتعديلها.",
          },
          {
            choice: "ASP.NET Core REST API مع React و TypeScript",
            rationale:
              "يبقي منطق التكامل والتحقق في الخادم، ويوفر في المقابل واجهة سريعة لتحرير المحتوى ومعاينته.",
          },
          {
            choice: "تصدير PDF مدمج جاهز للطباعة",
            rationale:
              "تحتاج المدارس إلى طباعة التقارير وحفظها، لذلك أُضيف تصدير PDF ضمن خطوات العمل بدلا من نقل المحتوى إلى محرر خارجي.",
          },
        ],
        challenges: [
          {
            title: "إبقاء المسودات المولدة منظمة وقابلة للتعديل",
            detail:
              "قد لا تتوافق المسودة التي ينتجها الذكاء الاصطناعي مع الصيغة المطلوبة من أول مرة. لذلك تُعرض في أقسام واضحة ويمكن تعديلها قبل اعتماد النسخة النهائية.",
          },
          {
            title: "تناسق الخط العربي وتخطيط الطباعة (RTL)",
            detail:
              "تحتاج المستندات العربية إلى اتجاه RTL صحيح وخطوط واضحة وتوزيع مناسب للصفحات، حتى يظهر ملف PDF المطبوع بالشكل نفسه الذي راجعه المستخدم على الشاشة.",
          },
        ],
        results: [
          "نُشرت المنصة على nashat-seven.vercel.app لتقديم أدوات إعداد الأنشطة والتقارير المدرسية.",
          "تجاوز عدد مستخدمي المنصة 4,500 مستخدم. وخلال الشهر الأول، سجلت Vercel Analytics عدد 3,009 زائر و11,191 مشاهدة صفحة، منها 1.3K زائر لصفحة /generator و1.2K للرئيسية و1K لصفحة /reports.",
          "نشر حساب تعليمي (@HsM0help) عن المنصة على X، وحقق المنشور 11.3K مشاهدة و155 إعجابا و61 حفظا و29 إعادة نشر.",
        ],
        traction: {
          metrics: [
            { value: "4,500+", label: "إجمالي المستخدمين", detail: "منهم 3,009 زائر في الشهر الأول" },
            { value: "11,191", label: "مشاهدة صفحة", detail: "الشهر الأول · Vercel Analytics" },
            { value: "11.3K", label: "مشاهدة على X", detail: "منشور @HsM0help" },
            { value: "155 / 61", label: "إعجاب / حفظ", detail: "29 إعادة نشر" },
          ],
          proofImages: [
            {
              src: "/Images/nashat-analytics.jpg",
              alt: "إحصائيات Vercel Analytics لمنصة نشاط: 3,009 زائر و11,191 مشاهدة صفحة خلال 30 يوما",
              caption: "Vercel Analytics · 3,009 زائر و11,191 مشاهدة صفحة خلال 30 يوما",
            },
            {
              src: "/Images/nashat-x-proof.png",
              alt: "منشور @HsM0help عن نشاط على منصة X، مع 11.3K مشاهدة و155 إعجابا و61 حفظا و29 إعادة نشر",
              caption: "مشاركة منصة نشاط على X بواسطة @HsM0help · 11.3K مشاهدة",
              link: {
                label: "عرض المنشور على X",
                url: "https://x.com/HsM0help/status/2110658711861481637",
              },
            },
          ],
        },
        honestyNote: "المنصة متاحة للعامة، أما مستودع الكود المصدري فهو خاص.",
      },
    },
    {
      slug: "dvld",
      index: "03",
      name: "نظام DVLD",
      subtitle: "نظام إدارة رخص القيادة والمركبات",
      category: "تطبيق سطح مكتب",
      featured: false,
      status: "نظام سطح مكتب مكتمل",
      role: "مطور Backend وتطبيقات سطح المكتب",
      contributionScope:
        "تطوير تطبيق سطح المكتب، وبناء معمارية من ثلاث طبقات، وتصميم قاعدة بيانات SQL Server، وتنفيذ منطق الأعمال والوصول إلى البيانات باستخدام ADO.NET.",
      oneLine:
        "تطبيق C# لإدارة طلبات رخص القيادة والاختبارات وإصدار الرخص وتجديدها والخدمات المرتبطة بها.",
      summary:
        "يحاكي نظام DVLD الإجراءات الأساسية لإدارة رخص القيادة والمركبات؛ بدءا من تسجيل المتقدمين وجدولة الاختبارات، وصولا إلى إصدار الرخص المحلية والدولية واستبدال الرخص وتجديدها وإدارة حالات إيقافها. وُضعت قواعد العمل في طبقة مستقلة للتحقق من شروط كل إجراء.",
      tech: ["C#", ".NET", "Windows Forms", "SQL Server", "ADO.NET", "3-Tier Architecture", "OOP"],
      githubUrl: "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
      image: "/Images/Dvld.png",
      imageAlt: "لوحة تطبيق DVLD لإدارة خدمات رخص القيادة والمركبات",
      imageWidth: 1920,
      imageHeight: 1080,
      diagramKey: "dvld",
      caseStudy: {
        problem: [
          "تمر خدمات رخص القيادة بعدة خطوات مترابطة؛ فإصدار الرخصة أو تجديدها يعتمد على سجل المتقدم وحالة الرخصة الحالية واستيفاء المتطلبات السابقة لكل خدمة.",
          "لذلك يجب تطبيق هذه الشروط بصورة متسقة عند تسجيل الطلبات وإجراء الاختبارات وإصدار الرخص ومتابعة الخدمات اللاحقة.",
        ],
        solution: [
          "طورت تطبيق سطح مكتب باستخدام C# وSQL Server لإدارة بيانات المتقدمين، وجدولة اختبارات القيادة ونتائجها، وإصدار الرخص المحلية والدولية، واستبدال الرخص المفقودة أو التالفة، وتجديد الرخص وإدارة حالات إيقافها.",
          "يتولى منطق الأعمال التحقق من متطلبات كل خدمة قبل تنفيذ التغييرات، بينما تتولى ADO.NET تنفيذ عمليات قاعدة البيانات باستخدام استعلامات محددة المعاملات.",
        ],
        architectureIntro:
          "يتبع التطبيق معمارية من ثلاث طبقات تفصل واجهات Windows Forms عن منطق الأعمال وطبقة الوصول إلى قاعدة بيانات SQL Server.",
        architectureLayers: [
          {
            layer: "طبقة العرض",
            components: ["C# Windows Forms", "شاشات التطبيق", "لوحات الخدمات"],
            responsibility:
              "توفر الواجهات اللازمة لإدارة المتقدمين وجدولة الاختبارات وإصدار الرخص وتنفيذ خدمات التجديد والاستبدال.",
          },
          {
            layer: "طبقة منطق الأعمال",
            components: ["C# Classes", "OOP", "Workflow Validation"],
            responsibility:
              "تطبق شروط إصدار الرخص، وتتحقق من نتائج الاختبارات وحالة الرخصة، وتدير قواعد كل خدمة.",
          },
          {
            layer: "طبقة الوصول إلى البيانات",
            components: ["ADO.NET", "Parameterized SQL", "SQL Server"],
            responsibility:
              "تنفذ استعلامات SQL ذات المعاملات وتدير الوصول إلى بيانات الأشخاص والطلبات والاختبارات والسائقين والرخص.",
          },
        ],
        decisions: [
          {
            choice: "استخدام ADO.NET مع SQL Server",
            rationale:
              "جعل استخدام ADO.NET التعامل مع قاعدة البيانات مباشرا وواضحا، وأتاح تطبيق الاستعلامات والمعاملات وإدارة الاتصالات بصورة عملية.",
          },
          {
            choice: "فصل منطق الأعمال عن واجهات التطبيق",
            rationale:
              "وضع قواعد الرخص في طبقة مستقلة يمنع تكدس شروط العمل داخل أحداث Windows Forms، ويسهل صيانة القواعد وإعادة استخدامها.",
          },
          {
            choice: "اعتماد معمارية من ثلاث طبقات",
            rationale:
              "يفصل هذا التنظيم بين واجهات المستخدم ومنطق الأعمال والوصول إلى البيانات، بحيث تكون مسؤولية كل طبقة واضحة ويمكن تعديلها باستقلالية أكبر.",
          },
        ],
        challenges: [
          {
            title: "إدارة شروط إصدار الرخص متعددة الخطوات",
            detail:
              "تعتمد كل خدمة على الخطوات السابقة وحالة الرخصة الحالية. لذلك تتحقق طبقة منطق الأعمال من هذه الشروط قبل السماح بتنفيذ العملية.",
          },
          {
            title: "فصل عمليات قاعدة البيانات عن الواجهة",
            detail:
              "يساعد تخصيص طبقة للوصول إلى البيانات على إبقاء استعلامات SQL بعيدة عن شيفرة النماذج، وتنظيم التعامل مع قاعدة البيانات من خلال استعلامات ذات معاملات.",
          },
        ],
        results: [
          "إنجاز تطبيق سطح مكتب متعدد الوحدات يغطي الإجراءات الأساسية لإدارة رخص القيادة.",
          "نشر الكود المصدري للمشروع على GitHub.",
        ],
        honestyNote:
          "هذا مشروع سطح مكتب مكتمل، والكود المصدري متاح عبر مستودع GitHub المرتبط.",
      },
    },
    {
      slug: "ai-api",
      index: "04",
      name: "AI API",
      subtitle: "واجهة موحدة للتكامل مع مزودي الذكاء الاصطناعي",
      category: "نظام Backend API",
      featured: false,
      status: "مشروع API مكتمل",
      role: "مطور Backend",
      contributionScope:
        "تصميم وتطوير ASP.NET Core Web API لربط مزودي الذكاء الاصطناعي، ومعالجة التعليمات المنظمة، والتحكم في إعدادات التوليد، واستقبال استجابات النماذج.",
      oneLine:
        "واجهة API موحدة لإرسال التعليمات إلى مزودي ذكاء اصطناعي مختلفين واستقبال الاستجابات بالتنسيق المطلوب.",
      summary:
        "يوفر AI API نقطة اتصال موحدة للتعامل مع عدة مزودي ذكاء اصطناعي. يمكن أن يتضمن كل طلب Prompt وJSON Schema يحدد شكل الاستجابة المطلوبة، وقيمة Temperature، والحد الأقصى للـ Tokens. ترسل الواجهة الطلب إلى المزود المحدد وتعيد الاستجابة الناتجة. يدعم المشروع حاليا Google Gemini وGroq وCloudflare، مع إمكانية توسيعه لمزودين آخرين متوافقين من خلال إعداد بيانات الاتصال ومفاتيح API الخاصة بهم.",
      tech: [
        "ASP.NET Core Web API",
        "C#",
        "Google Gemini",
        "Groq",
        "Cloudflare",
      ],
      githubUrl: "https://github.com/mohmedlq/Ai_Generation_API",
      image: "/Images/ai-api.png",
      imageAlt: "AI API project preview",
      caseStudy: {
        problem: [
          "يتطلب ربط التطبيقات بنماذج الذكاء الاصطناعي التعامل مع واجهات API وصيغ طلبات وطرق إعداد مختلفة لكل مزود. وتنفيذ كل تكامل بصورة منفصلة قد يؤدي إلى تكرار الكود ويجعل الانتقال بين المزودين أكثر صعوبة.",
          "تحتاج التطبيقات أيضا إلى التحكم في شكل الاستجابة الناتجة، ودرجة عشوائية التوليد، والحد الأقصى لطول المخرجات.",
        ],
        solution: [
          "طورت ASP.NET Core Web API توفر طريقة موحدة لإرسال الطلبات من التطبيقات إلى مزودي الذكاء الاصطناعي المدعومين.",
          "يمكن أن يحتوي الطلب على Prompt وJSON Schema يصف بنية المخرجات المطلوبة، بالإضافة إلى Temperature وToken Limit. تستخدم الواجهة إعدادات المزود المحدد لإرسال الطلب وإرجاع استجابة النموذج.",
        ],
        architectureIntro:
          "يعمل النظام كطبقة تكامل بين التطبيقات ومزودي الذكاء الاصطناعي. يستقبل إعدادات التوليد، ويحدد المزود المطلوب، ثم يتولى إرسال الطلب ومعالجة الاستجابة.",
        architectureLayers: [
          {
            layer: "طبقة API",
            components: ["ASP.NET Core Web API", "C#", "Request Validation"],
            responsibility:
              "تستقبل طلبات التوليد وتعالج الـ Prompt والـ JSON Schema وإعدادات Temperature وToken Limit واختيار المزود.",
          },
          {
            layer: "طبقة التكامل مع المزودين",
            components: ["Google Gemini", "Groq", "Cloudflare"],
            responsibility:
              "تتصل بالمزود المحدد، وترسل طلب التوليد بالإعدادات المطلوبة، ثم تعالج الاستجابة الواردة.",
          },
          {
            layer: "إعدادات المزودين",
            components: ["API Keys", "Provider Settings"],
            responsibility:
              "تدير مفاتيح الوصول وإعدادات الاتصال اللازمة للتواصل مع كل مزود مدعوم.",
          },
        ],
        decisions: [
          {
            choice: "واجهة موحدة لعدة مزودي ذكاء اصطناعي",
            rationale:
              "تتيح طبقة التكامل المشتركة للتطبيقات استخدام المزودين المدعومين من خلال عقد API واحد، بدلا من تنفيذ تكامل منفصل مع كل مزود داخل كل تطبيق.",
          },
          {
            choice: "توجيه الاستجابة باستخدام JSON Schema",
            rationale:
              "يساعد إرسال JSON Schema مع الطلب على تحديد شكل البيانات المتوقع، ويجعل التعامل مع المخرجات أسهل داخل التطبيقات التي تستهلك الـ API.",
          },
          {
            choice: "إعدادات توليد قابلة للتخصيص",
            rationale:
              "يسمح تحديد Temperature وToken Limit لكل طلب بالتحكم في سلوك التوليد وحجم الاستجابة بحسب احتياج العملية.",
          },
        ],
        challenges: [
          {
            title: "التعامل مع اختلاف صيغ الطلبات بين المزودين",
            detail:
              "تختلف خدمات الذكاء الاصطناعي في المسارات وطرق المصادقة وصيغ الطلبات. لذلك تعزل طبقة التكامل هذه الاختلافات خلف واجهة موحدة حتى لا تضطر التطبيقات إلى التعامل معها مباشرة.",
          },
          {
            title: "إرجاع استجابات ببنية يمكن توقعها",
            detail:
              "تحتاج كثير من التطبيقات إلى بيانات منظمة بدلا من نص حر. يساعد تحديد JSON Schema على توجيه النموذج إلى التنسيق المطلوب عندما يدعم المزود المختار التوليد المنظم.",
          },
        ],
        results: [
          "تطوير ASP.NET Core API مركزية للتواصل مع عدة مزودي ذكاء اصطناعي.",
          "إتاحة تخصيص Prompt وJSON Schema وTemperature وToken Limit لكل طلب.",
          "إضافة تكاملات Google Gemini وGroq وCloudflare، مع إمكانية توسيع الواجهة لدعم مزودين آخرين متوافقين.",
        ],
        honestyNote:
          "يدعم المشروع حاليا Google Gemini وGroq وCloudflare. وقد يتطلب إضافة مزود جديد تنفيذ طريقة المصادقة وصيغة الطلب الخاصة به؛ فإضافة مفتاح API وحده لا تكفي مع جميع المزودين.",
      },
    },
  ],
  additionalWork: [],
};

export function getPortfolioContent(lang: Language): PortfolioCopy {
  return lang === "ar" ? arContent : enContent;
}

