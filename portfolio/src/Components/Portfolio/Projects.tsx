import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { usePreferences } from "../../context/PreferencesContext";
import {
  getPortfolioContent,
  type PortfolioCopy,
  type Project,
} from "../../data/portfolioContent";
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "../Motion/Primitives";
import ProjectPreviewFrame from "./ProjectPreviewFrame";
import { GithubIcon } from "./Icons";

export default function ProjectsSection() {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);
  const featuredProjects = content.projects.filter((p) => p.featured);
  const supportingProjects = content.projects.filter((p) => !p.featured);

  return (
    <section id="work" className="border-b border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* Section header */}
        <Reveal>
          <div className="grid gap-6 border-b border-[var(--color-line)] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                {content.work.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                {content.work.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base lg:col-span-5">
              {content.work.intro}
            </p>
          </div>
        </Reveal>

        {/* Flagship projects */}
        <div className="divide-y divide-[var(--color-line)]">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectRow
              key={project.slug}
              project={project}
              labels={content.work}
              reversed={index % 2 === 1}
            />
          ))}
        </div>

        {/* Supporting engineering systems */}
        <div className="mt-20 border-t border-[var(--color-line)] pt-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                  {content.work.additionalEyebrow}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                  {content.work.additionalTitle}
                </h3>
              </div>
              <p className="max-w-md text-sm text-[var(--color-ink-secondary)]">
                {content.work.additionalIntro}
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-2" staggerDelay={0.12}>
            {supportingProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <SupportingProjectCard project={project} labels={content.work} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Foundational systems work */}
        <Reveal className="mt-16 border-t border-[var(--color-line)] pt-10">
          <p className="font-mono text-xs text-[var(--color-ink-muted)]">
            {content.work.foundationalEyebrow}
          </p>
          <div className="mt-4 divide-y divide-[var(--color-line)] rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 sm:px-6">
            {content.additionalWork.map((item) => (
              <div
                key={item.name}
                className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-4">
                  <h4 className="text-base font-bold text-[var(--color-ink)]">
                    {item.name}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs text-[var(--color-bronze)]">
                    {item.category} · {item.status}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:col-span-5">
                  {item.summary}
                </p>
                <p
                  dir="ltr"
                  className="font-mono text-xs text-[var(--color-ink-secondary)] sm:col-span-3 sm:text-end"
                >
                  {item.tech.join(" / ")}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedProjectRow({
  project,
  labels,
  reversed,
}: {
  project: Project;
  labels: PortfolioCopy["work"];
  reversed: boolean;
}) {
  return (
    <Reveal y={28}>
      <article className="grid gap-8 py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
        {/* Visual panel with dual Website / Architecture templates */}
        <div
          className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <ProjectPreviewFrame project={project} compact />
        </div>

        {/* Editorial details */}
        <div
          className={`flex flex-col lg:col-span-5 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
            <span className="font-medium text-[var(--color-olive)]">
              {project.index}
            </span>
            <span aria-hidden="true" className="text-[var(--color-line-strong)]">
              /
            </span>
            <span className="rounded-md bg-[var(--color-olive-tint)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--color-olive)]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            <Link
              to={`/projects/${project.slug}`}
              className="transition-colors hover:text-[var(--color-olive)]"
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-1 text-sm font-medium text-[var(--color-bronze)]">
            {project.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-[15px]">
            {project.summary}
          </p>

          <dl className="mt-6 space-y-3 border-t border-[var(--color-line)] pt-5 text-sm">
            <div>
              <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                {labels.roleContributionLabel}
              </dt>
              <dd className="mt-1 text-[var(--color-ink)]">
                {project.role}. {project.contributionScope}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                {labels.stackLabel}
              </dt>
              <dd
                dir="ltr"
                className="mt-1.5 font-mono text-xs leading-6 text-[var(--color-ink-secondary)]"
              >
                {project.tech.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.18}>
              <Link
                to={`/projects/${project.slug}`}
                style={{ color: "var(--on-ink)" }}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--color-ink)] px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:bg-[var(--color-olive)] active:scale-[0.98]"
              >
                {labels.readCaseStudy}
              </Link>
            </Magnetic>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)]"
              >
                <span>{labels.liveApp}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
              >
                <GithubIcon size={15} />
                <span>{labels.github}</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function SupportingProjectCard({
  project,
  labels,
}: {
  project: Project;
  labels: PortfolioCopy["work"];
}) {
  return (
    <SpotlightCard className="flex h-full flex-col rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.09)]">
      {project.image && (
        <Link
          to={`/projects/${project.slug}`}
          className="block aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-line)] bg-[var(--color-surface-subtle)]"
        >
          <img
            src={project.image}
            alt={project.imageAlt ?? project.name}
            width={project.imageWidth ?? 1920}
            height={project.imageHeight ?? 1080}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--color-ink-muted)]">
          <span>
            {project.index} / {project.category}
          </span>
          <span className="rounded-md bg-[var(--color-olive-tint)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-olive)]">
            {project.status}
          </span>
        </div>

        <h4 className="mt-3 text-xl font-bold text-[var(--color-ink)]">
          <Link
            to={`/projects/${project.slug}`}
            className="transition-colors hover:text-[var(--color-olive)]"
          >
            {project.name}
          </Link>
        </h4>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
          {project.oneLine}
        </p>

        <p className="mt-4 text-xs text-[var(--color-ink-secondary)]">
          <span className="font-medium text-[var(--color-ink)]">
            {labels.roleLabel}:
          </span>{" "}
          {project.role}
        </p>

        <p
          dir="ltr"
          className="mt-3 border-t border-[var(--color-line)] pt-4 font-mono text-xs leading-6 text-[var(--color-ink-secondary)]"
        >
          {project.tech.join(" · ")}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3 pt-1">
          <motion.div whileTap={{ scale: 0.97 }}>
            <Link
              to={`/projects/${project.slug}`}
              style={{ color: "var(--on-ink)" }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold transition-colors hover:bg-[var(--color-olive)]"
            >
              {labels.caseStudyShort}
            </Link>
          </motion.div>

          {project.githubUrl && (
            <motion.div whileTap={{ scale: 0.97 }}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-line-strong)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)]"
              >
                <GithubIcon size={14} />
                <span>{labels.sourceCode}</span>
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}
