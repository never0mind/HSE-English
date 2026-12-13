import type { GapFillExercise, Lesson } from '../types/curriculum';
import type { SavedPhrase } from './storage';

function cleanEnglishAnswers(raw: string): string[] {
  const withoutParens = raw.replace(/\([^)]*\)/g, ' ');
  const parts = withoutParens
    .split(/[\/,;]+/)
    .map((s) => s.replace(/[.…]+/g, '').trim())
    .filter((s) => s.length >= 2 && /[A-Za-z]/.test(s) && !/[\u0400-\u04FF]/.test(s));
  return Array.from(new Set(parts));
}

function makeHintFromAnswer(ans: string): string {
  return ans
    .split(/\s+/)
    .map((w) => (w.length <= 2 ? w : `${w[0]}...`))
    .join(' ');
}

export function buildPhraseBankLesson(phrases: SavedPhrase[]): Lesson | null {
  if (phrases.length === 0) return null;

  const exercises: GapFillExercise[] = [];

  for (const item of phrases.slice(0, 12)) {
    const phraseHasCyrillic = /[\u0400-\u04FF]/.test(item.phrase);
    const meaningParts = item.meaning.split('|').map((s) => s.trim());

    let russianPrompt = '';
    let accepted: string[] = [];

    if (!phraseHasCyrillic && /[A-Za-z]/.test(item.phrase)) {
      accepted = cleanEnglishAnswers(item.phrase);
      russianPrompt = meaningParts.join(' — ') || item.lessonTitle;
    } else {
      russianPrompt = item.phrase;
      accepted = cleanEnglishAnswers(meaningParts[0] ?? '');
    }

    if (accepted.length === 0) continue;

    const notePart = item.note ? ` (Заметка: ${item.note})` : '';
    const first = accepted[0];
    const wordCount = first.split(/\s+/).length;

    exercises.push({
      id: `phrase-drill-${item.id}`,
      type: 'gap_fill',
      stage: 2,
      source: 'tutor_pdf',
      prompt: `Вспомни английскую конструкцию: «${russianPrompt}»${notePart}`,
      hint: `${makeHintFromAnswer(first)} (${wordCount} ${wordCount === 1 ? 'слово' : wordCount < 5 ? 'слова' : 'слов'})`,
      sentenceWithGap: '___',
      inputMode: 'type',
      placeholder: 'Впиши фразу на английском...',
      acceptedAnswers: accepted,
      explanation: `${item.phrase} (${item.meaning})`,
    });
  }

  if (exercises.length === 0) return null;

  return {
    id: '__phrase_drill__',
    moduleId: 'phrase_drill',
    order: 0,
    title: 'Тренировка Банка фраз',
    subtitle: 'Активное воспроизведение сохранённых выражений',
    estimatedMinutes: Math.max(2, Math.ceil(exercises.length * 0.6)),
    source: 'tutor_pdf',
    keyTakeaway:
      'Повторение по памяти превращает пассивное узнавание фраз в уверенное письмо на экзамене.',
    exercises,
  };
}
