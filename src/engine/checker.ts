import type {
  ChipBuilderExercise,
  ErrorSpotterExercise,
  GapFillExercise,
  MatchingExercise,
  MultipleChoiceExercise,
} from '../types/curriculum';
import { inferModuleId } from './storage';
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

export interface ErrorSpotterWordToken {
  text: string;
  segmentIndex: number;
  isErrorWord: boolean;
}

export function splitErrorSpotterToWords(
  segments: string[],
  errorIndex: number,
): ErrorSpotterWordToken[] {
  const tokens: ErrorSpotterWordToken[] = [];
  segments.forEach((seg, segmentIndex) => {
    const words = seg.trim().split(/\s+/).filter(Boolean);
    for (const word of words) {
      tokens.push({
        text: word,
        segmentIndex,
        isErrorWord: segmentIndex === errorIndex,
      });
    }
  });
  return tokens;
}

export function needsErrorSpotterTypedCorrection(
  exercise: ErrorSpotterExercise,
): boolean {
  if (exercise.requireTypedCorrection === false) return false;
  const wrongSeg = exercise.segments[exercise.errorIndex] ?? '';
  const hasLatin = /[A-Za-z]/.test(wrongSeg);
  const hasCyrillic = /[\u0400-\u04FF]/.test(wrongSeg);
  return hasLatin && !hasCyrillic;
}

function extractAcceptedCorrections(exercise: ErrorSpotterExercise): string[] {
  const candidates = new Set<string>();
  const add = (val: string) => {
    const norm = normalizeAnswer(val);
    if (norm) candidates.add(norm);
  };

  if (exercise.acceptedCorrections) {
    for (const c of exercise.acceptedCorrections) add(c);
  }

  // Split correctedSegment by "(или ...)" and "/"
  const raw = exercise.correctedSegment;
  const withoutParens = raw.replace(/\([^)]*\)/g, ' ');
  for (const part of withoutParens.split('/')) {
    add(part);
  }
  const parenMatches = raw.match(/\((?:или\s+)?([^)]+)\)/gi) ?? [];
  for (const m of parenMatches) {
    const inner = m.replace(/^\((?:или\s+)?/i, '').replace(/\)$/, '');
    for (const part of inner.split('/')) {
      add(part);
    }
  }

  // Also accept just the changed words between wrong segment and corrected segment
  const wrongWords = normalizeAnswer(
    exercise.segments[exercise.errorIndex] ?? '',
  ).split(' ');
  for (const cand of Array.from(candidates)) {
    const candWords = cand.split(' ');
    const diffWords = candWords.filter((w) => !wrongWords.includes(w));
    if (diffWords.length > 0 && diffWords.length < candWords.length) {
      add(diffWords.join(' '));
    }
  }

  return Array.from(candidates);
}

export function checkErrorSpotter(
  exercise: ErrorSpotterExercise,
  selectedIndex: number,
  typedCorrection?: string,
): CheckResult {
  const wrongSegment = exercise.segments[exercise.errorIndex] ?? '';
  const foundError = selectedIndex === exercise.errorIndex;
  const requiresTyped = needsErrorSpotterTypedCorrection(exercise);

  if (!foundError) {
    return {
      isCorrect: false,
      correctDisplay: `«${wrongSegment}» заменяем на «${exercise.correctedSegment}»`,
      feedback: `Не то слово. Ошибка в фрагменте «${wrongSegment}».`,
    };
  }

  if (requiresTyped) {
    const accepted = extractAcceptedCorrections(exercise);
    const userNorm = normalizeAnswer(typedCorrection ?? '');
    if (!userNorm || !accepted.includes(userNorm)) {
      return {
        isCorrect: false,
        correctDisplay: exercise.correctedSegment,
        feedback: `Ошибка найдена верно, но исправление неточное.`,
      };
    }
  }

  return {
    isCorrect: true,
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
  moduleId?: string;
  lessonTitle: string;
  prompt: string;
  taskInstruction: string;
  userText: string;
  modelAnswer: string;
}): string {
  const isTask2 = params.moduleId === 'module-2-task2';
  const taskLabel = isTask2
    ? 'Writing Task 2 (Task Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy)'
    : 'Writing Task 1 (Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy)';
  return [
    `Проверь, пожалуйста, мой ответ из тренажёра (${params.lessonTitle}) по 4 критериям ${taskLabel}:`,
    ``,
    `Задание: ${params.prompt}`,
    `Условие: ${params.taskInstruction}`,
    ``,
    `Мой ответ:`,
    params.userText.trim() || '(пусто)',
    ``,
    `Эталон:`,
    params.modelAnswer,
  ].join('\n');
}

export function formatWritingHistoryForChat(entries: WritingEntry[]): string {
  if (entries.length === 0) return '';
  const hasT1 = entries.some(
    (e) => inferModuleId(e.lessonId, e.moduleId) === 'module-1-task1',
  );
  const hasT2 = entries.some(
    (e) => inferModuleId(e.lessonId, e.moduleId) === 'module-2-task2',
  );

  const blocks = entries.map((e, idx) => {
    const date = e.savedAt.slice(0, 10);
    const modTag =
      hasT1 && hasT2
        ? inferModuleId(e.lessonId, e.moduleId) === 'module-2-task2'
          ? '[Task 2] '
          : '[Task 1] '
        : '';
    return [
      `--- ${modTag}Ответ ${idx + 1} (${e.lessonTitle}, ${date}) ---`,
      `Задание: ${e.prompt}`,
      `Условие: ${e.taskInstruction}`,
      `Мой текст:`,
      e.userText,
      `Эталон:`,
      e.modelAnswer,
    ].join('\n');
  });

  const criteriaHeader =
    hasT1 && hasT2
      ? 'по 4 критериям Writing Task 1 (Task Achievement) и Writing Task 2 (Task Response), а также Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy.'
      : hasT2
        ? 'по 4 критериям Writing Task 2 (Task Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy).'
        : 'по 4 критериям Writing Task 1 (Task Achievement, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy).';

  return [
    `Проверь, пожалуйста, мои письменные ответы из тренажёра ${criteriaHeader}`,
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
