import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { usePreferences } from "../../context/PreferencesContext";
import { getPortfolioContent } from "../../data/portfolioContent";
import { ScrollProgress } from "../Motion/Primitives";
import CommandPalette from "./CommandPalette";

type NavBarProps = {
  activeSection?: string;
};

export default function NavBar({ activeSection = "home" }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const content = getPortfolioContent(lang);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${sectionId}`);
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  }

  return (
    <>
      <ScrollProgress />
      <header
        style={{
          backgroundColor: scrolled ? "var(--header-bg)" : "var(--header-bg-top)",
        }}
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[var(--color-line)] shadow-[0_1px_14px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            to="/"
            onClick={(event) => {
              if (isHome) {
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                window.history.replaceState(null, "", "/");
              }
            }}
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--color-ink)] transition-colors hover:text-[var(--color-olive)]"
          >
            <span
              aria-hidden="true"
              style={{ color: "var(--on-olive)" }}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--color-olive)] font-display text-xs font-bold transition-transform duration-200 group-hover:scale-105"
            >
              M
            </span>
            <span className="font-display font-bold">{content.brandName}</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {content.nav.map((item) => {
              const isActive =
                (isHome && activeSection === item.id) ||
                (!isHome &&
                  item.id === "work" &&
                  location.pathname.startsWith("/projects"));

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--color-olive-tint)]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Controls cluster: Quick Jump, Language, Theme, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label={content.controls.quickJump}
              className="hidden h-9 items-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-line-strong)] hover:text-[var(--color-ink)] md:inline-flex"
            >
              <Search size={14} aria-hidden="true" />
              <span className="hidden xl:inline">{content.controls.quickJump}</span>
              <kbd className="rounded bg-[var(--color-surface-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                {content.controls.quickJumpHint}
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "en"
                  ? content.controls.switchToArabic
                  : content.controls.switchToEnglish
              }
              className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-2.5 font-mono text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)] sm:h-9"
            >
              {lang === "en" ? "AR" : "EN"}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? content.controls.switchToLight
                  : content.controls.switchToDark
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-bronze-line)] hover:bg-[var(--color-bronze-tint)] sm:h-9 sm:w-9"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 60, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Sun size={16} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -60, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Moon size={16} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen ? content.controls.closeMenu : content.controls.openMenu
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-line-strong)] lg:hidden"
            >
              {menuOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-[var(--color-line)] bg-[var(--color-surface)] lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col px-5 py-3">
                {content.nav.map((item) => {
                  const isActive =
                    (isHome && activeSection === item.id) ||
                    (!isHome &&
                      item.id === "work" &&
                      location.pathname.startsWith("/projects"));

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(event) => handleNavClick(event, item.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-[44px] items-center justify-between border-b border-[var(--color-line)] py-3 text-base font-medium last:border-b-0 ${
                        isActive
                          ? "text-[var(--color-olive)]"
                          : "text-[var(--color-ink)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="rounded-md bg-[var(--color-olive-tint)] px-2 py-0.5 font-mono text-xs text-[var(--color-olive)]">
                          {content.controls.activeLabel}
                        </span>
                      )}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] px-4 text-sm font-medium text-[var(--color-ink-secondary)]"
                >
                  <Search size={15} aria-hidden="true" />
                  <span>{content.controls.quickJump}</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
