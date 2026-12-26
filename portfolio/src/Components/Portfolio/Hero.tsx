import { motion } from "motion/react";
import { usePreferences } from "../../context/PreferencesContext";
import { CONTACTS, getPortfolioContent } from "../../data/portfolioContent";
import {
  Magnetic,
  SpotlightCard,
  TextReveal,
  TiltCard,
} from "../Motion/Primitives";
import LiveClock from "./LiveClock";
import { GithubIcon } from "./Icons";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroSection() {
  const { lang, isRTL } = usePreferences();
  const content = getPortfolioContent(lang);

  return (
    <section
      id="home"
      className="hero-sunlight relative border-b border-[var(--color-line)]"
    >
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Primary editorial column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="font-mono text-xs font-medium text-[var(--color-bronze)]"
            >
              {content.hero.eyebrow}
            </motion.p>

            <h1 className="mt-5 max-w-2xl text-[2.3rem] font-extrabold leading-[1.15] text-[var(--color-ink)] sm:text-[3.05rem] lg:text-[3.5rem]">
              <TextReveal
                key={lang}
                text={content.hero.headline}
                highlightWords={content.hero.highlightWords}
                delay={0.06}
                isRTL={isRTL}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg"
            >
              {content.hero.bodyPrefix}
              <span className="font-medium text-[var(--color-ink)]" dir="ltr">
                {content.hero.bodyStack}
              </span>
              {content.hero.bodySuffix}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <a
                  href="#work"
                  style={{ color: "var(--on-olive)" }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--color-olive)] px-6 py-2.5 text-sm font-semibold shadow-[0_2px_10px_rgba(73,94,69,0.22)] transition-all duration-200 hover:bg-[var(--color-olive-hover)] hover:shadow-[0_4px_14px_rgba(73,94,69,0.28)] active:scale-[0.98]"
                >
                  {content.hero.ctaPrimary}
                </a>
              </Magnetic>

              <Magnetic strength={0.16}>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-all duration-200 hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)] active:scale-[0.98]"
                >
                  {content.hero.ctaSecondary}
                </a>
              </Magnetic>

              <a
                href={CONTACTS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
              >
                <GithubIcon size={16} />
                <span>{content.hero.ctaGithub}</span>
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-7 hidden font-mono text-[11px] text-[var(--color-ink-muted)] sm:block"
            >
              {content.hero.shortcutTip}
            </motion.p>
          </div>

          {/* Right warm tactile engineering card with subtle 3D tilt + live Riyadh time */}
          <motion.aside
            aria-label={content.hero.cardHeader}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={3.5}>
              <SpotlightCard className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)] sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-line)] pb-4">
                  <span className="font-mono text-[11px] font-medium text-[var(--color-olive)]">
                    {content.hero.cardHeader}
                  </span>
                  <LiveClock />
                </div>

                <dl className="divide-y divide-[var(--color-line)] text-sm">
                  <div className="py-4">
                    <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {content.hero.primaryStackLabel}
                    </dt>
                    <dd
                      dir="ltr"
                      className={`mt-1.5 font-medium text-[var(--color-ink)] ${
                        isRTL ? "text-right" : "text-left"
                      }`}
                    >
                      {content.hero.primaryStackValue}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {content.hero.focusLabel}
                    </dt>
                    <dd className="mt-1.5 text-[var(--color-ink-secondary)]">
                      {content.hero.focusValue}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {content.hero.recentLabel}
                    </dt>
                    <dd className="mt-1.5 font-medium text-[var(--color-ink)]">
                      {content.hero.recentValue}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {content.hero.locationLabel}
                    </dt>
                    <dd className="mt-1.5 flex items-center justify-between gap-2 text-[var(--color-ink-secondary)]">
                      <span>{content.hero.locationValue}</span>
                      <span className="shrink-0 rounded-md bg-[var(--color-olive-tint)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-olive)]">
                        {content.hero.remoteReady}
                      </span>
                    </dd>
                  </div>
                </dl>
              </SpotlightCard>
            </TiltCard>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
