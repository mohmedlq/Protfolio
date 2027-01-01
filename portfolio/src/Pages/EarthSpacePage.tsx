import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shuffle,
  Layers,
  BookOpenText,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { useSeo } from '../seo/useSeo';
import { earthSpaceSeo } from '../seo/routes/earthSpace';
import AdaptiveRandomTab from '../Components/earth-space/AdaptiveRandomTab';
import UnitPracticeTab from '../Components/earth-space/UnitPracticeTab';
import UnitSummariesTab from '../Components/earth-space/UnitSummariesTab';

type TabId = 'random' | 'practice' | 'summaries';

interface TabConfig {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: typeof Shuffle;
}

const TABS: readonly TabConfig[] = [
  {
    id: 'random',
    label: 'عشوائي (متكيّف)',
    shortLabel: 'عشوائي',
    icon: Shuffle,
  },
  {
    id: 'practice',
    label: 'تدريب بالوحدات',
    shortLabel: 'الوحدات',
    icon: Layers,
  },
  {
    id: 'summaries',
    label: 'ملخصات الوحدات (6)',
    shortLabel: 'الملخصات (6)',
    icon: BookOpenText,
  },
] as const;

export default function EarthSpacePage() {
  const [activeTab, setActiveTab] = useState<TabId>('random');
  const { theme, toggleTheme } = usePreferences();
  useSeo(earthSpaceSeo);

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
        <div className="mx-auto max-w-5xl px-3.5 sm:px-6">
          {/* Title Row */}
          <div className="flex items-center justify-between gap-3 py-3 sm:py-4">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--olive)] text-[var(--on-olive)] shadow-xs">
                <Globe className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h1
                  className="truncate text-sm font-bold leading-tight text-[var(--ink)] sm:text-lg"
                  style={{
                    fontFamily: '"IBM Plex Sans Arabic", system-ui, sans-serif',
                    letterSpacing: 0,
                  }}
                >
                  مراجعة علوم الأرض والفضاء
                </h1>
                <p className="truncate text-[11px] text-[var(--ink-muted)] sm:text-xs">
                  ثالث ثانوي — 6 وحدات شاملة مع اختبار عشوائي متكيّف
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--ink-secondary)] sm:flex">
                <span>ثالث ثانوي</span>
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

          {/* 3-Tab Navigation Bar with Shared layoutId Pill */}
          <nav
            role="tablist"
            aria-label="أقسام المراجعة"
            className="grid grid-cols-3 gap-1.5 pb-2.5 pt-0.5 sm:flex sm:gap-1"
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
                  className={`relative flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                    isActive
                      ? 'text-[var(--on-olive)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="earth-space-active-tab-pill"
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
      <main className="mx-auto max-w-5xl px-3.5 py-5 sm:px-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'random' && <AdaptiveRandomTab />}
            {activeTab === 'practice' && <UnitPracticeTab />}
            {activeTab === 'summaries' && <UnitSummariesTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <footer className="mt-8 border-t border-[var(--line)] bg-[var(--surface)]/70 py-5">
        <div className="mx-auto max-w-5xl px-4 text-center text-xs text-[var(--ink-muted)] sm:px-6">
          بالتوفيق في اختبار علوم الأرض والفضاء — استخدم وضع «عشوائي» لتدريب ذهنك على جميع صيغ الأسئلة.
        </div>
      </footer>
    </div>
  );
}
