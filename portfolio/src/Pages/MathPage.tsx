import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shuffle,
  BookOpenText,
  CheckSquare,
  ArrowLeftRight,
  GraduationCap,
  Sun,
  Moon,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import QuizTab from '../Components/math/QuizTab';
import StudyTab from '../Components/math/StudyTab';
import TrueFalseTab from '../Components/math/TrueFalseTab';
import ReverseMatchingTab from '../Components/math/ReverseMatchingTab';

type TabId = 'quiz' | 'truefalse' | 'matching' | 'study';

interface TabConfig {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: typeof Shuffle;
}

const TABS: readonly TabConfig[] = [
  {
    id: 'quiz',
    label: 'اختبار تفاعلي',
    shortLabel: 'اختبار تفاعلي',
    icon: Shuffle,
  },
  {
    id: 'truefalse',
    label: 'صح وخطأ',
    shortLabel: 'صح وخطأ',
    icon: CheckSquare,
  },
  {
    id: 'matching',
    label: 'المزاوجة العكسية',
    shortLabel: 'المزاوجة',
    icon: ArrowLeftRight,
  },
  {
    id: 'study',
    label: 'الشرح والمراجعة (21)',
    shortLabel: 'الشرح (21)',
    icon: BookOpenText,
  },
] as const;

export default function MathPage() {
  const [activeTab, setActiveTab] = useState<TabId>('quiz');
  const { theme, toggleTheme } = usePreferences();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'مراجعة الرياضيات | ثالث ثانوي — الفصل الدراسي الأول';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{ fontFamily: '"IBM Plex Sans Arabic", "Inter", system-ui, sans-serif' }}
      className="paper-grain hero-sunlight min-h-screen bg-[var(--paper)] text-[var(--ink)] antialiased transition-colors duration-200 selection:bg-[var(--olive-tint)] selection:text-[var(--ink)]"
    >
      {/* Sticky Editorial Header */}
      <header
        className="sticky top-0 z-30 border-b border-[var(--line)] backdrop-blur-md transition-colors duration-200"
        style={{ backgroundColor: 'var(--header-bg)' }}
      >
        <div className="mx-auto max-w-5xl px-3 sm:px-6">
          {/* Title Row */}
          <div className="flex items-center justify-between gap-2.5 py-3 sm:gap-4 sm:py-4">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--olive)] text-[var(--on-olive)] shadow-xs sm:h-10 sm:w-10">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h1
                  className="truncate text-[15px] font-bold leading-tight text-[var(--ink)] sm:text-lg"
                  style={{
                    fontFamily: '"IBM Plex Sans Arabic", system-ui, sans-serif',
                    letterSpacing: 0,
                  }}
                >
                  بنك مراجعة الرياضيات التفاعلي
                </h1>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)] sm:text-xs">
                  ثالث ثانوي — الفصل الدراسي الأول (21 سؤالاً مختاراً)
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)] md:flex">
                <span>رياضيات (3-1)</span>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن'}
                title={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[var(--bronze)]" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* 4-Tab Navigation Bar with Shared layoutId Pill */}
          <nav
            role="tablist"
            aria-label="أقسام المراجعة"
            className="grid grid-cols-2 gap-1.5 pb-2.5 pt-0.5 sm:flex sm:items-center sm:gap-1.5 sm:pb-3"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold transition-colors sm:shrink-0 sm:gap-2 sm:px-4 sm:text-sm ${
                    isActive
                      ? 'text-[var(--on-olive)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="math-active-tab-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[var(--olive)] shadow-xs"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4 shrink-0" />
                  <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  <span className="relative z-10 truncate sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'quiz' && <QuizTab />}
            {activeTab === 'truefalse' && <TrueFalseTab />}
            {activeTab === 'matching' && <ReverseMatchingTab />}
            {activeTab === 'study' && <StudyTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <footer className="mt-8 border-t border-[var(--line)] bg-[var(--surface)]/70 py-5">
        <div className="mx-auto max-w-5xl px-3 text-center text-xs leading-relaxed text-[var(--ink-muted)] sm:px-6">
          بالتوفيق في اختبار الرياضيات — ركّز على قراءة الإشارات والأساسات بعناية قبل اختيار الإجابة.
        </div>
      </footer>
    </div>
  );
}
