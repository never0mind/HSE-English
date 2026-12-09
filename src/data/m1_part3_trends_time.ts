import type { Lesson } from '../types/curriculum';

export const M1_PART3_LESSONS: Lesson[] = [
  {
    id: 'm1-l7-grouping-trends-numbers',
    moduleId: 'module-1-task1',
    order: 7,
    title: 'Группировка, тренды и числа',
    subtitle: '3 модели динамики, предлоги чисел и приближения',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'стр. 13-14',
    theory: {
      summary:
        'Представь, что ты комментируешь гонку: если каждый раз говорить «выросло, потом выросло, потом упало», слушать станет невозможно. Поэтому любую динамику в Task 1 можно сказать тремя разными грамматическими способами: через глагол с наречием (increased sharply), через оборот There was (There was a sharp increase in...) и через глагол showed (showed a sharp increase). А если точка на оси не подписана, не гадай до единицы: назови честное приближение вроде just under 40,000.',
      items: [
        {
          phrase: 'increased sharply / There was a sharp increase in / showed a sharp increase',
          meaning: 'Три грамматические модели для одного тренда. Наречие (sharply, gradually, steadily, dramatically, slightly) при глаголе превращается в прилагательное при существительном.',
          exampleEn: 'Sales increased sharply. / There was a sharp increase in sales. / The chart showed a sharp increase in sales.',
          exampleRu: 'Продажи резко выросли. / Наблюдался резкий рост продаж. / График показал резкий рост продаж.',
        },
        {
          phrase: 'rose before levelling off / peaked at',
          meaning: 'Levelling off описывает момент, когда линия после роста выходит на ровное плато. Peaked at заменяет длинное «reached a peak of».',
          exampleEn: 'Energy output rose gradually to 55 MW before levelling off, while evening demand peaked at 80 MW.',
          exampleRu: 'Выработка энергии постепенно росла до 55 МВт, прежде чем стабилизироваться, а вечерний спрос достиг пика на отметке 80 МВт.',
        },
        {
          phrase: 'increased from 20,000 to 40,000 / increased by 20,000 / an increase of 20,000',
          meaning: 'Три предлога, которые решают всё: TO показывает конечную точку (до скольких дошло), BY после глагола и OF после существительного показывают размер шага (на сколько выросло).',
          exampleEn: 'Sales increased by 20,000, showing an increase of 20,000 in total.',
          exampleRu: 'Продажи выросли на 20 тысяч, показав рост на 20 тысяч в целом.',
        },
        {
          phrase: 'just under / just over / well under / well over / nearly',
          meaning: 'Точные приближения для неподписанных точек. Just under (чуть меньше, например 48 500 при отметке 50 000), well under (заметно меньше, например 41 000).',
          exampleEn: 'By 14:00, visitor numbers for Ozon reached just under 40,000.',
          exampleRu: 'К 14:00 число посетителей Ozon составило чуть меньше 40 тысяч.',
        },
      ],
      compare: {
        title: 'An increase OF или an increase IN?',
        left: {
          label: 'an increase OF + число (на сколько)',
          example: 'There was an increase of 20,000 (рост на 20 тысяч).',
        },
        right: {
          label: 'an increase IN + тема (рост чего)',
          example: 'There was a sharp increase in the number of visitors (резкий рост числа посетителей).',
        },
      },
      trap: {
        wrong: 'The figure increased of 20,000, and there was an increase by 20,000.',
        right: 'The figure increased by 20,000, and there was an increase of 20,000.',
        why: 'Предлоги часто путают местами. Простая связка для памяти: после глагола всегда by (increased by), после существительного всегда of (an increase of).',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'increased sharply, There was a sharp increase in, showed a sharp increase',
          note: '3 грамматические модели для одного тренда',
        },
        {
          formula: 'rose gradually, grew steadily, fell dramatically, dropped suddenly, levelling off',
          note: 'Точные пары глаголов, наречий и существительных',
        },
        {
          formula: 'from 20k TO 40k, increased BY 20k, an increase OF 20k, peaked AT 40k',
          note: 'Глагол: by, существительное: of, конечная точка: to',
        },
        {
          formula: 'approximately / around, nearly / almost, just under / over, well under / over',
          note: 'Приближения для неподписанных точек на шкале',
        },
      ],
      watchOut:
        'Не придумывай точность, которой нет на шкале: 38,000 - это «just under 40,000» или «approximately 40,000», а не «exactly».',
    },
    keyTakeaway:
      'Сгруппируй данные в 2 логичных Body, чередуй 3 модели описания динамики и держи под контролем предлоги by / of / to / at.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l7-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Как логично сгруппировать данные в Body 1 и Body 2?',
        explanation:
          'Хорошая группировка (по половинам периода, по крупным/мелким категориям или по отдельным графикам) сразу делает текст логичным.',
        pairs: [
          { id: 'line', left: 'Line graph', right: 'Первая и вторая половины периода или похожие тренды' },
          { id: 'pie', left: 'Pie chart', right: 'Крупные категории в Body 1, небольшие в Body 2' },
          { id: 'mixed', left: 'Mixed charts', right: 'Один график в Body 1, второй в Body 2' },
          { id: 'proc', left: 'Process', right: 'Начальные этапы в Body 1, заключительные в Body 2' },
        ],
      },
      {
        id: 'm1-l7-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Соедини характер тренда с английской парой',
        explanation:
          'Эти 4 пары закрывают самые частые движения на линейных графиках.',
        pairs: [
          { id: 'sharp', left: 'Резкий рост', right: 'increased sharply / a sharp increase' },
          { id: 'grad', left: 'Постепенный рост', right: 'rose gradually / a gradual rise' },
          { id: 'dram', left: 'Резкое падение', right: 'fell dramatically / a dramatic fall' },
          { id: 'level', left: 'Рост и стабилизация', right: 'rose before levelling off' },
        ],
      },
      {
        id: 'm1-l7-e3',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Соедини оставшиеся тренды со стр. 13',
        explanation:
          'Запомни разницу между «declined slightly» (чуть-чуть), «decreased significantly» (сильно) и «dropped suddenly» (внезапно).',
        pairs: [
          { id: 'steady', left: 'Равномерный рост', right: 'grew steadily / steady growth' },
          { id: 'slight', left: 'Небольшое снижение', right: 'declined slightly / a slight decline' },
          { id: 'sudden', left: 'Внезапное падение', right: 'dropped suddenly / a sudden drop' },
          { id: 'stable', left: 'Стабильность', right: 'remained stable / a period of stability' },
        ],
      },
      {
        id: 'm1-l7-e4',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 14',
        prompt: 'Показатель вырос с 20,000 до 40,000 (на 20,000). Какая пара написана верно?',
        options: [
          { id: 'a', text: 'increased of 20,000 / an increase by 20,000' },
          { id: 'b', text: 'increased by 20,000 / an increase of 20,000' },
          { id: 'c', text: 'increased to 20,000 / an increase at 20,000' },
          { id: 'd', text: 'increased in 20,000 / an increase to 20,000' },
        ],
        correctOptionId: 'b',
        explanation:
          'С глаголом разница идёт через BY (increased by 20,000), с существительным - через OF (an increase of 20,000).',
      },
      {
        id: 'm1-l7-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 14',
        prompt: 'Найди ошибку в предлоге перед названием показателя',
        segments: ['In 2024,', 'there was a sharp increase', 'of', 'the number of visitors.'],
        errorIndex: 2,
        correctedSegment: 'in',
        explanation:
          'Рост ЧЕГО-ТО (название показателя) - «an increase IN the number of visitors», а рост НА сколько - «an increase OF 20,000».',
      },
      // Stage 2
      {
        id: 'm1-l7-e6',
        stage: 2,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 14',
        prompt: 'Соедини значение на шкале с точным приближением (ориентир - 40,000)',
        explanation:
          'Приближения избавляют от выдуманной точности и звучат естественно.',
        pairs: [
          { id: '38', left: '38,500', right: 'just under 40,000' },
          { id: '41', left: '41,200', right: 'just over 40,000' },
          { id: '31', left: '31,000', right: 'well under 40,000' },
          { id: '49', left: '49,000', right: 'well over 40,000' },
        ],
      },
      {
        id: 'm1-l7-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 14',
        prompt: 'Выбери предлог для конечной точки роста',
        sentenceWithGap: 'Between 2020 and 2024, sales increased from 20,000 ___ 40,000.',
        inputMode: 'choice',
        options: ['to', 'by', 'at', 'of'],
        acceptedAnswers: ['to'],
        explanation:
          'От начальной до конечной точки - «from X TO Y».',
      },
      {
        id: 'm1-l7-e8',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Выбери глагол для третьей модели описания тренда',
        sentenceWithGap: 'The number of visitors ___ a sharp increase in the evening.',
        inputMode: 'choice',
        options: ['showed', 'made', 'did', 'got'],
        acceptedAnswers: ['showed'],
        explanation:
          'Три модели со стр. 13: increased sharply / There was a sharp increase in… / showed a sharp increase.',
      },
      {
        id: 'm1-l7-e9',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Собери вторую модель описания тренда («There was…»)',
        cue: '«Наблюдался резкий рост числа посетителей.»',
        chips: [
          'There was',
          'a sharp increase',
          'in the number of',
          'visitors.',
          'of the number of',
        ],
        acceptedSentences: ['There was a sharp increase in the number of visitors.'],
        explanation:
          'Модель «There was + a + прил. + сущ. + in…» мгновенно добавляет грамматическое разнообразие.',
      },
      {
        id: 'm1-l7-e10',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13-14',
        prompt: 'Собери фразу о росте с выходом на плато',
        cue: '«Показатель постепенно рос до 40 000, прежде чем стабилизироваться.»',
        chips: [
          'The figure',
          'rose gradually',
          'to 40,000',
          'before levelling off.',
          'before levelled off.',
        ],
        acceptedSentences: ['The figure rose gradually to 40,000 before levelling off.'],
        explanation:
          '«before levelling off» - точная фраза для графика, который вырос и вышел на ровную линию.',
      },
      {
        id: 'm1-l7-e11',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 14',
        prompt: 'Впиши 2 слова в Past Simple («достигло пика на уровне»)',
        hint: 'peak + предлог в прошедшем времени',
        sentenceWithGap: 'Visitor numbers ___ 70,000 at 20:00.',
        inputMode: 'type',
        placeholder: '2 слова в Past Simple...',
        acceptedAnswers: ['peaked at'],
        explanation:
          '«peaked at + число» - компактная замена для «reached a peak of + число».',
      },
      {
        id: 'm1-l7-e12',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13',
        prompt: 'Впиши 1 наречие со значением «равномерно» (для grew ___)',
        hint: 'От прилагательного steady (s...y)',
        sentenceWithGap: 'Between 2015 and 2020, online sales grew ___.',
        inputMode: 'type',
        placeholder: '1 слово на английском...',
        acceptedAnswers: ['steadily'],
        explanation:
          'steady превращается в steadily (буква y меняется на i перед -ly).',
      },
      // Stage 3
      {
        id: 'm1-l7-e13',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13-14',
        prompt: 'Посмотри на график постов (2021-2025). Какое описание 2023-2024 самое точное?',
        chart: {
          kind: 'line',
          title: 'Birthday Posts (2021-2025, thousands)',
          unit: 'k',
          xLabels: ['2021', '2022', '2023', '2024', '2025'],
          series: [
            { name: 'Birthday posts', color: '#1D4ED8', values: [22, 29, 27, 40, 48] },
          ],
        },
        options: [
          { id: 'a', text: 'There was a sharp increase to 40,000 in 2024.' },
          { id: 'b', text: 'The figure remained stable in 2024.' },
          { id: 'c', text: 'The number declined slightly to 40,000 in 2024.' },
          { id: 'd', text: 'There was a sharp increase by 40,000 in 2024.' },
        ],
        correctOptionId: 'a',
        explanation:
          'С 27k до 40k - это резкий рост ДО 40,000 («to 40,000», а не «by 40,000»).',
      },
      {
        id: 'm1-l7-e14',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 13-14',
        prompt: 'Опиши динамику постов о днях рождения (2021-2025) двумя разными моделями трендов',
        taskInstruction:
          'Напиши 2 предложения: старт (чуть больше 20k в 2021), лёгкий спад в 2023 и резкий рост до 40k в 2024 и почти 50k в 2025. Используй «There was a sharp increase» и приближения.',
        minWords: 18,
        chart: {
          kind: 'line',
          title: 'Birthday Posts (2021-2025, thousands)',
          unit: 'k',
          xLabels: ['2021', '2022', '2023', '2024', '2025'],
          series: [
            { name: 'Birthday posts', color: '#1D4ED8', values: [22, 29, 27, 40, 48] },
          ],
        },
        modelAnswer:
          'In 2021, just over 20,000 birthday posts were published, rising to nearly 30,000 in 2022 before declining slightly in 2023. However, there was a sharp increase to 40,000 in 2024, with the figure reaching just under 50,000 in 2025.',
        alternativeAnswer:
          'Between 2021 and 2025, the number of birthday posts grew from just over 20,000 to nearly 50,000, showing a sharp increase in 2024.',
        checklist: [
          'Использованы приближения (just over / nearly / just under)',
          'Использованы две разные модели описания трендов',
          'Предлоги to / by / in / of без ошибок',
        ],
        explanation:
          'Сочетание точных приближений и смены грамматической модели тренда - прямой путь к высокому баллу.',
      },
    ],
  },
  {
    id: 'm1-l8-time-expressions',
    moduleId: 'module-1-task1',
    order: 8,
    title: 'Все выражения времени',
    subtitle: 'Длительность, части периода, последовательность и ошибки',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'стр. 15-18',
    theory: {
      summary:
        'Предлоги времени в английском работают как дорожные знаки на карте: один показывает длину пути (for three hours), другой - что событие тянулось от начала до конца без перерывов (throughout the day), третий - финишную черту, к которой уже есть результат (by 2025). Если путать эти знаки (например, писать between 2021 to 2025), проверяющий сразу снижает балл за грамматику, хотя смысл вроде бы понятен.',
      items: [
        {
          phrase: 'over / throughout / during / for',
          meaning: 'Over описывает изменение за отрезок (doubled over a five-year period), throughout означает «на всём протяжении», during «в пределах периода», а for отвечает на вопрос «сколько длилось состояние».',
          exampleEn: 'The figure for Ozon remained stable for three hours, while Wildberries led throughout the day.',
          exampleRu: 'Показатель Ozon оставался стабильным в течение трёх часов, а Wildberries лидировал весь день.',
        },
        {
          phrase: 'at the end of / by the end of / in early, mid-, late 2025',
          meaning: 'At фиксирует точку («в конце периода составляло...»), а by показывает результат к моменту («к концу периода достигло...»). Для частей одного года всегда ставим предлог in: in early 2025 (в начале 2025), in mid-2025, in late 2025.',
          exampleEn: 'Sales stood at 12,000 in early 2025 and reached nearly 20,000 in late 2025.',
          exampleRu: 'Продажи составляли 12 тысяч в начале 2025 года и достигли почти 20 тысяч в конце 2025 года.',
        },
        {
          phrase: 'the following year / from 2023 onwards / meanwhile / after which',
          meaning: 'Связки последовательности заменяют однообразное «and then». After which красиво соединяет пик и последовавший спад в одно предложение.',
          exampleEn: 'Ticket sales peaked in July, after which they dropped steadily.',
          exampleRu: 'Продажи билетов достигли пика в июле, после чего равномерно снижались.',
        },
        {
          phrase: 'until 2023 (вплоть до) / before + V-ing',
          meaning: 'Until показывает, до какого момента тянулось действие. После before при одном и том же подлежащем ставим глагол с -ing (before falling).',
          exampleEn: 'The number of posts rose until 2022 before falling slightly the following year.',
          exampleRu: 'Число постов росло до 2022 года, прежде чем слегка снизиться в следующем году.',
        },
      ],
      compare: {
        title: 'Две пары, которые нельзя смешивать',
        left: {
          label: 'between ... AND ...',
          example: 'between 2021 and 2025 (слово between всегда требует and).',
        },
        right: {
          label: 'from ... TO ...',
          example: 'from 2021 to 2025 (слово from всегда требует to).',
        },
      },
      trap: {
        wrong: 'Sales rose between 2021 to 2025, remained stable during three years, and will double in a five-year time.',
        right: 'Sales rose between 2021 and 2025, remained stable for three years, and are expected to double in five years’ time.',
        why: 'Три самые частые ошибки со стр. 15 и 18: «between... to» вместо «and», «during + число лет» вместо «for», и «in a five-year time» вместо «in five years’ time».',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'over (изменение за), throughout (на всём протяжении), during (в пределах), for (длительность)',
          note: 'over a five-year period, throughout the day, for three hours',
        },
        {
          formula: 'at the beginning / end (в точке), by the end (к точке), in the first/second half',
          note: 'AT = стояло на уровне; BY = достигло к моменту (можно и Past Simple)',
        },
        {
          formula: 'the following year, later, until vs before, from 2023 onwards, meanwhile, after which',
          note: 'Последовательность событий без однообразного «and then»',
        },
        {
          formula: 'in 2025 / in January / in early 2025, on Monday, at 08:00, between X AND Y, from X TO Y',
          note: 'Точные отметки времени и предлоги периода',
        },
      ],
      watchOut:
        'Ловушки стр. 15 и 18: НЕ «in a five-year time» (нужно «in five years’ time»), НЕ «in the end of», НЕ «between 2010 to 2020», НЕ «during two years», НЕ «through all the period».',
    },
    keyTakeaway:
      'Точные предлоги времени (over / throughout / for / by / at / between… and… / from… to…) и связки последовательности (after which, the following year, from… onwards) сразу убирают самые частые грамматические штрафы.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l8-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 15',
        prompt: 'Соедини предлог длительности с его точным смыслом',
        explanation:
          'Запомни четвёрку: over (изменение за), throughout (на всём протяжении), during (в пределах), for (сколько длилось состояние).',
        pairs: [
          { id: 'over', left: 'over a five-year period', right: 'Изменение за период' },
          { id: 'thru', left: 'throughout the day', right: 'На всём протяжении без перерыва' },
          { id: 'dur', left: 'during this period', right: 'В пределах указанного отрезка' },
          { id: 'for', left: 'for three hours', right: 'Длительность состояния (как долго)' },
        ],
      },
      {
        id: 'm1-l8-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 17',
        prompt: 'Соедини связку последовательности событий с её переводом',
        explanation:
          'Эти 4 связки заменяют примитивное «and then» и связывают точки графика в единый рассказ.',
        pairs: [
          { id: 'foll', left: 'the following year', right: 'в следующем году' },
          { id: 'onw', left: 'from 2023 onwards', right: 'начиная с 2023 года' },
          { id: 'mean', left: 'meanwhile', right: 'тем временем' },
          { id: 'after', left: 'after which', right: 'после чего' },
        ],
      },
      {
        id: 'm1-l8-e3',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 18',
        prompt: 'Найди ошибку в предлогах периода',
        segments: ['The number of posts', 'grew significantly', 'between 2021 to 2025,', 'reaching 48,000.'],
        errorIndex: 2,
        correctedSegment: 'between 2021 and 2025,',
        explanation:
          'Жёсткие пары: «between 2021 AND 2025», но «from 2021 TO 2025».',
      },
      {
        id: 'm1-l8-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 15, 18',
        prompt: 'Найди ошибку в обозначении длительности',
        segments: ['The figure for Ozon', 'remained stable', 'during three hours', 'in the afternoon.'],
        errorIndex: 2,
        correctedSegment: 'for three hours',
        explanation:
          'Длительность (три часа, три года) всегда передаётся через FOR (for three hours / for three years).',
      },
      {
        id: 'm1-l8-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 18',
        prompt: 'Найди ошибку в предлоге времени',
        segments: ['Visitor numbers', 'peaked', 'in 20:00', 'before falling sharply.'],
        errorIndex: 2,
        correctedSegment: 'at 20:00',
        explanation:
          'С часами всегда AT (at 08:00, at 20:00), с годами и месяцами - IN (in 2025, in January), с днями недели - ON (on Monday).',
      },
      // Stage 2
      {
        id: 'm1-l8-e6',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 15',
        prompt: 'Как правильно сказать «через пять лет» в прогнозе?',
        options: [
          { id: 'a', text: 'Sales are expected to double in a five-year time.' },
          { id: 'b', text: 'Sales are expected to double in five years’ time.' },
          { id: 'c', text: 'Sales are expected to double through five years.' },
          { id: 'd', text: 'Sales are expected to double on five years’ time.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Правило со стр. 15: не используй «in a five-year time». Верно: «in five years’ time» или «over a five-year period».',
      },
      {
        id: 'm1-l8-e7',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 18',
        prompt: 'Какая пара фраз написана БЕЗ ошибок?',
        options: [
          { id: 'a', text: 'in the end of the period / through all the period' },
          { id: 'b', text: 'to the end of the period / from 2021 and 2025' },
          { id: 'c', text: 'at the end of the period / throughout the period' },
          { id: 'd', text: 'at 2025 / in Monday' },
        ],
        correctOptionId: 'c',
        explanation:
          'Правильные формы со стр. 18: at the end of the period, by the end of the period, throughout the period, from 2021 to 2025.',
      },
      {
        id: 'm1-l8-e8',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 16',
        prompt: 'Выбери предлог для «К концу периода показатель достиг 50,000»',
        sentenceWithGap: '___ the end of the period, the number of posts had reached 50,000.',
        inputMode: 'choice',
        options: ['By', 'In', 'To', 'On'],
        acceptedAnswers: ['By'],
        explanation:
          '«By the end of the period» = к концу периода (результат к моменту). «At the end» = в конце (состояние: stood at).',
      },
      {
        id: 'm1-l8-e9',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 17',
        prompt: 'Показатель рос вплоть до 2023 года. Выбери «until» или «before»',
        sentenceWithGap: 'The number of users rose steadily ___ 2023, when it began to decline.',
        inputMode: 'choice',
        options: ['until', 'before', 'since', 'during'],
        acceptedAnswers: ['until'],
        explanation:
          '«until 2023» = вплоть до 2023 года (действие длилось до этой точки). «before 2023» = раньше 2023.',
      },
      {
        id: 'm1-l8-e10',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 17',
        prompt: 'Собери предложение со связкой «after which»',
        cue: '«Число посетителей достигло пика в 20:00, после чего резко снизилось.»',
        chips: [
          'Visitor numbers',
          'reached their highest point',
          'at 20:00,',
          'after which',
          'they fell sharply.',
          'in 20:00,',
        ],
        acceptedSentences: [
          'Visitor numbers reached their highest point at 20:00, after which they fell sharply.',
        ],
        explanation:
          '«, after which + подлежащее + глагол» - элегантная сложная структура для двух сменяющих друг друга фаз.',
      },
      {
        id: 'm1-l8-e11',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 17',
        prompt: 'Собери предложение с «before + V-ing» и «the following year»',
        cue: '«Число постов выросло почти до 30 000 в 2022, прежде чем слегка снизиться в следующем году.»',
        chips: [
          'The number of posts',
          'rose to nearly 30,000',
          'in 2022',
          'before falling slightly',
          'the following year.',
          'before fell slightly',
        ],
        acceptedSentences: [
          'The number of posts rose to nearly 30,000 in 2022 before falling slightly the following year.',
        ],
        explanation:
          'После «before» при одном подлежащем ставится герундий (before falling), а «the following year» избегает повтора дат.',
      },
      {
        id: 'm1-l8-e12',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 15, 18',
        prompt: 'Впиши 1 слово со значением «на протяжении всего» (перед «the day»)',
        hint: 't...t (не through all)',
        sentenceWithGap: 'Wildberries attracted the most visitors ___ the day.',
        inputMode: 'type',
        placeholder: '1 слово на английском...',
        acceptedAnswers: ['throughout'],
        explanation:
          '«throughout the day / period» - заменяет ошибочное «through all the period».',
      },
      // Stage 3
      {
        id: 'm1-l8-e13',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 16, 18',
        prompt: 'Как описать точку в начале и в конце 2025 года без повтора «in 2025»?',
        options: [
          { id: 'a', text: 'in early 2025 … in late 2025' },
          { id: 'b', text: 'at early 2025 … at late 2025' },
          { id: 'c', text: 'on early 2025 … on late 2025' },
          { id: 'd', text: 'by early 2025 … to late 2025' },
        ],
        correctOptionId: 'a',
        explanation:
          'Конструкция со стр. 18: «in early / mid- / late 2025».',
      },
      {
        id: 'm1-l8-e14',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 15-18',
        prompt: 'Опиши три временных отрезка на графике с разными выражениями времени',
        taskInstruction:
          'Опиши 2015-2019 (рост), 2019-2021 (стабильность 2 года) и период начиная с 2021 (резкий рост). Используй минимум 2 конструкции (from… to… / for two years / from 2021 onwards / by 2024 / after which).',
        minWords: 18,
        chart: {
          kind: 'line',
          title: 'Active App Users (2015-2024, thousands)',
          unit: 'k',
          xLabels: ['2015', '2019', '2021', '2024'],
          series: [
            { name: 'Users', color: '#1D4ED8', values: [15, 30, 30, 62] },
          ],
        },
        modelAnswer:
          'From 2015 to 2019, the number of active users doubled to 30,000, after which it remained stable for two years. From 2021 onwards, the figure grew sharply, reaching just over 60,000 by 2024.',
        alternativeAnswer:
          'Between 2015 and 2019, user numbers rose from 15,000 to 30,000 and stayed unchanged for two years. By the end of the period in 2024, the figure had reached 62,000.',
        checklist: [
          'Нет ошибок «between… to…», «during two years», «in the end of»',
          'Использовано минимум 2 разных маркера времени из урока',
          'Цифры соответствуют графику (15k, 30k, 30k и 62k)',
        ],
        explanation:
          'Разнообразные временные маркеры делают описание динамики живым и точным.',
      },
    ],
  },
];
