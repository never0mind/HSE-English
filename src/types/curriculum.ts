export type SourceTag = 'tutor_pdf' | 'sorokina_course' | 'hse_official';

export const SOURCE_LABELS: Record<
  SourceTag,
  { short: string; full: string; badgeClass: string }
> = {
  tutor_pdf: {
    short: 'Памятка репетитора',
    full: 'IELTS_Task 1.pdf (материал личной репетиторши)',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  sorokina_course: {
    short: 'Курс Е. Сорокиной',
    full: 'Материалы курса Е. Сорокиной (доп. источник)',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  hse_official: {
    short: 'Формат ВШЭ',
    full: 'Официальная демоверсия НЭ ВШЭ (lang.hse.ru)',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
  },
};

export interface BarChartData {
  kind: 'bar';
  title: string;
  subtitle?: string;
  unit: string;
  items: { label: string; value: number; highlight?: boolean }[];
}

export interface LineChartSeries {
  name: string;
  color: string;
  values: number[];
}

export interface LineChartData {
  kind: 'line';
  title: string;
  subtitle?: string;
  unit: string;
  xLabels: string[];
  series: LineChartSeries[];
  hidePointLabels?: boolean;
}

export interface PieChartData {
  kind: 'pie';
  title: string;
  subtitle?: string;
  items: { label: string; value: number; color: string }[];
}

export interface TableChartData {
  kind: 'table';
  title: string;
  subtitle?: string;
  headers: string[];
  rows: string[][];
}

export type ChartSpec =
  | BarChartData
  | LineChartData
  | PieChartData
  | TableChartData;

interface BaseExercise {
  id: string;
  stage?: 1 | 2 | 3;
  source: SourceTag;
  sourceRef?: string;
  prompt: string;
  hint?: string;
  explanation: string;
  chart?: ChartSpec;
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple_choice';
  contextSentence?: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
}

export interface ErrorSpotterExercise extends BaseExercise {
  type: 'error_spotter';
  /** Sentence split into tappable chunks */
  segments: string[];
  /** Index of the erroneous segment */
  errorIndex: number;
  correctedSegment: string;
}

export interface ChipBuilderExercise extends BaseExercise {
  type: 'chip_builder';
  /** Russian or structural cue showing what to build */
  cue?: string;
  /** All available chips (including optional distractors) */
  chips: string[];
  /** One or more valid target sentences */
  acceptedSentences: string[];
}

export interface GapFillExercise extends BaseExercise {
  type: 'gap_fill';
  /** Sentence with ___ marking the gap */
  sentenceWithGap: string;
  /** 'choice' for tap options, 'type' for spelling input */
  inputMode: 'choice' | 'type';
  /** Required when inputMode === 'choice' */
  options?: string[];
  /** All accepted answers (case-insensitive) */
  acceptedAnswers: string[];
  placeholder?: string;
}

export interface MatchingExercise extends BaseExercise {
  type: 'matching';
  pairs: { id: string; left: string; right: string }[];
}

export interface OpenWriteExercise extends BaseExercise {
  type: 'open_write';
  taskInstruction: string;
  minWords?: number;
  placeholder?: string;
  modelAnswer: string;
  alternativeAnswer?: string;
  checklist: string[];
}

export type Exercise =
  | MultipleChoiceExercise
  | ErrorSpotterExercise
  | ChipBuilderExercise
  | GapFillExercise
  | MatchingExercise
  | OpenWriteExercise;

export interface TheoryItem {
  phrase: string;
  meaning: string;
  exampleEn: string;
  exampleRu: string;
}

export interface TheoryCompare {
  title: string;
  left: { label: string; example: string };
  right: { label: string; example: string };
}

export interface LessonTheory {
  /** Human explanation of WHY and HOW this works, with a clear analogy */
  summary: string;
  /** Core phrases with Russian meaning and full EN+RU worked examples */
  items: TheoryItem[];
  /** Optional side-by-side contrast of two easily confused patterns */
  compare?: TheoryCompare;
  /** Clear wrong vs right exam trap */
  trap: {
    wrong: string;
    right: string;
    why: string;
  };
}

export interface LessonBrief {
  bullets: { formula: string; note: string }[];
  watchOut: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  source: SourceTag;
  sourcePages?: string;
  theory?: LessonTheory;
  brief?: LessonBrief;
  keyTakeaway: string;
  exercises: Exercise[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  source: SourceTag;
  lessons: Lesson[];
}
