import type { Lesson } from '../types/curriculum';

export const M1_PART3_LESSONS: Lesson[] = [
  {
    id: 'm1-l7-grouping-trends-numbers',
    moduleId: 'module-1-task1',
    order: 7,
    stageGroup: {
      number: 3,
      title: 'Динамика и время',
      description:
        'Запускаем график в движение: учимся описывать рост, спады, пики, предлоги разницы и точные временные отрезки.',
    },
    title: 'Группировка, тренды и предлоги чисел',
    subtitle: 'Кривая динамики, 3 модели предложений, шкала силы и предлоги by/of/to',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'стр. 13-14',
    theory: {
      summary:
        'Когда на графике появляются годы, твоя задача - не просто назвать цифры, а рассказать историю движения: где линия резко рванула вверх, где вышла на плато, где рухнула и на сколько именно изменилась. В этом уроке ты соберёшь полный словарь трендов из всех материалов курса, 3 грамматические модели и безошибочную систему предлогов (by, of, to, in, at).',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 3 из 4: Динамика и время',
          whereInEssay:
            'Сердце Body Paragraph 1 и Body Paragraph 2 для любых линейных графиков и динамических таблиц.',
          prevLink:
            'В Уроках 4-6 ты научился называть показатели (figure), проценты и рейтинги в статичной точке. Теперь эти показатели начинают двигаться во времени.',
          currentGoal:
            'Научиться группировать линии в 2 логичных абзаца, менять 3 грамматические модели динамики, точно подбирать силу наречия/прилагательного и не путать предлоги by, of, in, to, at.',
          nextLink:
            'В Уроке 8 ты привяжешь все эти изменения к точным датам, длительности и связкам последовательности.',
        },
        {
          type: 'table',
          title: 'Как разбить данные на Body 1 и Body 2 (правила группировки)',
          intro:
            'Перед тем как описывать тренды, реши, что пойдёт в Body 1, а что в Body 2. Логичная группировка сразу поднимает балл за Coherence & Cohesion.',
          headers: ['Тип графика', 'Принцип деления на 2 абзаца', 'Пример'],
          rows: [
            [
              'Line graph (динамика)',
              'Либо по половинам периода (до перелома / после), либо по группам трендов (кто рос / кто падал)',
              'Body 1: 08:00-17:00, Body 2: вечерний пик 17:00-23:00.',
            ],
            [
              'Pie chart / Bar chart',
              'Крупные лидеры в Body 1, мелкие категории и аутсайдеры в Body 2',
              'Body 1: топ-2 жанра (70% рынка), Body 2: три мелких жанра.',
            ],
            [
              'Mixed charts (два графика)',
              'Body 1 целиком про первый график, Body 2 целиком про второй',
              'Body 1: линейный график постов, Body 2: круговая диаграмма тем.',
            ],
            [
              'Process / Maps',
              'Первая половина этапов (или «как было») в Body 1, вторая половина (или «как стало») в Body 2',
              'Body 1: сбор и сортировка пластика, Body 2: переработка в гранулы.',
            ],
          ],
        },
        {
          type: 'visual',
          kind: 'trend_curve',
          title: 'Анатомия кривой динамики: какое слово подходит каждой точке',
          caption:
            'На экзамене не нужно писать одно слово «increased» пять раз подряд. Смотри на угол наклона линии и выбирай точный глагол: спокойный рост (climb steadily), рывок (surge / soar), ровная полка (level off / plateau) или обвал (plunge / plummet).',
        },
        {
          type: 'decision',
          title: '3 грамматические модели для одного и того же тренда',
          intro:
            'Чтобы получить высокий балл за Grammatical Range, чередуй три разные структуры предложения для описания движения.',
          cases: [
            {
              condition: 'Модель 1: Подлежащее + глагол + наречие',
              choice: 'Sales increased sharply / declined steadily',
              why: 'Самая прямая и естественная модель. Наречие (с окончанием -ly) стоит сразу после глагола.',
              exampleEn: 'The percentage of city residents in Malaysia rose significantly between 1970 and 2020.',
              exampleRu: 'Доля горожан в Малайзии значительно выросла с 1970 по 2020 год.',
            },
            {
              condition: 'Модель 2: There was + a/an + прилагательное + существительное + in',
              choice: 'There was a sharp increase in sales / a slight decline in',
              why: 'Разбивает монотонный ритм и красиво вводит тему после предлога in. Наречие превращается в прилагательное (например, sharply становится sharp).',
              exampleEn: 'There was a sharp rise in the proportion of adult fiction books in 2012.',
              exampleRu: 'В 2012 году наблюдался резкий рост доли взрослой художественной литературы.',
            },
            {
              condition: 'Модель 3: Показатель / период + experienced / showed / saw + a + прил. + сущ.',
              choice: 'experienced a dramatic fall / showed steady growth / saw a slight dip',
              why: 'Элегантная конструкция уровня C1: можно сделать подлежащим саму категорию, страну или даже отрезок времени (The next decade saw...).',
              exampleEn: 'Asia experienced a slight decrease, while the rest of the world showed steady growth.',
              exampleRu: 'В Азии наблюдалось небольшое снижение, тогда как остальной мир показал устойчивый рост.',
            },
          ],
        },
        {
          type: 'visual',
          kind: 'intensity_scale',
          title: 'Шкала силы изменения: не называй рост на 2% словом «dramatically»',
          caption:
            'Выбор прилагательного и наречия должен честно соответствовать графику: для маленького шага бери marginally или slightly, для сильного скачка - sharply или dramatically.',
        },
        {
          type: 'table',
          title: 'Полный словарь трендов (из памятки и Lesson 2 Vocabulary)',
          headers: ['Направление', 'Глаголы (Past)', 'Существительные', 'Особые сильные формы'],
          rows: [
            [
              'Рост',
              'rose, increased, grew, climbed',
              'a rise, an increase, a growth, a climb, an upward trend',
              'surged, soared, leapt, doubled (x2), tripled (x3)',
            ],
            [
              'Падение',
              'fell, decreased, declined, dropped, dipped',
              'a fall, a decrease, a decline, a drop, a dip, a downward trend',
              'plunged, plummeted, halved (упало вдвое)',
            ],
            [
              'Колебания',
              'fluctuated, varied, showed fluctuations',
              'a fluctuation, a variation, volatility',
              'fluctuated wildly / moderately',
            ],
            [
              'Стабильность',
              'remained stable/unchanged, stayed constant, levelled off, flattened out',
              'stability, a period of steadiness, a plateau',
              'rose before levelling off (вырос, а затем выровнялся)',
            ],
            [
              'Максимум / минимум',
              'peaked at, reached a peak of, hit a high of / hit a low of, bottomed at',
              'a peak, the highest point / the lowest point, the bottom',
              'reached its highest level of the period',
            ],
          ],
          footnote:
            'Важно: сильные глаголы surge, soar, plunge, plummet уже означают «очень резко», поэтому к ним не добавляют слово sharply или dramatically.',
        },
        {
          type: 'visual',
          kind: 'preposition_scale',
          title: 'Числовая шкала предлогов: from...to, by, of, at',
          caption:
            'На этом рисунке собрана вся логика предлогов чисел в Task 1. Запомни визуально: старт и финиш это from...to, длина цветного отрезка разницы это by (после глагола) или of (после существительного), а неподвижная точка это at.',
        },
        {
          type: 'compare_grid',
          title: 'Три пары предлогов, на которых чаще всего ловят на экзамене',
          pairs: [
            {
              heading: 'increased BY vs an increase OF (размер разницы)',
              leftLabel: 'Глагол + BY + разница',
              leftRule: 'После глагола (rose, fell, grew, dropped) шаг изменения всегда вводится предлогом by.',
              leftExampleEn: 'The figure increased by 30%, from 20% to 50%.',
              leftExampleRu: 'Показатель вырос на 30%, с 20% до 50%.',
              rightLabel: 'Существительное + OF + разница',
              rightRule: 'После существительного (a rise, a drop, an increase, a fall) тот же шаг вводится предлогом of.',
              rightExampleEn: 'There was an increase of 30% over the decade.',
              rightExampleRu: 'За десятилетие произошёл рост на 30%.',
              takeaway: 'После глагола всегда BY, после существительного всегда OF. Никогда не меняй их местами.',
            },
            {
              heading: 'an increase OF (на сколько) vs an increase IN (рост чего)',
              leftLabel: 'an increase OF + число',
              leftRule: 'Отвечает на вопрос «на сколько именно изменилось значение».',
              leftExampleEn: 'The data showed a drop of 15 percentage points.',
              leftExampleRu: 'Данные показали падение на 15 процентных пунктов.',
              rightLabel: 'an increase IN + тема/объект',
              rightRule: 'Отвечает на вопрос «что именно выросло или упало».',
              rightExampleEn: 'The data showed a sharp drop in house prices.',
              rightExampleRu: 'Данные показали резкое падение цен на жильё.',
              takeaway: 'Можно даже объединить оба в одной фразе: «an increase of 15% in house prices».',
            },
            {
              heading: 'rose TO (до какой отметки) vs rose BY (на сколько)',
              leftLabel: 'rose TO + итоговая точка',
              leftRule: 'Показывает конечную цифру на оси Y, куда пришла линия.',
              leftExampleEn: 'Sales rose to 50% in 2010.',
              leftExampleRu: 'Продажи выросли до 50% в 2010 году.',
              rightLabel: 'rose BY + величина прибавки',
              rightRule: 'Показывает разницу между старым и новым значением.',
              rightExampleEn: 'Sales rose by 30% in 2010.',
              rightExampleRu: 'Продажи выросли на 30% в 2010 году.',
              takeaway: 'TO = «до скольких дошло», BY = «на сколько прибавилось».',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого абзаца динамики (мировое производство, 1880 и 1920 годы)',
          intro:
            'Исходная точка в 1840 году была такой: Азия 50%, Европа 40%, остальной мир 10%. Посмотри, как автор описывает переход к 1880 и 1920 годам.',
          chart: {
            kind: 'bar',
            title: 'World manufacturing production in 1880 and 1920 (%)',
            subtitle: 'Share of global output (in 1840: Asia 50%, Europe 40%, Rest 10%)',
            unit: '%',
            items: [
              { label: 'Europe (1880)', value: 45 },
              { label: 'Europe (1920)', value: 50, highlight: true },
              { label: 'Asia (1880)', value: 30 },
              { label: 'Asia (1920)', value: 20 },
              { label: 'Rest of world (1880)', value: 25 },
              { label: 'Rest of world (1920)', value: 30 },
            ],
          },
          segments: [
            {
              en: 'By 1880, Asia had fallen significantly to exactly 30%,',
              tag: 'Глагол + наречие + to',
              note: 'Модель 1 (fallen significantly) с точным предлогом конечной точки to и маркером точности exactly.',
              color: 'blue',
            },
            {
              en: 'while Europe and the rest of the world increased to 45% and 25%, respectively.',
              tag: 'Группировка + respectively',
              note: 'Две растущие категории объединили в одну часть предложения через слово respectively («соответственно»).',
              color: 'emerald',
            },
            {
              en: 'Over the next 40 years, Europe peaked at 50%,',
              tag: 'Пик через peaked at',
              note: 'Компактная и точная замена длинному «reached the highest number of 50%».',
              color: 'indigo',
            },
            {
              en: 'with the rest of the world showing a modest rise of 5 percentage points.',
              tag: 'Существительное + of',
              note: 'Сменили конструкцию на существительное (a modest rise) и поставили правильный предлог разницы of.',
              color: 'amber',
            },
          ],
          fullRu:
            'К 1880 году доля Азии значительно снизилась ровно до 30%, тогда как показатели Европы и остального мира выросли примерно до 45% и 25% соответственно. В течение следующих 40 лет Европа достигла пика в 50%, а остальной мир показал умеренный рост на 5 процентных пунктов.',
        },
        {
          type: 'traps',
          title: '6 частых ошибок в трендах и предлогах чисел',
          items: [
            {
              wrong: 'The figure increased of 20%, and there was an increase by 20%.',
              right: 'The figure increased by 20%, and there was an increase of 20%.',
              why: 'Самая частая путаница в Task 1: перепутали предлоги у глагола и существительного.',
              checkTip: 'Глагол + BY, существительное + OF.',
            },
            {
              wrong: 'Sales plummeted dramatically / surged sharply.',
              right: 'Sales plummeted. / Sales surged. (или: Sales fell dramatically / rose sharply.)',
              why: 'Глаголы plummet, plunge, surge, soar уже несут в себе смысл «резко». Добавлять к ним sharply/dramatically - лишнее дублирование.',
              checkTip: 'Наречия sharply / dramatically ставь только к нейтральным глаголам (rise, fall, increase, decrease, drop).',
            },
            {
              wrong: 'The number of users peaked to 62,000 at 21:00.',
              right: 'The number of users peaked at 62,000 at 21:00. (или: reached a peak of 62,000.)',
              why: 'После глагола peak всегда идёт предлог AT (как точка максимума), а после существительного a peak - предлог OF.',
              checkTip: 'peaked AT 62,000, но reached a peak OF 62,000.',
            },
            {
              wrong: 'There was a sharp increase of car sales in 2022.',
              right: 'There was a sharp increase in car sales in 2022.',
              why: 'Перед названием самой темы/категории (car sales) нужен предлог IN, а предлог OF ставится перед числом.',
              checkTip: 'Рост ЧЕГО - это increase IN. Рост НА СКОЛЬКО - это increase OF.',
            },
            {
              wrong: 'Sales felt from 50% to 30% in 1995.',
              right: 'Sales fell from 50% to 30% in 1995.',
              why: 'Частая опечатка на экзамене: felt - прошедшее от feel (чувствовать), а от fall (падать) - fell.',
              checkTip: 'fall - fell - fallen (падать); rise - rose - risen (расти).',
            },
            {
              wrong: 'The figure grew up from 10% to 35%.',
              right: 'The figure grew from 10% to 35%.',
              why: '«Grow up» означает «взрослеть» (про детей), а про цифры и графики используется просто grow (без up).',
              checkTip: 'Цифры просто grow / increase / rise - без лишнего слова up.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Чередуй 3 модели описания динамики (глагол+наречие, There was + прил.+сущ., experienced + прил.+сущ.), честно подбирай силу слова и строго различай by / of / in / to / at.',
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
      {
        id: 'm1-l7-e15',
        stage: 2,
        type: 'multiple_choice',
        source: 'sorokina_course',
        sourceRef: 'Lesson 2, стр. 2-3 и 16',
        prompt: 'Выбери грамматически и стилистически верное предложение про резкий рост и предлоги',
        options: [
          { id: 'a', text: 'There was an increase of 15% in house prices, while oil sales surged.' },
          { id: 'b', text: 'There was an increase by 15% of house prices, while oil sales surged sharply.' },
          { id: 'c', text: 'There was an increase in 15% of house prices, while oil sales felt.' },
          { id: 'd', text: 'House prices grew up of 15%, while oil sales plummeted dramatically.' },
        ],
        correctOptionId: 'a',
        explanation:
          'После существительного increase перед числом ставится OF (an increase of 15%), перед темой - IN (in house prices), а сильный глагол surged уже означает «резко вырос» и не требует слова sharply.',
      },
    ],
  },
  {
    id: 'm1-l8-time-expressions',
    moduleId: 'module-1-task1',
    order: 8,
    stageGroup: {
      number: 3,
      title: 'Динамика и время',
      description:
        'Запускаем график в движение: учимся описывать рост, спады, пики, предлоги разницы и точные временные отрезки.',
    },
    title: 'Все выражения времени и хронология',
    subtitle: 'Предлоги длительности, части периода и связки вместо «and then»',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'стр. 15-18',
    theory: {
      summary:
        'В динамическом графике время - это рельсы, по которым едет твой рассказ. Если везде писать только «In 2000... and then in 2005... and then in 2010...», текст звучит как список дат из учебника истории, а не как связный анализ. Этот урок даёт всю систему временных предлогов и плавных переходов, чтобы твоя хронология звучала естественно и без единого штрафа.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 3 из 4: Динамика и время',
          whereInEssay:
            'Используется в каждом предложении Body 1 и Body 2 на линейных графиках, картах и таблицах с несколькими годами.',
          prevLink:
            'В Уроке 7 ты выучил, КАК меняются цифры (глаголы, сила, предлоги разницы). Теперь мы учимся точно и красиво говорить, КОГДА и ЗА КАКОЙ СРОК это происходило.',
          currentGoal:
            'Чётко различать over / throughout / during / for, пару at the end vs by the end, пару between...and vs from...to, и заменить сухое «and then» на связки after which, the following year, thereafter, before + V-ing.',
          nextLink:
            'В Уроке 9 ты соединишь разные категории между собой сравнениями и контрастными связками, завершив подготовку к сборке полных работ.',
        },
        {
          type: 'visual',
          kind: 'timeline_map',
          title: 'Карта временной линии: что сказать на каждом участке графика',
          caption:
            'Двигайся по графику слева направо, меняя выражения времени для старта, середины, рубежа и остатка периода.',
        },
        {
          type: 'decision',
          title: 'Развилка: какой предлог длительности выбрать (over, throughout, during, for)',
          intro:
            'На русский все четыре слова часто переводятся как «в течение / за», но в английском у каждого своя строгая роль.',
          cases: [
            {
              condition: 'Показываешь изменение, которое накопилось за отрезок',
              choice: 'Используй OVER + период',
              why: 'Over подчёркивает итоговый результат движения за 5, 10 или 50 лет.',
              exampleEn: 'Over the following 50 years, the figures for Malaysia experienced considerable growth.',
              exampleRu: 'В течение следующих 50 лет показатели Малайзии показали значительный рост.',
            },
            {
              condition: 'Что-то держалось от самого начала до самого конца без перерывов',
              choice: 'Используй THROUGHOUT + the period / the day / the decade',
              why: 'Throughout буквально означает «на всём протяжении, от старта до финиша».',
              exampleEn: 'Wildberries remained the leading platform throughout the day.',
              exampleRu: 'Wildberries оставался лидирующей платформой на протяжении всего дня.',
            },
            {
              condition: 'Указываешь, сколько именно длилось состояние (есть число часов/лет)',
              choice: 'Используй FOR + число единиц времени',
              why: 'Перед конкретным количеством часов, месяцев или лет (for three hours, for five years) ставится только for, но никогда не during.',
              exampleEn: 'The figure for Ozon remained stable for three hours before rising again.',
              exampleRu: 'Показатель Ozon оставался стабильным в течение трёх часов, прежде чем снова вырасти.',
            },
            {
              condition: 'Называешь событие внутри названного этапа (без цифры длительности)',
              choice: 'Используй DURING + существительное (during the first decade, during the final year)',
              why: 'During требует существительное-этап (the first half, the 1990s, the period), а не число лет.',
              exampleEn: 'During the first half of the period, prices stayed fairly constant.',
              exampleRu: 'В первой половине периода цены оставались довольно постоянными.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Связки хронологии: чем заменить однообразное «and then»',
          headers: ['Английская связка', 'Перевод', 'Как работает в предложении'],
          rows: [
            ['the following year / in the following five years', 'в следующем году / в следующие 5 лет', 'Убирает повтор точного года, если прошлый год уже назван.'],
            ['from 2023 onwards', 'начиная с 2023 года и далее', 'Отлично показывает точку перелома, после которой тренд не менялся.'],
            ['after which + подлежащее + глагол', 'после чего...', 'Склеивает два этапа в одно сложное предложение (плюс к грамматике!).'],
            ['before + V-ing (before falling / before levelling off)', 'прежде чем упасть / выровняться', 'Работает, когда у обоих действий одно и то же подлежащее.'],
            ['thereafter / for the rest of the period', 'после этого / до конца периода', 'Закрывает «хвост» графика без перечисления оставшихся лет.'],
            ['meanwhile / in the meantime', 'тем временем / в то же время', 'Переводит фокус на вторую линию в тот же самый отрезок времени.'],
            ['in early / mid- / late 2025', 'в начале / середине / конце 2025 года', 'Всегда с предлогом IN (не at early 2025!).'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Три пары времени, которые путают чаще всего',
          pairs: [
            {
              heading: 'between ... AND ... vs from ... TO ...',
              leftLabel: 'between 2010 AND 2020',
              leftRule: 'Слово between всегда идёт только в паре с and.',
              leftExampleEn: 'House prices dropped between 1981 and 1984.',
              leftExampleRu: 'Цены на жильё падали между 1981 и 1984 годами.',
              rightLabel: 'from 2010 TO 2020 (или until 2020)',
              rightRule: 'Слово from всегда идёт в паре с to или until.',
              rightExampleEn: 'Oil prices fell from February 2014 to May 2015.',
              rightExampleRu: 'Цены на нефть падали с февраля 2014 по май 2015 года.',
              takeaway: 'Никогда не скрещивай пары: «between 2010 to 2020» - грубая грамматическая ошибка.',
            },
            {
              heading: 'at the end of vs by the end of',
              leftLabel: 'AT the end of the period (точка)',
              leftRule: 'Фиксирует значение именно в финальной точке (обычно с stood at / was).',
              leftExampleEn: 'At the end of the period, adult fiction stood at 45%.',
              leftExampleRu: 'В конце периода доля взрослой прозы составляла 45%.',
              rightLabel: 'BY the end of the period (итог к моменту)',
              rightRule: 'Показывает накопленный результат к финишу (часто с Past Perfect had reached / Future will have reached).',
              rightExampleEn: 'By the end of the period, Malaysia had reached over 75%.',
              rightExampleRu: 'К концу периода Малайзия достигла более 75%.',
              takeaway: 'AT = «в самом конце было», BY = «к концу уже успело дойти до».',
            },
            {
              heading: 'in five years\' time vs over a five-year period',
              leftLabel: 'in five years\' time (через 5 лет)',
              leftRule: 'Апостроф после s обязателен! Показывает точку в будущем через 5 лет.',
              leftExampleEn: 'Output is expected to double in five years\' time.',
              leftExampleRu: 'Ожидается, что выпуск удвоится через пять лет.',
              rightLabel: 'over a five-year period (за пятилетний период)',
              rightRule: 'В составном прилагательном «five-year» окончания -s нет.',
              rightExampleEn: 'Output doubled over a five-year period.',
              rightExampleRu: 'Выпуск удвоился за пятилетний период.',
              takeaway: 'Из памятки стр. 15: нельзя писать «in a five-year time» - только «in five years\' time» или «over a five-year period».',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор хронологического абзаца (уровень урбанизации из Graphs.pdf)',
          segments: [
            {
              en: 'In 1970, the Philippines and Malaysia had almost equal proportions of city residents, at about 30%.',
              tag: 'Точка старта (In + год)',
              note: 'Зафиксировали стартовый год и сразу объединили две страны с одинаковым значением.',
              color: 'blue',
            },
            {
              en: 'Over the following 50 years, the figure for Malaysia grew steadily,',
              tag: 'Отрезок без повтора дат (Over the following...)',
              note: 'Вместо повтора «from 1970 to 2020» взяли «Over the following 50 years».',
              color: 'emerald',
            },
            {
              en: 'and by 2020, it had reached more than 75%.',
              tag: 'Рубеж (by 2020 + Past Perfect)',
              note: 'Связка «by + год» в паре с Past Perfect (had reached) сразу добавляет баллы за грамматический диапазон.',
              color: 'indigo',
            },
            {
              en: 'Meanwhile, the Philippines fluctuated until 2010 before climbing slightly to nearly 50%.',
              tag: 'Параллельная линия (Meanwhile + until + before V-ing)',
              note: 'Переключились на вторую страну через Meanwhile и склеили два этапа оборотом before climbing.',
              color: 'amber',
            },
          ],
          fullRu:
            'В 1970 году на Филиппинах и в Малайзии доли горожан были почти равными, около 30%. В течение следующих 50 лет показатель Малайзии устойчиво рос, и к 2020 году достиг более 75%. Тем временем показатель Филиппин колебался до 2010 года, прежде чем слегка подняться почти до 50%.',
        },
        {
          type: 'traps',
          title: '6 частых ошибок в выражениях времени (стр. 15-18 памятки)',
          items: [
            {
              wrong: 'Sales rose between 2021 to 2025.',
              right: 'Sales rose between 2021 and 2025. (или: from 2021 to 2025.)',
              why: 'Предлог between никогда не сочетается с to.',
              checkTip: 'Проверяй связку: between ... AND / from ... TO.',
            },
            {
              wrong: 'The figure remained unchanged during three years.',
              right: 'The figure remained unchanged for three years.',
              why: 'Перед числом лет, месяцев или часов («3 года», «5 часов») всегда используется FOR, а не during.',
              checkTip: 'Видишь цифру длительности (3 years, 2 hours) - ставь FOR.',
            },
            {
              wrong: 'In the end of the period, consumption reached 40%.',
              right: 'At the end of the period (или: By the end of the period), consumption reached 40%.',
              why: '«In the end» означает «в конце концов» (итог истории без предлога of). С «of the period» работает только AT или BY.',
              checkTip: 'Если дальше идёт «of the period / of the year» - ставь AT или BY, никогда IN.',
            },
            {
              wrong: 'The trend continued through all the period.',
              right: 'The trend continued throughout the period.',
              why: 'В английском нет выражения «through all the period» - это дословная калька с русского «через весь период».',
              checkTip: '«На всём протяжении периода» всегда переводится одним словом: throughout the period.',
            },
            {
              wrong: 'Output is forecast to double in a five-year time.',
              right: 'Output is forecast to double in five years\' time.',
              why: 'Слово time здесь неисчисляемое (артикль a не нужен), а years стоит во множественном числе с апострофом.',
              checkTip: 'Заучи точную формулу: in five years\' time (или замени на «over the next five years»).',
            },
            {
              wrong: 'The number of posts peaked in 2022, before it falling in 2023.',
              right: 'The number of posts peaked in 2022 before falling in 2023.',
              why: 'После before нельзя одновременно писать и местоимение it, и герундий falling. Либо «before falling», либо «before it fell».',
              checkTip: 'Если подлежащее то же самое - просто «before + V-ing» (before falling, before levelling off).',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Точные предлоги времени (over / throughout / for / during / by / at / between… and… / from… to…) и связки after which, before + V-ing, thereafter делают хронологию живой и убирают самые обидные штрафы.',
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
