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
  | "Completed Desktop System"
  | "Completed API Project";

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
      "Built the backend, designed the relational data model, improved attendance queries, implemented role-based permissions, and developed the React workflows.",
    oneLine:
      "A school platform for recording attendance, managing student enrollments, reviewing attendance history, and preparing reports.",
    summary:
      "Mowathib was built around the day-to-day work of school staff. It brings student records, class enrollments, attendance entry, role-based permissions, attendance history, and reporting into one application, supported by an ASP.NET Core API and a PostgreSQL database.",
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
        "Managing attendance across several grades, classes, and academic periods can leave staff working with separate spreadsheets or paper records. Finding a student's past attendance, checking enrollment details, or preparing an administrative report then takes more time than it should.",
        "Staff members also have different responsibilities and access needs. The system must respect those role boundaries without making daily attendance entry cumbersome.",
      ],
      solution: [
        "Mowathib brings student records, class enrollments, and daily attendance into one web application. Staff can record or review attendance by class and date, with access limited to the permissions assigned to their role.",
        "The React and TypeScript frontend gives staff a clear way to work with attendance data. TanStack Query handles API data, caching, and updates as users move between class lists, student records, and reports.",
      ],
      architectureIntro:
        "Mowathib uses a client-server structure: the React application communicates with an ASP.NET Core API, which applies the system's rules and reads from or writes to PostgreSQL.",
      architectureLayers: [
        {
          layer: "Client Application",
          components: ["React", "TypeScript", "TanStack Query"],
          responsibility:
            "Provides role-specific screens for attendance entry, student and enrollment management, and attendance history. TanStack Query manages API data and caching.",
        },
        {
          layer: "API & Access Layer",
          components: ["ASP.NET Core", "Role-Based Access Control", "REST Endpoints"],
          responsibility:
            "Receives and validates requests, handles authentication, and applies role-based authorization before allowing access to protected operations.",
        },
        {
          layer: "Domain & Data Access",
          components: ["C#", "Entity Framework Core", "Query Optimization"],
          responsibility:
            "Applies enrollment and attendance rules, and uses focused projections and queries to retrieve the data each feature needs.",
        },
        {
          layer: "Database",
          components: ["PostgreSQL", "Relational Schema", "Indexing"],
          responsibility:
            "Stores student, enrollment, and attendance records in related tables, with indexes to support common lookups and reporting queries.",
        },
      ],
      decisions: [
        {
          choice: "ASP.NET Core and C# for the backend",
          rationale:
            "C# provides a clear type system, while ASP.NET Core includes dependency injection and authorization features that help keep role-specific access rules explicit and maintainable.",
        },
        {
          choice: "PostgreSQL with Entity Framework Core",
          rationale:
            "Attendance records are linked to students and their enrollments, so a relational database is a natural fit. PostgreSQL manages those relationships, while EF Core provides typed, maintainable data access.",
        },
        {
          choice: "React, TypeScript, and TanStack Query on the frontend",
          rationale:
            "TanStack Query keeps API data and caching separate from local interface state. This makes it easier to refresh attendance data and keep screens in sync after changes.",
        },
      ],
      challenges: [
        {
          title: "Modeling enrollment history alongside daily attendance",
          detail:
            "Students may move between classes or change enrollment status during the school year. Attendance needs to stay linked to the enrollment that applied at the time, so historical reports continue to reflect past records accurately.",
        },
        {
          title: "Backend query performance for attendance history and reporting",
          detail:
            "Attendance records accumulate throughout the school year. The API uses focused projections and queries so history and reports retrieve the fields they need instead of loading unnecessary data.",
        },
        {
          title: "Enforcing role boundaries consistently",
          detail:
            "Different staff members need different levels of access. The API enforces these permissions on the server, rather than relying on the frontend to hide actions a user should not perform.",
        },
      ],
      results: [
        "Brings student records, class enrollments, daily attendance, historical records, and reporting together in one platform.",
        "Built a full-stack application with a React and TypeScript frontend, an ASP.NET Core backend, and PostgreSQL storage.",
      ],
      honestyNote:
        "Mowathib is an active private school platform. Its live URL, source repository, and production screenshots are not shared publicly.",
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
      "Built the platform across the API and frontend, including REST endpoints, AI-assisted drafting workflows, and PDF export.",
    oneLine:
      "A school activity platform for preparing plans, morning broadcasts, and reports, with AI-assisted drafting and PDF export.",
    summary:
      "Nashat helps school staff prepare activity materials without rebuilding each document from scratch. It brings activity planning, a library of morning broadcasts, AI-assisted drafting, and PDF report generation into one Arabic-first workspace.",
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
    imageAlt: "Nashat landing page for school activity planning and report creation",
    imageWidth: 1920,
    imageHeight: 1080,
    diagramKey: "nashat",
    caseStudy: {
      problem: [
        "Preparing school activity materials often means writing morning broadcasts, documenting events, and formatting reports by hand. These tasks can take time away from the other work activity coordinators need to handle.",
        "When this work is spread across separate documents, templates, and chat tools, staff end up repeating the same formatting steps and have to work harder to keep documents consistent.",
      ],
      solution: [
        "Nashat brings activity planning, a morning broadcast library, report creation, and AI-assisted drafting together in one place.",
        "Staff can generate a first draft, edit it to fit their school's needs, and export the finished document as a PDF without moving the content into another editor.",
      ],
      architectureIntro:
        "The React and TypeScript frontend sends requests to an ASP.NET Core REST API. The API handles activity workflows and coordinates AI-assisted drafting and PDF preparation.",
      architectureLayers: [
        {
          layer: "Web Workspace",
          components: ["React", "TypeScript", "Tailwind CSS"],
          responsibility:
            "Provides an Arabic, right-to-left interface for browsing broadcasts, editing drafts, and reviewing documents before export.",
        },
        {
          layer: "Application API",
          components: ["ASP.NET Core", "REST API"],
          responsibility:
            "Validates requests and handles activity and report workflows, including preparing structured input for AI-assisted drafting.",
        },
        {
          layer: "AI & Document Pipeline",
          components: ["AI Content Integration", "PDF Generation"],
          responsibility:
            "Uses AI to help draft activity content and reports, then prepares the reviewed content for PDF export.",
        },
      ],
      decisions: [
        {
          choice: "A guided workflow instead of an open chat",
          rationale:
            "The main tasks have clear formats: activity plans, broadcasts, and reports. Guided inputs give staff a useful starting point, while editable drafts let them add the details specific to their school.",
        },
        {
          choice: "ASP.NET Core REST API paired with React and TypeScript",
          rationale:
            "The API keeps content-generation logic and request validation on the server. The React frontend focuses on editing and previewing the results.",
        },
        {
          choice: "Built-in print-ready PDF output",
          rationale:
            "Staff often need to print or keep school documents. Exporting to PDF directly from Nashat avoids copying the finished content into a separate editor just to format it for printing.",
        },
      ],
      challenges: [
        {
          title: "Keeping AI-assisted drafts structured and editable",
          detail:
            "AI-generated text may not match a school's wording or requirements on the first attempt. The output is presented as an editable draft so staff can review it and make changes before using it.",
        },
        {
          title: "RTL typography and print layout consistency",
          detail:
            "Arabic documents need correct right-to-left alignment and consistent page breaks. The exported PDF should keep the same readable layout that staff reviewed on screen.",
        },
      ],
      results: [
        "Published as a live web application at nashat-seven.vercel.app.",
        "Makes activity planning, broadcast references, AI-assisted drafting, and PDF export available in one place.",
      ],
      honestyNote:
        "Nashat is available as a live website. Its source repository is private and is not linked publicly.",
    },
  },
  {
    slug: "dvld",
    index: "03",
    name: "DVLD System",
    subtitle: "Driving and Vehicle License Department",
    category: "Desktop Management System",
    featured: false,
    status: "Completed Desktop System",
    role: "Backend & System Developer",
    contributionScope:
      "Built the Windows Forms application, designed the SQL Server database, and implemented the business and data access layers using a three-tier architecture and ADO.NET.",
    oneLine:
      "A C# desktop application for managing driver applications, examinations, local and international licenses, renewals, and related services.",
    summary:
      "DVLD models the main workflows of a driver licensing department. It covers applicant registration, test scheduling, license issuance, replacements, renewals, and detention-related procedures, with business rules handled separately from the user interface and database access.",
    tech: [
      "C#",
      ".NET",
      "Windows Forms",
      "SQL Server",
      "ADO.NET",
      "3-Tier Architecture",
      "OOP",
    ],
    githubUrl: "https://github.com/mohmedlq/Drivers-Vehicles-Licensing-System",
    image: "/Images/Dvld.png",
    imageAlt:
      "DVLD desktop application dashboard showing licensing services and application information",
    imageWidth: 1920,
    imageHeight: 1080,
    diagramKey: "dvld",
    caseStudy: {
      problem: [
        "Driver licensing involves several related steps, and each service has its own requirements. For example, an applicant must complete the required tests before receiving a local license, while an international license depends on holding a valid local one.",
        "These rules need to be applied consistently across applications, examinations, renewals, replacements, and detention-related services. Keeping them inside UI event handlers would make the application harder to maintain.",
      ],
      solution: [
        "Built a Windows Forms application in C# that manages the licensing workflow from applicant registration through examinations and license services.",
        "The system supports issuing local and international licenses, replacing lost or damaged licenses, processing renewals, and managing detained licenses. Business rules are handled in a separate layer, while ADO.NET manages communication with SQL Server.",
      ],
      architectureIntro:
        "The application follows a three-tier architecture that separates the Windows Forms interface, business rules, and SQL Server data access.",
      architectureLayers: [
        {
          layer: "Presentation Layer",
          components: [".NET Windows Forms", "Application Screens", "Service Dashboards"],
          responsibility:
            "Provides the screens used to register applicants, manage applications, schedule examinations, and process licensing services.",
        },
        {
          layer: "Business Logic Layer",
          components: ["C#", "Object-Oriented Design", "Workflow Validation"],
          responsibility:
            "Applies licensing requirements, validates application states, and coordinates the steps required for each service.",
        },
        {
          layer: "Data Access Layer",
          components: ["ADO.NET", "SQL Server", "Parameterized Queries"],
          responsibility:
            "Handles database connections and executes parameterized queries to read and update applicant, test, driver, and license records.",
        },
      ],
      decisions: [
        {
          choice: "ADO.NET with explicit SQL Server queries",
          rationale:
            "Using ADO.NET made database interactions explicit and provided direct experience with connections, commands, parameters, and relational data access.",
        },
        {
          choice: "Three-tier architecture",
          rationale:
            "Separating the interface, business rules, and data access keeps licensing logic out of form event handlers and makes the application easier to maintain as workflows grow.",
        },
      ],
      challenges: [
        {
          title: "Managing multi-step licensing workflows",
          detail:
            "Each service depends on the applicant's previous records and current license state. The business layer checks these requirements before allowing an operation, helping prevent invalid transitions such as issuing a license before the required tests are completed.",
        },
      ],
      results: [
        "Completed a multi-module desktop application covering applicant records, examinations, license issuance, replacements, renewals, and detention-related services.",
        "Published the project source code on GitHub.",
      ],
      honestyNote:
        "DVLD is a completed desktop project. Its source code is available in the linked GitHub repository.",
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
    tech: ["ASP.NET Core Web API", "C#", "Google Gemini", "Groq", "Cloudflare"],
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
];

export type AdditionalWorkItem = {
  name: string;
  category: string;
  status: string;
  summary: string;
  tech: string[];
};

export const ADDITIONAL_WORK: AdditionalWorkItem[] = [];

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
    summary: "Building REST APIs, implementing business rules and authorization, and organizing server-side code for ongoing maintenance.",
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
    summary: "Developing responsive React interfaces and connecting them to backend APIs with TypeScript and TanStack Query.",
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
    summary: "Designing relational schemas, maintaining data integrity, and improving SQL query performance.",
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
    summary: "Applying software design principles to keep code understandable, testable, and maintainable.",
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
    title: "Understand the workflow first",
    detail:
      "Understand how people work, the rules they follow, and the exceptions they face before designing the database, API, or interface.",
  },
  {
    title: "Make responsibilities clear",
    detail:
      "Keep interface code, API contracts, business rules, and data access separate so changes are easier to trace, debug, and maintain.",
  },
  {
    title: "Keep solutions simple and reliable",
    detail:
      "Use proven tools and explicit types. Add abstraction when it solves a real problem, and make queries retrieve only the data a feature needs.",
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
