import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { usePreferences } from '../../context/PreferencesContext';

const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'] as const;

const PAIR_COLORS_LIGHT = [
  '#495e45', // olive
  '#946b3e', // bronze
  '#2f6659', // sage teal
  '#a63f4a', // muted crimson
  '#555f7d', // slate indigo
  '#6a7234', // moss
] as const;

const PAIR_COLORS_DARK = [
  '#8ea984', // olive
  '#d2aa77', // bronze
  '#6fb5a3', // sage teal
  '#e07a85', // soft rose
  '#98a5cc', // slate indigo
  '#b4c26f', // moss
] as const;

interface ConnectorPath {
  pairIndex: number;
  d: string;
  color: string;
}

export default function ReverseMatchingTab() {
  const { theme } = usePreferences();
  const pairColors = theme === 'dark' ? PAIR_COLORS_DARK : PAIR_COLORS_LIGHT;

  const [itemCount, setItemCount] = useState<4 | 5 | 6>(4);
  const [activePair, setActivePair] = useState<number | null>(null);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [demoStep, setDemoStep] = useState<number | null>(null);
  const [paths, setPaths] = useState<ConnectorPath[]>([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const rightRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const leftRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const questions = Array.from({ length: itemCount }, (_, i) => i + 1);
  const letters = ARABIC_LETTERS.slice(0, itemCount);

  const computePaths = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const nextPaths: ConnectorPath[] = [];

    for (let i = 0; i < itemCount; i += 1) {
      const targetLetterIndex = itemCount - 1 - i;
      const rightEl = rightRefs.current[i];
      const leftEl = leftRefs.current[targetLetterIndex];
      if (!rightEl || !leftEl) continue;

      const rRect = rightEl.getBoundingClientRect();
      const lRect = leftEl.getBoundingClientRect();

      // In RTL: right column is visually on the right, left column is on the left
      const startX = rRect.left - cRect.left;
      const startY = rRect.top + rRect.height / 2 - cRect.top;
      const endX = lRect.right - cRect.left;
      const endY = lRect.top + lRect.height / 2 - cRect.top;

      const dx = Math.max(24, (startX - endX) * 0.48);
      const d = `M ${startX} ${startY} C ${startX - dx} ${startY}, ${endX + dx} ${endY}, ${endX} ${endY}`;

      nextPaths.push({
        pairIndex: i,
        d,
        color: pairColors[i % pairColors.length],
      });
    }

    setPaths(nextPaths);
  }, [itemCount, pairColors]);

  useLayoutEffect(() => {
    computePaths();
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      computePaths();
    });
    observer.observe(container);
    window.addEventListener('resize', computePaths);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', computePaths);
    };
  }, [computePaths]);

  useEffect(() => {
    if (!isPlayingDemo) return;

    const timer = window.setInterval(() => {
      setDemoStep((prev) => {
        if (prev === null) return 0;
        if (prev >= itemCount - 1) {
          setIsPlayingDemo(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);

    return () => window.clearInterval(timer);
  }, [isPlayingDemo, itemCount]);

  const startDemo = () => {
    setActivePair(null);
    setDemoStep(0);
    setIsPlayingDemo(true);
  };

  const resetDiagram = () => {
    setIsPlayingDemo(false);
    setDemoStep(null);
    setActivePair(null);
  };

  const highlightedIndex = isPlayingDemo || demoStep !== null ? demoStep : activePair;

  const handleCountChange = (count: 4 | 5 | 6) => {
    setItemCount(count);
    setIsPlayingDemo(false);
    setDemoStep(null);
    setActivePair(null);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Explanation Header Card */}
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--olive-tint)] px-3 py-1 text-xs font-semibold text-[var(--olive)]">
              <ArrowLeftRight className="h-3.5 w-3.5" />
              قسم المزاوجة (التوصيل)
            </div>
            <h2 className="text-lg font-bold text-[var(--ink)] sm:text-xl">
              المزاوجة بالترتيب العكسي
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              السؤال الأول (<strong className="text-[var(--ink)]">سؤال 1</strong>) يقابل{' '}
              <strong className="text-[var(--ink)]">آخر حرف ({letters[itemCount - 1]})</strong>،
              والثاني يقابل الحرف الذي قبله، وهكذا حتى يأخذ{' '}
              <strong className="text-[var(--ink)]">السؤال الأخير ({itemCount})</strong> أول حرف (
              <strong className="text-[var(--ink)]">أ</strong>).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Item Count Switcher */}
            <div className="inline-flex w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-1 sm:w-auto sm:justify-start">
              {([4, 5, 6] as const).map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => handleCountChange(count)}
                  className={`min-h-[38px] flex-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors sm:flex-initial sm:px-3 ${
                    itemCount === count
                      ? 'bg-[var(--surface)] text-[var(--olive)] shadow-xs'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {count} عناصر
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-col gap-2 border-t border-[var(--line)] pt-4 sm:mt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
          <button
            type="button"
            onClick={startDemo}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--olive)] px-4 py-2 text-xs font-semibold text-[var(--on-olive)] transition-colors hover:bg-[var(--olive-hover)] sm:w-auto sm:text-sm"
          >
            <Play className="h-4 w-4" />
            <span>عرض التوصيل بالتدريج</span>
          </button>

          <button
            type="button"
            onClick={resetDiagram}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] sm:w-auto sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>إظهار جميع الخطوط</span>
          </button>
        </div>
      </section>

      {/* Interactive SVG Matching Diagram */}
      <section className="overflow-x-clip rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-8">
        <div
          ref={containerRef}
          className="relative mx-auto flex w-full max-w-2xl items-stretch justify-between gap-4 py-2 sm:gap-12"
        >
          {/* SVG Connector Overlay */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {paths.map((item) => {
              const isHighlighted = highlightedIndex === item.pairIndex;
              const isDimmed = highlightedIndex !== null && !isHighlighted;
              const shouldReveal =
                isPlayingDemo && demoStep !== null ? item.pairIndex <= demoStep : true;

              return (
                <motion.path
                  key={`${theme}-${itemCount}-${item.pairIndex}`}
                  d={item.d}
                  fill="none"
                  stroke={item.color}
                  strokeWidth={isHighlighted ? 3.5 : 2.25}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{
                    pathLength: shouldReveal ? 1 : 0,
                    opacity: !shouldReveal ? 0 : isDimmed ? 0.14 : isHighlighted ? 1 : 0.78,
                  }}
                  transition={{
                    pathLength: { duration: 0.55, ease: 'easeInOut' },
                    opacity: { duration: 0.22 },
                  }}
                />
              );
            })}
          </svg>

          {/* Right Column: Questions (visually right in RTL) */}
          <div className="relative z-10 flex w-[96px] shrink-0 flex-col gap-3 sm:w-[144px] sm:gap-4 md:w-[160px]">
            <div className="mb-1 text-center text-[11px] font-bold text-[var(--ink-muted)] sm:text-xs">
              العمود الأول
            </div>
            {questions.map((num, idx) => {
              const isHighlighted = highlightedIndex === idx;
              const isDimmed = highlightedIndex !== null && !isHighlighted;
              const color = pairColors[idx % pairColors.length];

              return (
                <button
                  key={num}
                  ref={(el) => {
                    rightRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => {
                    setIsPlayingDemo(false);
                    setDemoStep(null);
                    setActivePair(idx);
                  }}
                  onMouseLeave={() => setActivePair(null)}
                  onClick={() => {
                    setIsPlayingDemo(false);
                    setDemoStep(null);
                    setActivePair((prev) => (prev === idx ? null : idx));
                  }}
                  style={{
                    borderColor: isHighlighted ? color : undefined,
                  }}
                  className={`flex min-h-[44px] items-center justify-between gap-1.5 rounded-xl border-2 px-2.5 text-[13px] font-bold transition-all sm:h-14 sm:px-4 sm:text-sm ${
                    isHighlighted
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink)] shadow-xs'
                      : isDimmed
                        ? 'border-[var(--line)]/60 bg-[var(--paper)] text-[var(--ink-muted)] opacity-50'
                        : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--line-strong)]'
                  }`}
                >
                  <span className="whitespace-nowrap">سؤال {num}</span>
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color, opacity: isDimmed ? 0.3 : 1 }}
                  />
                </button>
              );
            })}
          </div>

          {/* Left Column: Letters (visually left in RTL) */}
          <div className="relative z-10 flex w-[68px] shrink-0 flex-col gap-3 sm:w-[112px] sm:gap-4 md:w-[124px]">
            <div className="mb-1 text-center text-[11px] font-bold text-[var(--ink-muted)] sm:text-xs">
              العمود الثاني
            </div>
            {letters.map((letter, letterIdx) => {
              const pairIndex = itemCount - 1 - letterIdx;
              const isHighlighted = highlightedIndex === pairIndex;
              const isDimmed = highlightedIndex !== null && !isHighlighted;
              const color = pairColors[pairIndex % pairColors.length];

              return (
                <button
                  key={letter}
                  ref={(el) => {
                    leftRefs.current[letterIdx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => {
                    setIsPlayingDemo(false);
                    setDemoStep(null);
                    setActivePair(pairIndex);
                  }}
                  onMouseLeave={() => setActivePair(null)}
                  onClick={() => {
                    setIsPlayingDemo(false);
                    setDemoStep(null);
                    setActivePair((prev) => (prev === pairIndex ? null : pairIndex));
                  }}
                  style={{
                    borderColor: isHighlighted ? color : undefined,
                  }}
                  className={`flex min-h-[44px] items-center justify-between gap-1.5 rounded-xl border-2 px-2.5 text-sm font-extrabold transition-all sm:h-14 sm:px-4 sm:text-base ${
                    isHighlighted
                      ? 'bg-[var(--surface-subtle)] text-[var(--ink)] shadow-xs'
                      : isDimmed
                        ? 'border-[var(--line)]/60 bg-[var(--paper)] text-[var(--ink-muted)] opacity-50'
                        : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--line-strong)]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color, opacity: isDimmed ? 0.3 : 1 }}
                  />
                  <span>{letter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Readout Pill Underneath */}
        <div className="mt-6 flex min-h-[48px] items-center justify-center sm:mt-8">
          <AnimatePresence mode="wait">
            {highlightedIndex !== null ? (
              <motion.div
                key={`readout-${highlightedIndex}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                style={{
                  borderColor: pairColors[highlightedIndex % pairColors.length],
                }}
                className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border-2 bg-[var(--surface-subtle)] px-4 py-2 text-center text-[13px] font-bold text-[var(--ink)] shadow-xs sm:px-5 sm:text-sm"
              >
                <span>
                  {highlightedIndex === itemCount - 1
                    ? `السؤال الأخير (${highlightedIndex + 1})`
                    : `سؤال ${highlightedIndex + 1}`}
                </span>
                <span className="text-[var(--ink-muted)]">⟵</span>
                <span>
                  يأخذ الحرف ({letters[itemCount - 1 - highlightedIndex]})
                </span>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm"
              >
                مرّر المؤشر أو اضغط على أي سؤال أو حرف لإبراز زوج المزاوجة العكسية الخاص به.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Summary Chips */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 border-t border-[var(--line)] pt-4 sm:mt-6 sm:pt-5">
          {questions.map((num, idx) => {
            const targetLetter = letters[itemCount - 1 - idx];
            const color = pairColors[idx % pairColors.length];
            const isHighlighted = highlightedIndex === idx;

            return (
              <button
                key={num}
                type="button"
                onClick={() => {
                  setIsPlayingDemo(false);
                  setDemoStep(null);
                  setActivePair((prev) => (prev === idx ? null : idx));
                }}
                style={{
                  borderColor: isHighlighted ? color : undefined,
                  color: isHighlighted ? color : undefined,
                }}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors sm:px-3 ${
                  isHighlighted
                    ? 'bg-[var(--surface-subtle)]'
                    : 'border-[var(--line)] bg-[var(--paper)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]'
                }`}
              >
                <span>س{num}</span>
                <span className="text-[var(--ink-muted)]">↔</span>
                <span>{targetLetter}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
