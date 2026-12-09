import type { Lesson } from '../types/curriculum';

export const M1_PART1_LESSONS: Lesson[] = [
  {
    id: 'm1-l1-algorithm-tenses',
    moduleId: 'module-1-task1',
    order: 1,
    title: 'Алгоритм, типы графиков и время',
    subtitle: '7 типов, 4 абзаца, выбор времени',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 1-2',
    theory: {
      summary:
        'Представь, что ты не школьник на диктанте, а аналитик, который за 20 секунд объясняет руководителю суть графика. Руководителю не нужен список всех 30 точек подряд. Ему нужна понятная структура из 4 абзацев: сначала коротко о чём график (Introduction), потом главный вывод без цифр (Overview), и только затем две логические группы деталей с цифрами (Body 1 и Body 2). Отдельный вывод в конце писать не нужно, его роль уже выполнил Overview.',
      items: [
        {
          phrase: '7 типов заданий (Line, Bar, Pie, Table, Mixed, Process, Maps)',
          meaning: 'Тип визуализации сразу задаёт логику и словарь: Line показывает динамику во времени, Pie - доли от целого, Process - этапы производства или цикла, а Maps - изменения на территории.',
          exampleEn: 'The maps illustrate how the town centre changed between 2000 and 2020.',
          exampleRu: 'Карты показывают, как изменился центр города с 2000 по 2020 год.',
        },
        {
          phrase: 'Past Simple (прошлые годы)',
          meaning: 'Если даты на графике уже закончились (например, 2015-2023), все факты и изменения пишем в прошедшем времени.',
          exampleEn: 'Online sales rose steadily in 2022.',
          exampleRu: 'Онлайн-продажи равномерно росли в 2022 году.',
        },
        {
          phrase: 'Present Simple (типичный день)',
          meaning: 'Если год не указан и показана обычная повторяющаяся картина (например, часы дня с 08:00 до 23:00), используем настоящее время.',
          exampleEn: 'Traffic levels rise sharply after 17:00.',
          exampleRu: 'Уровень трафика резко растёт после 17:00.',
        },
        {
          phrase: 'is expected to + глагол (прогноз)',
          meaning: 'Для будущих дат (например, 2035 год) вместо простого «will» в академическом письме звучит аккуратнее «ожидается, что...».',
          exampleEn: 'Solar power output is expected to reach 60% by 2035.',
          exampleRu: 'Ожидается, что выработка солнечной энергии достигнет 60% к 2035 году.',
        },
        {
          phrase: 'Present Simple Passive (процесс)',
          meaning: 'Когда описываешь этапы производства, важно не кто делает, а что происходит с материалом.',
          exampleEn: 'The glass bottles are washed and sorted before recycling.',
          exampleRu: 'Стеклянные бутылки моют и сортируют перед переработкой.',
        },
      ],
      compare: {
        title: 'Что брать в Overview, а что в Body',
        left: {
          label: 'Overview (как трейлер фильма)',
          example: 'Только главная тенденция, лидер и аутсайдер. Без конкретных цифр и без личного мнения.',
        },
        right: {
          label: 'Body 1 и Body 2 (разбор деталей)',
          example: 'Начальные значения, заметные переломы, пики и итоговые цифры. Не перечисляй каждую мелкую точку.',
        },
      },
      trap: {
        wrong: 'В конце работы я добавил отдельный абзац Conclusion.',
        right: 'Закончил работу на Body 2, а главный итог дал во втором абзаце Overview.',
        why: 'В Task 1 отдельный Conclusion просто дублирует Overview и тратит драгоценные минуты. Рекомендуемый объём спокойно закрывается 4 абзацами.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'Intro - Overview - Body 1 - Body 2',
          note: '4 абзаца, 170-190 слов (минимум 150), без Conclusion',
        },
        {
          formula: 'Line, Bar, Pie, Table, Mixed, Process, Maps',
          note: '7 типов заданий - у каждого своя цель описания',
        },
        {
          formula: 'Past Simple, Present Simple, is expected to, Passive',
          note: 'Прошлые годы, типичный день, прогноз, процесс',
        },
        {
          formula: 'Отбор данных для Body',
          note: 'Начало, заметные изменения, пики и конец - не каждая точка',
        },
      ],
      watchOut:
        'Не пиши отдельный Conclusion и не перечисляй подряд каждую цифру с оси.',
    },
    keyTakeaway:
      'Сначала определи тип графика и время, затем распредели данные по 4 абзацам: в Overview только главные тренды, в Body - старт, переломы, пики и итог.',
    exercises: [
      // Stage 1: Recognition & Matching
      {
        id: 'm1-l1-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Соедини абзац с его задачей',
        explanation:
          '4 абзаца задают ясную структуру: перефраз, обзор без цифр и две логические группы деталей.',
        pairs: [
          { id: 'intro', left: 'Introduction', right: 'Что показывает график (перефраз)' },
          { id: 'overview', left: 'Overview', right: 'Самое заметное без точных цифр' },
          { id: 'body1', left: 'Body 1', right: 'Первая логическая группа данных' },
          { id: 'body2', left: 'Body 2', right: 'Вторая группа и сравнения' },
        ],
      },
      {
        id: 'm1-l1-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Соедини тип задания с тем, что он показывает',
        explanation:
          'Тип визуализации сразу подсказывает словарь: для Line - динамика, для Pie - доли, для Process - этапы, для Maps - изменения территории.',
        pairs: [
          { id: 'line', left: 'Line graph', right: 'Изменения показателей во времени' },
          { id: 'pie', left: 'Pie chart', right: 'Доли от общего количества' },
          { id: 'process', left: 'Process', right: 'Этапы производства или цикла' },
          { id: 'maps', left: 'Maps', right: 'Расположение объектов и изменения территории' },
        ],
      },
      {
        id: 'm1-l1-e3',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Подбери грамматическое время к типу данных',
        explanation:
          'Время зависит только от дат на графике: для прошлого нужен Past, для обычного дня - Present, для прогноза - is expected to, для процесса - Passive.',
        pairs: [
          { id: 'past', left: 'Годы в прошлом (2015-2023)', right: 'The figure increased in 2023.' },
          { id: 'day', left: 'Типичный день без года', right: 'The number of visitors increases in the morning.' },
          { id: 'forecast', left: 'Прогноз на 2030 год', right: 'The figure is expected to reach 50,000.' },
          { id: 'proc', left: 'Производственный процесс', right: 'The materials are transported to the factory.' },
        ],
      },
      {
        id: 'm1-l1-e4',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Какой объём текста считается оптимальным ориентиром для Task 1?',
        options: [
          { id: 'a', text: '100-120 слов' },
          { id: 'b', text: '170-190 слов (минимум 150)' },
          { id: 'c', text: '280-320 слов' },
          { id: 'd', text: 'Ровно 150 слов, не больше' },
        ],
        correctOptionId: 'b',
        explanation:
          'Минимум - 150 слов, а комфортный ориентир - 170-190 слов, чтобы хватило на 4 полных абзаца без воды.',
      },
      {
        id: 'm1-l1-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1-2',
        prompt: 'Найди ошибку в плане ответа на Task 1',
        segments: [
          'Introduction с перефразом,',
          'Overview с главными трендами,',
          'Body 1 и Body 2 с ключевыми цифрами,',
          'отдельный Conclusion в конце.',
        ],
        errorIndex: 3,
        correctedSegment: 'без отдельного Conclusion.',
        explanation:
          'В Writing Task 1 отдельный Conclusion не нужен - его роль выполняет Overview.',
      },
      // Stage 2: Consolidation (choice, chips, spelling)
      {
        id: 'm1-l1-e6',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'На графике показаны продажи с 2015 по 2022 год. Какое время выбрать для Body?',
        chart: {
          kind: 'line',
          title: 'Online Retail Sales (2015-2022, $B)',
          unit: 'B',
          xLabels: ['2015', '2017', '2019', '2022'],
          series: [
            { name: 'Marketplaces', color: '#1D4ED8', values: [18, 29, 44, 68] },
            { name: 'Brand Stores', color: '#059669', values: [12, 15, 20, 26] },
          ],
        },
        options: [
          { id: 'a', text: 'Present Simple (sales rise steadily)' },
          { id: 'b', text: 'Past Simple (sales rose steadily)' },
          { id: 'c', text: 'Present Continuous (sales are rising)' },
          { id: 'd', text: 'Future Simple (sales will rise)' },
        ],
        correctOptionId: 'b',
        explanation:
          '2015-2022 - завершённый период в прошлом, поэтому в описании данных используем Past Simple.',
      },
      {
        id: 'm1-l1-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Выбери глагол для описания этапа производственного процесса',
        sentenceWithGap: 'After sorting, the plastic materials ___ to the factory.',
        inputMode: 'choice',
        options: ['are transported', 'transported', 'will transport', 'transporting'],
        acceptedAnswers: ['are transported'],
        explanation:
          'Для производственных процессов используется Present Simple Passive (are transported, are heated, are packed).',
      },
      {
        id: 'm1-l1-e8',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Собери предложение-прогноз на 2030 год',
        cue: '«Ожидается, что показатель достигнет 50 000 к 2030 году.»',
        chips: [
          'The figure',
          'is expected to reach',
          '50,000',
          'by 2030.',
          'reached',
        ],
        acceptedSentences: ['The figure is expected to reach 50,000 by 2030.'],
        explanation:
          '«is expected to + инфинитив» - базовая академическая конструкция для прогнозов.',
      },
      {
        id: 'm1-l1-e9',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Собери фразу о типичном дне (без указания года)',
        cue: '«Число посетителей растёт утром.»',
        chips: [
          'The number of visitors',
          'increases',
          'in the morning.',
          'increased',
        ],
        acceptedSentences: ['The number of visitors increases in the morning.'],
        explanation:
          'Типичный день описывается в Present Simple, а «the number of» требует окончания -s у глагола.',
      },
      {
        id: 'm1-l1-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Впиши 3 слова для прогноза («ожидается, что достигнет»)',
        hint: 'is e... to (3 слова перед reach)',
        sentenceWithGap: 'By 2035, solar energy output ___ reach 40%.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: [
          'is expected to',
          'is projected to',
          'is predicted to',
          'is forecast to',
          'is estimated to',
        ],
        explanation:
          '«is expected to» (или is projected to / is predicted to) - точная формула для прогнозов.',
      },
      // Stage 3: Application on data
      {
        id: 'm1-l1-e11',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 2',
        prompt: 'Какие данные нужно отобрать для Body 1 и Body 2 на линейном графике?',
        options: [
          { id: 'a', text: 'Перечислить абсолютно каждую точку по порядку' },
          { id: 'b', text: 'Начальные значения, заметные изменения, максимумы и конечные значения' },
          { id: 'c', text: 'Только самую первую и самую последнюю точку' },
          { id: 'd', text: 'Только лидера, а остальные линии пропустить' },
        ],
        correctOptionId: 'b',
        explanation:
          'На экзамене оценивают отбор ключевых особенностей (key features): старт, заметные сдвиги, пики и финиш.',
      },
      {
        id: 'm1-l1-e12',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1-2',
        prompt: 'Напиши 2 предложения: в одном опиши факт из прошлого (2020), во втором - прогноз (2030)',
        taskInstruction:
          'По графику: в 2020 - 20 млн электромобилей, к 2030 ожидается 80 млн. Используй Past Simple и «is expected to».',
        minWords: 14,
        chart: {
          kind: 'bar',
          title: 'Global Electric Cars (millions)',
          unit: 'M',
          items: [
            { label: '2020', value: 20 },
            { label: '2025', value: 45 },
            { label: '2030*', value: 80, highlight: true },
          ],
        },
        modelAnswer:
          'In 2020, the number of electric cars stood at 20 million. By 2030, this figure is expected to reach 80 million.',
        alternativeAnswer:
          'Electric car numbers rose from 20 million in 2020 to 45 million in 2025, and the figure is expected to reach 80 million by 2030.',
        checklist: [
          'Прошлое (2020) описано в Past Simple',
          'Прогноз (2030) описан через «is expected to reach»',
          'Цифры и единицы измерения (million) не искажены',
        ],
        explanation:
          'Уверенное переключение между Past Simple и конструкцией прогноза - частая проверка на экзамене.',
      },
    ],
  },
  {
    id: 'm1-l2-introduction',
    moduleId: 'module-1-task1',
    order: 2,
    title: 'Вступление (Introduction)',
    subtitle: '7 начал и формулы перефраза',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 3',
    theory: {
      summary:
        'Вступление (Introduction) работает как вывеска на входе: экзаменатор должен сразу понять, о чём идёт речь, в каких единицах всё измеряется и за какой период. Главная задача здесь не изобретать новый смысл, а пересказать условие задания своими словами в одном аккуратном предложении. Вводный глагол всегда стоит в Present Simple, даже если сам график про прошлый век.',
      items: [
        {
          phrase: 'illustrates / compares / shows the proportion of / provides information about',
          meaning: 'Академические глаголы для старта: illustrates для линий и процессов, compares для столбцов, shows the proportion of для круговых диаграмм, provides information about для таблиц.',
          exampleEn: 'The line graph illustrates changes in the number of birthday posts between 2021 and 2025.',
          exampleRu: 'Линейный график показывает изменения числа публикаций о днях рождения с 2021 по 2025 год.',
        },
        {
          phrase: 'the process by which... / the changes that took place in...',
          meaning: 'Готовые связки для нестандартных заданий: первая описывает процесс, вторая подходит для карт территории.',
          exampleEn: 'The maps illustrate the changes that took place in the town centre between 2005 and 2020.',
          exampleRu: 'Карты показывают изменения, которые произошли в центре города между 2005 и 2020 годами.',
        },
        {
          phrase: 'measured in thousands / expressed as percentages',
          meaning: 'Короткие причастные обороты, чтобы изящно указать единицы измерения, не начиная отдельное скучное предложение.',
          exampleEn: 'The chart compares car sales, measured in thousands, from 2018 to 2024.',
          exampleRu: 'Диаграмма сравнивает продажи автомобилей, измеренные в тысячах, с 2018 по 2024 год.',
        },
        {
          phrase: 'spending on + категория',
          meaning: 'Универсальный перефраз для «how much money people spent on...». После spending всегда идёт предлог on.',
          exampleEn: 'The bar chart compares household spending on food in four countries.',
          exampleRu: 'Столбчатая диаграмма сравнивает расходы домохозяйств на еду в четырёх странах.',
        },
      ],
      compare: {
        title: 'Один график против двух (Mixed charts)',
        left: {
          label: 'Один график',
          example: 'The table provides information about student choices, expressed as percentages.',
        },
        right: {
          label: 'Два графика (соединяем через while)',
          example: 'The line graph illustrates changes in posts, while the pie chart shows the distribution by category.',
        },
      },
      trap: {
        wrong: 'The bar chart tells us about how much money families spent on food.',
        right: 'The bar chart compares household spending on food.',
        why: 'Глаголы tell, say и speak about звучат разговорно и для графиков не подходят. А дословное копирование условия снижает балл за словарный запас.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'illustrates, compares, shows the proportion of, provides information about',
          note: 'Line graph, Bar chart, Pie chart, Table',
        },
        {
          formula: 'process by which…, changes that took place in…, …, while the pie chart shows…',
          note: 'Process, Maps, Mixed charts',
        },
        {
          formula: 'the number of people, the amount of money, spending on food',
          note: 'Исчисляемое, неисчисляемое, расходы',
        },
        {
          formula: 'measured in thousands, expressed as percentages, between 2021 and 2025',
          note: 'Единицы измерения и период во вступлении',
        },
      ],
      watchOut:
        'Не используй разговорные глаголы (tells, says, speaks about) и не копируй формулировку задания слово в слово.',
    },
    keyTakeaway:
      'Хороший Introduction = тип графика + точный академический глагол + перефраз темы + единицы измерения + период.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l2-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Подбери начало предложения к типу графика',
        explanation:
          'У каждого типа визуализации есть своё естественное академическое начало.',
        pairs: [
          { id: 'line', left: 'Line graph', right: 'The line graph illustrates…' },
          { id: 'bar', left: 'Bar chart', right: 'The bar chart compares…' },
          { id: 'pie', left: 'Pie chart', right: 'The pie chart shows the proportion of…' },
          { id: 'table', left: 'Table', right: 'The table provides information about…' },
        ],
      },
      {
        id: 'm1-l2-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Подбери начало для Process, Maps и Mixed charts',
        explanation:
          'Для процесса важна связка «by which», для карт - «changes that took place in», для двух графиков - союз «while».',
        pairs: [
          { id: 'proc', left: 'Process', right: 'The diagram illustrates the process by which…' },
          { id: 'maps', left: 'Maps', right: 'The maps illustrate the changes that took place in…' },
          { id: 'mixed', left: 'Mixed charts', right: 'The line graph illustrates…, while the pie chart shows…' },
        ],
      },
      {
        id: 'm1-l2-e3',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Соедини «Что видишь в задании» с английской конструкцией',
        explanation:
          'Эти 4 формулы закрывают большую часть перефразов во вступлении.',
        pairs: [
          { id: 'ppl', left: 'Количество людей', right: 'the number of people' },
          { id: 'pct', left: 'Процент / доля людей', right: 'the percentage / proportion of people' },
          { id: 'money', left: 'Количество денег', right: 'the amount of money' },
          { id: 'food', left: 'Расходы на еду', right: 'spending on food' },
        ],
      },
      {
        id: 'm1-l2-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Найди стилистическую ошибку во вступлении',
        segments: [
          'The bar chart',
          'tells us about',
          'household spending on food',
          'between 2015 and 2020.',
        ],
        errorIndex: 1,
        correctedSegment: 'compares / illustrates',
        explanation:
          'В академическом стиле не пишут «tells us about» или «says». Используй compares, illustrates, shows, provides information about.',
      },
      // Stage 2
      {
        id: 'm1-l2-e5',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Выбери правильную фразу для указания единиц измерения (в тысячах)',
        sentenceWithGap:
          'The line graph illustrates changes in the number of posts, ___ thousands, between 2021 and 2025.',
        inputMode: 'choice',
        options: ['measured in', 'counted by', 'written as', 'numbered in'],
        acceptedAnswers: ['measured in'],
        explanation:
          '«measured in thousands / millions / tonnes» - стандартный способ аккуратно вставить единицы измерения.',
      },
      {
        id: 'm1-l2-e6',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Выбери формулу для единиц измерения в процентах',
        sentenceWithGap:
          'The table provides information about student choices, ___ percentages.',
        inputMode: 'choice',
        options: ['expressed as', 'made in', 'told in', 'showed by'],
        acceptedAnswers: ['expressed as'],
        explanation:
          'Для процентов естественно звучит «expressed as percentages».',
      },
      {
        id: 'm1-l2-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Выбери предлог после слова spending',
        sentenceWithGap: 'The bar chart compares weekly spending ___ food in four cities.',
        inputMode: 'choice',
        options: ['on', 'for', 'at', 'about'],
        acceptedAnswers: ['on'],
        explanation:
          'Запомни связку: «spending ON + категория» (spending on food / education / transport).',
      },
      {
        id: 'm1-l2-e8',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Собери вступление для линейного графика',
        cue: '«Линейный график показывает изменения числа постов о днях рождения, в тысячах, с 2021 по 2025 год.»',
        chips: [
          'The line graph illustrates',
          'changes in the number of',
          'birthday posts,',
          'measured in thousands,',
          'between 2021 and 2025.',
          'to 2025.',
        ],
        acceptedSentences: [
          'The line graph illustrates changes in the number of birthday posts, measured in thousands, between 2021 and 2025.',
        ],
        explanation:
          'Идеальная структура вступления: глагол + changes in the number of + единицы (measured in thousands) + период (between… and…).',
      },
      {
        id: 'm1-l2-e9',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Собери вступление для карты изменений территории',
        cue: '«Карты показывают изменения, которые произошли в парке между 2005 и 2020 годами.»',
        chips: [
          'The maps illustrate',
          'the changes that',
          'took place in',
          'the park',
          'between 2005 and 2020.',
          'happened on',
        ],
        acceptedSentences: [
          'The maps illustrate the changes that took place in the park between 2005 and 2020.',
        ],
        explanation:
          '«the changes that took place in…» - готовый академический шаблон для любого задания с картами.',
      },
      {
        id: 'm1-l2-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Впиши 1 глагол в Present Simple для начала описания линейного графика',
        hint: 'i...s (показывает, иллюстрирует)',
        sentenceWithGap: 'The line graph ___ changes in daily coffee sales from 2018 to 2024.',
        inputMode: 'type',
        placeholder: '1 слово на английском...',
        acceptedAnswers: [
          'illustrates',
          'shows',
          'depicts',
          'presents',
          'displays',
        ],
        explanation:
          'Вводный глагол всегда стоит в Present Simple с окончанием -s (The line graph illustrates…).',
      },
      // Stage 3
      {
        id: 'm1-l2-e11',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt:
          'В условии: «The chart shows how much money families spent on groceries in 2010 and 2020». Какой перефраз лучший?',
        options: [
          {
            id: 'a',
            text: 'The chart shows how much money families spent on groceries in 2010 and 2020.',
          },
          {
            id: 'b',
            text: 'The bar chart compares household spending on food in 2010 and 2020.',
          },
          {
            id: 'c',
            text: 'The bar chart tells the number of money for food.',
          },
          {
            id: 'd',
            text: 'In this chart we can see that families spent more money on food.',
          },
        ],
        correctOptionId: 'b',
        explanation:
          'Вариант B заменяет «how much money families spent on groceries» на «household spending on food» и не копирует задание.',
      },
      {
        id: 'm1-l2-e12',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Напиши 1 предложение для Introduction по этому графику',
        taskInstruction:
          'Условие: «The bar chart shows the percentage of weekly hours students spent on four exam sections in 2024». Перефразируй, указав единицы измерения.',
        minWords: 14,
        chart: {
          kind: 'bar',
          title: 'Student Exam Prep Time (2024, %)',
          unit: '%',
          items: [
            { label: 'Writing', value: 42, highlight: true },
            { label: 'Reading', value: 28 },
            { label: 'Speaking', value: 18 },
            { label: 'Listening', value: 12 },
          ],
        },
        modelAnswer:
          'The bar chart compares the proportion of weekly study time devoted to four exam sections in 2024, expressed as percentages.',
        alternativeAnswer:
          'The bar chart illustrates the percentage of weekly preparation hours spent on Writing, Reading, Speaking and Listening in 2024.',
        checklist: [
          'Глагол в Present Simple (compares / illustrates / shows)',
          'Условие перефразировано (proportion / study time / preparation hours)',
          'Указаны тема, год (2024) и проценты',
        ],
        explanation:
          'Одно точное предложение-перефраз полностью закрывает Introduction.',
      },
    ],
  },
  {
    id: 'm1-l3-overview',
    moduleId: 'module-1-task1',
    order: 3,
    title: 'Общий обзор (Overview)',
    subtitle: 'Все 16 шаблонов главных особенностей',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 4',
    theory: {
      summary:
        'Представь, что ты отошёл от графика на три метра и прищурился: мелкие цифры уже не видны, зато сразу бросаются в глаза общие линии. Кто выше всех, кто ниже всех, линии идут в одну сторону или в разные? Именно это и есть Overview. Начинай его со слова Overall, уложись в 2 предложения и не объясняй причины событий, которых нет в условии.',
      items: [
        {
          phrase: 'showed an upward trend / declined / fluctuated / remained relatively stable',
          meaning: 'Четыре базовых сценария движения линии: росла, падала, колебалась вверх-вниз или держалась почти ровно.',
          exampleEn: 'Overall, oil prices fluctuated throughout the period, while gas prices remained relatively stable.',
          exampleRu: 'В целом цены на нефть колебались на протяжении всего периода, тогда как цены на газ оставались относительно стабильными.',
        },
        {
          phrase: 'followed a similar pattern / followed opposite patterns',
          meaning: 'Очень удобная фраза, когда на графике несколько линий: если они ведут себя похоже, пишем similar, если расходятся в разные стороны, пишем opposite.',
          exampleEn: 'Overall, the two categories followed opposite patterns between 2010 and 2020.',
          exampleRu: 'В целом две категории демонстрировали противоположные тенденции с 2010 по 2020 год.',
        },
        {
          phrase: 'increased considerably despite a slight decline',
          meaning: 'Позволяет описать общий рост, честно упомянув кратковременную «ямку» в одном из годов.',
          exampleEn: 'Overall, the number of birthday posts increased considerably despite a slight decline in 2023.',
          exampleRu: 'В целом число постов о днях рождения значительно выросло, несмотря на небольшое снижение в 2023 году.',
        },
        {
          phrase: 'by far the largest / together accounted for the majority of',
          meaning: 'Для круговых и столбчатых диаграмм: выделяем явного лидера с большим отрывом или объединяем две крупные доли в «большинство».',
          exampleEn: 'Fitness was by far the largest category, while pets and food together accounted for nearly half of all posts.',
          exampleRu: 'Фитнес был с заметным отрывом крупнейшей категорией, тогда как животные и еда вместе составляли почти половину всех постов.',
        },
      ],
      compare: {
        title: 'Overview для процессов и карт',
        left: {
          label: 'Процесс или цикл',
          example: 'Overall, the process begins with... and ends with... (или: Overall, it is a cyclical process.)',
        },
        right: {
          label: 'Карты территории',
          example: 'Overall, the area underwent considerable changes (территория претерпела значительные изменения).',
        },
      },
      trap: {
        wrong: 'Overall, online sales rose to 68 billion because people became busier.',
        right: 'Overall, online sales showed a clear upward trend throughout the period.',
        why: 'Здесь сразу две классические ошибки: точная цифра (68 billion) в Overview и выдуманная причина (because people became busier), которой нет на графике.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'showed an upward trend, declined, fluctuated, remained relatively stable',
          note: 'Рост, падение, колебания, стабильность',
        },
        {
          formula: 'increased despite a slight decline, reached its highest point',
          note: 'Рост с кратким спадом, максимум',
        },
        {
          formula: 'followed a similar / opposite pattern, had similar figures',
          note: 'Сходство или противоположность линий',
        },
        {
          formula: 'by far the largest, together accounted for the majority of',
          note: 'Явный лидер и суммарное большинство',
        },
        {
          formula: 'begins with… ends with…, cyclical process, underwent considerable changes',
          note: 'Overview для процессов, циклов и карт',
        },
      ],
      watchOut:
        'Начинай с Overall. Никаких подробных цифр (42%) и никаких объяснений причин, которых нет на графике.',
    },
    keyTakeaway:
      'Overview - самый важный абзац Task 1: 2 предложения, которые показывают общую картину, лидера и главный тренд без цифр.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l3-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Соедини тренд на графике с фразой для Overview',
        explanation:
          'Эти 4 конструкции позволяют сформулировать общую динамику без единой цифры.',
        pairs: [
          { id: 'up', left: 'Общий рост', right: 'The figure showed an upward trend.' },
          { id: 'fluct', left: 'Колебания', right: 'The figure fluctuated throughout the period.' },
          { id: 'stable', left: 'Стабильность', right: 'The figure remained relatively stable.' },
          { id: 'peak', left: 'Максимум', right: 'The figure reached its highest point in 2025.' },
        ],
      },
      {
        id: 'm1-l3-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Соедини тип задания с шаблоном Overview',
        explanation:
          'Для процессов и карт нельзя писать «upward trend» - у них свои точные формулы.',
        pairs: [
          { id: 'proc', left: 'Линейный процесс', right: 'Overall, the process begins with… and ends with…' },
          { id: 'cycle', left: 'Природный цикл', right: 'Overall, it is a cyclical process.' },
          { id: 'maps', left: 'Карты территории', right: 'Overall, the area underwent considerable changes.' },
          { id: 'leader', left: 'Явный лидер', right: 'X was by far the largest category.' },
        ],
      },
      {
        id: 'm1-l3-e3',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Линия A идёт вверх, а линия B идёт вниз. Какая фраза точнее для Overview?',
        options: [
          { id: 'a', text: 'The categories followed a similar pattern.' },
          { id: 'b', text: 'The categories followed opposite patterns.' },
          { id: 'c', text: 'A and B had similar figures.' },
          { id: 'd', text: 'A and B together accounted for the majority.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Разнонаправленное движение - «followed opposite patterns», однонаправленное - «followed a similar pattern».',
      },
      {
        id: 'm1-l3-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Найди лишнее в этом Overview',
        segments: [
          'Overall,',
          'both sectors',
          'showed an upward trend,',
          'with marketplaces reaching 68 billion in 2022.',
        ],
        errorIndex: 3,
        correctedSegment: 'with marketplaces consistently leading the market.',
        explanation:
          'Точные цифры (68 billion) переносятся в Body - в Overview даём только обобщение.',
      },
      {
        id: 'm1-l3-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Найди нарушение правил Task 1 в этом Overview',
        segments: [
          'Overall,',
          'online sales increased considerably',
          'because people became busier and preferred home delivery.',
        ],
        errorIndex: 2,
        correctedSegment: 'throughout the period.',
        explanation:
          'Никогда не придумывай причины («because people became busier»), если их нет в условии задания.',
      },
      // Stage 2
      {
        id: 'm1-l3-e6',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Показатель вырос за период, но в 2023 немного просел. Выбери связку',
        sentenceWithGap: 'The figure increased ___ a slight decline in 2023.',
        inputMode: 'choice',
        options: ['despite', 'although', 'however', 'because'],
        acceptedAnswers: ['despite'],
        explanation:
          'Перед существительным («a slight decline») ставится «despite» (несмотря на).',
      },
      {
        id: 'm1-l3-e7',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Две категории вместе дают 70% диаграммы. Выбери точное слово',
        sentenceWithGap: 'X and Y together accounted for the ___ of all posts.',
        inputMode: 'choice',
        options: ['majority', 'biggest', 'highest', 'most'],
        acceptedAnswers: ['majority'],
        explanation:
          '«X and Y together accounted for the majority of…» - сильная формула для группировки двух крупных долей в Overview.',
      },
      {
        id: 'm1-l3-e8',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Выбери глагол для Overview по картам («претерпела значительные изменения»)',
        sentenceWithGap: 'Overall, the town centre ___ considerable changes.',
        inputMode: 'choice',
        options: ['underwent', 'made', 'took', 'did'],
        acceptedAnswers: ['underwent'],
        explanation:
          '«undergo - underwent - undergone considerable changes» - ключевое клише для Maps.',
      },
      {
        id: 'm1-l3-e9',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Собери фразу о росте вопреки временному спаду',
        cue: '«В целом число постов значительно выросло, несмотря на небольшой спад в 2023 году.»',
        chips: [
          'Overall,',
          'the number of posts',
          'increased considerably',
          'despite a slight decline',
          'in 2023.',
          'although',
        ],
        acceptedSentences: [
          'Overall, the number of posts increased considerably despite a slight decline in 2023.',
        ],
        explanation:
          'Эталонная структура для линейного графика с одной «ямкой» внутри общего роста.',
      },
      {
        id: 'm1-l3-e10',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Собери фразу о наибольшей и наименьшей доле для Overview',
        cue: '«Фитнес составлял наибольшую долю, тогда как другой контент представлял наименьшую.»',
        chips: [
          'Fitness accounted for',
          'the largest proportion,',
          'while other content',
          'represented',
          'the smallest share.',
          '38%',
        ],
        acceptedSentences: [
          'Fitness accounted for the largest proportion, while other content represented the smallest share.',
        ],
        explanation:
          'Заметь, как чередуются «accounted for the largest proportion» и «represented the smallest share» - без повторов и без цифр.',
      },
      {
        id: 'm1-l3-e11',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Впиши 1 слово со значением «колебался» в Past Simple',
        hint: 'f...d (от глагола fluctuate)',
        sentenceWithGap: 'Overall, oil prices ___ throughout the period.',
        inputMode: 'type',
        placeholder: '1 слово в Past Simple...',
        acceptedAnswers: ['fluctuated'],
        explanation:
          '«fluctuated throughout the period» - точное слово, когда линия регулярно ходит вверх-вниз.',
      },
      // Stage 3
      {
        id: 'm1-l3-e12',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Посмотри на график потребления кофе. Какое утверждение верно для Overview?',
        chart: {
          kind: 'line',
          title: 'Daily Coffee Consumption (2010-2020, cups)',
          unit: 'cups',
          xLabels: ['2010', '2015', '2020'],
          series: [
            { name: 'Takeaway', color: '#1D4ED8', values: [1.2, 2.1, 3.0] },
            { name: 'Home-brewed', color: '#64748B', values: [2.4, 2.0, 1.8] },
          ],
        },
        options: [
          { id: 'a', text: 'Both categories followed a similar upward pattern.' },
          { id: 'b', text: 'The two categories followed opposite patterns.' },
          { id: 'c', text: 'Home-brewed coffee remained the leader throughout the period.' },
          { id: 'd', text: 'Takeaway coffee fluctuated sharply.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Takeaway стабильно растёт, а Home-brewed падает - это противоположные тренды (opposite patterns).',
      },
      {
        id: 'm1-l3-e13',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Напиши Overview (1-2 предложения) по графику потребления кофе',
        taskInstruction:
          'Начни с Overall, отрази противоположные тренды (takeaway вверх, home-brewed вниз) без конкретных цифр.',
        minWords: 14,
        chart: {
          kind: 'line',
          title: 'Daily Coffee Consumption (2010-2020, cups)',
          unit: 'cups',
          xLabels: ['2010', '2015', '2020'],
          series: [
            { name: 'Takeaway', color: '#1D4ED8', values: [1.2, 2.1, 3.0] },
            { name: 'Home-brewed', color: '#64748B', values: [2.4, 2.0, 1.8] },
          ],
        },
        modelAnswer:
          'Overall, the two categories followed opposite patterns: takeaway coffee showed a clear upward trend, whereas home-brewed coffee declined over the period.',
        alternativeAnswer:
          'Overall, takeaway coffee consumption increased considerably between 2010 and 2020, while home-brewed coffee fell and lost its leading position.',
        checklist: [
          'Начинается с Overall',
          'Нет конкретных цифр (1.2, 3.0 и т.д.)',
          'Выдержан Past Simple (2010-2020)',
          'Отражены оба тренда (рост и падение)',
        ],
        explanation:
          'Краткий и точный Overview без цифр сразу поднимает оценку по критерию Task Achievement.',
      },
    ],
  },
];
