import type { Lesson } from '../types/curriculum';

export const M1_PART1_LESSONS: Lesson[] = [
  {
    id: 'm1-l1-algorithm-tenses',
    moduleId: 'module-1-task1',
    order: 1,
    stageGroup: {
      number: 1,
      title: 'Каркас и первые два абзаца',
      description:
        'Учимся читать график, выбирать верное время и писать уверенные Introduction и Overview.',
    },
    title: 'Алгоритм, типы графиков и время',
    subtitle: '7 типов, 4 абзаца, выбор времени без ошибок',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 1-2',
    theory: {
      summary:
        'Этот урок снимает главную панику перед пустым листом. За 2 минуты ты научишься определять тип графика, сразу выбирать правильное время глаголов и раскладывать данные по 4 абзацам так, чтобы работа выглядела как аккуратный аналитический отчёт.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1 из 4: Каркас работы',
          whereInEssay:
            'Это твоя подготовка в первые 2-3 минуты экзамена, ещё до первого написанного слова. От неё зависит структура всей работы и время глаголов во всех 4 абзацах.',
          currentGoal:
            'Понять план из 4 абзацев (170-190 слов, без отдельного Conclusion), различать 7 типов заданий и безошибочно выбирать грамматическое время по датам на графике.',
          nextLink:
            'В Уроке 2 ты напишешь первый абзац (Introduction), а в Уроке 3 соберёшь второй (Overview), опираясь именно на этот план.',
        },
        {
          type: 'visual',
          kind: 'essay_skeleton',
          title: 'Из каких 4 абзацев состоит сильный ответ',
          caption:
            'В Task 1 не нужен отдельный вывод в конце (Conclusion): его задачу уже выполнил второй абзац Overview. Если написать ещё и Conclusion, ты просто повторишь те же слова и потеряешь время.',
        },
        {
          type: 'table',
          title: '7 типов заданий Task 1 и на что смотреть в каждом',
          intro:
            'Тип картинки сразу подсказывает, какие слова и конструкции доставать из памяти.',
          headers: ['Тип графика', 'Что он показывает', 'На что смотреть в первую очередь', 'Опорные слова'],
          rows: [
            [
              'Line graph (линейный)',
              'Изменение показателей во времени',
              'Точка старта, пики, провалы, переломы и финиш каждой линии',
              'rose steadily, peaked at, fluctuated, over the period',
            ],
            [
              'Bar chart (столбчатый)',
              'Сравнение категорий (иногда в 2-3 года)',
              'Лидер, аутсайдер, разрыв между столбцами, равные значения',
              'by far the highest, followed by, twice as high as',
            ],
            [
              'Pie chart (круговой)',
              'Доли от целого (в сумме всегда 100%)',
              'Самый большой и самый маленький сектор, сумма двух крупных долей',
              'accounted for, made up, a quarter, just under half',
            ],
            [
              'Table (таблица)',
              'Точные цифры по строкам и столбцам',
              'Сгруппируй строки по логике (например, рост против падения), не читай всё подряд',
              'ranked first, whereas, respectively, remained unchanged',
            ],
            [
              'Mixed charts (два графика)',
              'Две разные картинки на одну тему (например, таблица + круги)',
              'Пиши Body 1 по первому графику, а Body 2 по второму',
              'while the pie chart illustrates..., regarding the second chart',
            ],
            [
              'Process / Cycle (процесс)',
              'Этапы производства или природный цикл',
              'Число этапов, чем всё начинается и чем заканчивается; чаще всего нужен Passive Voice',
              'begins when, are sorted, subsequently, finally',
            ],
            [
              'Maps (карты)',
              'Как изменилась территория между двумя годами',
              'Что снесли, что построили, что расширили, стороны света (north, east)',
              'was replaced by, was constructed, expanded, in the north',
            ],
          ],
          footnote:
            'На экзамене НЭ ВШЭ чаще всего попадаются Line graph, Bar chart, Pie chart, Table и Mixed charts, но базовые фразы для Process и Maps тоже полезно знать.',
        },
        {
          type: 'visual',
          kind: 'tense_decision',
          title: 'Как выбрать время глаголов за 5 секунд',
          caption:
            'Всегда сначала посмотри на подписи оси X и заголовок графика. Именно даты (а не твоё настроение) диктуют время всех глаголов в Overview и Body.',
        },
        {
          type: 'decision',
          title: 'Развилка: какое время выбрать для конкретной фразы',
          intro:
            'Многие студенты знают правило про прошлое, но теряются, когда на графике нет лет, есть предлог by или смешаны прошлые и будущие годы.',
          cases: [
            {
              condition: 'На графике нет лет (типичный день, опрос «вообще»)',
              choice: 'Используй Present Simple',
              why: 'Если годы не указаны, график описывает постоянную или повторяющуюся картину.',
              exampleEn: 'Traffic levels rise sharply after 17:00 and remain high until 19:00.',
              exampleRu: 'Уровень трафика резко растёт после 17:00 и остаётся высоким до 19:00.',
            },
            {
              condition: 'Все годы в прошлом (например, 1995-2020)',
              choice: 'Основа Past Simple, а с предлогом by (к году) можно использовать Past Perfect или Past Simple',
              why: 'Past Simple описывает факты в конкретный год (in 2000) или итог к рубежу (By 2010, the figure rose to 45%), а Past Perfect (had reached) делает акцент на том, что результат был достигнут заранее к определённой дате.',
              exampleEn: 'In 2000, 20% of households owned a car. By 2010, the figure had risen to 45%.',
              exampleRu: 'В 2000 году машина была у 20% семей. К 2010 году показатель вырос до 45%.',
            },
            {
              condition: 'Годы в будущем (например, 2030-2040)',
              choice: 'Используй конструкции прогноза: is expected to / is projected to / will have + V3 (с by)',
              why: 'Сухое «will» звучит слишком категорично, будто ты точно знаешь будущее. Академический стиль требует мягкой формулы прогноза.',
              exampleEn: 'By 2040, the share of city residents in Malaysia is projected to reach over 80%.',
              exampleRu: 'К 2040 году доля горожан в Малайзии, по прогнозам, превысит 80%.',
            },
            {
              condition: 'Схема процесса производства (как делают продукт)',
              choice: 'Используй Present Simple Passive (is/are + V3)',
              why: 'В процессе важно, что происходит с сырьём (бутылки моют и дробят), а не кто именно нажимает кнопку.',
              exampleEn: 'The plastic bottles are washed, compressed into blocks and crushed into small pieces.',
              exampleRu: 'Пластиковые бутылки моют, спрессовывают в блоки и измельчают на мелкие кусочки.',
            },
          ],
        },
        {
          type: 'compare_grid',
          title: 'Две частые путаницы на старте',
          pairs: [
            {
              heading: 'Вводный глагол во вступлении vs время данных на графике',
              leftLabel: 'Глагол в Introduction (всегда Present Simple)',
              leftRule: 'График лежит перед тобой прямо сейчас, поэтому он «показывает» (shows/illustrates) в настоящем времени, даже если данные за 1840 год.',
              leftExampleEn: 'The bar chart illustrates world manufacturing output from 1840 to 2000.',
              leftExampleRu: 'Столбчатая диаграмма показывает мировое производство с 1840 по 2000 год.',
              rightLabel: 'Глаголы в Overview и Body (по датам на графике)',
              rightRule: 'Как только переходишь к самим событиям 1840-2000 годов, сразу переключайся на Past Simple.',
              rightExampleEn: 'In 1840, Asia accounted for half of global output, whereas Europe made up 40%.',
              rightExampleRu: 'В 1840 году на Азию приходилась половина мирового производства, а на Европу 40%.',
              takeaway: 'Запомни: график «показывает» сейчас (Present), а люди/продажи «росли» тогда (Past).',
            },
            {
              heading: 'Отбор важных данных vs переписывание каждой точки',
              leftLabel: 'Механическое перечисление (снижает балл)',
              leftRule: 'Если выписать каждую точку с оси X подряд, текст превратится в унылый список без анализа.',
              leftExampleEn: 'In 2015 it was 10%, in 2016 it was 12%, in 2017 it was 14%, in 2018 it was 16%.',
              leftExampleRu: 'В 2015 было 10%, в 2016 было 12%, в 2017 было 14%, в 2018 было 16%.',
              rightLabel: 'Группировка и ключевые точки (высокий балл)',
              rightRule: 'Назови старт, характер движения и финиш (плюс пик или резкий слом, если он есть).',
              rightExampleEn: 'Between 2015 and 2018, the figure rose steadily from 10% to 16%.',
              rightExampleRu: 'С 2015 по 2018 год показатель равномерно вырос с 10% до 16%.',
              takeaway: 'Бери 4 типа точек: старт, главный перелом или пик, заметное сравнение и финиш.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Сквозной пример: как 1 график раскладывается на 4 абзаца (Online marketplaces, стр. 2 и 25)',
          intro:
            'Этот график будет проходить через весь курс до самого Урока 10. Годов на нём нет (показан типичный день с 08:00 до 23:00), поэтому весь текст, кроме пересказа в начале, идёт в Present Simple.',
          segments: [
            {
              en: 'The line graph illustrates changes in the number of visitors to three online marketplaces during a typical day.',
              tag: '1. Introduction (без цифр)',
              note: 'Перефразируем тему и указываем, что речь идёт об обычном дне.',
              color: 'blue',
            },
            {
              en: 'Overall, all three marketplaces follow a similar pattern, with visitor numbers increasing until 20:00 before declining.',
              tag: '2. Overview (без цифр)',
              note: 'Называем общую модель движения и точку перелома (20:00), но не пишем 72,000 или 18,000.',
              color: 'emerald',
            },
            {
              en: 'Body 1 (08:00-17:00): start at 18k/15k/9k and steady growth.',
              tag: '3. Body 1 (первая половина дня)',
              note: 'Группируем спокойный рост с утра до 17:00 для всех трёх площадок сразу.',
              color: 'indigo',
            },
            {
              en: 'Body 2 (17:00-23:00): evening peak at 20:00 and sharp fall.',
              tag: '4. Body 2 (пик и спад)',
              note: 'Выносим вечерний пик в 20:00 и падение к 23:00 во второй абзац основной части.',
              color: 'amber',
            },
          ],
          fullRu:
            'Линейный график показывает изменения числа посетителей трёх онлайн-маркетплейсов в течение типичного дня. В целом все три площадки следуют схожей модели: число посетителей растёт до 20:00, прежде чем снизиться. В Body 1 разбираем утренний и дневной рост с 08:00 до 17:00, а в Body 2 описываем вечерний пик в 20:00 и спад к 23:00.',
        },
        {
          type: 'traps',
          title: '5 частых ошибок в структуре и выборе времени',
          intro:
            'На этих мелочах студенты теряют баллы ещё до того, как проверяющий дочитает до середины работы.',
          items: [
            {
              wrong: 'In conclusion, online sales grew a lot and this is very convenient for people.',
              right: 'Заканчивай текст на Body 2, а общий вывод пиши вторым абзацем (Overview) без личного мнения.',
              why: 'В Task 1 отдельный Conclusion дублирует Overview, а любые личные оценки («very convenient», «in my opinion») прямо запрещены форматом.',
              checkTip: 'Посчитай абзацы перед сдачей: их должно быть 4 (Intro, Overview, Body 1, Body 2).',
            },
            {
              wrong: 'The line graph illustrated how milk consumption changed between 2000 and 2015.',
              right: 'The line graph illustrates how milk consumption changed between 2000 and 2015.',
              why: 'График существует прямо сейчас на листе перед экзаменатором, поэтому глагол illustrates всегда стоит в Present Simple.',
              checkTip: 'Проверь самый первый глагол работы: он обязан быть в настоящем времени (shows, compares, illustrates).',
            },
            {
              wrong: 'In 2010, sales increase from 20% to 45% and then fall to 30%.',
              right: 'In 2010, sales increased from 20% to 45% and then fell to 30%.',
              why: 'Студенты часто начинают в Past Simple, а к третьему предложению незаметно соскальзывают в Present Simple.',
              checkTip: 'Пробегись глазами по всем глаголам в Body 1 и Body 2: если годы прошлые, все глаголы должны быть в Past.',
            },
            {
              wrong: 'By 2040, the population in cities will reach 80% for sure.',
              right: 'By 2040, the proportion of city residents is projected to reach around 80%.',
              why: 'Будущие данные на графике это всегда прогноз, а не гарантированный факт. Избегай категоричного тона.',
              checkTip: 'Для любых дат в будущем держи под рукой связки is expected to, is projected to, is forecast to.',
            },
            {
              wrong: 'Написать 130 слов, потому что «всё основное я уже сказал».',
              right: 'Нацеливайся на 170-190 слов (минимум строго 150 слов).',
              why: 'Если в тексте меньше 150 слов, снимают штраф по критерию Task Achievement, даже если английский безупречный.',
              checkTip: 'Если слов не хватает, добавь 2-3 сравнения между категориями (разницу в процентах или во сколько раз больше).',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Сначала определи тип графика и время, затем распредели данные по 4 абзацам: в Overview только главные тренды без цифр, в Body старт, переломы, пики и итог.',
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
          hidePointLabels: true,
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
          'expected to',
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
          'increase',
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
      {
        id: 'm1-l1-e13',
        stage: 2,
        type: 'gap_fill',
        source: 'sorokina_course',
        sourceRef: 'Lesson 2, стр. 18-19',
        prompt: 'Вставь правильную форму глагола для рубежа в прошлом (с предлогом by)',
        sentenceWithGap: 'In 2000, 20% of households owned a car. By 2010, the figure ___ to 45%.',
        inputMode: 'choice',
        options: ['had risen', 'has risen', 'rises', 'will rise'],
        acceptedAnswers: ['had risen'],
        explanation:
          'Предлог «by + год в прошлом» (By 2010) показывает результат к определённому моменту и отлично сочетается с Past Perfect (had risen).',
      },
      {
        id: 'm1-l1-e14',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 2 и 25',
        prompt: 'Соедини абзац сквозного примера (Online marketplaces) с его содержанием',
        explanation:
          'Чёткое разделение на 4 абзаца позволяет не смешивать обзор без цифр и детали дня.',
        pairs: [
          { id: 'i', left: 'Introduction', right: 'Перефраз темы без цифр (типичный день)' },
          { id: 'o', left: 'Overview', right: 'Общий рост до 20:00 и спад без цифр' },
          { id: 'b1', left: 'Body 1', right: 'Спокойный утренний и дневной рост (08:00-17:00)' },
          { id: 'b2', left: 'Body 2', right: 'Вечерний пик в 20:00 и спад к 23:00' },
        ],
      },
      {
        id: 'm1-l1-e15',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1 и 16',
        prompt: 'Какая пара предложений с предлогом by (к 2010 году) ОБА грамматически верны?',
        options: [
          { id: 'a', text: 'By 2010, the figure rose to 45% / By 2010, the figure had risen to 45%.' },
          { id: 'b', text: 'By 2010, the figure rises to 45% / By 2010, the figure has risen to 45%.' },
          { id: 'c', text: 'By 2010, the figure will rise to 45% / By 2010, the figure is rising to 45%.' },
          { id: 'd', text: 'By 2010, the figure was rise to 45% / By 2010, the figure rising to 45%.' },
        ],
        correctOptionId: 'a',
        explanation:
          'С предлогом by в прошлом работают и Past Simple (rose), и Past Perfect (had risen). Оба варианта грамотны.',
      },
      {
        id: 'm1-l1-e16',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1',
        prompt: 'Впиши 3 слова для прогноза («по прогнозам, достигнет»)',
        hint: 'i... p... t... (или i... e... t...)',
        sentenceWithGap:
          'By 2040, the share of city residents ___ reach 80%.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: [
          'is projected to',
          'is expected to',
          'is forecast to',
          'is predicted to',
        ],
        explanation:
          'Для любых будущих годов используй мягкую формулу прогноза: is projected to / is expected to.',
      },
      {
        id: 'm1-l1-e17',
        stage: 3,
        isNew: true,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 1 и 5',
        prompt: 'Переведи с русского на английский (прошлое + прогноз)',
        taskInstruction:
          'Переведи: «В 2020 году показатель электромобилей составлял 20 миллионов. Ожидается, что к 2030 году он достигнет 80 миллионов.» Не пиши «the figure of»!',
        minWords: 16,
        modelAnswer:
          'In 2020, the figure for electric cars stood at 20 million. By 2030, it is expected to reach 80 million.',
        alternativeAnswer:
          'In 2020, the number of electric cars was 20 million, and by 2030 this figure is projected to reach 80 million.',
        checklist: [
          'Использовано «the figure for» (с предлогом for, не of)',
          'Прошлое (2020) в Past Simple (stood at / was)',
          'Прогноз (2030) через is expected to / is projected to',
        ],
        explanation:
          'Запомни: с категорией всегда идёт «the figure FOR», а 2030 год требует «is expected to reach».',
      },
    ],
  },
  {
    id: 'm1-l2-introduction',
    moduleId: 'module-1-task1',
    order: 2,
    stageGroup: {
      number: 1,
      title: 'Каркас и первые два абзаца',
      description:
        'Учимся читать график, выбирать верное время и писать уверенные Introduction и Overview.',
    },
    title: 'Вступление (Introduction)',
    subtitle: 'Как перефразировать тему, единицы и период',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 3',
    theory: {
      summary:
        'Вступление работает как табличка на входе в отчёт: экзаменатор за 5 секунд понимает, какой график перед ним, что именно измерено, где и за какие годы. Нельзя копировать условие слово в слово, но и изобретать новые факты не нужно: достаточно пересказать тему по чёткой 5-шаговой формуле.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1 из 4: Каркас работы',
          whereInEssay:
            'Это 1-й абзац твоей работы (обычно 1-2 предложения, 25-35 слов). В нём нет никаких цифр из самого графика.',
          prevLink:
            'В Уроке 1 ты научился определять тип графика и время. Теперь используешь тип графика для первого слова предложения.',
          currentGoal:
            'Освоить конструктор Introduction: академический глагол + перефраз темы (через синонимы или how) + единицы измерения + перефраз периода.',
          nextLink:
            'Сразу после Introduction идёт Overview (Урок 3), где ты назовёшь главные тренды и лидера.',
        },
        {
          type: 'visual',
          kind: 'intro_formula',
          title: '5 кирпичиков идеального первого предложения',
          caption:
            'Если собирать Introduction по этим 5 частям, ты никогда не забудешь указать страны или период и не застрянешь на старте.',
        },
        {
          type: 'decision',
          title: 'Какой глагол выбрать в начале вступления',
          intro:
            'В задании почти всегда написано «The chart below shows...». Слово below мы всегда убираем (в твоём ответе графика «ниже» нет), а глагол shows заменяем под тип картинки.',
          cases: [
            {
              condition: 'Линейный график (Line graph) или динамика',
              choice: 'illustrates / depicts / shows changes in',
              why: 'Эти глаголы естественно сочетаются со словами changes, trends, fluctuations.',
              exampleEn: 'The line graph illustrates changes in the number of birthday posts between 2021 and 2025.',
              exampleRu: 'Линейный график показывает изменения числа постов о днях рождения с 2021 по 2025 год.',
            },
            {
              condition: 'Столбчатая диаграмма (Bar chart)',
              choice: 'compares ... (in terms of ...)',
              why: 'Главная задача столбцов - сопоставить категории, поэтому глагол compares звучит точнее всего.',
              exampleEn: 'The bar chart compares household spending on food in four European countries.',
              exampleRu: 'Столбчатая диаграмма сравнивает расходы домохозяйств на еду в четырёх странах Европы.',
            },
            {
              condition: 'Круговая диаграмма (Pie chart)',
              choice: 'shows the proportion of / illustrates the breakdown of',
              why: 'Круг всегда делит целое (100%) на части, поэтому сразу вводим слово proportion (доля) или breakdown (распределение).',
              exampleEn: 'The pie charts provide information on the proportion of books sold across five genres.',
              exampleRu: 'Круговые диаграммы дают информацию о доле книг, проданных в пяти жанрах.',
            },
            {
              condition: 'Таблица (Table) или два разных графика (Mixed)',
              choice: 'provides information about / presents data on ...; для двух графиков соединяй через while',
              why: 'Для двух графиков важно показать роль каждого из них в одном сложном предложении.',
              exampleEn: 'The table details the sources of police funding, while the pie charts illustrate how the budget was spent.',
              exampleRu: 'Таблица подробно показывает источники финансирования полиции, тогда как круговые диаграммы иллюстрируют, как был потрачен бюджет.',
            },
            {
              condition: 'Процесс (Process) или карты изменений (Maps)',
              choice: 'Process: illustrates the process by which...; Maps: illustrate the changes that took place in...',
              why: 'В Process конструкция by which («посредством которого») аккуратно вводит сам процесс, а в Maps глагол took place стоит в Past Simple, потому что изменения на карте уже произошли.',
              exampleEn: 'The diagram illustrates the process by which plastic bottles are recycled. / The maps illustrate the changes that took place in the town centre between 2000 and 2020.',
              exampleRu: 'Схема показывает процесс, посредством которого перерабатываются пластиковые бутылки. / Карты показывают изменения, которые произошли в центре города с 2000 по 2020 год.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Словарь перефраза для Introduction (из всех учебных материалов)',
          intro:
            'Не меняй каждое слово через силу, достаточно перефразировать 3-4 опорных элемента: глагол, показатель, людей/расходы и период.',
          headers: ['Что написано в условии', 'Как перефразировать', 'Перевод и нюанс'],
          rows: [
            [
              'shows the number of people / items',
              'illustrates how many people ... / compares the quantity of + вещи',
              'Конструкция с how (сколько людей) сразу повышает балл за грамматику. Слово quantity используй только для вещей, не для людей.',
            ],
            [
              'how much money people spent on',
              'household spending on / expenditure on',
              'После spending и expenditure всегда ставится предлог on (не for!).',
            ],
            [
              'percentage / rate / share',
              'proportion / portion / ratio / breakdown',
              'Не повторяй слово percentage дважды в одном предложении.',
            ],
            [
              'from 2019 to 2022',
              'between 2019 and 2022 / over a four-year period from 2019 to 2022',
              'Считай годы внимательно: с 2019 по 2022 включительно это 4 года, а с 1970 по 2020 - 50-year period.',
            ],
            [
              'in 2005 and 2008',
              'in the years 2005 and 2008 / in 2005 and 2008, respectively',
              'Слово respectively («соответственно») удобно, если в задании два отдельных года.',
            ],
            [
              'Единицы измерения (%, млн, $)',
              'measured in thousands / expressed as percentages / The data is provided in millions of dollars.',
              'Единицы можно вшить причастным оборотом в 1-е предложение или вынести коротким 2-м предложением.',
            ],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Тонкие отличия во вступлении',
          pairs: [
            {
              heading: 'the number of vs the amount of',
              leftLabel: 'the number of + исчисляемые (мн. ч.)',
              leftRule: 'Всё, что можно посчитать поштучно: люди, посты, машины, туристы, билеты.',
              leftExampleEn: 'The graph shows the number of international tourists visiting eight countries.',
              leftExampleRu: 'График показывает число иностранных туристов, посетивших восемь стран.',
              rightLabel: 'the amount of + неисчисляемые (ед. ч.)',
              rightRule: 'Деньги, вода, энергия, молоко, время, мусор, трафик.',
              rightExampleEn: 'The chart illustrates the amount of money spent on streaming services.',
              rightExampleRu: 'Диаграмма показывает объём денег, потраченных на стриминговые сервисы.',
              takeaway: 'Проверь слово на штучность: «три туриста» сказать можно (number of), а «три электричества» нельзя (amount of).',
            },
            {
              heading: 'Перефраз через существительное vs через «how»',
              leftLabel: 'Через существительное (классика)',
              leftRule: 'Компактно и строго: illustrates changes in + существительное.',
              leftExampleEn: 'The graph illustrates changes in car production in three countries.',
              leftExampleRu: 'График показывает изменения в производстве автомобилей в трёх странах.',
              rightLabel: 'Через конструкцию с how (живее)',
              rightRule: 'Отлично спасает, когда трудно подобрать синоним к существительному.',
              rightExampleEn: 'The graph illustrates how car production changed in three countries.',
              rightExampleRu: 'График показывает, как менялось производство автомобилей в трёх странах.',
              takeaway: 'Конструкция с how (how much / how many / how ... changed) работает почти для любого задания.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого Introduction (на примере графика из Graphs.pdf)',
          intro:
            'Посмотри, как из сухого условия «The line graph below shows the percentage of the population living in cities in four countries from 1970 to 2020, with predictions for 2030 and 2040» получается сильное вступление.',
          segments: [
            {
              en: 'The line graph depicts',
              tag: 'Тип графика + глагол',
              note: 'Убрали слово below и заменили shows на академический глагол depicts в Present Simple.',
              color: 'blue',
            },
            {
              en: 'the changes in the proportion of people residing in cities',
              tag: 'Перефраз показателя',
              note: 'Заменили percentage на proportion, а living in cities на более академичное residing in cities.',
              color: 'emerald',
            },
            {
              en: 'of the Philippines, Malaysia, Thailand, and Indonesia',
              tag: 'Список стран',
              note: 'Названия стран перефразировать нельзя, их перечисляем точно.',
              color: 'indigo',
            },
            {
              en: 'in the 50-year period from 1970 to 2020.',
              tag: 'Перефраз периода',
              note: 'Добавили точную длительность (50-year period), что сразу показывает внимательность к деталям.',
              color: 'amber',
            },
            {
              en: 'The predictions for 2030 and 2040 are also provided.',
              tag: 'Упоминание прогноза',
              note: 'Короткое второе предложение аккуратно предупреждает экзаменатора, что дальше будут будущие годы.',
              color: 'rose',
            },
          ],
          fullRu:
            'Линейный график отображает изменения доли людей, проживающих в городах Филиппин, Малайзии, Таиланда и Индонезии за 50-летний период с 1970 по 2020 год. Также приведены прогнозы на 2030 и 2040 годы.',
        },
        {
          type: 'traps',
          title: '5 частых ошибок в Introduction',
          items: [
            {
              wrong: 'The chart below shows how much money families spent on food.',
              right: 'The bar chart compares household expenditure on food.',
              why: 'Слово below скопировано из задания (на твоём бланке графика ниже нет), а вся фраза списана дословно.',
              checkTip: 'Никогда не пиши слово below во вступлении.',
            },
            {
              wrong: 'The bar chart tells us about / speaks about car sales in Europe.',
              right: 'The bar chart compares car sales in Europe.',
              why: 'Глаголы tell, say, speak about, talk about относятся к разговорной речи и не подходят для академического письма.',
              checkTip: 'Используй только проверенную пятёрку: illustrates, compares, shows, depicts, provides information on.',
            },
            {
              wrong: 'The graph shows the amount of students who attended lectures.',
              right: 'The graph shows the number of students who attended lectures.',
              why: 'Студентов можно посчитать поштучно, поэтому с ними работает только number of, а не amount of.',
              checkTip: 'Видишь окончание -s у существительного (students, posts, cars) - ставь number of.',
            },
            {
              wrong: 'The chart compares household spending for housing and transport.',
              right: 'The chart compares household spending on housing and transport.',
              why: 'Русское «траты на что-то» часто тянет за собой неверный предлог for. В английском всегда spend money ON / spending ON.',
              checkTip: 'Связка на всю жизнь: spending ON, expenditure ON.',
            },
            {
              wrong: 'The bar chart illustrates car sales in four countries. (без периода и единиц)',
              right: 'The bar chart compares car sales, measured in thousands, in four countries from 2018 to 2024.',
              why: 'Если пропустить период или единицы измерения во вступлении, читателю не хватает контекста, а задание раскрыто не полностью.',
              checkTip: 'Проверь 5 частей Introduction: тип графика, глагол, что измерено, где и за какой период.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Сильный Introduction = тип графика (без below) + академический глагол в Present Simple + перефраз темы + единицы измерения + период.',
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
      {
        id: 'm1-l2-e13',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Впиши 2 слова для указания единиц измерения («измеряется в тысячах»)',
        hint: 'm... i... (причастие + предлог)',
        sentenceWithGap:
          'The line graph illustrates changes in the number of posts, ___ thousands, between 2021 and 2025.',
        inputMode: 'type',
        placeholder: '2 слова на английском...',
        acceptedAnswers: ['measured in'],
        explanation:
          'Конструкция «measured in thousands / millions» аккуратно встраивает единицы измерения прямо во вступление.',
      },
      {
        id: 'm1-l2-e14',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Впиши 2 слова для единиц измерения в процентах («выраженных в процентах»)',
        hint: 'e... a... (причастие + союз/предлог)',
        sentenceWithGap:
          'The table provides information about student preferences, ___ percentages.',
        inputMode: 'type',
        placeholder: '2 слова на английском...',
        acceptedAnswers: ['expressed as'],
        explanation:
          'Для процентов в Introduction используется устойчивая связка «expressed as percentages».',
      },
      {
        id: 'm1-l2-e15',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Собери вступление для схемы производственного процесса',
        cue: '«Схема показывает процесс, посредством которого перерабатываются пластиковые бутылки.»',
        chips: [
          'The diagram illustrates',
          'the process',
          'by which',
          'plastic bottles',
          'are recycled.',
          'in which',
        ],
        acceptedSentences: [
          'The diagram illustrates the process by which plastic bottles are recycled.',
        ],
        explanation:
          'Для Process используется связка «the process by which...» (посредством которого) и пассивный залог (are recycled).',
      },
      {
        id: 'm1-l2-e16',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Найди ошибку во времени и предлоге в описании карт (Maps)',
        segments: [
          'The maps illustrate',
          'the changes that',
          'take place on',
          'the town centre between 2000 and 2020.',
        ],
        errorIndex: 2,
        correctedSegment: 'took place in',
        explanation:
          'Изменения на картах 2000-2020 уже произошли (took place), а с территорией ставится предлог in (took place in).',
      },
      {
        id: 'm1-l2-e17',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Соедини английскую связку для Introduction с переводом',
        explanation:
          'Эти 4 блока помогают быстро перефразировать условие любого графика без потери точности.',
        pairs: [
          { id: 'chg', left: 'changes in the number of', right: 'изменения числа...' },
          { id: 'spd', left: 'household spending on', right: 'расходы домохозяйств на...' },
          { id: 'ths', left: 'measured in thousands', right: 'измеренные в тысячах' },
          { id: 'pct', left: 'expressed as percentages', right: 'выраженные в процентах' },
        ],
      },
      {
        id: 'm1-l2-e18',
        stage: 2,
        isNew: true,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Найди лишнюю запятую перед определительным that (частая ошибка в русском переводе)',
        segments: [
          'The bar chart compares',
          'the proportion of weekly time,',
          'that students spent',
          'on four exam sections in 2024.',
        ],
        errorIndex: 1,
        correctedSegment: 'the proportion of weekly time',
        acceptedCorrections: ['weekly time', 'time', 'the proportion of weekly time'],
        explanation:
          'В английском языке перед словом that (который) в ограничительном придаточном запятая НЕ ставится: «weekly time that students spent».',
      },
      {
        id: 'm1-l2-e19',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3',
        prompt: 'Впиши 3 слова для описания карт («произошли в»)',
        hint: 't... p... i... (глагол в Past Simple + предлог)',
        sentenceWithGap:
          'The maps illustrate the changes that ___ the town centre between 2000 and 2020.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['took place in'],
        explanation:
          'Устойчивая связка для карт: «the changes that took place in...».',
      },
      {
        id: 'm1-l2-e20',
        stage: 3,
        isNew: true,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 3 и 26',
        prompt: 'Переведи с русского на английский: вступление для двух графиков',
        taskInstruction:
          'Переведи: «Линейный график показывает изменения числа постов о днях рождения, измеренных в тысячах, с 2021 по 2025 год, тогда как круговая диаграмма отражает распределение контента по категориям в 2025 году.»',
        minWords: 22,
        modelAnswer:
          'The line graph illustrates changes in the number of birthday posts, measured in thousands, between 2021 and 2025, while the pie chart shows the distribution of content by category in 2025.',
        alternativeAnswer:
          'The line graph depicts how the number of birthday posts changed, measured in thousands, from 2021 to 2025, whereas the pie chart compares content categories in 2025.',
        checklist: [
          'Вводный глагол в Present Simple (illustrates / depicts)',
          'Единицы измерения встроены через «measured in thousands»',
          'Два графика соединены союзом while или whereas',
        ],
        explanation:
          'Это эталонный старт для смешанного задания (Mixed charts) из памятки репетитора.',
      },
    ],
  },
  {
    id: 'm1-l3-overview',
    moduleId: 'module-1-task1',
    order: 3,
    stageGroup: {
      number: 1,
      title: 'Каркас и первые два абзаца',
      description:
        'Учимся читать график, выбирать верное время и писать уверенные Introduction и Overview.',
    },
    title: 'Общий обзор (Overview)',
    subtitle: 'Как увидеть главное и написать 2 сильных предложения без цифр',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 4',
    theory: {
      summary:
        'Overview - самый дорогой абзац в Task 1: без чёткого общего обзора невозможно получить высокий балл за Task Achievement, даже если остальные абзацы идеальны. Представь, что ты отошёл от графика на три метра: мелкие цифры расплылись, но ты сразу видишь, кто впереди, кто вырос, а кто упал.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1 из 4: Каркас работы',
          whereInEssay:
            'Это 2-й абзац работы сразу после Introduction (обычно 2 предложения, 35-45 слов). Всегда начинается со слова Overall, или In general,.',
          prevLink:
            'В Уроке 2 ты представил тему и период в Introduction. Теперь экзаменатор ждёт главный вывод по картинке целиком.',
          currentGoal:
            'Научиться отсекать лишние цифры, выделять 2-3 самые крупные особенности для любого типа графика (динамика, статика, процесс, карты) и соединять их в плавный абзац.',
          nextLink:
            'С Урока 4 мы переходим к телу работы (Body 1 и Body 2), где уже понадобятся точные цифры, доли и слово figure.',
        },
        {
          type: 'visual',
          kind: 'overview_filter',
          title: 'Фильтр: что пускать в Overview, а что оставить для Body',
          caption:
            'Если поймал себя на том, что пишешь в Overview конкретный процент (42% или 18 million), остановись и перенеси это число в Body.',
        },
        {
          type: 'decision',
          title: 'Какие вопросы задать графику, чтобы сразу найти идеи для Overview',
          intro:
            'Выбор идей зависит от того, есть ли на графике движение во времени.',
          cases: [
            {
              condition: 'Динамический график (есть годы: 1990-2020)',
              choice: 'Ищи направление (рост/падение/колебания), лидера и исключение из общего тренда',
              why: 'Экзаменатору важно увидеть, куда сдвинулась вся система от старта к финишу.',
              exampleEn: 'Overall, the share of city residents increased in all four countries, with Malaysia expected to remain the highest by 2040.',
              exampleRu: 'В целом доля горожан выросла во всех четырёх странах, причём ожидается, что Малайзия сохранит лидерство к 2040 году.',
            },
            {
              condition: 'Статичный график (один год или без лет)',
              choice: 'Ищи самого крупного лидера, самого маленького аутсайдера и самую резкую разницу между группами',
              why: 'Здесь нет движения во времени, поэтому главная новость - это разрыв между категориями.',
              exampleEn: 'Overall, younger age groups visit the cinema far more frequently than older people, while drama is by far the most popular genre.',
              exampleRu: 'В целом более молодые возрастные группы ходят в кино гораздо чаще пожилых, а драма является с большим отрывом самым популярным жанром.',
            },
            {
              condition: 'Два графика сразу (Mixed charts)',
              choice: 'Отдай 1-е предложение главному тренду первого графика, а 2-е предложение - лидеру второго',
              why: 'Если проигнорировать один из двух графиков в Overview, критерий Task Achievement сразу упадёт.',
              exampleEn: 'Overall, birthday posts rose considerably despite a dip in 2023. Meanwhile, fitness was by far the largest content category.',
              exampleRu: 'В целом число постов о днях рождения заметно выросло несмотря на спад в 2023 году. Тем временем фитнес был с большим отрывом крупнейшей категорией контента.',
            },
            {
              condition: 'Процесс, цикл или карты',
              choice: 'Для процесса назови число этапов + старт и финиш; для карт - общий характер перемен',
              why: 'В процессах и картах нет процентов, поэтому главным итогом становится масштаб перестройки или структура цикла.',
              exampleEn: 'Overall, recycling plastic bottles is a cyclical process consisting of three main stages, starting with collection and ending with new raw material.',
              exampleRu: 'В целом переработка пластиковых бутылок представляет собой циклический процесс из трёх основных этапов, начинающийся со сбора и заканчивающийся получением нового сырья.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Все 16 шаблонов Overview с переводом (стр. 4 памятки)',
          intro:
            'Время выбирай по графику: для завершённых лет бери Past Simple (declined, reached), а для типичного дня и процессов всегда Present Simple (begins, is).',
          headers: ['Английский шаблон', 'Перевод', 'Когда брать'],
          rows: [
            [
              'showed an upward / downward trend',
              'показал тенденцию к росту / падению',
              'Когда линия в целом шла вверх или вниз.',
            ],
            [
              'declined / decreased over the period',
              'снизился / уменьшился за период',
              'Когда основной тренд направлен вниз.',
            ],
            [
              'increased considerably',
              'значительно вырос',
              'Когда рост хорошо заметен на всём отрезке.',
            ],
            [
              'fluctuated throughout the period',
              'колебался на протяжении всего периода',
              'Когда линия то поднималась, то падала без единого направления.',
            ],
            [
              'remained relatively stable / unchanged',
              'оставался относительно стабильным',
              'Когда показатель почти не двигался.',
            ],
            [
              'increased considerably despite a slight decline in ...',
              'значительно вырос, несмотря на небольшое снижение в...',
              'Когда был общий рост, но в одном году случилась временная «ямка».',
            ],
            [
              'reached its highest point in ...',
              'достиг своей наивысшей точки в...',
              'Когда пик всего графика приходится на яркий момент (например, 20:00 или 2025).',
            ],
            [
              'followed a similar pattern / opposite patterns',
              'вели себя схожим / противоположным образом',
              'Когда нужно обобщить сразу 2-4 линии одной фразой.',
            ],
            [
              'accounted for the largest proportion',
              'составлял наибольшую долю',
              'Для главного лидера на круговой или процентной диаграмме.',
            ],
            [
              'represented the smallest share',
              'представлял наименьшую долю',
              'Для самого маленького сектора без указания точного процента.',
            ],
            [
              'was by far the largest / most popular category',
              'был с большим отрывом крупнейшим / самым популярным',
              'Когда лидер заметно обгоняет всех остальных.',
            ],
            [
              'had similar figures',
              'имели схожие показатели',
              'Когда две или три категории почти не отличаются по величине.',
            ],
            [
              'together accounted for the majority of',
              'вместе составляли большинство',
              'Когда 2 крупные доли в круговой диаграмме дают больше 50-60%.',
            ],
            [
              'the process begins with ... and ends with ...',
              'процесс начинается с... и заканчивается...',
              'Базовый обзор для линейного производственного процесса (Present Simple).',
            ],
            [
              'it is a cyclical process',
              'это циклический процесс',
              'Когда конец схемы возвращается к началу (переработка, круговорот воды).',
            ],
            [
              'the area underwent considerable changes',
              'территория претерпела значительные изменения',
              'Универсальный старт для Overview по картам.',
            ],
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого Overview (таблица International Tourist Arrivals из Graphs.pdf)',
          intro:
            'В таблице 8 стран за 2009-2010 годы. Вместо того чтобы перечислять все 8 стран, автор сгруппировал их по поведению в 3 коротких штриха.',
          segments: [
            {
              en: 'Overall,',
              tag: 'Сигнал для экзаменатора',
              note: 'Слово Overall сразу маркирует, где начинается Overview. Проверяющий находит его глазами за долю секунды.',
              color: 'blue',
            },
            {
              en: 'the only geographical entity that experienced a downward trend was Hong Kong.',
              tag: 'Главное исключение',
              note: 'Из 8 направлений упал только Гонконг. Назвать единственное исключение в самом начале - очень сильный аналитический ход.',
              color: 'rose',
            },
            {
              en: 'On the contrary, the numbers for Turkey, China, and Germany increased enormously, while the United States, Spain, and the UK experienced slight growth.',
              tag: 'Группировка остальных по силе роста',
              note: 'Вместо 6 отдельных фактов автор разделил страны на две понятные группы: сильный рост против слабого роста.',
              color: 'emerald',
            },
            {
              en: 'Moreover, the figures for France remained the same.',
              tag: 'Стабильный лидер',
              note: 'Отдельно выделили Францию, потому что только её показатель вообще не изменился (при этом без точных 76 млн).',
              color: 'indigo',
            },
          ],
          fullRu:
            'В целом единственным направлением, показавшим спад, оказался Гонконг. Напротив, показатели Турции, Китая и Германии выросли очень сильно, тогда как в США, Испании и Великобритании наблюдался небольшой рост. Кроме того, показатели Франции остались без изменений.',
        },
        {
          type: 'traps',
          title: '5 частых ошибок в Overview',
          items: [
            {
              wrong: 'Overall, online sales rose from 20 billion to 68 billion in 2023.',
              right: 'Overall, online sales showed a clear upward trend throughout the period.',
              why: 'Точные числа и проценты превращают Overview в Body. Обзор должен показывать общую картину без цифр.',
              checkTip: 'Пробеги глазами по Overview: в нём не должно быть знаков %, $, млн и конкретных значений с оси Y.',
            },
            {
              wrong: 'Overall, fitness became popular because people care more about health nowadays.',
              right: 'Overall, fitness was by far the most popular category.',
              why: 'На графике нет информации о том, почему люди выбрали фитнес. Додумывать причины в Task 1 нельзя.',
              checkTip: 'Если в твоём предложении появилось слово because про причины из жизни, срочно вычёркивай эту часть.',
            },
            {
              wrong: 'Начать второй абзац сразу с факта без слова Overall / In general.',
              right: 'Всегда ставь чёткий маркер в начале: Overall, ... (или In general, ...).',
              why: 'Без вводного маркера проверяющий может решить, что ты сразу начал Body 1 и вообще забыл про Overview.',
              checkTip: 'Слово Overall с запятой после него - самая надёжная привычка в Task 1.',
            },
            {
              wrong: 'В Mixed charts описать в Overview только линейный график, а круговую диаграмму оставить на потом.',
              right: 'Упомянуть главную особенность каждого из двух графиков в Overview.',
              why: 'Overview обязан охватывать всю визуальную информацию задания целиком.',
              checkTip: 'Если графиков два, в Overview должно быть два смысловых акцента (по одному на каждый график).',
            },
            {
              wrong: 'Написать слишком общий Overview: «Overall, the numbers changed during the period.»',
              right: 'Указать конкретное направление и лидера: кто вырос, кто упал и кто лидировал.',
              why: 'Фраза «цифры изменились» подходит к любому графику на свете и не несёт полезной информации.',
              checkTip: 'Спроси себя: если закрыть график, поймёт ли читатель из моего Overview, кто вырос и кто победил?',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Overview - главный абзац Task 1: начинай с Overall, выдели 2-3 главные особенности (тренд, лидер, исключение) и не добавляй ни цифр, ни выдуманных причин.',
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
          hidePointLabels: true,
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
          hidePointLabels: true,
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
      {
        id: 'm1-l3-e14',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Впиши 1 главное вводное слово, с которого начинается второй абзац (Overview)',
        hint: 'Слово на O... перед запятой',
        sentenceWithGap: '___, both marketplaces showed an upward trend until 20:00.',
        inputMode: 'type',
        placeholder: '1 слово с заглавной буквы...',
        acceptedAnswers: ['Overall', 'Overall,'],
        explanation:
          'Слово «Overall,» сразу показывает проверяющему, где начинается ваш общий обзор.',
      },
      {
        id: 'm1-l3-e15',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Впиши 2 слова со значением «противоположные модели поведения»',
        hint: 'o... p... (прилагательное + существительное во мн. ч.)',
        sentenceWithGap:
          'Takeaway coffee rose while home-brewed coffee declined: the two categories followed ___.',
        inputMode: 'type',
        placeholder: '2 слова на английском...',
        acceptedAnswers: ['opposite patterns'],
        explanation:
          '«followed opposite patterns» компактно объединяет две линии, движущиеся в разные стороны.',
      },
      {
        id: 'm1-l3-e16',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Соедини шаблон Overview с его переводом',
        explanation:
          'Чередуй эти конструкции в зависимости от типа графика (тренд, равенство, пик или доля).',
        pairs: [
          { id: 'dec', left: 'declined over the period', right: 'снизился за период' },
          { id: 'sim', left: 'had similar figures', right: 'имели схожие показатели' },
          { id: 'high', left: 'reached its highest point in...', right: 'достиг наивысшей точки в...' },
          { id: 'prop', left: 'accounted for the largest proportion', right: 'составлял наибольшую долю' },
        ],
      },
      {
        id: 'm1-l3-e17',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Собери Overview для линейного процесса переработки',
        cue: '«В целом процесс начинается со сбора и заканчивается получением нового сырья.»',
        chips: [
          'Overall,',
          'the process',
          'begins with',
          'collection',
          'and ends with',
          'new raw material.',
          'began with',
        ],
        acceptedSentences: [
          'Overall, the process begins with collection and ends with new raw material.',
        ],
        explanation:
          'Процессы без привязки к прошлым годам описываются в Present Simple (begins with... and ends with...).',
      },
      {
        id: 'm1-l3-e18',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4 и 25',
        prompt: 'На графике маркетплейсов показан типичный день (08:00-23:00, года нет). Какой Overview грамматически точен?',
        options: [
          { id: 'a', text: 'Overall, all three marketplaces follow a similar pattern, increasing until 20:00.' },
          { id: 'b', text: 'Overall, all three marketplaces followed a similar pattern, increasing until 20:00.' },
          { id: 'c', text: 'Overall, all three marketplaces will follow a similar pattern until 20:00.' },
          { id: 'd', text: 'Overall, all three marketplaces are following a similar pattern in 2025.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Типичный день без указания года описывается в Present Simple (follow, increases, reaches).',
      },
      {
        id: 'm1-l3-e19',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Впиши 3 слова со значением «большинство» (вместе составляли большинство)',
        hint: 't... m... o... (артикль + существительное + предлог)',
        sentenceWithGap:
          'Fitness and pets together accounted for ___ all posts.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['the majority of'],
        explanation:
          '«accounted for the majority of» объединяет две крупные доли в Overview без точных процентов.',
      },
      {
        id: 'm1-l3-e20',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4',
        prompt: 'Впиши 3 слова («тенденцию к росту»)',
        hint: 'a... u... t... (артикль + прилагательное + существительное)',
        sentenceWithGap:
          'Overall, takeaway coffee showed ___ between 2010 and 2020.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['an upward trend'],
        explanation:
          '«showed an upward trend» и «experienced a downward trend» - главные шаблоны динамики в Overview.',
      },
      {
        id: 'm1-l3-e21',
        stage: 3,
        isNew: true,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 4 и 26',
        prompt: 'Переведи с русского на английский: готовый Overview без цифр',
        taskInstruction:
          'Переведи: «В целом число постов о днях рождения значительно выросло за период, несмотря на небольшое снижение в 2023 году. Что касается категорий контента, на фитнес приходилась наибольшая доля, тогда как прочий контент представлял наименьшую.»',
        minWords: 22,
        modelAnswer:
          'Overall, the number of birthday posts increased considerably over the period despite a slight decline in 2023. In terms of content categories, fitness accounted for the largest proportion, whereas other content represented the smallest share.',
        alternativeAnswer:
          'Overall, birthday posts rose significantly between 2021 and 2025 despite a minor dip in 2023. Regarding categories, fitness made up the largest share, while other content constituted the smallest.',
        checklist: [
          'Начинается с Overall,',
          'Нет точных цифр и процентов',
          'Использована связка despite + существительное',
          'Отражены оба графика (рост постов + лидер и аутсайдер)',
        ],
        explanation:
          'Так выглядит сильный Overview на максимальный балл по Task Achievement.',
      },
    ],
  },
];
