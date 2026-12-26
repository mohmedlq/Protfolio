import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Layers,
} from "lucide-react";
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

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [
            {
              src: project.image,
              alt: project.imageAlt ?? project.name,
              caption: "",
            },
          ]
        : [];

  const hasImage = slides.length > 0;
  const hasGallery = slides.length > 1;
  const hasDiagram = Boolean(project.diagramKey);

  const [mode, setMode] = useState<PreviewMode>(
    hasImage ? "website" : "architecture"
  );
  const [slideIndex, setSlideIndex] = useState(0);

  const currentSlide = slides[slideIndex % Math.max(slides.length, 1)];

  function goPrev(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function goNext(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setSlideIndex((prev) => (prev + 1) % slides.length);
  }

  const labels =
    lang === "ar"
      ? {
          website: "الموقع",
          architecture: "المعمارية",
          prev: "الصورة السابقة",
          next: "الصورة التالية",
          privateTitle: "معاينة خاصة",
          privateBody:
            "لقطات شاشة بيئة الإنتاج غير متاحة للعامة. يمكنك استعراض مخطط المعمارية الكامل من التبويب المجاور.",
          switchToArch: "عرض المعمارية",
        }
      : {
          website: "Website",
          architecture: "Architecture",
          prev: "Previous screenshot",
          next: "Next screenshot",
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
                mode === "architecture" ? { color: "var(--on-olive)" } : undefined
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
              className="relative h-full w-full"
            >
              {hasImage && currentSlide ? (
                <>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block h-full w-full"
                  >
                    <ParallaxVisual className="h-full w-full">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={currentSlide.src}
                          src={currentSlide.src}
                          alt={currentSlide.alt}
                          width={project.imageWidth ?? 1920}
                          height={project.imageHeight ?? 1080}
                          initial={{ opacity: 0.2, scale: 1.01 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.2 }}
                          transition={{ duration: 0.25 }}
                          fetchPriority={project.featured ? "high" : "auto"}
                          loading={project.featured ? "eager" : "lazy"}
                          className="h-full w-full object-cover object-top"
                        />
                      </AnimatePresence>
                    </ParallaxVisual>
                  </Link>

                  {/* Gallery controls when multiple screenshots exist */}
                  {hasGallery && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={labels.prev}
                        className="absolute left-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
                      >
                        <ChevronLeft size={18} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={labels.next}
                        className="absolute right-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75"
                      >
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-3 pt-8">
                        <span className="truncate font-mono text-[11px] font-medium text-white/95">
                          {currentSlide.caption || `${slideIndex + 1} / ${slides.length}`}
                        </span>

                        <div className="pointer-events-auto flex items-center gap-1.5">
                          {slides.map((slide, idx) => (
                            <button
                              key={slide.src}
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                event.stopPropagation();
                                setSlideIndex(idx);
                              }}
                              aria-label={`${idx + 1} / ${slides.length}`}
                              className={`h-2 rounded-full transition-all ${
                                idx === slideIndex
                                  ? "w-5 bg-white"
                                  : "w-2 bg-white/45 hover:bg-white/75"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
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
