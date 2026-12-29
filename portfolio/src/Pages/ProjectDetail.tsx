import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight,ArrowUpRight ,ExternalLink } from "lucide-react";
import NavBar from "../Components/Portfolio/NavBar";
import Footer from "../Components/Portfolio/Footer";
import ArchitectureDiagram from "../Components/Portfolio/ArchitectureDiagram";
import ProjectPreviewFrame from "../Components/Portfolio/ProjectPreviewFrame";
import { GithubIcon } from "../Components/Portfolio/Icons";
import {
  Magnetic,
  Reveal,
  SpotlightCard,
  TextReveal,
} from "../Components/Motion/Primitives";
import { usePreferences } from "../context/PreferencesContext";
import { getPortfolioContent } from "../data/portfolioContent";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRTL } = usePreferences();
  const content = getPortfolioContent(lang);
  const projectIndex = content.projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? content.projects[projectIndex] : undefined;

  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    if (project) {
      document.title = `${project.name} | ${content.brandName}`;
    } else {
      document.title = `${content.caseStudy.notFoundTitle} | ${content.brandName}`;
    }
    return () => {
      document.title = content.metaTitle;
    };
  }, [content.brandName, content.caseStudy.notFoundTitle, content.metaTitle, project]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
        <NavBar activeSection="work" />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
          <p className="font-mono text-xs text-[var(--color-bronze)]">
            {content.caseStudy.notFoundCode}
          </p>
          <h1 className="mt-3 text-3xl font-bold text-[var(--color-ink)]">
            {content.caseStudy.notFoundTitle}
          </h1>
          <p className="mt-3 max-w-md text-base text-[var(--color-ink-secondary)]">
            {content.caseStudy.notFoundBody}
          </p>
          <div className="mt-8">
            <Link
              to="/#work"
              style={{ color: "var(--on-olive)" }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-olive)] px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--color-olive-hover)]"
            >
              <BackArrow size={16} aria-hidden="true" />
              <span>{content.caseStudy.returnToWork}</span>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const nextProject =
    content.projects[(projectIndex + 1) % content.projects.length];

  return (
    <div className="paper-grain flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a
        href="#case-study-main"
        style={{ color: "var(--on-ink)" }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--color-ink)] focus:px-4 focus:py-2 focus:text-sm"
      >
        {content.caseStudy.skipToContent}
      </a>

      <NavBar activeSection="work" />

      <main id="case-study-main" className="flex-1">
        {/* Case study header */}
        <header className="hero-sunlight border-b border-[var(--color-line)]">
          <div className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
            <Link
              to="/#work"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
            >
              <BackArrow size={16} aria-hidden="true" />
              <span>{content.caseStudy.backToWork}</span>
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="font-mono text-xs font-medium text-[var(--color-olive)]"
                >
                  {content.caseStudy.eyebrowPrefix} {project.index} ·{" "}
                  {project.category}
                </motion.p>
                <h1 className="mt-3 text-4xl font-extrabold leading-tight text-[var(--color-ink)] sm:text-5xl">
                  <TextReveal
                    key={`${lang}-${project.slug}`}
                    text={project.name}
                    delay={0.06}
                    isRTL={isRTL}
                  />
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="mt-2 text-lg font-medium text-[var(--color-bronze)]"
                >
                  {project.subtitle}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.24 }}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg"
                >
                  {project.summary}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end"
              >
                {project.liveUrl && (
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "var(--on-olive)" }}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--color-olive)] px-5 py-2.5 text-sm font-semibold shadow-[0_2px_10px_rgba(73,94,69,0.2)] transition-colors hover:bg-[var(--color-olive-hover)]"
                    >
                      <span>{content.caseStudy.openLiveApp}</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </Magnetic>
                )}

                {project.githubUrl && (
                  <Magnetic strength={0.16}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)]"
                    >
                      <GithubIcon size={16} />
                      <span>{content.caseStudy.viewRepository}</span>
                    </a>
                  </Magnetic>
                )}
              </motion.div>
            </div>

            {/* Metadata strip */}
            <dl className="mt-12 grid gap-6 border-t border-[var(--color-line)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {content.caseStudy.statusLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[var(--color-ink)]">
                  {project.status}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {content.caseStudy.roleLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-[var(--color-ink)]">
                  {project.role}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {content.caseStudy.technologiesLabel}
                </dt>
                <dd
                  dir="ltr"
                  className={`mt-1.5 font-mono text-xs leading-6 text-[var(--color-ink-secondary)] ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  {project.tech.join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        {/* Primary visual with dual Website / Architecture templates */}
        <div className="border-b border-[var(--color-line)] bg-[var(--color-surface)]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
            <Reveal y={20}>
              <ProjectPreviewFrame project={project} />
            </Reveal>
          </div>
        </div>

        {/* Long-form case study body */}
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Sticky desktop TOC */}
            <aside className="hidden lg:col-span-3 lg:block">
              <nav aria-label="Case study sections" className="sticky top-24">
                <p className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                  {content.caseStudy.onThisPage}
                </p>
                <ul className="mt-4 space-y-2.5 border-s border-[var(--color-line)] ps-4">
                  {content.caseStudy.toc.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block text-sm text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-olive)]"
                      >
                        {section.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Editorial narrative */}
            <div className="space-y-16 lg:col-span-9">
              {/* 01. Problem */}
              <Reveal>
                <section id="problem" className="scroll-mt-24">
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.problemEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.problemTitle}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                    {project.caseStudy.problem.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 02. Solution */}
              <Reveal>
                <section
                  id="solution"
                  className="scroll-mt-24 border-t border-[var(--color-line)] pt-12"
                >
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.solutionEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.solutionTitle}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                    {project.caseStudy.solution.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-6 rounded-xl border border-[var(--color-line)] bg-[var(--color-olive-tint)]/70 px-5 py-4">
                    <p className="font-mono text-[11px] font-medium text-[var(--color-olive)]">
                      {content.caseStudy.myContribution}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
                      {project.contributionScope}
                    </p>
                  </div>
                </section>
              </Reveal>

              {/* 03. Architecture */}
              <Reveal>
                <section
                  id="architecture"
                  className="scroll-mt-24 border-t border-[var(--color-line)] pt-12"
                >
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.architectureEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.architectureTitle}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-ink-secondary)]">
                    {project.caseStudy.architectureIntro}
                  </p>

                  {project.diagramKey && project.image && (
                    <div className="mt-8">
                      <ArchitectureDiagram project={project.diagramKey} />
                    </div>
                  )}

                  <div className="mt-8 divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 sm:px-6">
                    {project.caseStudy.architectureLayers.map((layer) => (
                      <div
                        key={layer.layer}
                        className="grid gap-3 py-5 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-4">
                          <h3 className="text-sm font-bold text-[var(--color-ink)]">
                            {layer.layer}
                          </h3>
                          <p
                            dir="ltr"
                            className={`mt-1 font-mono text-xs text-[var(--color-bronze)] ${
                              isRTL ? "text-right" : "text-left"
                            }`}
                          >
                            {layer.components.join(", ")}
                          </p>
                        </div>
                        <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:col-span-8">
                          {layer.responsibility}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 04. Technical Decisions */}
              <Reveal>
                <section
                  id="decisions"
                  className="scroll-mt-24 border-t border-[var(--color-line)] pt-12"
                >
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.decisionsEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.decisionsTitle}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {project.caseStudy.decisions.map((decision) => (
                      <SpotlightCard
                        key={decision.choice}
                        className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-line-strong)]"
                      >
                        <h3 className="text-base font-bold text-[var(--color-ink)]">
                          {decision.choice}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                          {decision.rationale}
                        </p>
                      </SpotlightCard>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 05. Engineering Challenges */}
              <Reveal>
                <section
                  id="challenges"
                  className="scroll-mt-24 border-t border-[var(--color-line)] pt-12"
                >
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.challengesEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.challengesTitle}
                  </h2>
                  <div className="mt-6 divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]">
                    {project.caseStudy.challenges.map((challenge, idx) => (
                      <div key={challenge.title} className="py-6">
                        <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                          {content.caseStudy.challengePrefix} 0{idx + 1}
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[var(--color-ink)]">
                          {challenge.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                          {challenge.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 06. Results */}
              <Reveal>
                <section
                  id="results"
                  className="scroll-mt-24 border-t border-[var(--color-line)] pt-12"
                >
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {content.caseStudy.resultsEyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
                    {content.caseStudy.resultsTitle}
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.caseStudy.results.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base leading-relaxed text-[var(--color-ink-secondary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-olive)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {project.caseStudy.traction && (
                    <div className="mt-8 space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {project.caseStudy.traction.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-4"
                          >
                            <p
                              dir="ltr"
                              className="font-display text-2xl font-extrabold text-[var(--color-ink)]"
                            >
                              {metric.value}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-[var(--color-olive)]">
                              {metric.label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">
                              {metric.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-5 md:grid-cols-2">
                        {project.caseStudy.traction.proofImages.map((proof) => (
                          <figure
                            key={proof.src}
                            className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--color-paper)]">
                              <img
                                src={proof.src}
                                alt={proof.alt}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <figcaption className="border-t border-[var(--color-line)] px-4 py-2.5 font-mono text-[11px] text-[var(--color-ink-secondary)]">
                              <span>{proof.caption}</span>
                              {proof.link && (
                                <a
                                  href={proof.link.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-1.5 flex items-center gap-1 text-[var(--color-ink)] underline underline-offset-4 transition-opacity hover:opacity-75"
                                >
                                  {proof.link.label}
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                              )}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.caseStudy.honestyNote && (
                    <p className="mt-6 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-4 text-sm text-[var(--color-ink-secondary)]">
                      <span className="font-mono text-xs font-medium text-[var(--color-ink)]">
                        {content.caseStudy.noteLabel}{" "}
                      </span>
                      {project.caseStudy.honestyNote}
                    </p>
                  )}
                </section>
              </Reveal>

              {/* Next project navigation */}
              <div className="flex flex-col justify-between gap-4 border-t border-[var(--color-line)] pt-10 sm:flex-row sm:items-center">
                <Link
                  to="/#work"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
                >
                  <BackArrow size={16} aria-hidden="true" />
                  <span>{content.caseStudy.allProjects}</span>
                </Link>

                <Magnetic strength={0.14}>
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className="group inline-flex min-h-[44px] flex-col items-start rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-bronze-line)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:items-end"
                  >
                    <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {content.caseStudy.nextCaseStudy}
                    </span>
                    <span className="mt-0.5 text-sm font-bold text-[var(--color-ink)] group-hover:text-[var(--color-olive)]">
                      {nextProject.name}: {nextProject.subtitle}
                    </span>
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
