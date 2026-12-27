import type { GapFillExercise, Lesson } from '../types/curriculum';
import type { SavedPhrase } from './storage';

export interface CoreExamPhrase {
  id: string;
  paragraph: 'Introduction' | 'Overview' | 'Body 1' | 'Body 2 и сравнения';
  phrase: string;
  accepted: string[];
  meaning: string;
  whenAndWhy: string;
  sentenceWithGap: string;
  example: string;
}

export const CORE_EXAM_PHRASES: CoreExamPhrase[] = [
  {
    id: 'core-1',
    paragraph: 'Introduction',
    phrase: 'The bar chart illustrates',
    accepted: ['The bar chart illustrates', 'The bar chart compares', 'The bar chart shows'],
    meaning: 'Столбчатая диаграмма показывает (для начала вступления)',
    whenAndWhy: 'Любой Bar chart или сравнение категорий. Всегда в Present Simple.',
    sentenceWithGap: '___ changes in research spending by five companies.',
    example: 'The bar chart illustrates changes in research spending by five companies.',
  },
  {
    id: 'core-2',
    paragraph: 'Introduction',
    phrase: 'The figures are given in',
    accepted: ['The figures are given in', 'The figures are measured in', 'The figures are presented in'],
    meaning: 'Показатели даны в (единицах измерения)',
    whenAndWhy: 'Выносит единицы во 2-е предложение вступления, чтобы потом писать просто $10bn и не повторять billion dollars.',
    sentenceWithGap: '___ billions of dollars.',
    example: 'The figures are given in billions of dollars.',
  },
  {
    id: 'core-3',
    paragraph: 'Body 2 и сравнения',
    phrase: 'As for',
    accepted: ['As for', 'Turning to'],
    meaning: 'Что касается (переход к Body 2 или ко второму графику в Mixed charts)',
    whenAndWhy: 'Плавно переключает внимание читателя на вторую часть данных или на круговую диаграмму в смешанном задании.',
    sentenceWithGap: '___ the pie chart, fitness made up 38% of all posts.',
    example: 'As for the pie chart, fitness made up 38% of all posts.',
  },
  {
    id: 'core-4',
    paragraph: 'Introduction',
    phrase: 'Predictions for 2030 are also provided',
    accepted: ['Predictions for 2030 are also provided', 'Predictions for 2030 are also given'],
    meaning: 'Также приведены прогнозы на 2030 год',
    whenAndWhy: 'Отделяет будущие годы от прошлых ещё во вступлении.',
    sentenceWithGap: 'The bar chart illustrates research spending in 2012 and 2018. ___.',
    example: 'The bar chart illustrates research spending in 2012 and 2018. Predictions for 2030 are also provided.',
  },
  {
    id: 'core-5',
    paragraph: 'Overview',
    phrase: 'Overall',
    accepted: ['Overall', 'Overall,'],
    meaning: 'В целом (вводное слово для старта 2-го абзаца)',
    whenAndWhy: 'Всегда ставится в самом начале 2-го абзаца, чтобы проверяющий сразу увидел Overview.',
    sentenceWithGap: '___, all five companies followed a similar upward pattern.',
    example: 'Overall, all five companies followed a similar upward pattern.',
  },
  {
    id: 'core-6',
    paragraph: 'Overview',
    phrase: 'followed a similar pattern',
    accepted: ['followed a similar pattern'],
    meaning: 'следовали схожей модели движения',
    whenAndWhy: 'Объединяет несколько линий или столбцов, которые движутся в одном направлении.',
    sentenceWithGap: 'Overall, all five companies ___ between 2012 and 2018.',
    example: 'Overall, all five companies followed a similar pattern between 2012 and 2018.',
  },
  {
    id: 'core-7',
    paragraph: 'Overview',
    phrase: 'with research spending growing',
    accepted: ['with research spending growing'],
    meaning: 'причём расходы на исследования росли (оборот with + сущ. + V-ing)',
    whenAndWhy: 'Добавляет общую динамику внутрь предложения без нового союза и без точных цифр.',
    sentenceWithGap: 'All five companies followed a similar pattern, ___ significantly.',
    example: 'All five companies followed a similar pattern, with research spending growing significantly.',
  },
  {
    id: 'core-8',
    paragraph: 'Overview',
    phrase: 'showed an upward trend',
    accepted: ['showed an upward trend', 'experienced an upward trend'],
    meaning: 'показал тенденцию к росту',
    whenAndWhy: 'Базовая фраза для любого растущего линейного графика в Overview.',
    sentenceWithGap: 'Overall, takeaway coffee ___ over the period.',
    example: 'Overall, takeaway coffee showed an upward trend over the period.',
  },
  {
    id: 'core-9',
    paragraph: 'Overview',
    phrase: 'accounted for the largest share',
    accepted: ['accounted for the largest share', 'accounted for the largest proportion'],
    meaning: 'приходилась наибольшая доля (для Pie chart без цифр)',
    whenAndWhy: 'Называет лидера круговой диаграммы в Overview без указания процентов. Предлог FOR обязателен.',
    sentenceWithGap: 'Overall, fitness ___ of all content.',
    example: 'Overall, fitness accounted for the largest share of all content.',
  },
  {
    id: 'core-10',
    paragraph: 'Overview',
    phrase: 'is expected to continue',
    accepted: ['is expected to continue', 'is projected to continue', 'is predicted to continue'],
    meaning: 'по прогнозам, эта тенденция продолжится (прогноз в настоящем времени)',
    whenAndWhy: 'Прогноз читается с графика сейчас, поэтому глагол стоит в Present (is expected to), а не was.',
    sentenceWithGap: 'This upward trend ___ in 2030.',
    example: 'This upward trend is expected to continue in 2030.',
  },
  {
    id: 'core-11',
    paragraph: 'Body 1',
    phrase: 'stood at',
    accepted: ['stood at'],
    meaning: 'составлял / находился на уровне (для любых абсолютных чисел)',
    whenAndWhy: 'Для тысяч, миллионов и миллиардов долларов ставь stood at, а не accounted for.',
    sentenceWithGap: 'In 2012, the figures for Novas and Avicenna ___ almost $3bn each.',
    example: 'In 2012, the figures for Novas and Avicenna stood at almost $3bn each.',
  },
  {
    id: 'core-12',
    paragraph: 'Body 1',
    phrase: 'made up',
    accepted: ['made up'],
    meaning: 'составляло (глагол доли для % и дробей без предлога for)',
    whenAndWhy: 'Чередуй с accounted for в круговых диаграммах и таблицах в %.',
    sentenceWithGap: 'In 2025, fitness ___ 38% of all posts.',
    example: 'In 2025, fitness made up 38% of all posts.',
  },
  {
    id: 'core-13',
    paragraph: 'Body 1',
    phrase: 'the figure for',
    accepted: ['the figure for'],
    meaning: 'показатель для (категории или года, всегда предлог for)',
    whenAndWhy: 'Отделяет число на табло от названия компании или страны (нельзя писать the figure of Novas).',
    sentenceWithGap: 'In 2018, ___ Flemin reached approximately $14bn.',
    example: 'In 2018, the figure for Flemin reached approximately $14bn.',
  },
  {
    id: 'core-14',
    paragraph: 'Body 1',
    phrase: 'the corresponding figure for',
    accepted: ['the corresponding figure for'],
    meaning: 'соответствующий показатель для (второй категории)',
    whenAndWhy: 'Убирает повтор слова «visitors / spending» при переходе ко второй компании.',
    sentenceWithGap: '___ Yandex Market is lower than that for Ozon, at around 9,000.',
    example: 'The corresponding figure for Yandex Market is lower than that for Ozon, at around 9,000.',
  },
  {
    id: 'core-15',
    paragraph: 'Body 1',
    phrase: 'followed by',
    accepted: ['followed by'],
    meaning: 'за которым следовал (переход ко 2-му месту в рейтинге)',
    whenAndWhy: 'Компактно соединяет 1-е и 2-е место рейтинга в одном предложении.',
    sentenceWithGap: 'Pharm spent just under $10bn, ___ Flemin at about $5bn.',
    example: 'Pharm spent just under $10bn, followed by Flemin at about $5bn.',
  },
  {
    id: 'core-16',
    paragraph: 'Body 2 и сравнения',
    phrase: 'just under',
    accepted: ['just under', 'slightly under'],
    meaning: 'чуть меньше (точное приближение для 9.8, 48%, 19k)',
    whenAndWhy: 'На линейных и столбчатых графиках помогает честно назвать некруглое значение.',
    sentenceWithGap: 'In 2012, Pharm spent ___ $10bn on research.',
    example: 'In 2012, Pharm spent just under $10bn on research.',
  },
  {
    id: 'core-17',
    paragraph: 'Body 2 и сравнения',
    phrase: 'respectively',
    accepted: ['respectively'],
    meaning: 'соответственно (в конце фразы после запятой)',
    whenAndWhy: 'Позволяет дать цифры двум категориям сразу и не повторять слова.',
    sentenceWithGap: 'Pharm and Avicenna spent around $12bn and just over $10bn, ___.',
    example: 'Pharm and Avicenna spent around $12bn and just over $10bn, respectively.',
  },
  {
    id: 'core-18',
    paragraph: 'Body 2 и сравнения',
    phrase: 'increased sharply',
    accepted: ['increased sharply', 'rose sharply', 'grew sharply'],
    meaning: 'резко вырос (глагол + наречие для сильного скачка)',
    whenAndWhy: 'Универсальная модель динамики для резкого подъёма на графике.',
    sentenceWithGap: 'By 2018, spending by Novas ___ to around $16bn.',
    example: 'By 2018, spending by Novas increased sharply to around $16bn.',
  },
  {
    id: 'core-19',
    paragraph: 'Body 2 и сравнения',
    phrase: 'after which',
    accepted: ['after which'],
    meaning: 'после чего (связка следующего этапа вместо "and then")',
    whenAndWhy: 'Склеивает два временных отрезка в сложное предложение для высокого балла по грамматике.',
    sentenceWithGap: 'The figure doubled to 30,000, ___ it remained stable for two years.',
    example: 'The figure doubled to 30,000, after which it remained stable for two years.',
  },
  {
    id: 'core-20',
    paragraph: 'Body 2 и сравнения',
    phrase: 'by far the lowest',
    accepted: ['by far the lowest'],
    meaning: 'с большим отрывом самый низкий (для figure или уровня)',
    whenAndWhy: 'Для показателя на шкале пиши lowest (не least), а усилитель by far ставь при заметном разрыве.',
    sentenceWithGap: 'Biopharm had ___ figure, at around $1bn.',
    example: 'Biopharm had by far the lowest figure, at around $1bn.',
  },
];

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
    .map((w) => `${w[0]}...`)
    .join(' ');
}

export function buildCorePhrasesLesson(): Lesson {
  const exercises: GapFillExercise[] = CORE_EXAM_PHRASES.map((item) => {
    const wordCount = item.phrase.split(/\s+/).length;
    return {
      id: `core-drill-${item.id}`,
      type: 'gap_fill',
      stage: 2,
      source: 'tutor_pdf',
      prompt: `[${item.paragraph}] Вспомни фразу: «${item.meaning}»`,
      hint: `${makeHintFromAnswer(item.phrase)} (${wordCount} ${wordCount === 1 ? 'слово' : wordCount < 5 ? 'слова' : 'слов'})`,
      sentenceWithGap: item.sentenceWithGap,
      inputMode: 'type',
      placeholder: 'Впиши конструкцию на английском...',
      acceptedAnswers: item.accepted,
      explanation: `${item.whenAndWhy} Пример: ${item.example}`,
    };
  });

  return {
    id: '__core_phrases__',
    moduleId: 'core_phrases',
    order: 0,
    title: 'Ядро экзамена: 20 универсальных фраз',
    subtitle: 'Отработка минимума для Line, Bar, Pie, Table и прогнозов',
    estimatedMinutes: 8,
    source: 'tutor_pdf',
    keyTakeaway:
      'Эти 20 конструкций закрывают 90% любых графиков Writing Task 1 без зубрёжки лишних синонимов.',
    exercises,
  };
}

export function buildPhraseBankLesson(
  phrases: SavedPhrase[],
  title = 'Тренировка Банка фраз',
): Lesson | null {
  if (phrases.length === 0) return null;

  const exercises: GapFillExercise[] = [];

  for (const item of phrases.slice(0, 15)) {
    const phraseHasCyrillic = /[\u0400-\u04FF]/.test(item.phrase);
    const meaningParts = item.meaning.split('|').map((s) => s.trim());

    let russianPrompt = '';
    let accepted: string[] = [];

    if (!phraseHasCyrillic && /[A-Za-z]/.test(item.phrase)) {
      accepted = cleanEnglishAnswers(item.phrase);
      russianPrompt = meaningParts.join(' - ') || item.lessonTitle;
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
    title,
    subtitle: 'Активное воспроизведение сохранённых выражений',
    estimatedMinutes: Math.max(2, Math.ceil(exercises.length * 0.6)),
    source: 'tutor_pdf',
    keyTakeaway:
      'Повторение по памяти превращает пассивное узнавание фраз в уверенное письмо на экзамене.',
    exercises,
  };
}
