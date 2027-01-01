import { Fragment, type ReactNode } from 'react';

interface MathExprProps {
  children: ReactNode;
  className?: string;
}

const SCRIPT_TOKEN_REGEX =
  /(\^\(([^)]+)\)|\^([a-zA-Z0-9−-]+)|_([a-zA-Z0-9]+))/g;

function renderFormattedMath(text: string): ReactNode {
  if (!/[\^_]/.test(text)) {
    return text;
  }

  const nodes: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(SCRIPT_TOKEN_REGEX)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      nodes.push(
        <Fragment key={`ms-${lastIndex}`}>
          {text.slice(lastIndex, start)}
        </Fragment>,
      );
    }

    const supGroup = match[2] ?? match[3];
    const subGroup = match[4];

    if (supGroup !== undefined) {
      nodes.push(
        <sup key={`sup-${start}`} className="text-[0.72em] leading-none">
          {supGroup}
        </sup>,
      );
    } else if (subGroup !== undefined) {
      nodes.push(
        <sub key={`sub-${start}`} className="text-[0.72em] leading-none">
          {subGroup}
        </sub>,
      );
    }

    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <Fragment key={`me-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>,
    );
  }

  return nodes;
}

/**
 * Isolates mathematical expressions in LTR direction inside RTL Arabic prose
 * so negative signs, fractions, intervals, powers, subscripts, and parentheses never flip.
 */
export function MathExpr({ children, className = '' }: MathExprProps) {
  const content =
    typeof children === 'string' ? renderFormattedMath(children) : children;

  return (
    <span
      dir="ltr"
      style={{ unicodeBidi: 'isolate' }}
      className={`inline-block font-semibold tracking-tight ${className}`}
    >
      {content}
    </span>
  );
}

// Character sets for inline math inside Arabic prose
// Includes Unicode superscripts (⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻) and subscripts (₀₁₂₃₄₅₆₇₈₉)
const MATH_CONT =
  'ℝ∞θ±≥≤<>⟺⟷⟹↔−\\-×÷√^()\\\\\\[\\]{}0-9a-zA-Z_⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉°+/=,.\\s:';
const MATH_CORE = 'a-zA-Zℝ∞θ±≥≤<>⟺⟷⟹↔⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉°^−×÷√\\\\';

// Matches:
// 1. Expressions containing Latin letters, math symbols, superscripts, subscripts, or operators
// 2. Coordinate/tuple pairs like (0, 5) or (3, −2)
// 3. Standalone fractions like 4/5, −4/5, 1 / 0, 0 / 0
// 4. Standalone signed numbers like −6, −12
const MATH_SEGMENT_REGEX = new RegExp(
  `([${MATH_CONT}]*[${MATH_CORE}][${MATH_CONT}]*|\\(\\s*[−-]?\\d+(?:\\s*,\\s*[−-]?\\d+)+\\s*\\)|[−-]?\\d+(?:\\s*\\/\\s*\\d+)+|[−-]\\d+)`,
  'g',
);

const DELIMITER_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['(', ')'],
  ['[', ']'],
  ['{', '}'],
];

function countChar(value: string, target: string): number {
  let count = 0;
  for (let i = 0; i < value.length; i += 1) {
    if (value[i] === target) count += 1;
  }
  return count;
}

function trimBoundaryPunctuation(segment: string): {
  leading: string;
  core: string;
  trailing: string;
} {
  let leading = '';
  let core = segment;
  let trailing = '';

  let changed = true;
  while (changed && core.length > 0) {
    changed = false;

    while (core.length > 0 && /^[\s:.,،؛!?؟]/.test(core)) {
      leading += core[0];
      core = core.slice(1);
      changed = true;
    }

    while (core.length > 0 && /[\s:.,،؛!?؟]$/.test(core)) {
      trailing = core[core.length - 1] + trailing;
      core = core.slice(0, -1);
      changed = true;
    }

    // Peel unmatched outer delimiters so Arabic prose parens like "(يوازي محور x)"
    // never get trapped inside an isolated LTR math chip.
    for (const [open, close] of DELIMITER_PAIRS) {
      const openCount = countChar(core, open);
      const closeCount = countChar(core, close);

      if (openCount > closeCount && core.startsWith(open)) {
        leading += open;
        core = core.slice(1);
        changed = true;
      } else if (closeCount > openCount && core.endsWith(close)) {
        trailing = close + trailing;
        core = core.slice(0, -1);
        changed = true;
      } else if (core.startsWith(close)) {
        leading += close;
        core = core.slice(1);
        changed = true;
      } else if (core.endsWith(open)) {
        trailing = open + trailing;
        core = core.slice(0, -1);
        changed = true;
      }
    }
  }

  return { leading, core, trailing };
}

interface RichMathTextProps {
  text: string;
  className?: string;
  exprClassName?: string;
}

/**
 * Splits mixed Arabic + mathematical text and wraps each math segment in <MathExpr>
 * while preserving exact wording, spacing, and Arabic punctuation placement.
 */
export function RichMathText({
  text,
  className = '',
  exprClassName = '',
}: RichMathTextProps) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(MATH_SEGMENT_REGEX)) {
    const raw = match[0];
    const start = match.index ?? 0;

    if (start > lastIndex) {
      parts.push(
        <Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex, start)}</Fragment>,
      );
    }

    const { leading, core, trailing } = trimBoundaryPunctuation(raw);

    if (leading) {
      parts.push(<Fragment key={`l-${start}`}>{leading}</Fragment>);
    }

    // Avoid isolating bare punctuation or lone connectors
    if (
      core &&
      /[a-zA-Zℝ∞θ0-9⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻₀₁₂₃₄₅₆₇₈₉°±−]/.test(core)
    ) {
      parts.push(
        <MathExpr key={`m-${start}`} className={exprClassName}>
          {core}
        </MathExpr>,
      );
    } else if (core) {
      parts.push(<Fragment key={`c-${start}`}>{core}</Fragment>);
    }

    if (trailing) {
      parts.push(<Fragment key={`r-${start}`}>{trailing}</Fragment>);
    }

    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    parts.push(
      <Fragment key={`end-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>,
    );
  }

  return <span className={className}>{parts}</span>;
}
