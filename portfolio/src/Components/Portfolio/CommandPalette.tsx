import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Download,
  FileText,
  Globe,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { usePreferences } from "../../context/PreferencesContext";
import { CONTACTS, getPortfolioContent } from "../../data/portfolioContent";
import cvFileUrl from "../../data/Mohamed_Issa_Resume_2026-11-30.pdf";

type PaletteItem = {
  id: string;
  label: string;
  group: string;
  keywords: string;
  icon: "section" | "project" | "theme" | "lang" | "copy" | "cv";
  action: () => void;
};

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const content = getPortfolioContent(lang);
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const goToSection = (id: string) => {
      onClose();
      if (location.pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `/#${id}`);
        }
      } else {
        navigate(`/#${id}`);
      }
    };

    const sectionItems: PaletteItem[] = content.nav.map((item) => ({
      id: `section-${item.id}`,
      label: item.label,
      group: content.palette.sectionsGroup,
      keywords: `${item.id} ${item.label} section`,
      icon: "section",
      action: () => goToSection(item.id),
    }));

    const projectItems: PaletteItem[] = content.projects.map((project) => ({
      id: `project-${project.slug}`,
      label: `${project.name} · ${project.subtitle}`,
      group: content.palette.projectsGroup,
      keywords: `${project.name} ${project.slug} ${project.subtitle} ${project.tech.join(" ")}`,
      icon: "project",
      action: () => {
        onClose();
        navigate(`/projects/${project.slug}`);
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: "action-theme",
        label: content.palette.toggleTheme,
        group: content.palette.actionsGroup,
        keywords: "theme dark light mode مظهر داكن فاتح",
        icon: "theme",
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: "action-lang",
        label: content.palette.toggleLanguage,
        group: content.palette.actionsGroup,
        keywords: "language arabic english عربي انجليزي لغة",
        icon: "lang",
        action: () => {
          toggleLang();
          onClose();
        },
      },
      {
        id: "action-copy-email",
        label: copied ? content.palette.emailCopied : content.palette.copyEmail,
        group: content.palette.actionsGroup,
        keywords: "email copy mail بريد نسخ",
        icon: "copy",
        action: () => {
          navigator.clipboard?.writeText(CONTACTS.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            onClose();
          }, 550);
        },
      },
      {
        id: "action-cv",
        label: content.palette.downloadCv,
        group: content.palette.actionsGroup,
        keywords: "cv resume pdf download سيرة تحميل",
        icon: "cv",
        action: () => {
          const link = document.createElement("a");
          link.href = cvFileUrl;
          link.download = "Mohamed_Issa_Resume_2026-11-30.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [content, copied, location.pathname, navigate, onClose, toggleLang, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const grouped = useMemo(() => {
    const map = new Map<string, { item: PaletteItem; flatIndex: number }[]>();
    filtered.forEach((item, flatIndex) => {
      const list = map.get(item.group) ?? [];
      list.push({ item, flatIndex });
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  function renderIcon(icon: PaletteItem["icon"]) {
    const cls = "h-4 w-4 shrink-0 text-[var(--color-ink-muted)]";
    if (icon === "section") return <Hash className={cls} aria-hidden="true" />;
    if (icon === "project") return <FileText className={cls} aria-hidden="true" />;
    if (icon === "theme")
      return theme === "dark" ? (
        <Sun className={cls} aria-hidden="true" />
      ) : (
        <Moon className={cls} aria-hidden="true" />
      );
    if (icon === "lang") return <Globe className={cls} aria-hidden="true" />;
    if (icon === "copy")
      return copied ? (
        <Check className="h-4 w-4 shrink-0 text-[var(--color-olive)]" aria-hidden="true" />
      ) : (
        <Copy className={cls} aria-hidden="true" />
      );
    return <Download className={cls} aria-hidden="true" />;
  }

  useEffect(() => {
    if (!open) return;
    const activeEl = document.getElementById(`palette-option-${activeIndex}`);
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={content.controls.quickJump}
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-line-strong)] bg-[var(--color-surface)] shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--color-line)] px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)]"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id="command-palette-search"
                name="command-palette-search"
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                placeholder={content.palette.placeholder}
                aria-label={content.palette.placeholder}
                className="w-full bg-transparent text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="rounded-md border border-[var(--color-line)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div
              data-lenis-prevent
              className="max-h-[55vh] overflow-y-auto overscroll-contain p-2"
            >
              {grouped.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-[var(--color-ink-muted)]">
                  {content.palette.noResults}
                </p>
              ) : (
                grouped.map(([group, entries]) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <p className="px-3 pb-1.5 pt-2 font-mono text-[11px] font-medium text-[var(--color-bronze)]">
                      {group}
                    </p>
                    <ul role="listbox">
                      {entries.map(({ item, flatIndex }) => {
                        const isSelected = flatIndex === activeIndex;
                        return (
                          <li
                            key={item.id}
                            id={`palette-option-${flatIndex}`}
                            role="option"
                            aria-selected={isSelected}
                          >
                            <button
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={item.action}
                              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm transition-colors ${
                                isSelected
                                  ? "bg-[var(--color-olive-tint)] text-[var(--color-ink)]"
                                  : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-subtle)]"
                              }`}
                            >
                              {renderIcon(item.icon)}
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-2.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
              <span>{content.palette.navigateHint}</span>
              <span>{content.palette.selectHint}</span>
              <span>{content.palette.closeHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
