import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shuffle,
  CheckCircle2,
  XCircle,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import {
  EARTH_SPACE_BANK,
  UNIT_SUMMARIES,
  type UnitFilter,
} from '../../data/earthSpaceData';
import {
  buildUnitPracticeQuestions,
  type GeneratedQuestion,
} from '../../utils/adaptiveQuizEngine';

interface UnitAnswerRecord {
  selectedIndex: number;
  isCorrect: boolean;
}

export default function UnitPracticeTab() {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('1');
  const [nonce, setNonce] = useState(1);
  const [questions, setQuestions] = useState<GeneratedQuestion[]>(() =>
    buildUnitPracticeQuestions(
      EARTH_SPACE_BANK.filter((q) => q.unit === '1'),
      1,
    ),
  );
  const [answers, setAnswers] = useState<Record<string, UnitAnswerRecord>>({});

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const rec = answers[q.item.id];
      if (!rec) continue;
      if (rec.isCorrect) correct += 1;
      else wrong += 1;
    }
    return {
      correct,
      wrong,
      answered: correct + wrong,
      total: questions.length,
    };
  }, [questions, answers]);

  const loadUnit = (nextUnit: UnitFilter) => {
    const nextNonce = nonce + 1;
    const filtered =
      nextUnit === 'all'
        ? EARTH_SPACE_BANK
        : EARTH_SPACE_BANK.filter((q) => q.unit === nextUnit);
    setUnitFilter(nextUnit);
    setNonce(nextNonce);
    setQuestions(buildUnitPracticeQuestions(filtered, nextNonce));
    setAnswers({});
  };

  const handleSelect = (itemId: string, optionIdx: number, correctIdx: number) => {
    if (answers[itemId]) return;
    setAnswers((prev) => ({
      ...prev,
      [itemId]: { selectedIndex: optionIdx, isCorrect: optionIdx === correctIdx },
    }));
  };

  const activeUnitMeta = UNIT_SUMMARIES.find((u) => u.unit === unitFilter);

  return (
    <div className="space-y-5">
      {/* Unit Filter Bar */}
      <section className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => loadUnit('all')}
            className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              unitFilter === 'all'
                ? 'bg-[var(--olive)] text-[var(--on-olive)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            جميع الوحدات ({EARTH_SPACE_BANK.length})
          </button>

          {UNIT_SUMMARIES.map((unit) => {
            const count = EARTH_SPACE_BANK.filter((q) => q.unit === unit.unit).length;
            const active = unitFilter === unit.unit;
            return (
              <button
                key={unit.unit}
                type="button"
                onClick={() => loadUnit(unit.unit)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--olive)] text-[var(--on-olive)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                <span>الوحدة {unit.unit}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                    active
                      ? 'bg-white/20 text-[var(--on-olive)] dark:bg-black/15'
                      : 'bg-[var(--surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 border-t border-[var(--line)] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-[var(--ink-secondary)] sm:text-sm">
            {activeUnitMeta ? (
              <span>
                <strong className="text-[var(--ink)]">{activeUnitMeta.title}:</strong>{' '}
                {activeUnitMeta.subtitle}
              </span>
            ) : (
              <span>تدريب شامل على جميع أسئلة الوحدات الست</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              صح: {stats.correct}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/12 px-2.5 py-1 text-xs font-bold text-rose-700 dark:text-rose-300">
              خطأ: {stats.wrong}
            </span>
            <button
              type="button"
              onClick={() => loadUnit(unitFilter)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--olive)] hover:text-[var(--olive)]"
            >
              {stats.answered > 0 ? (
                <RotateCcw className="h-3.5 w-3.5" />
              ) : (
                <Shuffle className="h-3.5 w-3.5" />
              )}
              <span>{stats.answered > 0 ? 'إعادة وخلط' : 'خلط الخيارات'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
        <motion.div
          className="h-full rounded-full bg-[var(--olive)]"
          initial={false}
          animate={{
            width: `${stats.total > 0 ? (stats.answered / stats.total) * 100 : 0}%`,
          }}
          transition={{ duration: 0.25 }}
        />
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const rec = answers[q.item.id];
          const isLocked = Boolean(rec);

          return (
            <motion.article
              key={q.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(qIdx * 0.025, 0.2) }}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-lg bg-[var(--olive-tint)] px-2.5 py-1 text-xs font-bold text-[var(--olive)]">
                  سؤال {qIdx + 1} من {questions.length}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--bronze)]" />
                  {q.unitTitle}
                </span>
              </div>

              <h3 className="mb-4 text-base font-bold leading-relaxed text-[var(--ink)] sm:text-lg">
                {q.displayText}
              </h3>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = rec?.selectedIndex === optIdx;
                  const isRight = opt.isCorrect;

                  let style =
                    'border-[var(--line)] bg-[var(--paper)]/60 text-[var(--ink)] hover:border-[var(--olive)] hover:bg-[var(--olive-tint)]/50';
                  let badge = 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)]';

                  if (isLocked) {
                    if (isRight) {
                      style =
                        'border-emerald-500/70 bg-emerald-500/12 text-emerald-950 ring-1 ring-emerald-500/25 dark:text-emerald-100';
                      badge = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isRight) {
                      style =
                        'border-rose-500/70 bg-rose-500/12 text-rose-950 ring-1 ring-rose-500/25 dark:text-rose-100';
                      badge = 'bg-rose-600 text-white';
                    } else {
                      style =
                        'border-[var(--line)]/60 bg-[var(--surface-subtle)]/50 text-[var(--ink-muted)] opacity-70';
                      badge = 'bg-[var(--surface-subtle)] text-[var(--ink-muted)]';
                    }
                  }

                  return (
                    <button
                      key={`${q.key}-${optIdx}`}
                      type="button"
                      disabled={isLocked}
                      onClick={() => handleSelect(q.item.id, optIdx, q.correctIndex)}
                      className={`flex min-h-[50px] min-w-0 items-center justify-between gap-2.5 rounded-xl border p-3 text-right transition-colors ${style}`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${badge}`}
                        >
                          {opt.label}
                        </span>
                        <span className="break-words text-sm font-medium">{opt.text}</span>
                      </div>
                      {isLocked && isRight && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {isLocked && isSelected && !isRight && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {rec && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      <strong
                        className={
                          rec.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-rose-700 dark:text-rose-300'
                        }
                      >
                        {rec.isCorrect ? 'إجابة صحيحة — ' : 'إجابة غير صحيحة — '}
                      </strong>
                      {q.item.explanation}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
