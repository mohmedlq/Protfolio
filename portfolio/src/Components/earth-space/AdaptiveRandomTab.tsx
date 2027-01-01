import { Fragment, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shuffle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Target,
  Award,
  Check,
  X,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import {
  EARTH_SPACE_BANK,
  UNIT_SUMMARIES,
  type UnitId,
} from '../../data/earthSpaceData';
import {
  generateAdaptiveQuiz,
  type FormatFilter,
  type GeneratedQuestion,
} from '../../utils/adaptiveQuizEngine';

interface AnswerRecord {
  selectedOptionIndex?: number;
  selectedBoolean?: boolean;
  isCorrect: boolean;
}

const FORMAT_FILTERS: { id: FormatFilter; label: string }[] = [
  { id: 'mixed', label: 'مختلط تلقائياً (الكل)' },
  { id: 'mcq', label: 'اختيارات فقط' },
  { id: 'tf', label: 'صح وخطأ فقط' },
];

const ALL_UNIT_IDS: UnitId[] = ['1', '2', '3', '4', '5', '6'];

function renderFillSentence(template: string, filledAnswer?: string, isCorrect?: boolean) {
  const parts = template.split('_______');
  if (parts.length < 2) return template;

  return parts.map((part, idx) => (
    <Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <span
          className={`mx-1 inline-flex min-w-[78px] items-center justify-center rounded-lg border-b-2 px-2.5 py-0.5 text-center text-sm font-bold transition-colors sm:text-base ${
            filledAnswer
              ? isCorrect
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                : 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200'
              : 'border-[var(--olive)] bg-[var(--olive-tint)] text-[var(--olive)]'
          }`}
        >
          {filledAnswer ?? '______'}
        </span>
      )}
    </Fragment>
  ));
}

export default function AdaptiveRandomTab() {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('mixed');
  const [selectedUnits, setSelectedUnits] = useState<UnitId[]>(ALL_UNIT_IDS);
  const [nonce, setNonce] = useState(1);
  const [deck, setDeck] = useState<GeneratedQuestion[]>(() =>
    generateAdaptiveQuiz(EARTH_SPACE_BANK, 'mixed', 1),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});
  const [showResults, setShowResults] = useState(false);
  const [isMistakesMode, setIsMistakesMode] = useState(false);

  const currentQuestion = deck[currentIndex];
  const currentAnswer = currentQuestion ? answers[currentQuestion.item.id] : undefined;

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of deck) {
      const rec = answers[q.item.id];
      if (!rec) continue;
      if (rec.isCorrect) correct += 1;
      else wrong += 1;
    }
    const answered = correct + wrong;
    const total = deck.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { correct, wrong, answered, total, percent };
  }, [deck, answers]);

  const unitBreakdown = useMemo(() => {
    return UNIT_SUMMARIES.map((summary) => {
      const unitQuestions = deck.filter((q) => q.unit === summary.unit);
      if (unitQuestions.length === 0) return null;
      const correct = unitQuestions.filter((q) => answers[q.item.id]?.isCorrect).length;
      const total = unitQuestions.length;
      return {
        unit: summary.unit,
        title: summary.title,
        subtitle: summary.subtitle,
        correct,
        total,
        percent: Math.round((correct / total) * 100),
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [deck, answers]);

  const missedItemIds = useMemo(() => {
    return deck.filter((q) => answers[q.item.id] && !answers[q.item.id].isCorrect).map((q) => q.item.id);
  }, [deck, answers]);

  const regenerateQuiz = (
    nextFormat: FormatFilter,
    nextUnits: UnitId[],
    mistakesOnly = false,
  ) => {
    const nextNonce = nonce + 1;
    const sourceItems = mistakesOnly
      ? EARTH_SPACE_BANK.filter((item) => missedItemIds.includes(item.id))
      : EARTH_SPACE_BANK.filter((item) => nextUnits.includes(item.unit));

    setNonce(nextNonce);
    setFormatFilter(nextFormat);
    setSelectedUnits(nextUnits);
    setDeck(generateAdaptiveQuiz(sourceItems, nextFormat, nextNonce));
    setCurrentIndex(0);
    setAnswers({});
    setShowResults(false);
    setIsMistakesMode(mistakesOnly);
  };

  const toggleUnit = (unit: UnitId) => {
    if (selectedUnits.length === 1 && selectedUnits[0] === unit) return;
    const exists = selectedUnits.includes(unit);
    const nextUnits = exists
      ? selectedUnits.filter((u) => u !== unit)
      : [...selectedUnits, unit].sort();
    regenerateQuiz(formatFilter, nextUnits, false);
  };

  const handleSelectAllUnits = () => {
    regenerateQuiz(formatFilter, ALL_UNIT_IDS, false);
  };

  const handleAnswerOption = (optionIndex: number) => {
    if (!currentQuestion || currentAnswer) return;
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.item.id]: { selectedOptionIndex: optionIndex, isCorrect },
    }));
  };

  const handleAnswerBoolean = (value: boolean) => {
    if (!currentQuestion || currentAnswer) return;
    const isCorrect = value === currentQuestion.correctBoolean;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.item.id]: { selectedBoolean: value, isCorrect },
    }));
  };

  const handleNext = () => {
    if (currentIndex >= deck.length - 1) {
      setShowResults(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const isAllUnitsSelected = selectedUnits.length === ALL_UNIT_IDS.length;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Controls Card: Format Filter + Unit Multi-Filter + Adaptive Shuffle */}
      <section className="space-y-3.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Format Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FORMAT_FILTERS.map((f) => {
              const active = formatFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => regenerateQuiz(f.id, selectedUnits, false)}
                  className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-[var(--olive)] text-[var(--on-olive)] shadow-xs'
                      : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => regenerateQuiz(formatFilter, selectedUnits, false)}
            className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--bronze-line)]/70 bg-[var(--bronze-tint)] px-4 py-2 text-xs font-bold text-[var(--bronze)] transition-colors hover:border-[var(--bronze)] sm:w-auto sm:text-sm"
          >
            <Shuffle className="h-4 w-4" />
            <span>خلط وتشكيل جديد (Shuffle)</span>
          </button>
        </div>

        {/* Unit Multi-Selector */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--line)] pt-3">
          <span className="ml-1 text-xs font-semibold text-[var(--ink-muted)]">الوحدات:</span>
          <button
            type="button"
            onClick={handleSelectAllUnits}
            className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              isAllUnitsSelected
                ? 'bg-[var(--olive-tint)] text-[var(--olive)] ring-1 ring-[var(--olive)]/40'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            الكل ({EARTH_SPACE_BANK.length})
          </button>
          {UNIT_SUMMARIES.map((u) => {
            const active = selectedUnits.includes(u.unit);
            const count = EARTH_SPACE_BANK.filter((q) => q.unit === u.unit).length;
            return (
              <button
                key={u.unit}
                type="button"
                onClick={() => toggleUnit(u.unit)}
                className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--olive-tint)] text-[var(--olive)] ring-1 ring-[var(--olive)]/40'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span>و{u.unit}</span>
                <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress & Live Score Bar */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] sm:text-sm">
            {isMistakesMode && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--bronze-line)]/60 bg-[var(--bronze-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--bronze)]">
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
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 24 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              صح: {stats.correct}
            </motion.span>
            <motion.span
              key={`err-${stats.wrong}`}
              initial={{ scale: 1.12 }}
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

      {/* Results Screen OR Active Adaptive Question Card */}
      <AnimatePresence mode="wait">
        {showResults ? (
          <motion.section
            key="adaptive-results"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--olive)]/25 bg-[var(--olive-tint)] text-[var(--olive)]">
                <Award className="h-7 w-7" />
              </div>
              <h2 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">
                نتيجة الاختبار العشوائي المتكيّف
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                أجبت بشكل صحيح على{' '}
                <strong className="text-[var(--ink)]">{stats.correct}</strong> من أصل{' '}
                <strong className="text-[var(--ink)]">{stats.total}</strong> سؤال
              </p>

              <span
                className={`mt-5 text-5xl font-extrabold tracking-tight ${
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

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unitBreakdown.map((u) => (
                <div
                  key={u.unit}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4"
                >
                  <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                    <span className="font-bold text-[var(--ink)]">{u.title}</span>
                    <span className="font-bold text-[var(--ink)]">
                      {u.correct}/{u.total} ({u.percent}%)
                    </span>
                  </div>
                  <p className="mb-2.5 text-xs text-[var(--ink-muted)]">{u.subtitle}</p>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--line)]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        u.percent >= 80
                          ? 'bg-emerald-500'
                          : u.percent >= 50
                            ? 'bg-[var(--olive)]'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${u.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
              {missedItemIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => regenerateQuiz(formatFilter, selectedUnits, true)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 sm:w-auto"
                >
                  <Target className="h-4 w-4" />
                  <span>تدرب على أخطائي فقط ({missedItemIds.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => regenerateQuiz(formatFilter, selectedUnits, false)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--olive)] px-5 py-2.5 text-sm font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)] sm:w-auto"
              >
                <RotateCcw className="h-4 w-4" />
                <span>تشكيل وخلط جديد</span>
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
              key={currentQuestion.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-7"
            >
              {/* Metadata Header */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-lg bg-[var(--olive)] px-2.5 py-1 text-xs font-bold text-[var(--on-olive)]">
                    سؤال {currentIndex + 1} من {deck.length}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-2.5 py-1 text-xs font-bold text-[var(--bronze)]">
                    <Sparkles className="h-3 w-3" />
                    {currentQuestion.formatLabel}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--bronze)]" />
                  {currentQuestion.unitTitle}
                </span>
              </div>

              {/* Question Body */}
              <h2 className="mb-6 text-base font-bold leading-relaxed text-[var(--ink)] sm:text-xl">
                {currentQuestion.format === 'fill'
                  ? renderFillSentence(
                      currentQuestion.displayText,
                      currentAnswer ? currentQuestion.item.correctAnswer : undefined,
                      currentAnswer?.isCorrect,
                    )
                  : currentQuestion.displayText}
              </h2>

              {/* Answer Controls based on Generated Format */}
              {currentQuestion.format === 'tf-true' || currentQuestion.format === 'tf-false' ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {([
                    { value: true, label: 'صح', Icon: Check },
                    { value: false, label: 'خطأ', Icon: X },
                  ] as const).map(({ value, label, Icon }) => {
                    const isLocked = Boolean(currentAnswer);
                    const isSelected = currentAnswer?.selectedBoolean === value;
                    const isRightAnswer = currentQuestion.correctBoolean === value;

                    let style =
                      'border-[var(--line)] bg-[var(--paper)]/60 text-[var(--ink)] hover:border-[var(--olive)] hover:bg-[var(--olive-tint)]/50';
                    if (isLocked) {
                      if (isRightAnswer) {
                        style =
                          'border-emerald-500/70 bg-emerald-500/12 text-emerald-900 ring-1 ring-emerald-500/25 dark:text-emerald-100';
                      } else if (isSelected && !isRightAnswer) {
                        style =
                          'border-rose-500/70 bg-rose-500/12 text-rose-900 ring-1 ring-rose-500/25 dark:text-rose-100';
                      } else {
                        style =
                          'border-[var(--line)]/60 bg-[var(--surface-subtle)]/50 text-[var(--ink-muted)] opacity-70';
                      }
                    }

                    return (
                      <motion.button
                        key={String(value)}
                        type="button"
                        disabled={isLocked}
                        whileTap={!isLocked ? { scale: 0.98 } : undefined}
                        onClick={() => handleAnswerBoolean(value)}
                        className={`flex min-h-[60px] items-center justify-center gap-2.5 rounded-xl border-2 px-5 py-3.5 text-base font-bold transition-colors ${style}`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={
                    currentQuestion.format === 'fill'
                      ? 'flex flex-wrap gap-2.5'
                      : 'grid grid-cols-1 gap-3 sm:grid-cols-2'
                  }
                >
                  {currentQuestion.options.map((opt, idx) => {
                    const isLocked = Boolean(currentAnswer);
                    const isSelected = currentAnswer?.selectedOptionIndex === idx;
                    const isRight = opt.isCorrect;

                    let cardStyle =
                      'border-[var(--line)] bg-[var(--paper)]/60 text-[var(--ink)] hover:border-[var(--olive)] hover:bg-[var(--olive-tint)]/50';
                    let badgeStyle = 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]';

                    if (isLocked) {
                      if (isRight) {
                        cardStyle =
                          'border-emerald-500/70 bg-emerald-500/12 text-emerald-950 ring-1 ring-emerald-500/25 dark:text-emerald-100';
                        badgeStyle = 'bg-emerald-600 text-white';
                      } else if (isSelected && !isRight) {
                        cardStyle =
                          'border-rose-500/70 bg-rose-500/12 text-rose-950 ring-1 ring-rose-500/25 dark:text-rose-100';
                        badgeStyle = 'bg-rose-600 text-white';
                      } else {
                        cardStyle =
                          'border-[var(--line)]/60 bg-[var(--surface-subtle)]/50 text-[var(--ink-muted)] opacity-70';
                        badgeStyle = 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]';
                      }
                    }

                    if (currentQuestion.format === 'fill') {
                      return (
                        <motion.button
                          key={`${currentQuestion.key}-${idx}`}
                          type="button"
                          disabled={isLocked}
                          whileTap={!isLocked ? { scale: 0.97 } : undefined}
                          onClick={() => handleAnswerOption(idx)}
                          className={`inline-flex min-h-[46px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${cardStyle}`}
                        >
                          <span>{opt.text}</span>
                          {isLocked && isRight && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {isLocked && isSelected && !isRight && (
                            <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                          )}
                        </motion.button>
                      );
                    }

                    return (
                      <motion.button
                        key={`${currentQuestion.key}-${idx}`}
                        type="button"
                        disabled={isLocked}
                        whileTap={!isLocked ? { scale: 0.985 } : undefined}
                        onClick={() => handleAnswerOption(idx)}
                        className={`flex min-h-[54px] min-w-0 items-center justify-between gap-3 rounded-xl border p-3.5 text-right transition-colors ${cardStyle}`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${badgeStyle}`}
                          >
                            {opt.label}
                          </span>
                          <span className="break-words text-sm font-medium leading-snug sm:text-[15px]">
                            {opt.text}
                          </span>
                        </div>
                        {isLocked && isRight && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {isLocked && isSelected && !isRight && (
                          <XCircle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* Instant Feedback + Correction + Explanation */}
              <AnimatePresence>
                {currentAnswer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 space-y-3">
                      <div
                        className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold ${
                          currentAnswer.isCorrect
                            ? 'bg-emerald-500/12 text-emerald-800 ring-1 ring-emerald-500/30 dark:text-emerald-200'
                            : 'bg-rose-500/12 text-rose-800 ring-1 ring-rose-500/30 dark:text-rose-200'
                        }`}
                      >
                        {currentAnswer.isCorrect ? (
                          <>
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>إجابة صحيحة! أحسنت.</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                            <span>
                              إجابة غير صحيحة.{' '}
                              {currentQuestion.format === 'tf-false' ? (
                                <>التصحيح: {currentQuestion.correctionText}</>
                              ) : (
                                <>الإجابة الصحيحة: {currentQuestion.item.correctAnswer}</>
                              )}
                            </span>
                          </>
                        )}
                      </div>

                      {currentQuestion.format === 'tf-false' && currentAnswer.isCorrect && (
                        <div className="rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-4 py-3 text-sm text-[var(--ink)]">
                          <strong className="text-[var(--bronze)]">التصحيح: </strong>
                          {currentQuestion.correctionText}
                        </div>
                      )}

                      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink)]">توضيح سريع: </strong>
                        {currentQuestion.item.explanation}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Navigation */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--line)] pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--surface-subtle)] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-initial"
                >
                  <ArrowRight className="h-4 w-4" />
                  <span>السابق</span>
                </button>

                {stats.answered === stats.total && stats.total > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowResults(true)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 sm:w-auto"
                  >
                    <Award className="h-4 w-4" />
                    <span>عرض النتيجة</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--olive)] px-5 py-2.5 text-sm font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)] sm:flex-initial"
                >
                  <span>
                    {currentIndex === deck.length - 1 ? 'إنهاء وعرض النتيجة' : 'السؤال التالي'}
                  </span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          )
        )}
      </AnimatePresence>

      {/* Quick-Jump Numbered Pills */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[var(--ink-secondary)]">
          <span>الانتقال السريع بين الأسئلة</span>
          <span className="text-[var(--ink-muted)]">{deck.length} سؤال</span>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:flex sm:flex-wrap">
          {deck.map((q, idx) => {
            const rec = answers[q.item.id];
            const isActive = !showResults && idx === currentIndex;

            let pillStyle =
              'border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]';
            if (rec?.isCorrect) {
              pillStyle =
                'border-emerald-500/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
            } else if (rec && !rec.isCorrect) {
              pillStyle =
                'border-rose-500/40 bg-rose-500/15 text-rose-800 dark:text-rose-200';
            }
            if (isActive) {
              pillStyle +=
                ' ring-2 ring-[var(--olive)] ring-offset-2 ring-offset-[var(--surface)] font-bold';
            }

            return (
              <button
                key={q.key}
                type="button"
                onClick={() => {
                  setShowResults(false);
                  setCurrentIndex(idx);
                }}
                className={`flex min-h-[40px] items-center justify-center rounded-xl border text-xs font-semibold transition-all sm:h-9 sm:w-9 ${pillStyle}`}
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
