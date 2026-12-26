import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Image as ImageIcon, Layers } from "lucide-react";
import { usePreferences } from "../../context/PreferencesContext";
import type { Project } from "../../data/portfolioContent";
import ArchitectureDiagram from "./ArchitectureDiagram";
import { ParallaxVisual, SpotlightCard } from "../Motion/Primitives";

type PreviewMode = "website" | "architecture";

type ProjectPreviewFrameProps = {
  project: Project;
  compact?: boolean;
};

export default function ProjectPreviewFrame({
  project,
  compact = false,
}: ProjectPreviewFrameProps) {
  const { lang } = usePreferences();
  const hasImage = Boolean(project.image);
  const hasDiagram = Boolean(project.diagramKey);

  // Default to website screenshot when available, otherwise architecture diagram
  const [mode, setMode] = useState<PreviewMode>(
    hasImage ? "website" : "architecture"
  );

  const labels =
    lang === "ar"
      ? {
          website: "الموقع",
          architecture: "المعمارية",
          privateTitle: "معاينة خاصة",
          privateBody:
            "لقطات شاشة بيئة الإنتاج غير متاحة للعامة. يمكنك استعراض مخطط المعمارية الكامل من التبويب المجاور.",
          switchToArch: "عرض المعمارية",
        }
      : {
          website: "Website",
          architecture: "Architecture",
          privateTitle: "Private deployment",
          privateBody:
            "Production screenshots are not publicly shared for this platform. Switch to the Architecture template to inspect the full system structure.",
          switchToArch: "View Architecture",
        };

  return (
    <SpotlightCard className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-[var(--color-line-strong)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.1)]">
      {/* Top template switcher bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="hidden h-2 w-2 rounded-full bg-[var(--color-line-strong)] sm:inline-block"
          />
          <span
            dir="ltr"
            className="truncate font-mono text-[11px] text-[var(--color-ink-muted)]"
          >
            {project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : project.slug}
          </span>
        </div>

        {/* Two-template switcher: Website / Architecture */}
        {hasDiagram && (
          <div
            role="tablist"
            aria-label={`${project.name} preview templates`}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "website"}
              onClick={() => setMode("website")}
              className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === "website"
                  ? "text-[var(--on-olive)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
              style={
                mode === "website" ? { color: "var(--on-olive)" } : undefined
              }
            >
              {mode === "website" && (
                <motion.span
                  layoutId={`preview-tab-${project.slug}`}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-md bg-[var(--color-olive)]"
                />
              )}
              <ImageIcon size={12} aria-hidden="true" className="relative z-10" />
              <span className="relative z-10">{labels.website}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "architecture"}
              onClick={() => setMode("architecture")}
              className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${
                mode === "architecture"
                  ? "text-[var(--on-olive)]"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
              style={
                mode === "architecture"
                  ? { color: "var(--on-olive)" }
                  : undefined
              }
            >
              {mode === "architecture" && (
                <motion.span
                  layoutId={`preview-tab-${project.slug}`}
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-md bg-[var(--color-olive)]"
                />
              )}
              <Layers size={12} aria-hidden="true" className="relative z-10" />
              <span className="relative z-10">{labels.architecture}</span>
            </button>
          </div>
        )}
      </div>

      {/* Preview content area — exact same aspect-[16/10] footprint for both templates */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface-subtle)]">
        <AnimatePresence mode="wait" initial={false}>
          {mode === "website" ? (
            <motion.div
              key="website"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {hasImage ? (
                <Link
                  to={`/projects/${project.slug}`}
                  className="block h-full w-full"
                >
                  <ParallaxVisual className="h-full w-full">
                    <img
                      src={project.image}
                      alt={project.imageAlt ?? project.name}
                      width={project.imageWidth ?? 1920}
                      height={project.imageHeight ?? 1080}
                      fetchPriority={project.featured ? "high" : "auto"}
                      loading={project.featured ? "eager" : "lazy"}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </ParallaxVisual>
                </Link>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--schematic-bg)] px-6 text-center">
                  <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                    {labels.privateTitle}
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {labels.privateBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode("architecture")}
                    style={{ color: "var(--on-olive)" }}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--color-olive)] px-4 py-2 text-xs font-semibold transition-colors hover:bg-[var(--color-olive-hover)]"
                  >
                    <Layers size={14} aria-hidden="true" />
                    <span>{labels.switchToArch}</span>
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full"
            >
              {project.diagramKey && (
                <ArchitectureDiagram
                  project={project.diagramKey}
                  compact={compact}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
}
