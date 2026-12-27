export type SourceTag = 'tutor_pdf' | 'sorokina_course' | 'hse_official';

export const SOURCE_LABELS: Record<
  SourceTag,
  { short: string; full: string; badgeClass: string }
> = {
  tutor_pdf: {
    short: 'Памятка репетитора',
    full: 'Памятка личного репетитора (Task 1 и Task 2)',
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
  hideValueLabels?: boolean;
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
  isNew?: boolean;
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
  /** Optional explicit accepted typed corrections */
  acceptedCorrections?: string[];
  /** Whether typing the correction is required (defaults to true for English segments) */
  requireTypedCorrection?: boolean;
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

export type TheoryVisualKind =
  | 'essay_skeleton'
  | 'tense_decision'
  | 'intro_formula'
  | 'overview_filter'
  | 'figure_anatomy'
  | 'shares_pie_scale'
  | 'static_ranking'
  | 'trend_curve'
  | 'preposition_scale'
  | 'intensity_scale'
  | 'timeline_map'
  | 'comparison_bridge'
  | 'checklist_pillars'
  | 't2_essay_skeleton'
  | 't2_six_types_map'
  | 't2_intro_formula'
  | 't2_peel_vs_solution'
  | 't2_linkers_bridge'
  | 't2_hedging_scale'
  | 't2_checklist_pillars';

export interface TheoryRoadmapBlock {
  type: 'roadmap';
  stageLabel: string;
  whereInEssay: string;
  prevLink?: string;
  currentGoal: string;
  nextLink?: string;
}

export interface TheoryDecisionBlock {
  type: 'decision';
  title: string;
  intro?: string;
  cases: {
    condition: string;
    choice: string;
    why: string;
    exampleEn: string;
    exampleRu: string;
  }[];
}

export interface TheoryVisualBlock {
  type: 'visual';
  kind: TheoryVisualKind;
  title: string;
  caption: string;
}

export interface TheoryTableBlock {
  type: 'table';
  title: string;
  intro?: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface TheoryCompareGridBlock {
  type: 'compare_grid';
  title: string;
  intro?: string;
  pairs: {
    heading: string;
    leftLabel: string;
    leftRule: string;
    leftExampleEn: string;
    leftExampleRu: string;
    rightLabel: string;
    rightRule: string;
    rightExampleEn: string;
    rightExampleRu: string;
    takeaway: string;
  }[];
}

export interface TheoryAnnotatedExampleBlock {
  type: 'annotated_example';
  title: string;
  intro?: string;
  chart?: ChartSpec;
  segments: {
    en: string;
    tag: string;
    note: string;
    color: 'blue' | 'emerald' | 'indigo' | 'amber' | 'rose';
  }[];
  fullRu: string;
}

export interface TheoryTrapsBlock {
  type: 'traps';
  title: string;
  intro?: string;
  items: {
    wrong: string;
    right: string;
    why: string;
    checkTip?: string;
  }[];
}

export type TheoryBlock =
  | TheoryRoadmapBlock
  | TheoryDecisionBlock
  | TheoryVisualBlock
  | TheoryTableBlock
  | TheoryCompareGridBlock
  | TheoryAnnotatedExampleBlock
  | TheoryTrapsBlock;

export interface LessonTheory {
  /** Human introduction explaining why this lesson matters */
  summary: string;
  /** Structured textbook blocks in logical learning order */
  blocks: TheoryBlock[];
}

export interface LessonBrief {
  bullets: { formula: string; note: string }[];
  watchOut: string;
}

export interface LessonStageGroup {
  number: 1 | 2 | 3 | 4;
  title: string;
  description: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  stageGroup?: LessonStageGroup;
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
  shortTitle?: string;
  description: string;
  source: SourceTag;
  lessons: Lesson[];
}
