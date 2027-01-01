import type { EarthSpaceItem, UnitId } from '../data/earthSpaceData';

export type ChoiceLabel = 'أ' | 'ب' | 'ج' | 'د';
export const CHOICE_LABELS: readonly ChoiceLabel[] = ['أ', 'ب', 'ج', 'د'] as const;

export type QuestionFormat = 'mcq' | 'tf-true' | 'tf-false' | 'fill';
export type FormatFilter = 'mixed' | 'mcq' | 'tf';

export interface ShuffledOption {
  label: ChoiceLabel;
  text: string;
  isCorrect: boolean;
}

export interface GeneratedQuestion {
  key: string;
  item: EarthSpaceItem;
  format: QuestionFormat;
  formatLabel: string;
  unit: UnitId;
  unitTitle: string;
  displayText: string;
  options: ShuffledOption[];
  correctIndex: number;
  correctBoolean?: boolean;
  correctionText?: string;
}

/**
 * Pure Fisher-Yates shuffle returning a new array without mutating input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const FORMAT_LABELS: Record<QuestionFormat, string> = {
  mcq: 'اختيار من متعدد',
  'tf-true': 'صح أم خطأ',
  'tf-false': 'صح أم خطأ',
  fill: 'أكمل الفراغ',
};

function pickFormat(filter: FormatFilter): QuestionFormat {
  if (filter === 'mcq') return 'mcq';
  if (filter === 'tf') return Math.random() < 0.5 ? 'tf-true' : 'tf-false';
  const pool: QuestionFormat[] = ['mcq', 'tf-true', 'tf-false', 'fill'];
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildOptions(item: EarthSpaceItem): {
  options: ShuffledOption[];
  correctIndex: number;
} {
  const shuffledTexts = shuffleArray([item.correctAnswer, ...item.distractors]);
  const options: ShuffledOption[] = shuffledTexts.map((text, index) => ({
    label: CHOICE_LABELS[index],
    text,
    isCorrect: text === item.correctAnswer,
  }));
  const correctIndex = options.findIndex((o) => o.isCorrect);
  return { options, correctIndex };
}

/**
 * Adaptive Multi-Format Question Generator:
 * 1. Fisher-Yates shuffles item order.
 * 2. Randomly assigns each item a presentation format based on `formatFilter`.
 * 3. Shuffles choices/term chips inside every MCQ and Fill-in-the-Blank item.
 */
export function generateAdaptiveQuiz(
  items: readonly EarthSpaceItem[],
  formatFilter: FormatFilter = 'mixed',
  nonce = Date.now(),
): GeneratedQuestion[] {
  const shuffledItems = shuffleArray(items);

  return shuffledItems.map((item, idx) => {
    const format = pickFormat(formatFilter);

    if (format === 'tf-true') {
      return {
        key: `${nonce}-${idx}-${item.id}-tf-true`,
        item,
        format,
        formatLabel: FORMAT_LABELS[format],
        unit: item.unit,
        unitTitle: item.unitTitle,
        displayText: item.trueStatement,
        options: [],
        correctIndex: -1,
        correctBoolean: true,
      };
    }

    if (format === 'tf-false') {
      return {
        key: `${nonce}-${idx}-${item.id}-tf-false`,
        item,
        format,
        formatLabel: FORMAT_LABELS[format],
        unit: item.unit,
        unitTitle: item.unitTitle,
        displayText: item.falseStatement,
        options: [],
        correctIndex: -1,
        correctBoolean: false,
        correctionText: item.trueStatement,
      };
    }

    const { options, correctIndex } = buildOptions(item);

    return {
      key: `${nonce}-${idx}-${item.id}-${format}`,
      item,
      format,
      formatLabel: FORMAT_LABELS[format],
      unit: item.unit,
      unitTitle: item.unitTitle,
      displayText: format === 'fill' ? item.fillPrompt : item.prompt,
      options,
      correctIndex,
    };
  });
}

/**
 * Generates standard MCQ practice questions for a selected unit with shuffled choices.
 */
export function buildUnitPracticeQuestions(
  items: readonly EarthSpaceItem[],
  nonce = Date.now(),
): GeneratedQuestion[] {
  return shuffleArray(items).map((item, idx) => {
    const { options, correctIndex } = buildOptions(item);
    return {
      key: `${nonce}-unit-${idx}-${item.id}`,
      item,
      format: 'mcq',
      formatLabel: FORMAT_LABELS.mcq,
      unit: item.unit,
      unitTitle: item.unitTitle,
      displayText: item.prompt,
      options,
      correctIndex,
    };
  });
}
