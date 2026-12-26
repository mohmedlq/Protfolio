import { usePreferences } from "../../context/PreferencesContext";
import { CONTACTS, getPortfolioContent } from "../../data/portfolioContent";

export default function Footer() {
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);

  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[var(--color-ink-secondary)] sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {content.footer.copyright}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={CONTACTS.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            {content.footer.github}
          </a>
          <a
            href={CONTACTS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            {content.footer.linkedin}
          </a>
          <a
            href={`mailto:${CONTACTS.email}`}
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            {content.footer.email}
          </a>
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-mono text-[var(--color-olive)] transition-colors hover:text-[var(--color-ink)]"
          >
            {content.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
