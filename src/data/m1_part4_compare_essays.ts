import type { Lesson } from '../types/curriculum';

export const M1_PART4_LESSONS: Lesson[] = [
  {
    id: 'm1-l9-comparisons-verbs-linkers',
    moduleId: 'module-1-task1',
    order: 9,
    title: 'Сравнения, глаголы по темам и связки',
    subtitle: 'p.p., кратность, 12 тем глаголов и связки контраста',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'стр. 19-23',
    theory: {
      summary:
        'Представь, что ты не переписываешь список цифр, а кладёшь категории на весы: в условии Task 1 прямо сказано «make comparisons where relevant». В этом уроке собраны главные инструменты для сильных сопоставлений: точные формулы разницы (percentage points, кратные сравнения, similar to / the same as), живые глаголы под 12 экзаменационных тем и связки контраста с правильной пунктуацией.',
      items: [
        {
          phrase: 'percentage points higher than / twice as many (much) ... as / similar to vs the same as',
          meaning: 'Если доля A равна 38%, а B - 27%, разница составляет 11 процентных пунктов (percentage points), а не 11%. С исчисляемыми берём many, с неисчисляемыми much. Для сходства запоминай предлоги: similar TO, но the same AS.',
          exampleEn: 'The share of cycling was 11 percentage points higher than that of walking, while tram use was similar to bus use.',
          exampleRu: 'Доля поездок на велосипеде была на 11 процентных пунктов выше, чем пешком, а доля трамваев была близка к автобусам.',
        },
        {
          phrase: 'doubled / tripled / halved / compared with / respectively',
          meaning: 'Глаголы doubled, tripled и halved экономят целые фразы. Связка compared with сразу даёт вторую цифру, а respectively аккуратно распределяет два числа по двум категориям в том же порядке.',
          exampleEn: 'Online courses accounted for 45% of enrolments, compared with 15% for evening classes. Full-time and part-time study made up 25% and 15%, respectively.',
          exampleRu: 'Онлайн-курсы составляли 45% зачислений по сравнению с 15% у вечерних занятий. Очное и заочное обучение занимали 25% и 15% соответственно.',
        },
        {
          phrase: 'Глаголы по темам (opt for, commute, earn, dine out, participate in, spend time doing)',
          meaning: 'Вместо вездесущего «use» бери точный глагол: для выбора opt for, для дохода earn, для поездок commute, для ресторанов dine out, для участия participate in, а для траты времени spend time + V-ing.',
          exampleEn: '40% of respondents opted for public transport to commute to work.',
          exampleRu: '40% респондентов выбрали общественный транспорт, чтобы добираться до работы.',
        },
        {
          phrase: 'while / whereas (+ полное предложение) vs Despite / In contrast to (+ сущ.)',
          meaning: 'После while и whereas обязательно стоят подлежащее и сказуемое. После despite и in contrast to идёт только существительное или именная группа.',
          exampleEn: 'In contrast to the figure for A, which rose steadily, the figure for B declined.',
          exampleRu: 'В отличие от показателя A, который равномерно рос, показатель B снизился.',
        },
      ],
      compare: {
        title: 'Когда можно писать «prefer»?',
        left: {
          label: 'Факт действия (не опрос симпатий)',
          example: '40% of commuters travelled by bus (просто факт: ездили на автобусе).',
        },
        right: {
          label: 'Данные о предпочтениях',
          example: '40% of respondents preferred online shopping (график именно про предпочтения).',
        },
      },
      trap: {
        wrong: 'The number of posts fell in 2023, however, it recovered in 2024.',
        right: 'The number of posts fell in 2023. However, it recovered in 2024.',
        why: 'В английском нельзя склеивать два самостоятельных предложения одной запятой со словом however. Перед however нужна точка или точка с запятой, а после него запятая.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'higher than THAT for B, slightly / considerably higher, 11 percentage points',
          note: 'Разница процентов (38% − 27%) - это percentage points, не %',
        },
        {
          formula: 'twice as high / MANY / MUCH as, one and a half times, doubled / tripled / halved',
          note: 'Кратные сравнения и изменение в разы',
        },
        {
          formula: 'opt for / favour, attend, dine out, purchase, earn, commute, enrol in, consume',
          note: 'Точные глаголы по 12 темам (prefer - только для предпочтений!)',
        },
        {
          formula: 'while / whereas (+ предл.), Despite / In contrast to (+ сущ.), compared with, respectively',
          note: 'Связки сравнения; «Turning to / As for / In terms of» для переходов',
        },
      ],
      watchOut:
        'Не соединяй два предложения запятой с however - ставь точку (. However,) или точку с запятой (; however,).',
    },
    keyTakeaway:
      '1-2 сильных сравнения в каждом Body (percentage points, twice as…, compared with, respectively) + точный тематический глагол + правильная пунктуация связок = уверенный высокий балл.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l9-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 21',
        prompt: 'Подбери точный глагол к теме графика',
        explanation:
          'Раздел 10 памятки: тематические глаголы делают текст естественным и избавляют от повтора «use / do / be».',
        pairs: [
          { id: 'choice', left: 'Выбор / опрос', right: 'opt for, select, favour' },
          { id: 'trans', left: 'Транспорт', right: 'commute, travel by, drive' },
          { id: 'edu', left: 'Образование', right: 'enrol in, graduate from' },
          { id: 'rest', left: 'Рестораны и покупки', right: 'dine out, purchase, spend money on' },
        ],
      },
      {
        id: 'm1-l9-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 21',
        prompt: 'Соедини ещё 4 темы графиков с их глаголами',
        explanation:
          'Обрати внимание на герундий в «spend time doing» (spent time reading) и «participate in».',
        pairs: [
          { id: 'inc', left: 'Доходы', right: 'earn' },
          { id: 'tech', left: 'Технологии', right: 'use, access, own' },
          { id: 'prod', left: 'Производство / потребление', right: 'produce, manufacture, consume' },
          { id: 'leis', left: 'Досуг и время', right: 'participate in, spend time doing' },
        ],
      },
      {
        id: 'm1-l9-e3',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 22-23',
        prompt: 'Соедини связку с тем, что ставится после неё',
        explanation:
          'Различай связки, после которых идёт полное предложение (whereas / while), и те, после которых идёт именная группа (despite / in contrast to / compared with).',
        pairs: [
          { id: 'despite', left: 'Despite', right: 'Существительное или V-ing' },
          { id: 'incont', left: 'In contrast to', right: 'Именная группа (the figure for A)' },
          { id: 'whereas', left: 'whereas', right: 'Полное предложение (подлежащее + глагол)' },
          { id: 'resp', left: 'respectively', right: 'В конце фразы, когда порядок цифр = порядку категорий' },
        ],
      },
      {
        id: 'm1-l9-e4',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Доля фитнеса - 38%, доля животных - 27%. Как верно назвать разницу (38% − 27% = 11)?',
        options: [
          { id: 'a', text: 'Fitness was 11% higher than pet-related posts.' },
          { id: 'b', text: 'The proportion of fitness posts was 11 percentage points higher than that of pet-related posts.' },
          { id: 'c', text: 'Fitness was 11 percents more than pets.' },
          { id: 'd', text: 'Fitness accounted for 11% more than pets.' },
        ],
        correctOptionId: 'b',
        explanation:
          '38% − 27% = 11 процентных пунктов («11 percentage points»), а не 11%.',
      },
      {
        id: 'm1-l9-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 22-23',
        prompt: 'Найди пунктуационную ошибку со связкой however',
        segments: [
          'The number of posts fell in 2023',
          ', however,',
          'it recovered sharply',
          'in 2024.',
        ],
        errorIndex: 1,
        correctedSegment: '. However, (или ; however,)',
        explanation:
          'Не соединяй два самостоятельных предложения одной запятой с however - нужна точка или точка с запятой.',
      },
      {
        id: 'm1-l9-e6',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 21',
        prompt: 'График показывает, сколько людей ЕЗДИЛИ на автобусе (факт действия, а не опрос симпатий). Какой глагол НЕ стоит использовать?',
        options: [
          { id: 'a', text: 'travelled by bus' },
          { id: 'b', text: 'commuted by bus' },
          { id: 'c', text: 'opted for the bus' },
          { id: 'd', text: 'preferred the bus' },
        ],
        correctOptionId: 'd',
        explanation:
          'Правило со стр. 21: используй «prefer» только если данные действительно показывают предпочтения, а не просто факт действия.',
      },
      // Stage 2
      {
        id: 'm1-l9-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19',
        prompt: 'Выбери правильную формулу кратного сравнения для исчисляемого слова visitors',
        sentenceWithGap: 'Wildberries attracted twice ___ visitors as Yandex Market.',
        inputMode: 'choice',
        options: ['as many', 'as much', 'more', 'as high'],
        acceptedAnswers: ['as many'],
        explanation:
          'Исчисляемое: «twice as many … as». Неисчисляемое (water, money): «twice as much … as».',
      },
      {
        id: 'm1-l9-e8',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19',
        prompt: 'Выбери сравнение для неисчисляемого слова water',
        sentenceWithGap: 'Region A consumed twice ___ water as Region B.',
        inputMode: 'choice',
        options: ['as much', 'as many', 'fewer', 'as high'],
        acceptedAnswers: ['as much'],
        explanation:
          'Вода неисчисляема: «twice as much water as».',
      },
      {
        id: 'm1-l9-e9',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19',
        prompt: 'Выбери правильный предлог после «similar»',
        sentenceWithGap: 'The figure for A was similar ___ that for B.',
        inputMode: 'choice',
        options: ['to', 'as', 'with', 'than'],
        acceptedAnswers: ['to'],
        explanation:
          'Запомни пару: «similar TO», но «the same AS».',
      },
      {
        id: 'm1-l9-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 22',
        prompt: 'Выбери фразу-переход «Что касается категорий контента…»',
        sentenceWithGap: '___ content categories, fitness was the largest category.',
        inputMode: 'choice',
        options: ['In terms of', 'By contrast,', 'However,', 'Respectively,'],
        acceptedAnswers: ['In terms of'],
        explanation:
          '«In terms of…», «Turning to…» и «As for…» - идеальные переходы к новому аспекту или графику.',
      },
      {
        id: 'm1-l9-e11',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Собери компактное сравнение с «compared with»',
        cue: '«Фитнес составлял 38% всех постов по сравнению с 14% у другого контента.»',
        chips: [
          'Fitness accounted for',
          '38% of all posts,',
          'compared with',
          '14% for',
          'other content.',
          'than',
        ],
        acceptedSentences: [
          'Fitness accounted for 38% of all posts, compared with 14% for other content.',
        ],
        explanation:
          'После «compared with» (или «in comparison with») сразу ставим цифру и категорию - без второго полного предложения.',
      },
      {
        id: 'm1-l9-e12',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19',
        prompt: 'Собери сравнение «в полтора раза больше»',
        cue: '«Показатель A был в полтора раза выше показателя B.»',
        chips: [
          'The figure for A',
          'was',
          'one and a half times',
          'as high as',
          'that for B.',
          'than B.',
        ],
        acceptedSentences: ['The figure for A was one and a half times as high as that for B.'],
        explanation:
          '«one and a half / twice / three times as high as that for B» - мощная конструкция для точных пропорций.',
      },
      {
        id: 'm1-l9-e13',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Впиши 1 глагол в Past Simple со значением «сократились вдвое»',
        hint: 'От слова half (h...d)',
        sentenceWithGap: 'Car sales ___ in 2024, dropping from 40,000 to 20,000.',
        inputMode: 'type',
        placeholder: '1 слово в Past Simple...',
        acceptedAnswers: ['halved'],
        explanation:
          'Тройка глаголов кратного изменения со стр. 20: doubled / tripled / halved.',
      },
      {
        id: 'm1-l9-e14',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20, 23',
        prompt: 'Впиши 1 слово со значением «соответственно» в конце фразы',
        hint: 'Наречие на r..., стоит после запятой',
        sentenceWithGap: 'Pets and food accounted for 27% and 21%, ___.',
        inputMode: 'type',
        placeholder: '1 слово на английском...',
        acceptedAnswers: ['respectively'],
        explanation:
          '«respectively» распределяет цифры строго в порядке названных категорий.',
      },
      // Stage 3
      {
        id: 'm1-l9-e15',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19-23',
        prompt: 'Сравни категории контента на круговой диаграмме',
        taskInstruction:
          'Напиши 2 предложения: сравни Fitness (38%) с Other (14%) через «more than twice» или «compared with», а Pets (27%) и Food (21%) объедини через «respectively».',
        minWords: 20,
        chart: {
          kind: 'pie',
          title: 'Content Categories in 2025 (%)',
          items: [
            { label: 'Fitness', value: 38, color: '#1D4ED8' },
            { label: 'Pets', value: 27, color: '#B45309' },
            { label: 'Food', value: 21, color: '#059669' },
            { label: 'Other', value: 14, color: '#7C3AED' },
          ],
        },
        modelAnswer:
          'Fitness accounted for 38% of all posts, which was more than twice the share of other content, at 14%. Pet-related posts made up a slightly larger proportion than food-related posts, at 27% and 21%, respectively.',
        alternativeAnswer:
          'Fitness represented 38% of all posts, compared with 14% for other content. Meanwhile, pets and food accounted for 27% and 21%, respectively.',
        checklist: [
          'Использовано сравнение (more than twice / compared with / percentage points)',
          'Использовано «respectively» с правильным порядком цифр',
          'Нет ошибки «11% higher» вместо «percentage points»',
        ],
        explanation:
          'Эта связка из двух предложений полностью соответствует уровню готового Body 2 из памятки.',
      },
    ],
  },
  {
    id: 'm1-l10-checklist-full-essays',
    moduleId: 'module-1-task1',
    order: 10,
    title: 'Чек-лист и сборка полных эссе',
    subtitle: 'Проверка работы и оба полных образца (Essay 1 и Essay 2)',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'стр. 24-26',
    theory: {
      summary:
        'В финальном уроке мы собираем все детали конструктора в два полноценных экзаменационных текста из памятки: график посещений маркетплейсов за типичный день и смешанное задание с линейным графиком и круговой диаграммой. Главный секрет спокойного письма под таймером прост: 3 минуты на анализ и план, 15 минут на текст и 2 минуты на проверку по короткому чек-листу.',
      items: [
        {
          phrase: 'Четыре вопроса для плана за 3 минуты',
          meaning: 'Introduction: что показывает график? Overview: что самое важное я вижу? Body 1: какую первую группу описать и сравнить? Body 2: какие оставшиеся данные описать и сравнить?',
          exampleEn: 'First analyse, then group, then describe and compare.',
          exampleRu: 'Сначала проанализируй, затем сгруппируй, потом описывай и сравнивай.',
        },
        {
          phrase: 'Essay 1: Online marketplaces (типичный день)',
          meaning: 'Год не указан, показаны часы с 08:00 до 23:00, поэтому весь текст идёт в Present Simple. Данные делятся на две фазы дня: 08:00-17:00 в Body 1 и вечерний пик 17:00-23:00 в Body 2.',
          exampleEn: 'Wildberries reaches a peak of just over 70,000 visitors, followed closely by Ozon at nearly 70,000.',
          exampleRu: 'Wildberries достигает пика чуть выше 70 тысяч посетителей, сразу за ним идёт Ozon, у которого почти 70 тысяч.',
        },
        {
          phrase: 'Essay 2: Mixed charts (линейный график + круговая диаграмма)',
          meaning: 'Во вступлении объединяем оба графика через while. В Overview даём по одному главному наблюдению на каждый график. В Body 1 описываем динамику по годам, а Body 2 открываем связкой «As for the pie chart,».',
          exampleEn: 'As for the pie chart, travel accounted for 42% of bookings, which was more than twice the share of business trips, at 18%.',
          exampleRu: 'Что касается круговой диаграммы, путешествия составляли 42% бронирований, что более чем вдвое превышало долю деловых поездок (18%).',
        },
        {
          phrase: 'By the end of the period, the figure had more than doubled.',
          meaning: 'Сильный финальный штрих для Body 1: вместо того чтобы снова повторять начальную и конечную цифры, ты одной фразой показываешь масштаб роста.',
          exampleEn: 'By the end of the period, the figure had more than doubled.',
          exampleRu: 'К концу периода показатель более чем удвоился.',
        },
      ],
      compare: {
        title: 'Сравнение двух полных образцов',
        left: {
          label: 'Essay 1 (Online marketplaces)',
          example: 'Present Simple (типичный день). Группировка по времени: утро/день в Body 1, вечерний пик и спад в Body 2.',
        },
        right: {
          label: 'Essay 2 (Birthday posts + Pie)',
          example: 'Past Simple (2021-2025). Группировка по графикам: линейный график в Body 1, круговая диаграмма в Body 2.',
        },
      },
      trap: {
        wrong: 'В конце я дописал вывод, почему Wildberries популярнее, и забыл проверить единицы измерения.',
        right: 'Проверил 150+ слов, Overview без цифр, точные годы, предлоги, разницу между % и percentage points и отсутствие лишнего Conclusion.',
        why: 'Две минуты финальной проверки по чек-листу почти всегда спасают от глупых потерь баллов на предлогах, временах и искажённых цифрах.',
      },
    },
    brief: {
      bullets: [
        {
          formula: '3 мин план, 15 мин письмо, 2 мин проверка (≥150 слов)',
          note: 'Ориентир тайминга на экзамене',
        },
        {
          formula: 'Essay 1 (Online marketplaces) - типичный день (Present Simple)',
          note: 'Body 1: до перелома (08:00-17:00), Body 2: пик 20:00 и спад к 23:00',
        },
        {
          formula: 'Essay 2 (Mixed charts): line graph …, while pie chart …',
          note: 'Body 1: динамика постов (Past Simple), Body 2: As for the pie chart,…',
        },
        {
          formula: 'Финальный чек-лист: цифры, годы, времена, предлоги, p.p.',
          note: 'Без личного мнения и без лишнего Conclusion',
        },
      ],
      watchOut:
        'Перед сдачей проверь 4 главных источника штрафов: искажение цифр, неверное время, предлоги (from/to/by/at/in/of) и путаницу % с percentage points.',
    },
    keyTakeaway:
      'Ты прошёл все 26 страниц памятки: от алгоритма и формул до сборки обоих полных эссе. Теперь главное - перенос этих связок на новые графики под таймером.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l10-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 24',
        prompt: 'Соедини абзац из самой короткой шпаргалки с его вопросом',
        explanation:
          'Четыре вопроса со стр. 24 позволяют составить план любого Task 1 за 3 минуты.',
        pairs: [
          { id: 'i', left: 'Introduction', right: 'Что показывает график?' },
          { id: 'o', left: 'Overview', right: 'Что самое важное я вижу?' },
          { id: 'b1', left: 'Body 1', right: 'Какие данные объединить, описать и сравнить?' },
          { id: 'b2', left: 'Body 2', right: 'Какие оставшиеся данные описать и сравнить?' },
        ],
      },
      {
        id: 'm1-l10-e2',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'На графике - обычный день (08:00-23:00), год не указан. Почему Essay 1 написан в Present Simple?',
        chart: {
          kind: 'line',
          title: 'Online Marketplaces Visitors (thousands)',
          unit: 'k',
          xLabels: ['08:00', '11:00', '14:00', '17:00', '20:00', '23:00'],
          series: [
            { name: 'Wildberries', color: '#B45309', values: [18, 31, 43, 48, 72, 46] },
            { name: 'Ozon', color: '#1D4ED8', values: [15, 27, 37, 41, 67, 35] },
            { name: 'Yandex Market', color: '#059669', values: [9, 18, 31, 34, 49, 29] },
          ],
        },
        options: [
          { id: 'a', text: 'Любой линейный график всегда пишется в Present Simple' },
          { id: 'b', text: 'Показан типичный день без привязки к прошедшему году' },
          { id: 'c', text: 'Потому что в тексте нет точных цифр' },
          { id: 'd', text: 'Время в Task 1 можно выбирать любое' },
        ],
        correctOptionId: 'b',
        explanation:
          'Типичный день без года описывается в Present Simple (has, climbs, reaches, stands at, fall).',
      },
      {
        id: 'm1-l10-e3',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Как в Essay 1 сгруппированы данные графика маркетплейсов?',
        chart: {
          kind: 'line',
          title: 'Online Marketplaces Visitors (thousands)',
          unit: 'k',
          xLabels: ['08:00', '11:00', '14:00', '17:00', '20:00', '23:00'],
          series: [
            { name: 'Wildberries', color: '#B45309', values: [18, 31, 43, 48, 72, 46] },
            { name: 'Ozon', color: '#1D4ED8', values: [15, 27, 37, 41, 67, 35] },
            { name: 'Yandex Market', color: '#059669', values: [9, 18, 31, 34, 49, 29] },
          ],
        },
        options: [
          { id: 'a', text: 'Body 1: только Wildberries. Body 2: Ozon и Yandex.' },
          { id: 'b', text: 'Body 1: 08:00-17:00 (старт и плавный рост). Body 2: 17:00-23:00 (пик в 20:00 и спад).' },
          { id: 'c', text: 'Body 1: чётные часы. Body 2: нечётные часы.' },
          { id: 'd', text: 'Body 1: цифры. Body 2: объяснение причин популярности.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Деление по двум фазам дня позволяет естественно сравнивать все три площадки в одних и тех же точках.',
      },
      {
        id: 'm1-l10-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 24',
        prompt: 'Найди пункт, который нарушает финальный чек-лист Task 1',
        segments: [
          'Написал 175 слов,',
          'добавил Overview без цифр,',
          'проверил предлоги и p.p.,',
          'дописал в конце Conclusion с повтором Overview.',
        ],
        errorIndex: 3,
        correctedSegment: 'обошёлся без лишнего Conclusion.',
        explanation:
          'Чек-лист стр. 24 прямо предупреждает: лишнее заключение, повторяющее Overview, не нужно.',
      },
      // Stage 2
      {
        id: 'm1-l10-e5',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Выбери связку для Body 1 из Essay 1 (сравнение в 08:00)',
        sentenceWithGap:
          'At 08:00, Wildberries has just under 20,000 visitors, ___ around 15,000 for Ozon.',
        inputMode: 'choice',
        options: ['compared with', 'however', 'despite', 'whereas'],
        acceptedAnswers: ['compared with'],
        explanation:
          'Перед именной группой («around 15,000 for Ozon») без глагола ставится «compared with».',
      },
      {
        id: 'm1-l10-e6',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 26',
        prompt: 'Выбери переход к круговой диаграмме в Body 2 из Essay 2',
        sentenceWithGap: '___ the pie chart, fitness accounted for 38% of all posts.',
        inputMode: 'choice',
        options: ['As for', 'However,', 'Despite', 'Respectively'],
        acceptedAnswers: ['As for'],
        explanation:
          '«As for the pie chart,…» (или «Turning to the pie chart,…») чётко открывает описание второго графика.',
      },
      {
        id: 'm1-l10-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 26',
        prompt: 'В Essay 2 число постов выросло с ~22k (2021) до ~48k (2025). Выбери итоговую фразу',
        sentenceWithGap: 'By the end of the period, the figure had ___.',
        inputMode: 'choice',
        options: ['more than doubled', 'halved', 'remained stable', 'levelled off'],
        acceptedAnswers: ['more than doubled'],
        explanation:
          '22k × 2 = 44k, а к 2025 году стало ~48k: «had more than doubled» (более чем удвоилось).',
      },
      {
        id: 'm1-l10-e8',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Собери Overview для Essay 1 (Online marketplaces)',
        cue: '«В целом все три маркетплейса следуют схожей модели: число посетителей растёт до 20:00, прежде чем снизиться.»',
        chips: [
          'Overall,',
          'all three marketplaces',
          'follow a similar pattern,',
          'with visitor numbers increasing',
          'until 20:00 before declining.',
          'followed',
        ],
        acceptedSentences: [
          'Overall, all three marketplaces follow a similar pattern, with visitor numbers increasing until 20:00 before declining.',
        ],
        explanation:
          'Эталонный Overview в Present Simple - сразу охватывает все три линии без цифр.',
      },
      {
        id: 'm1-l10-e9',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 26',
        prompt: 'Собери Introduction для Mixed charts (Essay 2)',
        cue: '«Линейный график показывает изменения числа постов о днях рождения, тогда как круговая диаграмма показывает распределение по категориям.»',
        chips: [
          'The line graph illustrates',
          'changes in birthday posts,',
          'while the pie chart shows',
          'the distribution',
          'by content category.',
          'however',
        ],
        acceptedSentences: [
          'The line graph illustrates changes in birthday posts, while the pie chart shows the distribution by content category.',
        ],
        explanation:
          'Союз «while» соединяет описание двух графиков в одно чистое вступительное предложение.',
      },
      {
        id: 'm1-l10-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Впиши 4 слова для ссылки на третий показатель («соответствующий показатель для»)',
        hint: 'The c... f... f... (перед Ozon)',
        sentenceWithGap: '___ Ozon is about 35,000.',
        inputMode: 'type',
        placeholder: '4 слова с артиклем The...',
        acceptedAnswers: ['the corresponding figure for'],
        explanation:
          '«The corresponding figure for Ozon is about 35,000» - финальная фраза Body 2 в Essay 1.',
      },
      // Stage 3
      {
        id: 'm1-l10-e11',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Собери Body 2 (17:00-23:00) для Essay 1 (Online marketplaces)',
        taskInstruction:
          'Опиши пик в 20:00 (Wildberries ~72k, Ozon ~67k, Yandex ~49k) и спад к 23:00 (46k / 35k / 29k) в Present Simple. Используй минимум 2 конструкции (reaches a peak of / followed closely by / falls sharply / respectively / corresponding figure).',
        minWords: 28,
        chart: {
          kind: 'line',
          title: 'Evening Peak & Decline (17:00-23:00, thousands)',
          unit: 'k',
          xLabels: ['17:00', '20:00', '23:00'],
          series: [
            { name: 'Wildberries', color: '#B45309', values: [48, 72, 46] },
            { name: 'Ozon', color: '#1D4ED8', values: [41, 67, 35] },
            { name: 'Yandex Market', color: '#059669', values: [34, 49, 29] },
          ],
        },
        modelAnswer:
          'Between 17:00 and 20:00, visitor numbers grow considerably. Wildberries reaches a peak of just over 70,000 visitors, followed closely by Ozon at nearly 70,000, while the figure for Yandex Market stands at around 50,000. After 20:00, visitor numbers fall sharply. By 23:00, Wildberries has approximately one and a half times as many visitors as Yandex Market, at around 45,000 and 30,000, respectively. The corresponding figure for Ozon is about 35,000.',
        alternativeAnswer:
          'From 17:00 to 20:00, all three platforms grow sharply, with Wildberries peaking at just over 70,000 and Ozon close behind at nearly 70,000. After 20:00, figures drop considerably, ending the day at roughly 45,000, 35,000 and 30,000, respectively.',
        checklist: [
          'Present Simple во всём абзаце',
          'Пик в 20:00 с приближениями (just over / nearly / around)',
          'Резкий спад после 20:00 и итоговые точки к 23:00',
          'Есть сравнение (followed closely by / one and a half times / while)',
        ],
        explanation:
          'Отличная тренировка реального экзаменационного абзаца - можешь скопировать свой вариант в чат на разбор.',
      },
      {
        id: 'm1-l10-e12',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 26',
        prompt: 'Собери Overview для Mixed charts (Essay 2: Birthday posts + Content categories)',
        taskInstruction:
          'В 2 предложениях: (1) общий рост постов с 2021 по 2025 вопреки спаду в 2023; (2) лидер (Fitness) и наименьшая доля (Other) без точных цифр.',
        minWords: 20,
        chart: {
          kind: 'pie',
          title: 'Content Categories in 2025 (%)',
          items: [
            { label: 'Fitness', value: 38, color: '#1D4ED8' },
            { label: 'Pets', value: 27, color: '#B45309' },
            { label: 'Food', value: 21, color: '#059669' },
            { label: 'Other', value: 14, color: '#7C3AED' },
          ],
        },
        modelAnswer:
          'Overall, the number of birthday posts showed a clear upward trend despite a temporary decline in 2023. In terms of content categories, fitness accounted for the largest proportion of posts, whereas other content represented the smallest share.',
        alternativeAnswer:
          'Overall, birthday posts increased considerably over the period despite a slight dip in 2023, while fitness made up the largest share of content and other content constituted the smallest.',
        checklist: [
          'Начинается с Overall и без точных цифр',
          'Охвачены ОБА графика (и динамика постов, и категории контента)',
          'Использован переход «In terms of…» или «while / whereas»',
          'Выдержан Past Simple',
        ],
        explanation:
          'Поздравляю! Все 10 уроков и все 26 страниц памятки пройдены полностью.',
      },
    ],
  },
];
