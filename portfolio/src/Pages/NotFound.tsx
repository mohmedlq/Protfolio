import { Link } from "react-router-dom";
import NavBar from "../Components/Portfolio/NavBar";
import Footer from "../Components/Portfolio/Footer";
import { usePreferences } from "../context/PreferencesContext";
import { getPortfolioContent } from "../data/portfolioContent";
import { useSeo } from "../seo/useSeo";
import { notFoundSeo } from "../seo/routes/notFound";

export default function NotFound() {
  useSeo(notFoundSeo);
  const { lang } = usePreferences();
  const content = getPortfolioContent(lang);

  return (
    <div className="paper-grain flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <NavBar activeSection="" />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-24 sm:px-8">
        <p className="font-mono text-xs text-[var(--color-bronze)]">
          {content.notFound.code}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[var(--color-ink)] sm:text-4xl">
          {content.notFound.title}
        </h1>
        <p className="mt-3 max-w-md text-base text-[var(--color-ink-secondary)]">
          {content.notFound.body}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            style={{ color: "var(--on-olive)" }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--color-olive)] px-6 py-2.5 text-sm font-semibold transition-colors hover:bg-[var(--color-olive-hover)]"
          >
            {content.notFound.goHome}
          </Link>
          <Link
            to="/#work"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
          >
            {content.notFound.viewWork}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
