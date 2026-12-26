export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export type ProjectStatus =
  | "Active Product"
  | "Live Web Platform"
  | "Completed Backend"
  | "Completed Desktop System";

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
  status: ProjectStatus;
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
  };
};

export const PROJECTS: Project[] = [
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
          components: ["ASP.NET Core", "Role-Based Access Control", "REST Endpoints"],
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
      ],
      honestyNote:
        "Mowathib is an active private platform. Live deployment URLs, repository links, and production screenshots are not publicly linked here.",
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
    image: "/Images/nashat.png",
    imageAlt: "Nashat web application landing interface for school activity content and report generation",
    imageWidth: 1920,
    imageHeight: 1080,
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
        "Combined activity planning, broadcast libraries, AI-assisted drafting, and print-ready PDF generation into one cohesive web tool.",
      ],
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
    imageAlt: "Swagger UI documentation showing Courses and Enrollments REST API endpoints for Training Center Backend",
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
          components: ["ASP.NET Core Controllers", "DTOs", "Swagger / OpenAPI"],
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
    imageAlt: "DVLD desktop management system dashboard showing license counts and issuing, replacement, and management services",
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
];

export type AdditionalWorkItem = {
  name: string;
  category: string;
  status: string;
  summary: string;
  tech: string[];
};

export const ADDITIONAL_WORK: AdditionalWorkItem[] = [
  {
    name: "Banking Management System",
    category: "Systems & OOP Project",
    status: "Completed",
    summary:
      "C++ console banking application featuring separate employee and customer portals, authentication, deposits, withdrawals, transfers, and persistent file-based storage.",
    tech: ["C++", "OOP", "File Persistence"],
  },
];

export type SkillCategory = {
  index: string;
  title: string;
  summary: string;
  items: string[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: "01",
    title: "Backend",
    summary: "Designing APIs, business logic, authentication, and maintainable server architectures.",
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
    summary: "Building responsive, type-safe interfaces connected cleanly to backend services.",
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
    summary: "Relational schema modeling, query optimization, and reliable data integrity.",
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
    summary: "Foundational software design practices for readable, long-lived codebases.",
    items: [
      "Object-Oriented Programming",
      "SOLID Principles",
      "Database Design",
      "Software Architecture",
      "API Design",
      "Data Structures & Algorithms",
    ],
  },
];

export const ENGINEERING_PRINCIPLES = [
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
];

export const CONTACTS = {
  name: "Mohamed Ebrahim Adam",
  role: "Full-Stack Developer",
  stackLine: "ASP.NET Core, C#, React, TypeScript",
  location: "Saudi Arabia (Available Remote)",
  email: "mohmedissa365@gmail.com",
  github: "https://github.com/mohmedlq",
  githubHandle: "github.com/mohmedlq",
  linkedin: "https://www.linkedin.com/in/mohamed-ibrahim-issa-86b960372",
  linkedinLabel: "linkedin.com/in/mohamed-ibrahim-issa",
  whatsapp: "https://wa.me/966577117504",
  phone: "+966 57 711 7504",
  phoneHref: "tel:+966577117504",
};
