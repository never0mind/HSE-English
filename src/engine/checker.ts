import type {
  ChipBuilderExercise,
  ErrorSpotterExercise,
  GapFillExercise,
  MatchingExercise,
  MultipleChoiceExercise,
} from '../types/curriculum';
import type { SavedPhrase, WritingEntry } from './storage';

/**
 * Normalizes English text for forgiving comparison:
 * - lowercases
 * - normalizes apostrophes/dashes
 * - removes trailing sentence punctuation
 * - collapses multiple spaces and spaces before punctuation
 */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;:?!])/g, '$1')
    .replace(/[.!?,;:]+$/g, '')
    .trim();
}

export interface CheckResult {
  isCorrect: boolean;
  correctDisplay: string;
  feedback?: string;
}

export function checkMultipleChoice(
  exercise: MultipleChoiceExercise,
  selectedOptionId: string,
): CheckResult {
  const correctOpt = exercise.options.find(
    (o) => o.id === exercise.correctOptionId,
  );
  return {
    isCorrect: selectedOptionId === exercise.correctOptionId,
    correctDisplay: correctOpt ? correctOpt.text : '',
  };
}

export function checkErrorSpotter(
  exercise: ErrorSpotterExercise,
  selectedIndex: number,
): CheckResult {
  const wrongSegment = exercise.segments[exercise.errorIndex] ?? '';
  return {
    isCorrect: selectedIndex === exercise.errorIndex,
    correctDisplay: `«${wrongSegment}» заменяем на «${exercise.correctedSegment}»`,
  };
}

export function joinChips(chips: string[]): string {
  return chips
    .join(' ')
    .replace(/\s+([,.;:?!%])/g, '$1')
    .trim();
}

export function checkChipBuilder(
  exercise: ChipBuilderExercise,
  selectedChips: string[],
): CheckResult {
  const built = normalizeAnswer(joinChips(selectedChips));
  const isCorrect = exercise.acceptedSentences.some(
    (sentence) => normalizeAnswer(sentence) === built,
  );
  return {
    isCorrect,
    correctDisplay: exercise.acceptedSentences[0] ?? '',
  };
}

export function checkGapFill(
  exercise: GapFillExercise,
  userInput: string,
): CheckResult {
  const normalized = normalizeAnswer(userInput);
  const isCorrect = exercise.acceptedAnswers.some(
    (ans) => normalizeAnswer(ans) === normalized,
  );
  return {
    isCorrect,
    correctDisplay: exercise.acceptedAnswers[0] ?? '',
  };
}

export function checkMatching(
  exercise: MatchingExercise,
  matchedPairIds: string[],
  hadMistake: boolean,
): CheckResult {
  const allMatched = matchedPairIds.length === exercise.pairs.length;
  return {
    isCorrect: allMatched && !hadMistake,
    correctDisplay: hadMistake
      ? ''
      : exercise.pairs.map((p) => `${p.left} - ${p.right}`).join('; '),
    feedback: hadMistake
      ? 'Все пары найдены, но по ходу были промахи. Добавили задание в Банк ошибок для закрепления.'
      : undefined,
  };
}

export function formatOpenWriteForChat(params: {
  lessonTitle: string;
  prompt: string;
  taskInstruction: string;
  userText: string;
  modelAnswer: string;
}): string {
  return [
    `Проверь, пожалуйста, мой ответ из тренажёра (${params.lessonTitle}):`,
    ``,
    `Задание: ${params.prompt}`,
    `Условие: ${params.taskInstruction}`,
    ``,
    `Мой ответ:`,
    params.userText.trim() || '(пусто)',
    ``,
    `Эталон из памятки:`,
    params.modelAnswer,
  ].join('\n');
}

export function formatWritingHistoryForChat(entries: WritingEntry[]): string {
  if (entries.length === 0) return '';
  const blocks = entries.map((e, idx) => {
    const date = e.savedAt.slice(0, 10);
    return [
      `--- Ответ ${idx + 1} (${e.lessonTitle}, ${date}) ---`,
      `Задание: ${e.prompt}`,
      `Условие: ${e.taskInstruction}`,
      `Мой текст:`,
      e.userText,
      `Эталон:`,
      e.modelAnswer,
    ].join('\n');
  });

  return [
    `Проверь, пожалуйста, мои письменные ответы из тренажёра по 4 критериям Writing Task 1 (Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy).`,
    `Объясни каждую ошибку: почему нужна другая конструкция, слово или время, и покажи улучшенный вариант.`,
    ``,
    ...blocks,
  ].join('\n');
}

export function formatSavedPhrasesForChat(phrases: SavedPhrase[]): string {
  if (phrases.length === 0) return '';
  const lines = phrases.map((p, idx) => {
    const note = p.note ? ` [Заметка: ${p.note}]` : '';
    return `${idx + 1}. ${p.phrase} — ${p.meaning} (${p.lessonTitle})${note}`;
  });

  return [
    `Помоги, пожалуйста, разобраться с этими фразами и конструкциями из моего Банка фраз.`,
    `Объясни логику (почему именно такие слова, предлоги и время) и дай по 1-2 живых примера для экзамена:`,
    ``,
    ...lines,
  ].join('\n');
}
