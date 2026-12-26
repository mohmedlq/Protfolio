import { motion } from "motion/react";
import { usePreferences } from "../../context/PreferencesContext";
import { getPortfolioContent } from "../../data/portfolioContent";

type DiagramKey = "mowathib" | "nashat" | "training-center" | "dvld";

type ArchitectureDiagramProps = {
  project: DiagramKey;
  compact?: boolean;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ArchitectureDiagram({
  project,
  compact = false,
}: ArchitectureDiagramProps) {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);

  if (project === "mowathib") {
    return (
      <figure
        style={{ backgroundColor: "var(--schematic-bg)" }}
        className={`flex h-full w-full flex-col justify-between ${
          compact ? "p-4 sm:p-5" : "p-5 sm:p-7"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[var(--color-line)] pb-2.5">
          <span className="font-mono text-[11px] text-[var(--color-ink-secondary)]">
            {content.diagrams.mowathibTitle}
          </span>
          <span className="font-mono text-[11px] font-medium text-[var(--color-olive)]">
            {content.diagrams.mowathibBadge}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center py-2">
          <svg
            style={{ direction: "ltr", unicodeBidi: "isolate" }}
            viewBox="0 0 800 390"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Mowathib architecture diagram showing React and TanStack Query client communicating with ASP.NET Core role-based API, Entity Framework Core domain layer, and PostgreSQL database"
            className="h-full max-h-[380px] w-full"
            
          >
            <defs>
              <marker
                id="arrow-olive"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--olive)" />
              </marker>
            </defs>

            {/* Column 1: Client */}
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            >
              <rect
                x="14"
                y="18"
                width="224"
                height="352"
                rx="12"
                fill="var(--surface)"
                stroke="var(--line-strong)"
                strokeWidth="1.4"
              />
              <path
                d="M14 30 a12 12 0 0 1 12 -12 h200 a12 12 0 0 1 12 12 v26 h-224 z"
                fill="var(--olive-tint)"
              />
              <text
                x="32"
                y="41"
                fill="var(--olive)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
                fontWeight="500"
              >
                01. CLIENT WEB APP
              </text>
              <text
                x="32"
                y="90"
                fill="var(--ink)"
                fontFamily="Manrope, sans-serif"
                fontSize="17"
                fontWeight="700"
              >
                React + TypeScript
              </text>
              <text
                x="32"
                y="114"
                fill="var(--ink-secondary)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                TanStack Query Cache
              </text>

              <line
                x1="32"
                y1="136"
                x2="220"
                y2="136"
                stroke="var(--line)"
                strokeWidth="1.2"
              />
              <text
                x="32"
                y="168"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                Daily Attendance Sheet
              </text>
              <text
                x="32"
                y="200"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                Student Enrollments
              </text>
              <text
                x="32"
                y="232"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                Attendance History
              </text>
              <text
                x="32"
                y="264"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                Administrative Reports
              </text>

              <rect
                x="32"
                y="296"
                width="188"
                height="48"
                rx="8"
                fill="var(--paper)"
                stroke="var(--line)"
              />
              <text
                x="126"
                y="325"
                textAnchor="middle"
                fill="var(--ink-secondary)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
              >
                Role-Scoped Views
              </text>
            </motion.g>

            {/* Arrow 1 -> 2 */}
            <motion.line
              x1="242"
              y1="194"
              x2="282"
              y2="194"
              stroke="var(--olive)"
              strokeWidth="2"
              markerEnd="url(#arrow-olive)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.25, ease: EASE }}
            />
            <text
              x="262"
              y="181"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="500"
            >
              HTTPS
            </text>

            {/* Column 2: API & Domain */}
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE }}
            >
              <rect
                x="288"
                y="18"
                width="242"
                height="352"
                rx="12"
                fill="var(--surface)"
                stroke="var(--olive)"
                strokeWidth="1.6"
              />
              <path
                d="M288 30 a12 12 0 0 1 12 -12 h218 a12 12 0 0 1 12 12 v26 h-242 z"
                fill="var(--olive)"
              />
              <text
                x="306"
                y="41"
                fill="var(--on-olive)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
                fontWeight="500"
              >
                02. ASP.NET CORE API
              </text>
              <text
                x="306"
                y="90"
                fill="var(--ink)"
                fontFamily="Manrope, sans-serif"
                fontSize="17"
                fontWeight="700"
              >
                C# Backend Services
              </text>

              <rect
                x="306"
                y="112"
                width="206"
                height="66"
                rx="8"
                fill="var(--paper)"
                stroke="var(--line)"
              />
              <text
                x="322"
                y="139"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="14"
                fontWeight="600"
              >
                RBAC Policy Layer
              </text>
              <text
                x="322"
                y="161"
                fill="var(--ink-secondary)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11.5"
              >
                Role &amp; Scope Guards
              </text>

              <rect
                x="306"
                y="194"
                width="206"
                height="68"
                rx="8"
                fill="var(--paper)"
                stroke="var(--line)"
              />
              <text
                x="322"
                y="222"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="14"
                fontWeight="600"
              >
                Attendance Domain
              </text>
              <text
                x="322"
                y="245"
                fill="var(--ink-secondary)"
                fontFamily="Inter, sans-serif"
                fontSize="12.5"
              >
                Enrollments, Logs, Reports
              </text>

              <rect
                x="306"
                y="278"
                width="206"
                height="68"
                rx="8"
                fill="var(--bronze-tint)"
                stroke="var(--bronze-line)"
                strokeOpacity="0.65"
              />
              <text
                x="322"
                y="306"
                fill="var(--ink)"
                fontFamily="Inter, sans-serif"
                fontSize="14"
                fontWeight="600"
              >
                Entity Framework Core
              </text>
              <text
                x="322"
                y="329"
                fill="var(--ink-secondary)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="11.5"
              >
                Projections &amp; Tuning
              </text>
            </motion.g>

            {/* Arrow 2 -> 3 */}
            <motion.line
              x1="534"
              y1="194"
              x2="574"
              y2="194"
              stroke="var(--olive)"
              strokeWidth="2"
              markerEnd="url(#arrow-olive)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.36, ease: EASE }}
            />
            <text
              x="554"
              y="181"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
              fontWeight="500"
            >
              SQL
            </text>

            {/* Column 3: PostgreSQL */}
            <motion.g
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE }}
            >
              <rect
                x="580"
                y="18"
                width="206"
                height="352"
                rx="12"
                fill="var(--surface)"
                stroke="var(--line-strong)"
                strokeWidth="1.4"
              />
              <path
                d="M580 30 a12 12 0 0 1 12 -12 h182 a12 12 0 0 1 12 12 v26 h-206 z"
                fill="var(--bronze-tint)"
              />
              <text
                x="598"
                y="41"
                fill="var(--bronze)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
                fontWeight="500"
              >
                03. DATA STORE
              </text>
              <text
                x="598"
                y="90"
                fill="var(--ink)"
                fontFamily="Manrope, sans-serif"
                fontSize="17"
                fontWeight="700"
              >
                PostgreSQL
              </text>
              <text
                x="598"
                y="114"
                fill="var(--ink-secondary)"
                fontFamily="Inter, sans-serif"
                fontSize="13.5"
              >
                Normalized Schema
              </text>

              <line
                x1="598"
                y1="136"
                x2="768"
                y2="136"
                stroke="var(--line)"
                strokeWidth="1.2"
              />
              <text
                x="598"
                y="170"
                fill="var(--ink)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="13"
              >
                users &amp; roles
              </text>
              <text
                x="598"
                y="204"
                fill="var(--ink)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="13"
              >
                students
              </text>
              <text
                x="598"
                y="238"
                fill="var(--ink)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="13"
              >
                enrollments
              </text>
              <text
                x="598"
                y="272"
                fill="var(--ink)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="13"
              >
                attendance_logs
              </text>
              <text
                x="598"
                y="306"
                fill="var(--ink)"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="13"
              >
                report_views
              </text>
            </motion.g>
          </svg>
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] pt-2.5 text-xs text-[var(--color-ink-secondary)]">
          <span>{content.diagrams.mowathibCaption}</span>
          <span dir="ltr" className="font-mono text-[11px]">
            ASP.NET Core + PostgreSQL + React
          </span>
        </figcaption>
      </figure>
    );
  }

  const flowByProject: Record<
    Exclude<DiagramKey, "mowathib">,
    { title: string; steps: { label: string; title: string; detail: string }[] }
  > = {
    nashat: {
      title: content.diagrams.nashatTitle,
      steps: [
        {
          label: "01. CLIENT",
          title: "React + TypeScript Workspace",
          detail: "Activity forms, broadcast library, inline RTL editor",
        },
        {
          label: "02. API",
          title: "ASP.NET Core REST API",
          detail: "Validation, structured prompt assembly, report rules",
        },
        {
          label: "03. OUTPUT",
          title: "AI Drafting + PDF Export",
          detail: "Editable school content formatted for print-ready PDF",
        },
      ],
    },
    "training-center": {
      title: content.diagrams.trainingTitle,
      steps: [
        {
          label: "01. API",
          title: "ASP.NET Core Controllers",
          detail: "Courses, Enrollments, Students, Instructors + Swagger",
        },
        {
          label: "02. DOMAIN",
          title: "SOLID Business Services",
          detail: "Enrollment rules, course status checks, DTO mapping",
        },
        {
          label: "03. DATA",
          title: "EF Core + SQL Server",
          detail: "Relational schema with foreign-key integrity",
        },
      ],
    },
    dvld: {
      title: content.diagrams.dvldTitle,
      steps: [
        {
          label: "01. UI",
          title: ".NET Desktop Forms",
          detail: "Issuing, tests, renewals, replacements, detentions",
        },
        {
          label: "02. BUSINESS",
          title: "C# OOP Domain Layer",
          detail: "Prerequisite checks and license lifecycle state",
        },
        {
          label: "03. DATA",
          title: "ADO.NET + SQL Server",
          detail: "Parameterized SQL queries across licensing tables",
        },
      ],
    },
  };

  const config = flowByProject[project];

  return (
    <figure
      style={{ backgroundColor: "var(--schematic-bg)" }}
      className={`flex h-full w-full flex-col justify-between ${
        compact ? "p-4 sm:p-6" : "rounded-2xl border border-[var(--color-line)] p-5 sm:p-7"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--color-line)] pb-3">
        <span className="font-mono text-[11px] text-[var(--color-ink-secondary)]">
          {config.title}
        </span>
        <span className="font-mono text-[11px] font-medium text-[var(--color-olive)]">
          {content.diagrams.systemFlow}
        </span>
      </div>
      <div dir="ltr" className="my-auto grid gap-4 md:grid-cols-3">
        {config.steps.map((step, idx) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
            className="flex flex-col justify-between rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <p className="font-mono text-[11px] font-medium text-[var(--color-olive)]">
                {step.label}
              </p>
              <h4 className="mt-2.5 text-sm font-bold leading-snug text-[var(--color-ink)]">
                {step.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {step.detail}
              </p>
            </div>
            {idx < config.steps.length - 1 && (
              <p className="mt-4 font-mono text-[10px] text-[var(--color-bronze)] md:text-right">
                {content.diagrams.feedsInto} 0{idx + 2}
              </p>
            )}
          </motion.div>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] pt-2.5 text-xs text-[var(--color-ink-secondary)]">
        <span>{config.title}</span>
        <span dir="ltr" className="font-mono text-[11px]">
          {content.diagrams.systemFlow}
        </span>
      </figcaption>
    </figure>
  );
}
