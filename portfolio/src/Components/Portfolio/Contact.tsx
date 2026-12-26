import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { usePreferences } from "../../context/PreferencesContext";
import { CONTACTS, getPortfolioContent } from "../../data/portfolioContent";
import { Magnetic, Reveal } from "../Motion/Primitives";
import { GithubIcon, LinkedinIcon } from "./Icons";
import cvFileUrl from "../../data/Mohamed_Issa_Resume_2026-11-30.pdf";

export default function ContactSection() {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACTS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="contact-warmth bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left invitation */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium text-[var(--color-bronze)]">
                {content.contact.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
                {content.contact.title}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink-secondary)]">
                {content.contact.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <a
                    href={`mailto:${CONTACTS.email}`}
                    style={{ color: "var(--on-olive)" }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--color-olive)] px-6 py-2.5 text-sm font-semibold shadow-[0_2px_10px_rgba(73,94,69,0.2)] transition-all duration-200 hover:bg-[var(--color-olive-hover)] active:scale-[0.98]"
                  >
                    {content.contact.sendEmail}
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-paper)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)] active:scale-[0.98]"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2 text-[var(--color-olive)]"
                      >
                        <Check size={15} aria-hidden="true" />
                        <span>{content.contact.emailCopied}</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Copy size={15} aria-hidden="true" />
                        <span>{content.contact.copyEmail}</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                <a
                  href={cvFileUrl}
                  download="Mohamed_Issa_Resume_2026-11-30.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>{content.contact.downloadCv}</span>
                </a>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? content.contact.copiedAnnouncement : ""}
              </span>
            </div>

            {/* Right structured contact directory */}
            <div className="lg:col-span-6">
              <dl className="divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-5 sm:px-6">
                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                    {content.contact.emailLabel}
                  </dt>
                  <dd>
                    <a
                      dir="ltr"
                      href={`mailto:${CONTACTS.email}`}
                      className="text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-olive)]"
                    >
                      {CONTACTS.email}
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                    {content.contact.githubLabel}
                  </dt>
                  <dd>
                    <a
                      dir="ltr"
                      href={CONTACTS.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-olive)]"
                    >
                      <GithubIcon size={15} />
                      <span>{CONTACTS.githubHandle}</span>
                      <ExternalLink
                        size={13}
                        aria-hidden="true"
                        className="text-[var(--color-ink-muted)]"
                      />
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                    {content.contact.linkedinLabel}
                  </dt>
                  <dd>
                    <a
                      dir="ltr"
                      href={CONTACTS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-olive)]"
                    >
                      <LinkedinIcon size={15} />
                      <span>{CONTACTS.linkedinLabel}</span>
                      <ExternalLink
                        size={13}
                        aria-hidden="true"
                        className="text-[var(--color-ink-muted)]"
                      />
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                    {content.contact.phoneLabel}
                  </dt>
                  <dd className="flex items-center gap-4">
                    <a
                      dir="ltr"
                      href={CONTACTS.phoneHref}
                      className="text-sm font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-olive)]"
                    >
                      {CONTACTS.phone}
                    </a>
                    <a
                      href={CONTACTS.whatsapp}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs text-[var(--color-olive)] underline underline-offset-4 hover:text-[var(--color-olive-hover)]"
                    >
                      {content.contact.whatsapp}
                    </a>
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center">
                  <dt className="font-mono text-xs text-[var(--color-ink-muted)]">
                    {content.contact.locationLabel}
                  </dt>
                  <dd className="text-sm text-[var(--color-ink-secondary)]">
                    {content.contact.locationValue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
