import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePreferences } from "../../context/PreferencesContext";
import { getPortfolioContent } from "../../data/portfolioContent";
import { Reveal, SpotlightCard } from "../Motion/Primitives";

export default function SkillsSection() {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);
  const [selected, setSelected] = useState<string>("ALL");

  const filterOptions = [
    { key: "ALL", label: content.skills.allTab },
    ...content.skills.categories.map((c) => ({ key: c.title, label: c.title })),
  ];

  const visibleCategories =
    selected === "ALL"
      ? content.skills.categories
      : content.skills.categories.filter((c) => c.title === selected);

  return (
    <section
      id="skills"
      className="border-b border-[var(--color-line)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky left editorial column */}
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                {content.skills.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                {content.skills.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-secondary)] sm:text-base">
                {content.skills.intro}
              </p>

              {/* Interactive discipline filter */}
              <div
                role="tablist"
                aria-label={content.skills.filterAriaLabel}
                className="mt-7 flex flex-wrap gap-2"
              >
                {filterOptions.map((option) => {
                  const isActive = selected === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelected(option.key)}
                      style={isActive ? { color: "var(--on-olive)" } : undefined}
                      className={`relative min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? ""
                          : "border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-ink-secondary)] hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skills-filter-active"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-0 rounded-lg bg-[var(--color-olive)]"
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right animated capability cards */}
          <div className="lg:col-span-8">
            <motion.div layout className="space-y-5">
              <AnimatePresence mode="popLayout">
                {visibleCategories.map((category) => (
                  <motion.div
                    key={category.title}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <SpotlightCard className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] p-6 transition-colors duration-200 hover:border-[var(--color-line-strong)] sm:p-7">
                      <div className="grid gap-5 sm:grid-cols-12 sm:gap-6">
                        <div className="sm:col-span-5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                              {category.index}
                            </span>
                            <h3 className="text-lg font-bold text-[var(--color-ink)]">
                              {category.title}
                            </h3>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                            {category.summary}
                          </p>
                        </div>

                        <ul className="grid grid-cols-1 gap-2.5 sm:col-span-7 sm:grid-cols-2 sm:ps-2">
                          {category.items.map((skill) => (
                            <li
                              key={skill}
                              className="flex items-center gap-2.5 rounded-lg border border-transparent bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] transition-all duration-200 hover:border-[var(--color-line)] hover:translate-x-0.5"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-olive)]"
                              />
                              <span dir="ltr">{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
