import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shuffle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  RotateCcw,
  Target,
  BookOpen,
  Info,
  Award,
} from 'lucide-react';
import {
  CHAPTER_META,
  QUESTIONS_BANK,
  buildShuffledQuestions,
  type ChapterFilter,
  type ShuffledQuestion,
} from '../../data/mathQuestions';
import { RichMathText } from './MathExpr';

interface AnswerRecord {
  selectedIndex: number;
  isCorrect: boolean;
}

function getQuestionsForChapter(filter: ChapterFilter) {
  return filter === 'all'
    ? QUESTIONS_BANK
    : QUESTIONS_BANK.filter((q) => q.chapter === filter);
}

export default function QuizTab() {
  const [chapterFilter, setChapterFilter] = useState<ChapterFilter>('all');
  const [deck, setDeck] = useState<ShuffledQuestion[]>(() =>
    buildShuffledQuestions(QUESTIONS_BANK, true),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerRecord>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [isMistakesMode, setIsMistakesMode] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  const currentQuestion = deck[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of deck) {
      const record = answers[q.id];
      if (!record) continue;
      if (record.isCorrect) correct += 1;
      else wrong += 1;
    }
    const answered = correct + wrong;
    const total = deck.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, wrong, answered, total, percent };
  }, [deck, answers]);

  const chapterBreakdown = useMemo(() => {
    return CHAPTER_META.map((meta) => {
      const chapterQuestions = deck.filter((q) => q.chapter === meta.id);
      if (chapterQuestions.length === 0) return null;
      const correct = chapterQuestions.filter((q) => answers[q.id]?.isCorrect).length;
      const total = chapterQuestions.length;
      return {
        ...meta,
        correct,
        total,
        percent: Math.round((correct / total) * 100),
      };
    }).filter((item): item is NonNullable<typeof item> => item !== null);
  }, [deck, answers]);

  const missedQuestionIds = useMemo(() => {
    return deck.filter((q) => answers[q.id] && !answers[q.id].isCorrect).map((q) => q.id);
  }, [deck, answers]);

  const startFreshShuffle = (filter: ChapterFilter, practiceMistakesOnly = false) => {
    let source = getQuestionsForChapter(filter);
    if (practiceMistakesOnly) {
      source = QUESTIONS_BANK.filter((q) => missedQuestionIds.includes(q.id));
    }
    const nextDeck = buildShuffledQuestions(source, true);
    setDeck(nextDeck);
    setChapterFilter(filter);
    setCurrentIndex(0);
    setAnswers({});
    setShowExplanation(false);
    setShowResults(false);
    setIsMistakesMode(practiceMistakesOnly);
    setShuffleKey((prev) => prev + 1);
  };

  const handleSelectChoice = (choiceIndex: number) => {
    if (!currentQuestion || answers[currentQuestion.id]) return;
    const isCorrect = choiceIndex === currentQuestion.correctIndex;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: { selectedIndex: choiceIndex, isCorrect },
    }));
    setShowExplanation(true);
  };

  const goToIndex = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= deck.length) return;
    setCurrentIndex(nextIdx);
    const nextQuestion = deck[nextIdx];
    setShowExplanation(Boolean(nextQuestion && answers[nextQuestion.id]));
  };

  const handleNext = () => {
    if (currentIndex >= deck.length - 1) {
      setShowResults(true);
      return;
    }
    goToIndex(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) goToIndex(currentIndex - 1);
  };

  const filterButtons: { id: ChapterFilter; label: string; count: number }[] = [
    { id: 'all', label: 'الكل', count: QUESTIONS_BANK.length },
    ...CHAPTER_META.map((c) => ({ id: c.id as ChapterFilter, label: c.shortLabel, count: c.count })),
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Filter & Shuffle Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterButtons.map((btn) => {
            const active = !isMistakesMode && chapterFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => startFreshShuffle(btn.id, false)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                  active
                    ? 'bg-[var(--olive)] text-[var(--on-olive)] shadow-xs'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span>{btn.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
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

        <button
          type="button"
          onClick={() => startFreshShuffle(chapterFilter, false)}
          className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--olive)] hover:bg-[var(--olive-tint)] hover:text-[var(--olive)] sm:w-auto sm:text-sm"
        >
          <Shuffle className="h-4 w-4" />
          <span>خلط عشوائي (Shuffle)</span>
        </button>
      </div>

      {/* Live Progress & Counters */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] sm:text-sm">
            {isMistakesMode && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--bronze)]">
                <Target className="h-3.5 w-3.5" />
                مراجعة الأخطاء
              </span>
            )}
            <span>
              التقدم:{' '}
              <strong className="text-[var(--ink)]">
                {stats.answered} / {stats.total}
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.span
              key={`ok-${stats.correct}`}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              صح: {stats.correct}
            </motion.span>
            <motion.span
              key={`err-${stats.wrong}`}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/12 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-500/30 dark:text-rose-300"
            >
              <XCircle className="h-3.5 w-3.5" />
              خطأ: {stats.wrong}
            </motion.span>
          </div>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
          <motion.div
            className="h-full rounded-full bg-[var(--olive)]"
            initial={false}
            animate={{
              width: `${stats.total > 0 ? (stats.answered / stats.total) * 100 : 0}%`,
            }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Main Content: Results Screen OR Active Question */}
      <AnimatePresence mode="wait">
        {showResults ? (
          <motion.section
            key="results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--olive)]/25 bg-[var(--olive-tint)] text-[var(--olive)] sm:h-14 sm:w-14">
                <Award className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <h2 className="text-lg font-bold text-[var(--ink)] sm:text-2xl">
                نتيجة التدريب التفاعلي
              </h2>
              <p className="mt-1.5 text-xs text-[var(--ink-secondary)] sm:text-sm">
                أجبت بشكل صحيح على{' '}
                <strong className="text-[var(--ink)]">{stats.correct}</strong> من أصل{' '}
                <strong className="text-[var(--ink)]">{stats.total}</strong> سؤال
              </p>

              <div className="mt-5 flex items-baseline gap-2 sm:mt-6">
                <span
                  className={`text-4xl font-extrabold tracking-tight sm:text-5xl ${
                    stats.percent >= 80
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : stats.percent >= 50
                        ? 'text-[var(--bronze)]'
                        : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {stats.percent}%
                </span>
              </div>

              <p className="mt-2 max-w-md text-xs text-[var(--ink-muted)] sm:text-sm">
                {stats.percent === 100
                  ? 'ممتاز جداً! أتقنت جميع أسئلة هذا القسم بالكامل.'
                  : stats.percent >= 80
                    ? 'أداء رائع ومبشّر. راجع الأخطاء القليلة لضمان الدرجة الكاملة.'
                    : stats.percent >= 50
                      ? 'بداية جيدة. تدرب على أخطائك فقط وكرر الاختبار بخلط جديد.'
                      : 'لا تقلق، الهدف هو التعلم قبل الاختبار. راجع الشرح ثم أعد المحاولة.'}
              </p>
            </div>

            {/* Per-chapter Breakdown */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {chapterBreakdown.map((ch) => (
                <div
                  key={ch.id}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--ink)]">{ch.shortLabel}</span>
                    <span className="font-bold text-[var(--ink)]">
                      {ch.correct}/{ch.total} ({ch.percent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--line)]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        ch.percent >= 80
                          ? 'bg-emerald-500'
                          : ch.percent >= 50
                            ? 'bg-[var(--olive)]'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${ch.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
              {missedQuestionIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startFreshShuffle(chapterFilter, true)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 sm:w-auto"
                >
                  <Target className="h-4 w-4" />
                  <span>تدرب على أخطائي فقط ({missedQuestionIds.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => startFreshShuffle(chapterFilter, false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--olive)] px-5 py-2.5 text-sm font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)] sm:w-auto"
              >
                <RotateCcw className="h-4 w-4" />
                <span>إعادة الاختبار بخلط جديد</span>
              </button>
              <button
                type="button"
                onClick={() => setShowResults(false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] sm:w-auto"
              >
                العودة للأسئلة
              </button>
            </div>
          </motion.section>
        ) : (
          currentQuestion && (
            <motion.article
              key={`${shuffleKey}-${currentQuestion.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-7"
            >
              {/* Card Metadata Header */}
              <div className="mb-4 flex flex-col gap-2 border-b border-[var(--line)] pb-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-4">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="inline-flex items-center rounded-lg bg-[var(--olive)] px-2.5 py-1 text-[11px] font-bold text-[var(--on-olive)] sm:text-xs">
                    سؤال {currentIndex + 1} من {deck.length}
                  </span>
                  <span className="inline-flex items-center rounded-lg bg-[var(--surface-subtle)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-secondary)] sm:text-xs">
                    سؤال المذكرة #{currentQuestion.id}
                  </span>
                  <span className="inline-flex items-center rounded-lg border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)] sm:text-xs">
                    {currentQuestion.source}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--bronze)]" />
                  <span>{currentQuestion.lesson}</span>
                </span>
              </div>

              {/* Context Note Banner (for Q93) */}
              {currentQuestion.contextNote && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] p-3 text-[13px] text-[var(--ink)] sm:mb-5 sm:gap-3 sm:p-3.5 sm:text-sm">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bronze)]" />
                  <p className="min-w-0 leading-relaxed">
                    <RichMathText text={currentQuestion.contextNote} />
                  </p>
                </div>
              )}

              {/* Question Text */}
              <h2 className="mb-5 text-base font-bold leading-relaxed text-[var(--ink)] sm:mb-6 sm:text-xl">
                <RichMathText text={currentQuestion.text} />
              </h2>

              {/* Shuffled Choices Grid */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                {currentQuestion.shuffledChoices.map((choice, idx) => {
                  const isLocked = Boolean(currentAnswer);
                  const isSelected = currentAnswer?.selectedIndex === idx;
                  const isCorrect = choice.isCorrect;

                  let buttonClasses =
                    'border-[var(--line)] bg-[var(--paper)]/60 text-[var(--ink)] hover:border-[var(--olive)] hover:bg-[var(--olive-tint)]/50';
                  let badgeClasses = 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]';

                  if (isLocked) {
                    if (isCorrect) {
                      buttonClasses =
                        'border-emerald-500/70 bg-emerald-500/12 text-emerald-950 ring-1 ring-emerald-500/25 dark:text-emerald-100';
                      badgeClasses = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isCorrect) {
                      buttonClasses =
                        'border-rose-500/70 bg-rose-500/12 text-rose-950 ring-1 ring-rose-500/25 dark:text-rose-100';
                      badgeClasses = 'bg-rose-600 text-white';
                    } else {
                      buttonClasses =
                        'border-[var(--line)]/60 bg-[var(--surface-subtle)]/50 text-[var(--ink-muted)] opacity-75';
                      badgeClasses = 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]';
                    }
                  }

                  return (
                    <motion.button
                      key={`${currentQuestion.id}-${idx}-${choice.label}`}
                      type="button"
                      disabled={isLocked}
                      whileTap={!isLocked ? { scale: 0.985 } : undefined}
                      transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                      onClick={() => handleSelectChoice(idx)}
                      className={`group flex min-h-[54px] items-center justify-between gap-2.5 rounded-xl border p-3 text-right transition-colors sm:min-h-[60px] sm:gap-3 sm:p-3.5 ${buttonClasses}`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${badgeClasses}`}
                        >
                          {choice.label}
                        </span>
                        <span className="min-w-0 break-words text-sm font-medium leading-snug sm:text-[15px]">
                          <RichMathText text={choice.text} />
                        </span>
                      </div>

                      {isLocked && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {isLocked && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback Banner */}
              <AnimatePresence>
                {currentAnswer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`mt-5 flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold ${
                        currentAnswer.isCorrect
                          ? 'bg-emerald-500/12 text-emerald-800 ring-1 ring-emerald-500/30 dark:text-emerald-200'
                          : 'bg-rose-500/12 text-rose-800 ring-1 ring-rose-500/30 dark:text-rose-200'
                      }`}
                    >
                      {currentAnswer.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>إجابة صحيحة! أحسنت، واصل التركيز.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                          <span>
                            إجابة غير صحيحة. الإجابة الصحيحة هي:{' '}
                            <RichMathText
                              text={currentQuestion.correctText}
                              className="text-emerald-700 dark:text-emerald-300"
                            />
                          </span>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Toggleable Step-by-step Explanation */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setShowExplanation((prev) => !prev)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-semibold text-[var(--olive)] transition-colors hover:bg-[var(--olive-tint)]"
                >
                  {showExplanation ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  <span>{showExplanation ? 'إخفاء الشرح' : 'إظهار الشرح'}</span>
                </button>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 space-y-3"
                    >
                      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-3.5 sm:p-4">
                        <h3 className="mb-2.5 text-sm font-bold text-[var(--ink)]">
                          كيف تحلها في الاختبار
                        </h3>
                        <ul className="space-y-2 text-[13px] leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                          {currentQuestion.steps.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--olive)]" />
                              <span className="min-w-0">
                                <RichMathText text={step} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] p-3.5 text-[13px] text-[var(--ink)] sm:gap-3 sm:p-4 sm:text-sm">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--bronze)]" />
                        <div className="min-w-0">
                          <span className="font-bold text-[var(--bronze)]">
                            سرعة وتنبيه الاختبار:{' '}
                          </span>
                          <span className="leading-relaxed text-[var(--ink-secondary)]">
                            <RichMathText text={currentQuestion.tip} />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--line)] pt-4 sm:mt-7 sm:gap-3 sm:pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-initial sm:px-4 sm:text-sm"
                >
                  <ArrowRight className="h-4 w-4 shrink-0" />
                  <span>السابق</span>
                </button>

                {stats.answered === stats.total && stats.total > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowResults(true)}
                    className="order-last inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-700 sm:order-none sm:w-auto sm:text-sm"
                  >
                    <Award className="h-4 w-4 shrink-0" />
                    <span>عرض النتيجة النهائية</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--olive)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)] sm:flex-initial sm:px-5 sm:text-sm"
                >
                  <span>
                    {currentIndex === deck.length - 1 ? 'إنهاء وعرض النتيجة' : 'السؤال التالي'}
                  </span>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </motion.article>
          )
        )}
      </AnimatePresence>

      {/* Quick-Jump Numbered Pills */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
          <span>الانتقال السريع بين الأسئلة</span>
          <span className="text-[var(--ink-muted)]">مضلل حسب حالة الإجابة</span>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:flex sm:flex-wrap sm:gap-2">
          {deck.map((q, idx) => {
            const record = answers[q.id];
            const isActive = !showResults && idx === currentIndex;

            let pillStyle =
              'border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]';
            if (record?.isCorrect) {
              pillStyle =
                'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
            } else if (record && !record.isCorrect) {
              pillStyle =
                'border-rose-500/40 bg-rose-500/15 text-rose-800 dark:text-rose-200';
            }
            if (isActive) {
              pillStyle += ' ring-2 ring-[var(--olive)] ring-offset-2 ring-offset-[var(--surface)] font-bold';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setShowResults(false);
                  goToIndex(idx);
                }}
                title={`سؤال المذكرة #${q.id}`}
                className={`flex min-h-[40px] w-full items-center justify-center rounded-xl border text-xs font-semibold transition-all sm:h-10 sm:w-10 ${pillStyle}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
