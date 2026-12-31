import type { GapFillExercise, Lesson } from '../types/curriculum';
import type { SavedPhrase } from './storage';

export interface CoreExamPhrase {
  id: string;
  paragraph: string;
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

export const CORE_TASK2_PHRASES: CoreExamPhrase[] = [
  {
    id: 't2-core-1',
    paragraph: 'Вступление и позиция',
    phrase: 'It is widely believed that',
    accepted: ['It is widely believed that', 'It is stated that', 'It is often argued that'],
    meaning: 'Широко распространено мнение, что (универсальный старт перефраза)',
    whenAndWhy: 'Заменяет разговорное Nowadays или шаблон Many people say в 1-м предложении Introduction.',
    sentenceWithGap: '___ a competitive environment encourages students to work harder.',
    example: 'It is widely believed that a competitive environment encourages students to work harder.',
  },
  {
    id: 't2-core-2',
    paragraph: 'Вступление и позиция',
    phrase: 'Some people argue that',
    accepted: ['Some people argue that', 'Some people believe that'],
    meaning: 'Некоторые утверждают, что (для Discussion и двусторонних тем)',
    whenAndWhy: 'Начинает перефраз двух противоположных точек зрения без смешения со своим мнением.',
    sentenceWithGap: '___ career success depends on passion, while others believe that financial stability matters more.',
    example: 'Some people argue that career success depends on passion, while others believe that financial stability matters more.',
  },
  {
    id: 't2-core-3',
    paragraph: 'Вступление и позиция',
    phrase: 'I strongly agree that',
    accepted: ['I strongly agree that', 'I firmly believe that', 'I truly believe that'],
    meaning: 'Я твёрдо согласен, что (прямая позиция в Opinion)',
    whenAndWhy: 'Чётко задаёт полное согласие с утверждением в 2-3 шагах Opinion Introduction.',
    sentenceWithGap: '___ personal convenience often prevents individuals from protecting the environment.',
    example: 'I strongly agree that personal convenience often prevents individuals from protecting the environment.',
  },
  {
    id: 't2-core-4',
    paragraph: 'Вступление и позиция',
    phrase: 'While I acknowledge that',
    accepted: ['While I acknowledge that'],
    meaning: 'Хотя я признаю, что (взвешенный Thesis с уступкой)',
    whenAndWhy: 'Признаёт вторую сторону, но чётко фиксирует твой выбор во вступлении.',
    sentenceWithGap: '___ excessive pressure can cause stress, I believe that healthy competition is beneficial.',
    example: 'While I acknowledge that excessive pressure can cause stress, I believe that healthy competition is beneficial.',
  },
  {
    id: 't2-core-5',
    paragraph: 'Вступление и позиция',
    phrase: 'In my opinion',
    accepted: ['In my opinion', 'In my opinion,'],
    meaning: 'По моему мнению (маркер личной позиции)',
    whenAndWhy: 'Чистый способ заявить позицию в Opinion и Double Question вместо разговорного I reckon.',
    sentenceWithGap: '___, the benefits of this trend outweigh its drawbacks.',
    example: 'In my opinion, the benefits of this trend outweigh its drawbacks.',
  },
  {
    id: 't2-core-6',
    paragraph: 'Вступление и позиция',
    phrase: 'the benefits outweigh the drawbacks',
    accepted: ['the benefits outweigh the drawbacks', 'the advantages outweigh the disadvantages'],
    meaning: 'преимущества перевешивают недостатки (ключевая рамка Adv/Disadv)',
    whenAndWhy: 'Сразу даёт прямой ответ на вопрос формата Do the advantages outweigh the disadvantages?',
    sentenceWithGap: 'In my view, ___ when fair rules are maintained.',
    example: 'In my view, the benefits outweigh the drawbacks when fair rules are maintained.',
  },
  {
    id: 't2-core-7',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'First and foremost',
    accepted: ['First and foremost', 'First and foremost,'],
    meaning: 'Прежде всего (старт Body 1 в Opinion и аргументации)',
    whenAndWhy: 'Открывает первый главный аргумент в поддержку твоей позиции.',
    sentenceWithGap: '___, many individuals prioritise personal convenience over environmental protection.',
    example: 'First and foremost, many individuals prioritise personal convenience over environmental protection.',
  },
  {
    id: 't2-core-8',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'One major benefit of',
    accepted: ['One major benefit of'],
    meaning: 'Одно из главных преимуществ (открытие Body 1 с плюсами)',
    whenAndWhy: 'Сразу задаёт тему абзаца в Adv/Disadv и Opinion.',
    sentenceWithGap: '___ competition is that it pushes individuals to develop stronger skills.',
    example: 'One major benefit of competition is that it pushes individuals to develop stronger skills.',
  },
  {
    id: 't2-core-9',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'Proponents of this view argue that',
    accepted: ['Proponents of this view argue that'],
    meaning: 'Сторонники этой точки зрения утверждают, что (атрибуция в Discussion)',
    whenAndWhy: 'Отделяет чужую позицию от твоего мнения в Body 1 задания Discuss both views.',
    sentenceWithGap: '___ working for a high salary allows people to support their families.',
    example: 'Proponents of this view argue that working for a high salary allows people to support their families.',
  },
  {
    id: 't2-core-10',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'One primary factor leading to',
    accepted: ['One primary factor leading to'],
    meaning: 'Один из главных факторов, ведущих к (старт Body 1 в Cause & Solution)',
    whenAndWhy: 'Точный старт для абзаца о причинах проблемы.',
    sentenceWithGap: '___ this issue is the growing reliance on disposable plastic packaging.',
    example: 'One primary factor leading to this issue is the growing reliance on disposable plastic packaging.',
  },
  {
    id: 't2-core-11',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'One major problem associated with',
    accepted: ['One major problem associated with'],
    meaning: 'Одна из серьёзных проблем, связанных с (старт Body 1 в Problem & Solution)',
    whenAndWhy: 'Открывает абзац последствий и проблем в формате Problem & Solution.',
    sentenceWithGap: '___ excessive smartphone use is a decline in students\' concentration.',
    example: 'One major problem associated with excessive smartphone use is a decline in students\' concentration.',
  },
  {
    id: 't2-core-12',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'Despite these advantages',
    accepted: ['Despite these advantages', 'Despite these advantages,'],
    meaning: 'Несмотря на эти преимущества (мостик к Body 2 с минусами)',
    whenAndWhy: 'Связывает Body 1 и Body 2, когда нужно перейти к недостаткам.',
    sentenceWithGap: '___, an overly competitive atmosphere can harm mental health.',
    example: 'Despite these advantages, an overly competitive atmosphere can harm mental health.',
  },
  {
    id: 't2-core-13',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'A major drawback of',
    accepted: ['A major drawback of'],
    meaning: 'Серьёзный недостаток (открытие минусов в Body 2)',
    whenAndWhy: 'Чёткий Topic sentence для абзаца о негативных сторонах.',
    sentenceWithGap: '___ intense workplace rivalry is that it discourages cooperation.',
    example: 'A major drawback of intense workplace rivalry is that it discourages cooperation.',
  },
  {
    id: 't2-core-14',
    paragraph: 'Открытие Body 1 и Body 2',
    phrase: 'To address this issue',
    accepted: ['To address this issue', 'To address this issue,'],
    meaning: 'Чтобы решить эту проблему (старт Body 2 в Cause/Problem-Solution)',
    whenAndWhy: 'Заменяет ошибочное On the contrary при переходе от причин или проблем к мерам решения.',
    sentenceWithGap: '___, governments should introduce stricter rules on single-use plastics.',
    example: 'To address this issue, governments should introduce stricter rules on single-use plastics.',
  },
  {
    id: 't2-core-15',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'In other words',
    accepted: ['In other words', 'In other words,'],
    meaning: 'Другими словами (пояснение тезиса в Body)',
    whenAndWhy: 'Переформулирует Point простым и конкретным образом до примера.',
    sentenceWithGap: '___, consumers often continue choosing the easiest option even when it harms nature.',
    example: 'In other words, consumers often continue choosing the easiest option even when it harms nature.',
  },
  {
    id: 't2-core-16',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'This is because',
    accepted: ['This is because', 'That is because'],
    meaning: 'Это объясняется тем, что (шаг Explanation в PEEL)',
    whenAndWhy: 'Прямой переход от тезиса (Point) к раскрытию причины (Why?).',
    sentenceWithGap: '___ students who set clear goals manage their study time more effectively.',
    example: 'This is because students who set clear goals manage their study time more effectively.',
  },
  {
    id: 't2-core-17',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'For example',
    accepted: ['For example', 'For example,', 'For instance', 'For instance,'],
    meaning: 'Например (шаг Example в PEEL)',
    whenAndWhy: 'Вводит правдоподобный жизненный пример вместо выдуманной статистики.',
    sentenceWithGap: '___, university students aiming for scholarships often prepare more thoroughly.',
    example: 'For example, university students aiming for scholarships often prepare more thoroughly.',
  },
  {
    id: 't2-core-18',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'Moreover',
    accepted: ['Moreover', 'Moreover,', 'Furthermore', 'Furthermore,'],
    meaning: 'Более того (2-й слой аргумента внутри абзаца)',
    whenAndWhy: 'Добавляет вторую деталь или идею, чтобы Body уверенно набирал 100-110 слов.',
    sentenceWithGap: '___, clear performance targets help employees track their progress.',
    example: 'Moreover, clear performance targets help employees track their progress.',
  },
  {
    id: 't2-core-19',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'As a result',
    accepted: ['As a result', 'As a result,', 'Therefore', 'Therefore,'],
    meaning: 'В результате (шаг Result / Link в PEEL)',
    whenAndWhy: 'Подводит итог аргумента в конце цепочки PEEL. Ставится в начале нового предложения.',
    sentenceWithGap: '___, both academic results and self-discipline improve over time.',
    example: 'As a result, both academic results and self-discipline improve over time.',
  },
  {
    id: 't2-core-20',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'which can lead to',
    accepted: ['which can lead to'],
    meaning: 'что может привести к (придаточное следствия с Hedging)',
    whenAndWhy: 'После запятой всегда пиши which (не that!). После lead to ставится существительное или V-ing.',
    sentenceWithGap: 'Staff often work excessive overtime, ___ chronic exhaustion.',
    example: 'Staff often work excessive overtime, which can lead to chronic exhaustion.',
  },
  {
    id: 't2-core-21',
    paragraph: 'Развитие PEEL и связки',
    phrase: 'Admittedly',
    accepted: ['Admittedly', 'Admittedly,'],
    meaning: 'Следует признать / конечно (уступка перед контраргументом)',
    whenAndWhy: 'Показывает объективность, признавая ограничение, перед тем как опровергнуть его через However / but.',
    sentenceWithGap: '___, financial limitations may prevent some individuals from making major lifestyle changes.',
    example: 'Admittedly, financial limitations may prevent some individuals from making major lifestyle changes.',
  },
  {
    id: 't2-core-22',
    paragraph: 'Баланс, стиль и финал',
    phrase: 'On the other hand',
    accepted: ['On the other hand', 'On the other hand,'],
    meaning: 'С другой стороны (вторая сторона в частичном согласии или Discussion)',
    whenAndWhy: 'Работает только в паре с On the one hand для двух сторон, никогда перед решениями.',
    sentenceWithGap: '___, awareness alone cannot fully replace practical everyday action.',
    example: 'On the other hand, awareness alone cannot fully replace practical everyday action.',
  },
  {
    id: 't2-core-23',
    paragraph: 'Баланс, стиль и финал',
    phrase: 'However',
    accepted: ['However', 'However,'],
    meaning: 'Однако (контраст с нового предложения)',
    whenAndWhy: 'Ставится после точки (или точки с запятой), никогда через обычную запятую между двумя основами.',
    sentenceWithGap: 'Competition boosts productivity. ___, it can also create unnecessary stress.',
    example: 'Competition boosts productivity. However, it can also create unnecessary stress.',
  },
  {
    id: 't2-core-24',
    paragraph: 'Баланс, стиль и финал',
    phrase: 'tend to',
    accepted: ['tend to'],
    meaning: 'склонны / как правило (академический Hedging)',
    whenAndWhy: 'Смягчает категоричное утверждение вместо always или everyone.',
    sentenceWithGap: 'Employees in supportive workplaces ___ stay with their companies longer.',
    example: 'Employees in supportive workplaces tend to stay with their companies longer.',
  },
  {
    id: 't2-core-25',
    paragraph: 'Баланс, стиль и финал',
    phrase: 'provided that',
    accepted: ['provided that', 'as long as'],
    meaning: 'при условии, что (точное условие для Thesis и решений)',
    whenAndWhy: 'Помогает формулировать сбалансированную позицию (например, при здоровых правилах).',
    sentenceWithGap: 'Competition remains beneficial, ___ fair rules are maintained.',
    example: 'Competition remains beneficial, provided that fair rules are maintained.',
  },
  {
    id: 't2-core-26',
    paragraph: 'Баланс, стиль и финал',
    phrase: 'In conclusion',
    accepted: ['In conclusion', 'In conclusion,', 'To sum up', 'To sum up,'],
    meaning: 'В заключение (чистый старт 4-го абзаца)',
    whenAndWhy: 'Открывает финальный абзац, за которым следует краткий итог и перефраз позиции без новых идей.',
    sentenceWithGap: '___, while intense competition carries risks, its advantages outweigh the drawbacks.',
    example: 'In conclusion, while intense competition carries risks, its advantages outweigh the drawbacks.',
  },
];

export function buildCorePhrasesLesson(
  moduleId: string = 'module-1-task1',
): Lesson {
  const isTask2 = moduleId === 'module-2-task2';
  const sourceList = isTask2 ? CORE_TASK2_PHRASES : CORE_EXAM_PHRASES;

  const exercises: GapFillExercise[] = sourceList.map((item) => {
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

  if (isTask2) {
    return {
      id: '__core_phrases_t2__',
      moduleId: 'core_phrases_t2',
      order: 0,
      title: `Ядро Task 2: ${CORE_TASK2_PHRASES.length} универсальных фраз`,
      subtitle: 'Отработка минимума для всех 6 типов эссе без перегруза',
      estimatedMinutes: 10,
      source: 'tutor_pdf',
      keyTakeaway:
        `Эти ${CORE_TASK2_PHRASES.length} конструкций закрывают все 4 абзаца и все 6 форматов Writing Task 2.`,
      exercises,
    };
  }

  return {
    id: '__core_phrases__',
    moduleId: 'core_phrases',
    order: 0,
    title: 'Ядро Task 1: 20 универсальных фраз',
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
