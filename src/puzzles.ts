export type Decoration =
  | "bauble-red"
  | "bauble-gold"
  | "bauble-blue"
  | "bauble-silver"
  | "candy"
  | "bell"
  | "cookie"
  | "coffee"
  | "crab"
  | "snake"
  | "elephant"
  | "bird"
  | "sock"
  | "bow"
  | "star";

interface Base {
  id: number;
  title: string;
  decoration: Decoration;
  /** The question, plain text. */
  question: string;
  /** Optional code snippet shown in a code block. */
  code?: string;
  hint: string;
  /** Shown after a correct answer (or when the elves help). */
  explanation: string;
}

export interface ChoicePuzzle extends Base {
  kind: "choice";
  choices: string[];
  correct: number;
}

export interface InputPuzzle extends Base {
  kind: "input";
  placeholder: string;
  /** What we show when the elves reveal the answer. */
  solution: string;
  accepts: (normalized: string, raw: string) => boolean;
}

export type Puzzle = ChoicePuzzle | InputPuzzle;

/**
 * Normalizes a short piece of Java for comparison:
 * collapses whitespace, drops spaces around punctuation and a trailing `;`.
 * `for ( String g : gifts ) {` → `for(String g:gifts){`
 */
export function normalize(src: string): string {
  return src
    .trim()
    .replace(/[“”]/g, '"') // smart quotes from chat apps
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/ ?([^\w\s]) ?/g, "$1")
    .replace(/;+$/, "");
}

export const oneOf =
  (...answers: string[]) =>
  (n: string) =>
    answers.map(normalize).includes(n);

export interface Pack {
  id: string;
  /** Shown in the language dropdown. */
  label: string;
  /** Page <title>. */
  title: string;
  /** Header line, HTML. */
  headline: string;
  /** "the JVM tree", used in sentences. */
  treeName: string;
  /** Keywords for the tiny highlighter, regex alternation. */
  keywords: string;
  /** Highlight `name!` as macros (Rust). */
  macros?: boolean;
  /** Line-comment regex source, default `//…`. Python uses `#.*$`. */
  comment?: string;
  wrong: string[];
  right: string[];
  lockedStar: string;
  finaleTitle: string;
  finale: (s: { wrong: number; assists: number; time: string; year: number }) => string;
  shareLine: string;
  puzzles: Puzzle[];
}

export function check(p: Puzzle, answer: string | number): boolean {
  if (p.kind === "choice") return answer === p.correct;
  const raw = String(answer);
  return p.accepts(normalize(raw), raw);
}
