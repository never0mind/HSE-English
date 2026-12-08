import type { Module } from '../types/curriculum';

export const CURRICULUM_MODULES: Module[] = [
  {
    id: 'module-1-task1',
    title: 'Модуль 1. Writing Task 1 (База)',
    description:
      'Последовательное освоение описания графиков строго по памятке твоего репетитора: от алгоритма и Overview до точной лексики и переноса на новые данные.',
    source: 'tutor_pdf',
    lessons: [
      {
        id: 'm1-l1-overview-tenses',
        moduleId: 'module-1-task1',
        order: 1,
        title: 'Алгоритм, время и Overview',
        subtitle:
          'Что писать в каждом абзаце, какое время выбрать и как не испортить Overview',
        estimatedMinutes: 5,
        source: 'tutor_pdf',
        sourcePages: 'стр. 1–4',
        keyTakeaway:
          'В Overview выносим 2–3 главных тренда или лидера/аутсайдера БЕЗ точных цифр и без личного мнения. Время всегда привязано к датам на графике.',
        exercises: [
          {
            id: 'm1-l1-e1',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 1–2',
            prompt: 'Соедини абзац Writing Task 1 с его главной задачей',
            explanation:
              'Чёткая 4-абзацная структура (Intro → Overview → Body 1 → Body 2) экономит время на экзамене и сразу показывает логику проверяющему.',
            leftHeader: 'Абзац',
            rightHeader: 'Что в нём делаем',
            pairs: [
              {
                id: 'intro',
                left: 'Introduction',
                right: 'Перефразируем задание (что, где, за какой период)',
              },
              {
                id: 'overview',
                left: 'Overview',
                right: 'Даём общую картину: главные тренды и лидеры без цифр',
              },
              {
                id: 'body1',
                left: 'Body 1',
                right: 'Детали и точные цифры по первой логической группе',
              },
              {
                id: 'body2',
                left: 'Body 2',
                right: 'Детали, сравнения и цифры по второй группе',
              },
            ],
          },
          {
            id: 'm1-l1-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 2',
            prompt:
              'На графике показаны продажи онлайн-магазинов с 2015 по 2022 год. Какое время используем в основном описании?',
            chart: {
              kind: 'line',
              title: 'Online Retail Sales (2015–2022)',
              subtitle: 'Billions of USD',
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
              { id: 'c', text: 'Present Perfect (sales have risen steadily)' },
              { id: 'd', text: 'Future Simple (sales will rise steadily)' },
            ],
            correctOptionId: 'b',
            explanation:
              'Период 2015–2022 полностью завершён в прошлом, поэтому для фактов и динамики используем Past Simple. Present Simple остаётся только для вводного глагола (The chart illustrates...).',
          },
          {
            id: 'm1-l1-e3',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 3–4',
            prompt: 'Найди главную ошибку в этом предложении для Overview',
            hint: 'Вспомни правило: что НЕ должно попадать в Overview?',
            segments: [
              'Overall,',
              'both sectors',
              'experienced steady growth,',
              'with marketplaces reaching exactly 68 billion in 2022.',
            ],
            errorIndex: 3,
            correctedSegment:
              'with marketplaces consistently outperforming brand stores.',
            explanation:
              'В Overview не вставляем точные цифры (68 billion) — их место в Body-абзацах. В Overview фиксируем сам факт лидерства или общий тренд.',
          },
          {
            id: 'm1-l1-e4',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 3',
            prompt:
              'Выбери лучший вводный глагол для перефразирования заголовка графика',
            sentenceWithGap:
              'The line graph ___ the changes in online retail sales between 2015 and 2022.',
            inputMode: 'choice',
            options: ['illustrates', 'tells', 'says', 'speaks about'],
            acceptedAnswers: ['illustrates'],
            explanation:
              'Для академического стиля в Introduction используем illustrates / compares / provides data on / shows. Глаголы tell, say, speak about для графиков не подходят.',
          },
          {
            id: 'm1-l1-e5',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 4',
            prompt: 'Собери естественное начало Overview из блоков',
            cue: '«В целом видно, что обе категории выросли за данный период.»',
            chips: [
              'Overall,',
              'it is clear that',
              'both categories',
              'increased',
              'over the period.',
              'in my opinion,',
            ],
            acceptedSentences: [
              'Overall, it is clear that both categories increased over the period.',
            ],
            hint: 'Лишний чип — «in my opinion,»: в Task 1 личное мнение не выражают.',
            explanation:
              'Конструкция «Overall, it is clear that...» — надёжный академический старт для Overview. Фразы вроде «in my opinion» в Task 1 запрещены, так как мы описываем только факты.',
          },
          {
            id: 'm1-l1-e6',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 4',
            prompt: 'Напиши 1–2 предложения для Overview по этому мини-графику',
            taskInstruction:
              'Опиши общую картину (кто лидирует и какой общий тренд) БЕЗ конкретных цифр. Используй Past Simple.',
            minWords: 14,
            chart: {
              kind: 'line',
              title: 'Daily Coffee Consumption (2010–2020)',
              subtitle: 'Cups per person',
              unit: 'cups',
              xLabels: ['2010', '2015', '2020'],
              series: [
                { name: 'Takeaway', color: '#1D4ED8', values: [1.2, 2.1, 3.0] },
                { name: 'Home-brewed', color: '#64748B', values: [2.4, 2.0, 1.8] },
              ],
            },
            modelAnswer:
              'Overall, takeaway coffee consumption increased steadily over the decade, whereas home-brewed coffee declined and lost its leading position.',
            alternativeAnswer:
              'Overall, it is clear that takeaway coffee grew in popularity and overtook home-brewed coffee, which experienced a downward trend.',
            checklist: [
              'Есть маркер Overview (Overall, / In general,)',
              'Нет конкретных цифр (1.2, 3.0 и т.д.)',
              'Использован Past Simple (период 2010–2020 завершён)',
              'Отражены оба тренда: рост takeaway и снижение home-brewed',
            ],
            explanation:
              'Если оба тренда названы без цифр и в правильном времени — Overview уже выполняет свою задачу на высокий балл.',
          },
        ],
      },
      {
        id: 'm1-l2-figure-and-shares',
        moduleId: 'module-1-task1',
        order: 2,
        title: 'Ловушка «figure» и доли/проценты',
        subtitle:
          'Как правильно использовать figure for, не путать percent/percentage и описывать доли',
        estimatedMinutes: 6,
        source: 'tutor_pdf',
        sourcePages: 'стр. 5–9',
        keyTakeaway:
          'После figure всегда ставим предлог FOR (the figure for X). Число идёт с percent (35%), а существительное без числа — percentage / proportion. Для доли идеально работает account for.',
        exercises: [
          {
            id: 'm1-l2-e1',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 5–6',
            prompt: 'Найди частую предложную ошибку со словом figure',
            segments: [
              'In 2020,',
              'the figure of',
              'mobile users',
              'reached 72%.',
            ],
            errorIndex: 1,
            correctedSegment: 'the figure for',
            explanation:
              'В описании графиков почти всегда используется «the figure FOR + категория» (the figure for mobile users), а не «figure of».',
          },
          {
            id: 'm1-l2-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 6–7',
            prompt: 'Какое предложение написано ГРАМОТНО, без «масла масляного»?',
            options: [
              {
                id: 'a',
                text: 'The figure for the percentage of students rose to 40%.',
              },
              {
                id: 'b',
                text: 'The percentage of students rose to 40%.',
              },
              {
                id: 'c',
                text: 'The percent of students rose to 40%.',
              },
              {
                id: 'd',
                text: 'The figure of students percentage rose to 40%.',
              },
            ],
            correctOptionId: 'b',
            explanation:
              'Нельзя совмещать «the figure for» и «the percentage of» — это дублирование. А «percent» используется только после конкретного числа (40 percent), но не как «the percent of».',
          },
          {
            id: 'm1-l2-e3',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8',
            prompt: 'Выбери правильное слово: percent или percentage',
            sentenceWithGap:
              'A large ___ of young respondents preferred short video content.',
            inputMode: 'choice',
            options: ['percentage', 'percent', 'percents', 'figure'],
            acceptedAnswers: ['percentage'],
            explanation:
              'С прилагательными (a large / small / high ...) всегда используется существительное «percentage» (или «proportion»), а не «percent».',
          },
          {
            id: 'm1-l2-e4',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8–9',
            prompt: 'Впиши глагол с предлогом для обозначения доли (тренируем правописание)',
            hint: 'Два слова в Past Simple: «составлять долю» (a... f...)',
            sentenceWithGap:
              'Online marketplaces ___ 45% of total retail spending in 2023.',
            inputMode: 'type',
            placeholder: 'например: accounted for',
            acceptedAnswers: ['accounted for', 'made up', 'constituted'],
            explanation:
              '«account for» (в прошедшем — accounted for) — самое частое и надёжное выражение для долей и процентов. Синонимы: make up (made up), constitute (constituted).',
          },
          {
            id: 'm1-l2-e5',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8–9',
            prompt: 'Собери фразу, описывающую самую большую долю на графике',
            chart: {
              kind: 'bar',
              title: 'Student Time Spent on Exam Prep (2024)',
              subtitle: 'Share of weekly hours (%)',
              unit: '%',
              items: [
                { label: 'Writing', value: 42, highlight: true },
                { label: 'Reading', value: 28 },
                { label: 'Speaking', value: 18 },
                { label: 'Listening', value: 12 },
              ],
            },
            cue: '«На Writing пришлось 42% всего времени подготовки.»',
            chips: [
              'Writing',
              'accounted for',
              '42%',
              'of total',
              'preparation time.',
              'percentage',
            ],
            acceptedSentences: [
              'Writing accounted for 42% of total preparation time.',
            ],
            explanation:
              'Коротко, академично и без лишних слов: [Категория] + accounted for + [X%] + of [целое].',
          },
          {
            id: 'm1-l2-e6',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 9',
            prompt: 'Соотнеси точный процент с естественным словесным эквивалентом',
            explanation:
              'Умение заменять «сухие» проценты дробями (a quarter, just under half, a third) заметно поднимает оценку за Lexical Resource.',
            leftHeader: 'Процент',
            rightHeader: 'Эквивалент',
            pairs: [
              { id: '25', left: '25%', right: 'a quarter' },
              { id: '33', left: '33%', right: 'a third' },
              { id: '48', left: '48%', right: 'just under half' },
              { id: '52', left: '52%', right: 'just over half' },
            ],
          },
          {
            id: 'm1-l2-e7',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8–9',
            prompt: 'Опиши две самые крупные доли на диаграмме выше',
            taskInstruction:
              'Напиши 1–2 предложения про Writing (42%) и Reading (28%). Используй «accounted for» или «the figure for».',
            minWords: 15,
            chart: {
              kind: 'bar',
              title: 'Student Time Spent on Exam Prep (2024)',
              subtitle: 'Share of weekly hours (%)',
              unit: '%',
              items: [
                { label: 'Writing', value: 42, highlight: true },
                { label: 'Reading', value: 28, highlight: true },
                { label: 'Speaking', value: 18 },
                { label: 'Listening', value: 12 },
              ],
            },
            modelAnswer:
              'Writing accounted for the largest share at 42%, while the figure for Reading stood at 28%.',
            alternativeAnswer:
              'The highest proportion of study time was devoted to Writing (42%), followed by Reading, which made up 28%.',
            checklist: [
              'Указаны точные значения (42% и 28%)',
              'Нет ошибки «the figure of» (только «the figure for»)',
              'Использована конструкция доли (accounted for / made up / proportion)',
              'Выдержан Past Simple (данные за 2024 год)',
            ],
            explanation:
              'Комбинация «accounted for» в первой части и «the figure for» во второй убирает повторы и звучит естественно.',
          },
        ],
      },
      {
        id: 'm1-l3-numbers-ranking-verbs',
        moduleId: 'module-1-task1',
        order: 3,
        title: 'Цифры, рейтинги и базовые глаголы',
        subtitle:
          'Как называть стартовые и итоговые значения, лидеров и обгон без повторов «was»',
        estimatedMinutes: 6,
        source: 'tutor_pdf',
        sourcePages: 'стр. 10–12',
        keyTakeaway:
          'Вместо однообразного «was 40%» чередуй stand at, reach, rank first, be followed by и overtake — и всегда следи за предлогом после глагола.',
        exercises: [
          {
            id: 'm1-l3-e1',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10',
            prompt: 'Найди ошибку в предлоге после глагола stand',
            segments: [
              'At the beginning of the period,',
              'unemployment',
              'stood in',
              '6.5%.',
            ],
            errorIndex: 2,
            correctedSegment: 'stood at',
            explanation:
              'Устойчивая связка для фиксации значения в конкретной точке — «stand AT + число» (stood at 6.5%).',
          },
          {
            id: 'm1-l3-e2',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10–11',
            prompt: 'Впиши глагол «находиться на уровне» в Past Simple (правописание)',
            hint: 'Неправильный глагол stand + предлог (2 слова)',
            sentenceWithGap:
              'In 2018, the number of applicants ___ 12,000.',
            inputMode: 'type',
            placeholder: 'например: stood at',
            acceptedAnswers: ['stood at'],
            explanation:
              '«stood at» — отличный способ назвать конкретную цифру без скучного «was».',
          },
          {
            id: 'm1-l3-e3',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 11–12',
            prompt:
              'Какой глагол лучше всего описывает ситуацию, когда линия B поднялась выше линии A и обогнала её?',
            options: [
              { id: 'a', text: 'overtook (overtake)' },
              { id: 'b', text: 'remained (remain)' },
              { id: 'c', text: 'consisted (consist)' },
              { id: 'd', text: 'divided (divide)' },
            ],
            correctOptionId: 'a',
            explanation:
              '«overtake — overtook — overtaken» значит «обогнать, превзойти» (например, Takeaway coffee overtook home-brewed coffee in 2016).',
          },
          {
            id: 'm1-l3-e4',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10–12',
            prompt: 'Соедини английскую конструкцию с её функцией в описании',
            explanation:
              'Эти 4 глагольных клише закрывают большую часть предложений при описании рейтингов и таблиц.',
            leftHeader: 'Конструкция',
            rightHeader: 'Функция',
            pairs: [
              { id: 'rank', left: 'ranked first', right: 'Занять 1-е место в рейтинге' },
              { id: 'follow', left: 'was followed closely by', right: 'Ввести второго участника сразу за лидером' },
              { id: 'outnum', left: 'outnumbered', right: 'Превзойти по количеству людей/объектов' },
              { id: 'reach', left: 'reached a peak of', right: 'Достичь максимальной точки' },
            ],
          },
          {
            id: 'm1-l3-e5',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 11',
            prompt: 'Собери предложение о 1-м и 2-м месте в таблице',
            cue: '«Германия заняла первое место с показателем 54 млн, сразу за ней шла Франция.»',
            chips: [
              'Germany',
              'ranked first',
              'at 54 million,',
              'followed closely by',
              'France.',
              'in 54 million,',
            ],
            acceptedSentences: [
              'Germany ranked first at 54 million, followed closely by France.',
            ],
            explanation:
              'Причастный оборот «, followed closely by ...» позволяет соединить 1-е и 2-е место в одно плавное предложение.',
          },
          {
            id: 'm1-l3-e6',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10–12',
            prompt: 'Сравни лидера и аутсайдера в этой таблице',
            taskInstruction:
              'Напиши 1–2 предложения про Python и Ruby. Используй минимум две конструкции из урока (ranked first / stood at / followed by / outnumbered).',
            minWords: 15,
            chart: {
              kind: 'table',
              title: 'Most Popular Languages Among First-Year Students (2024)',
              headers: ['Language', 'Students (%)'],
              rows: [
                ['Python', '58%'],
                ['JavaScript', '24%'],
                ['C++', '12%'],
                ['Ruby', '6%'],
              ],
            },
            modelAnswer:
              'Python ranked first at 58%, followed by JavaScript at 24%, whereas the figure for Ruby stood at only 6%.',
            alternativeAnswer:
              'Python was by far the most popular choice, standing at 58%, while Ruby ranked last with just 6%.',
            checklist: [
              'Упомянуты точные значения для лидера (58%) и аутсайдера (6%)',
              'Использованы глаголы урока вместо повторения «was»',
              'Предлог после stood/ranked — «at» (или «with»), без «in»',
              'Есть связка противопоставления (whereas / while)',
            ],
            explanation:
              'Такое предложение сразу даёт контраст, точность и разнообразную грамматику — ровно то, что ценится в Task 1.',
          },
        ],
      },
    ],
  },
];
