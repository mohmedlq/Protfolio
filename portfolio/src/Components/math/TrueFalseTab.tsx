import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, Eye, EyeOff, BookmarkCheck } from 'lucide-react';

const TRUE_FALSE_ITEMS = Array.from({ length: 10 }, (_, idx) => {
  const num = idx + 1;
  const isFalse = num === 3 || num === 9;
  return { number: num, isTrue: !isFalse };
});

export default function TrueFalseTab() {
  const [onlyExceptions, setOnlyExceptions] = useState(false);
  const [focusedNumber, setFocusedNumber] = useState<number | null>(null);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* High-contrast Editorial Rule Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="overflow-hidden rounded-2xl border border-[var(--olive)]/30 bg-[var(--olive)] p-4 text-[var(--on-olive)] shadow-sm sm:p-8"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold sm:text-xs dark:bg-black/15">
          <BookmarkCheck className="h-3.5 w-3.5 shrink-0" />
          قاعدة سريعة لقسم الصح والخطأ
        </div>

        <h2 className="text-[17px] font-bold leading-[1.95] sm:text-2xl sm:leading-relaxed">
          جميع أسئلة الصح والخطأ إجابتها{' '}
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/25 px-2 py-0.5 ring-1 ring-current/30 sm:px-2.5">
            صح (✓)
          </span>{' '}
          ما عدا{' '}
          <span className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-0.5 text-white ring-1 ring-white/25 sm:px-2.5">
            السؤال 3
          </span>{' '}
          و{' '}
          <span className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-0.5 text-white ring-1 ring-white/25 sm:px-2.5">
            السؤال 9
          </span>{' '}
          إجابتهما{' '}
          <span className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-0.5 text-white ring-1 ring-white/25 sm:px-2.5">
            خطأ (✕)
          </span>
        </h2>

        <p className="mt-3 max-w-2xl text-[13px] leading-relaxed opacity-90 sm:text-sm">
          احفظ الاستثناءين فقط (<strong>3</strong> و <strong>9</strong>) لتتمكن من مراجعة القسم
          بالكامل بثوانٍ دون تردد في الاختبار.
        </p>
      </motion.section>

      {/* Interactive Controls */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold sm:text-sm">
          <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15">
              <Check className="h-3.5 w-3.5" />
            </span>
            صح: 8 أسئلة
          </span>
          <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-300">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/15">
              <X className="h-3.5 w-3.5" />
            </span>
            خطأ: سؤالان فقط (3 و 9)
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setOnlyExceptions((prev) => !prev);
            setFocusedNumber(null);
          }}
          className={`inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:w-auto sm:text-sm ${
            onlyExceptions
              ? 'border-rose-500/50 bg-rose-500/12 text-rose-700 dark:text-rose-300'
              : 'border-[var(--line-strong)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
          }`}
        >
          {onlyExceptions ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          <span>{onlyExceptions ? 'إظهار الكل (1 – 10)' : 'إظهار الاستثناءات فقط'}</span>
        </button>
      </div>

      {/* Numbered Visual Card Grid (1 - 10) */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5 sm:gap-4">
        {TRUE_FALSE_ITEMS.map((item, idx) => {
          const isException = !item.isTrue;
          const isDimmed = onlyExceptions && item.isTrue;
          const isFocused = focusedNumber === item.number;

          return (
            <motion.button
              key={item.number}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: isDimmed ? 0.25 : 1,
                scale: isFocused ? 1.03 : 1,
                y: 0,
              }}
              whileTap={{ scale: 0.97 }}
              transition={{
                duration: 0.22,
                delay: idx * 0.03,
              }}
              onClick={() =>
                setFocusedNumber((prev) => (prev === item.number ? null : item.number))
              }
              className={`relative flex min-h-[128px] flex-col items-center justify-center rounded-2xl border-2 px-3 py-5 text-center transition-colors sm:min-h-[144px] sm:px-4 sm:py-6 ${
                isException
                  ? 'border-rose-500/70 bg-rose-500/10 text-rose-800 ring-1 ring-rose-500/20 dark:text-rose-200'
                  : 'border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-emerald-500/50'
              } ${isFocused ? 'ring-2 ring-[var(--olive)] ring-offset-2 ring-offset-[var(--paper)]' : ''}`}
            >
              {isException && (
                <span className="mb-2 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  استثناء
                </span>
              )}

              <span
                className={`text-xs font-semibold ${
                  isException ? 'text-rose-700 dark:text-rose-300' : 'text-[var(--ink-muted)]'
                }`}
              >
                السؤال
              </span>
              <span
                className={`my-1 text-3xl font-extrabold tracking-tight ${
                  isException ? 'text-rose-700 dark:text-rose-300' : 'text-[var(--ink)]'
                }`}
              >
                {item.number}
              </span>

              <span
                className={`mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                  isException
                    ? 'bg-rose-600 text-white'
                    : 'bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300'
                }`}
              >
                {isException ? (
                  <>
                    <X className="h-3.5 w-3.5" />
                    خطأ
                  </>
                ) : (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    صح
                  </>
                )}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Focused Detail Note */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-3.5 text-center text-[13px] leading-relaxed text-[var(--ink-secondary)] sm:px-5 sm:py-4 sm:text-sm">
        {focusedNumber === 3 || focusedNumber === 9 ? (
          <p className="font-semibold text-rose-700 dark:text-rose-300">
            تنبيه: السؤال رقم <strong>{focusedNumber}</strong> إجابته{' '}
            <strong>خطأ (✕)</strong> — وهو أحد الاستثناءين الوحيدين.
          </p>
        ) : focusedNumber !== null ? (
          <p className="font-semibold text-emerald-700 dark:text-emerald-300">
            السؤال رقم <strong>{focusedNumber}</strong> إجابته <strong>صح (✓)</strong> حسب القاعدة
            العامة.
          </p>
        ) : (
          <p>
            اضغط على أي رقم بطاقة للتركيز عليها. القاعدة باختصار:{' '}
            <strong className="text-emerald-700 dark:text-emerald-300">الكل صح</strong> ما عدا{' '}
            <strong className="text-rose-700 dark:text-rose-300">3 و 9 خطأ</strong>.
          </p>
        )}
      </div>
    </div>
  );
}
