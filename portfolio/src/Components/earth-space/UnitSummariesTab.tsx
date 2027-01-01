import { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import {
  UNIT_SUMMARIES,
  type UnitFilter,
} from '../../data/earthSpaceData';

export default function UnitSummariesTab() {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('all');
  const [recallMode, setRecallMode] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const visibleUnits =
    unitFilter === 'all'
      ? UNIT_SUMMARIES
      : UNIT_SUMMARIES.filter((u) => u.unit === unitFilter);

  const toggleRecallMode = () => {
    setRecallMode((prev) => !prev);
    setRevealedKeys({});
  };

  const togglePointReveal = (key: string) => {
    if (!recallMode) return;
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Unit Filter + Blur/Reveal Recall Mode */}
      <section className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setUnitFilter('all')}
            className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              unitFilter === 'all'
                ? 'bg-[var(--olive)] text-[var(--on-olive)]'
                : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
            }`}
          >
            الكل (6)
          </button>
          {UNIT_SUMMARIES.map((unit) => {
            const active = unitFilter === unit.unit;
            return (
              <button
                key={unit.unit}
                type="button"
                onClick={() => setUnitFilter(unit.unit)}
                className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'bg-[var(--olive)] text-[var(--on-olive)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                و{unit.unit}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={toggleRecallMode}
          className={`inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:w-auto sm:text-sm ${
            recallMode
              ? 'border-[var(--bronze)] bg-[var(--bronze-tint)] text-[var(--bronze)]'
              : 'border-[var(--line-strong)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--olive)] hover:text-[var(--olive)]'
          }`}
        >
          {recallMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          <span>
            {recallMode ? 'إظهار جميع الإجابات' : 'إخفاء الإجابات للمراجعة'}
          </span>
        </button>
      </section>

      {recallMode && (
        <div className="rounded-xl border border-[var(--bronze-line)]/50 bg-[var(--bronze-tint)] px-4 py-2.5 text-center text-xs font-medium text-[var(--ink)] sm:text-sm">
          وضع المراجعة الذاتية مُفعّل — اضغط على أي سطر مطموس لكشفه والتأكد من حفظك.
        </div>
      )}

      {/* 6 Unit Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleUnits.map((unit, uIdx) => (
          <motion.article
            key={unit.unit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: uIdx * 0.04 }}
            className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6"
          >
            {/* Card Header */}
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3.5">
              <div>
                <span className="mb-1 inline-flex items-center gap-1.5 rounded-lg bg-[var(--olive-tint)] px-2.5 py-0.5 text-xs font-bold text-[var(--olive)]">
                  <BookOpen className="h-3.5 w-3.5" />
                  {unit.title}
                </span>
                <h2 className="mt-1 text-lg font-bold text-[var(--ink)]">{unit.subtitle}</h2>
              </div>

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subtle)] text-sm font-extrabold text-[var(--ink-secondary)]">
                {unit.unit}
              </span>
            </div>

            {/* Sections */}
            <div className="space-y-4">
              {unit.sections.map((section, sIdx) => (
                <div
                  key={section.heading}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]/70 p-3.5 sm:p-4"
                >
                  <h3 className="mb-2.5 text-sm font-bold text-[var(--ink)]">
                    {section.heading}
                  </h3>
                  <ul className="space-y-2">
                    {section.points.map((point, pIdx) => {
                      const key = `${unit.unit}-${sIdx}-${pIdx}`;
                      const isBlurred = recallMode && !revealedKeys[key];

                      return (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => togglePointReveal(key)}
                            className={`w-full rounded-lg px-2 py-1 text-right text-sm leading-relaxed transition-all ${
                              recallMode
                                ? 'cursor-pointer hover:bg-[var(--surface)]'
                                : 'cursor-default'
                            }`}
                          >
                            <span
                              className={`block transition-all duration-200 ${
                                isBlurred
                                  ? 'select-none blur-[6px] opacity-65'
                                  : 'text-[var(--ink-secondary)]'
                              }`}
                            >
                              {point}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
