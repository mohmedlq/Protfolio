import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  AlertTriangle,
  Shuffle,
  ListOrdered,
  BookOpen,
  Info,
  Search,
  X,
  ChevronDown,
  ChevronsUpDown,
  ChevronsDownUp,
  RotateCcw,
} from 'lucide-react';
import {
  CHAPTER_META,
  QUESTIONS_BANK,
  shuffleArray,
  type ChapterFilter,
  type MathQuestion,
} from '../../data/mathQuestions';
import { RichMathText } from './MathExpr';

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

function normalizeSearch(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => ARABIC_DIGIT_MAP[digit] ?? digit)
    .replace(/[−–—]/g, '-')
    .replace(/[#]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function stripLeadingStepNumber(step: string): string {
  return step.replace(/^\d+\.\s*/, '');
}

function matchesQuery(question: MathQuestion, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;

  const numericOnly = normalizedQuery.replace(/^(سؤال|س)\s*/, '').trim();
  if (/^\d+$/.test(numericOnly) && String(question.id) === numericOnly) {
    return true;
  }

  const haystack = normalizeSearch(
    [
      `سؤال ${question.id}`,
      String(question.id),
      question.source,
      question.chapterName,
      question.lesson,
      question.contextNote ?? '',
      question.text,
      question.correctText,
      ...question.steps,
      question.tip,
    ].join(' '),
  );

  return haystack.includes(normalizedQuery);
}

export default function StudyTab() {
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [orderMode, setOrderMode] = useState<'booklet' | 'shuffled'>('booklet');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderedQuestions, setOrderedQuestions] = useState<MathQuestion[]>(QUESTIONS_BANK);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(
    () => new Set(QUESTIONS_BANK.length > 0 ? [QUESTIONS_BANK[0].id] : []),
  );

  const normalizedQuery = useMemo(() => normalizeSearch(searchQuery), [searchQuery]);

  const visibleQuestions = useMemo(
    () => orderedQuestions.filter((q) => matchesQuery(q, normalizedQuery)),
    [orderedQuestions, normalizedQuery],
  );

  const applyFilterAndOrder = (nextFilter: ChapterFilter, nextMode: 'booklet' | 'shuffled') => {
    const filtered =
      nextFilter === 'all'
        ? QUESTIONS_BANK
        : QUESTIONS_BANK.filter((q) => q.chapter === nextFilter);
    setChapterFilter(nextFilter);
    setOrderMode(nextMode);
    setOrderedQuestions(nextMode === 'shuffled' ? shuffleArray(filtered) : filtered);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    applyFilterAndOrder('all', 'booklet');
  };

  const toggleQuestion = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      visibleQuestions.forEach((q) => next.add(q.id));
      return next;
    });
  };

  const collapseAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      visibleQuestions.forEach((q) => next.delete(q.id));
      return next;
    });
  };

  const allVisibleExpanded =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => expandedIds.has(q.id));
  const anyVisibleExpanded = visibleQuestions.some((q) => expandedIds.has(q.id));

  const filterButtons: { id: ChapterFilter; label: string; count: number }[] = [
    { id: 'all', label: 'الكل', count: QUESTIONS_BANK.length },
    ...CHAPTER_META.map((c) => ({
      id: c.id as ChapterFilter,
      label: c.shortLabel,
      count: c.count,
    })),
  ];

  const isFiltered = chapterFilter !== 'all' || normalizedQuery.length > 0;

  return (
    <div className="space-y-4">
      {/* Toolbar: Search + Chapter Filter + Order & Accordion Controls */}
      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 sm:p-4">
        {/* Search Input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث برقم السؤال (مثل 99 أو #99)، الدرس، كلمة مفتاحية أو صيغة..."
            aria-label="البحث في أسئلة المراجعة"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] py-2.5 pr-10 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--olive)] focus:bg-[var(--surface)] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute top-1/2 left-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-[var(--line)]/60 hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Chapter Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {filterButtons.map((btn) => {
            const active = chapterFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => applyFilterAndOrder(btn.id, orderMode)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                  active
                    ? 'bg-[var(--olive)] text-[var(--on-olive)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{btn.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                    active
                      ? 'bg-white/20 text-[var(--on-olive)] dark:bg-black/15'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {btn.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Controls Row: Result count + Expand/Collapse + Order Toggle */}
        <div className="flex flex-col gap-2.5 border-t border-[var(--line)] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              عرض{' '}
              <strong className="font-bold text-[var(--ink)] tabular-nums">
                {visibleQuestions.length}
              </strong>{' '}
              من {QUESTIONS_BANK.length} سؤال
            </span>

            {isFiltered && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[var(--olive)] transition-colors hover:bg-[var(--olive-tint)]"
              >
                <RotateCcw className="h-3 w-3" />
                إعادة ضبط
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Expand / Collapse All */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-1">
              <button
                type="button"
                onClick={expandAllVisible}
                disabled={visibleQuestions.length === 0 || allVisibleExpanded}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronsUpDown className="h-3.5 w-3.5" />
                توسيع الكل
              </button>
              <button
                type="button"
                onClick={collapseAllVisible}
                disabled={!anyVisibleExpanded}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronsDownUp className="h-3.5 w-3.5" />
                طي الكل
              </button>
            </div>

            {/* Order Toggle */}
            <div className="inline-flex shrink-0 items-center rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-1">
              <button
                type="button"
                onClick={() => applyFilterAndOrder(chapterFilter, 'booklet')}
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  orderMode === 'booklet'
                    ? 'bg-[var(--surface)] text-[var(--olive)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <ListOrdered className="h-3.5 w-3.5" />
                حسب المذكرة
              </button>
              <button
                type="button"
                onClick={() => applyFilterAndOrder(chapterFilter, 'shuffled')}
                className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  orderMode === 'shuffled'
                    ? 'bg-[var(--surface)] text-[var(--olive)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Shuffle className="h-3.5 w-3.5" />
                عشوائي
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {visibleQuestions.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--line-strong)] bg-[var(--surface)] px-5 py-12 text-center"
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] text-[var(--ink-muted)]">
            <Search className="h-5 w-5" />
          </div>
          <h3 className="mb-1 text-base font-bold text-[var(--ink)]">
            لا توجد أسئلة مطابقة لبحثك
          </h3>
          <p className="mb-5 max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
            جرّب البحث برقم السؤال (مثل 99)، أو اسم الدرس، أو كلمة مفتاحية مثل «اللوغاريتم» أو «sin».
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[var(--olive)] px-4 py-2 text-sm font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)]"
          >
            <RotateCcw className="h-4 w-4" />
            عرض جميع الأسئلة
          </button>
        </motion.div>
      ) : (
        /* Accordion Study Cards */
        <div className="space-y-3">
          {visibleQuestions.map((question) => {
            const isOpen = expandedIds.has(question.id);
            const panelId = `study-question-panel-${question.id}`;

            return (
              <motion.article
                key={question.id}
                layout="position"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className={`overflow-hidden rounded-2xl border bg-[var(--surface)] transition-colors ${
                  isOpen
                    ? 'border-[var(--line-strong)]'
                    : 'border-[var(--line)] hover:border-[var(--line-strong)]'
                }`}
              >
                {/* Always-visible Header Toggle */}
                <button
                  type="button"
                  onClick={() => toggleQuestion(question.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full p-4 text-right transition-colors hover:bg-[var(--surface-subtle)]/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--olive)] sm:p-5"
                >
                  {/* Meta badges */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-lg bg-[var(--olive-tint)] px-2.5 py-1 text-xs font-bold text-[var(--olive)] tabular-nums">
                        #{question.id}
                      </span>
                      <span className="inline-flex items-center rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)]">
                        {question.source}
                      </span>
                      <span className="hidden items-center rounded-lg border border-[var(--line)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)] sm:inline-flex">
                        {question.chapterName}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-muted)]">
                      <span className="hidden sm:inline">
                        {isOpen ? 'إخفاء الشرح' : 'عرض الشرح'}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--olive)]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Context Note (e.g., Q93) kept inline above the question */}
                  {question.contextNote && (
                    <div className="mb-2.5 flex items-start gap-2 rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-3 py-2 text-xs leading-relaxed text-[var(--ink)] sm:text-sm">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bronze)]" />
                      <span className="min-w-0 break-words">
                        <RichMathText text={question.contextNote} />
                      </span>
                    </div>
                  )}

                  {/* Question Text */}
                  <h3 className="mb-3 min-w-0 break-words text-[15px] font-bold leading-relaxed text-[var(--ink)] sm:text-base">
                    <RichMathText text={question.text} />
                  </h3>

                  {/* Highlighted Short Answer Pill */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex max-w-full items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-800 sm:text-sm dark:text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="shrink-0">الإجابة:</span>
                      <RichMathText
                        text={question.correctText}
                        className="min-w-0 break-words text-emerald-950 dark:text-emerald-100"
                      />
                    </span>
                  </div>
                </button>

                {/* Expandable Solution Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 border-t border-[var(--line)] bg-[var(--paper)]/45 p-4 sm:p-5">
                        {/* Lesson Meta */}
                        <div className="flex items-start gap-2 text-xs text-[var(--ink-muted)]">
                          <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--bronze)]" />
                          <span className="min-w-0 break-words leading-relaxed">
                            <span className="sm:hidden">{question.chapterName} — </span>
                            {question.lesson}
                          </span>
                        </div>

                        {/* Numbered Steps */}
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 sm:p-4">
                          <h4 className="mb-3 text-xs font-bold text-[var(--ink)]">
                            طريقة الحل خطوة بخطوة
                          </h4>
                          <ol className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {question.steps.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2.5">
                                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--olive-tint)] text-[11px] font-bold text-[var(--olive)] tabular-nums">
                                  {sIdx + 1}
                                </span>
                                <span className="min-w-0 break-words">
                                  <RichMathText text={stripLeadingStepNumber(step)} />
                                </span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Exam Tip Alert */}
                        <div className="flex items-start gap-2.5 rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-3.5 py-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bronze)]" />
                          <span className="min-w-0 break-words">
                            <strong className="font-bold text-[var(--bronze)]">
                              تنبيه الاختبار:{' '}
                            </strong>
                            <RichMathText text={question.tip} />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
