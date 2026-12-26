import { usePreferences } from "../../context/PreferencesContext";
import { getPortfolioContent } from "../../data/portfolioContent";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "../Motion/Primitives";

export default function AboutSection() {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);

  return (
    <section id="about" className="border-b border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
            {content.about.eyebrow}
          </p>

          <div className="mt-4 grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left pull statement */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-tight text-[var(--color-ink)] sm:text-[2.2rem]">
                {content.about.headline}
              </h2>

              <p className="mt-5 font-mono text-xs text-[var(--color-olive)]">
                {content.about.locationNote}
              </p>
            </div>

            {/* Right authentic narrative */}
            <div className="space-y-5 text-base leading-relaxed text-[var(--color-ink-secondary)] lg:col-span-7">
              {content.about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Engineering principles */}
        <StaggerGroup
          className="mt-16 grid gap-6 border-t border-[var(--color-line)] pt-12 md:grid-cols-3"
          staggerDelay={0.1}
        >
          {content.about.principles.map((principle, idx) => (
            <StaggerItem key={idx}>
              <SpotlightCard className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-line-strong)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]">
                <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                  0{idx + 1}
                </p>
                <h3 className="mt-2.5 text-base font-bold text-[var(--color-ink)]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {principle.detail}
                </p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
