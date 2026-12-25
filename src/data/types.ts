// Content model for StatLab. Text fields use a light markup rendered by <Rich>:
//   $...$ inline math (KaTeX), $$...$$ display math, **bold**, ==highlight==, `code`
//   blank line = new paragraph, lines starting with "- " = bullet list.

export type Priority = 'A' | 'B' | 'C'

/** A key on the calculator. `stat:<var>` tokens are resolved from the user's calibration. */
export type Key = string

export interface CalcStep {
  keys: Key[]
  note?: string
}

export interface CalcGuide {
  title?: string
  mode: string
  steps: CalcStep[]
  expected: string
  interpretation: string
}

export interface Concept {
  id: string
  title: string
  priority: Priority
  simple: string
  why: string
  how: string
  realExample: string
  mathExample: string
  derja?: string
  terms?: [string, string][]
  misconceptions: string[]
  visual?: VisualKind
  calc?: CalcGuide
}

export type VisualKind = 'sampling' | 'ci' | 'normal-alpha' | 'chi2' | 'student' | 'decision-tree' | 'scatter'

export type NoteKind = 'def' | 'key' | 'warn' | 'memo' | 'compare'

export interface NoteItem {
  kind: NoteKind
  title?: string
  text: string
  table?: { head: string[]; rows: string[][] }
}

export interface SummarySection {
  title: string
  priority: Priority
  items: NoteItem[]
}

export interface Formula {
  id: string
  name: string
  priority: Priority
  latex: string
  symbols: [string, string][]
  when: string
  conditions: string
  clues: string
  example: string
  mistakes: string[]
  confuseWith?: string
}

export type Answer =
  | { type: 'number'; value: number; tol: number; unit?: string }
  | { type: 'choice'; options: string[]; correct: number }
  | { type: 'open' }

export interface Correction {
  asked: string
  recognize: string
  formula: string
  substitution: string
  steps: string[]
  result: string
  exam: string
  mistakes: string[]
  calc?: CalcGuide
}

export interface Question {
  id: string
  prompt: string
  concept: string
  hint: string
  answer: Answer
  correction: Correction
}

export interface PracticeExercise {
  title: string
  context: string
  questions: Question[]
}

export type SourceKind = 'feuille' | 'ds' | 'cours'

export interface ProfExercise {
  id: string
  chapterId: string
  title: string
  source: string
  sourceKind: SourceKind
  concepts: string[]
  difficulty: 1 | 2 | 3
  statement: string
  flags?: string[]
  recognition: string
  strategy: string
  questions: Question[]
}

export interface Chapter {
  id: string
  number: number
  title: string
  short: string
  description: string
  sourceFiles: string[]
  concepts: Concept[]
  summary: SummarySection[]
  formulas: Formula[]
  practice: PracticeExercise
}
