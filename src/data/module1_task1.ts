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
        subtitle: '4 абзаца, выбор времени, главный обзор без цифр',
        estimatedMinutes: 5,
        source: 'tutor_pdf',
        sourcePages: 'стр. 1–4',
        brief: {
          bullets: [
            {
              formula: 'Intro → Overview → Body 1 → Body 2',
              note: '4 абзаца, без отдельного Conclusion',
            },
            {
              formula: 'The chart illustrates / compares…',
              note: 'Вводный глагол всегда в Present Simple',
            },
            {
              formula: 'Overall, it is clear that…',
              note: 'Старт Overview: главные тренды и лидеры',
            },
            {
              formula: 'Past Simple vs Present Simple',
              note: 'Прошлые годы → Past; типичный день → Present',
            },
          ],
          watchOut:
            'В Overview не пиши точные цифры (42%) и личное мнение (in my opinion).',
        },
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
        title: 'Ловушка «figure» и доли',
        subtitle: 'figure for vs of, percent/percentage, account for',
        estimatedMinutes: 6,
        source: 'tutor_pdf',
        sourcePages: 'стр. 5–9',
        brief: {
          bullets: [
            {
              formula: 'the figure FOR + категория · a figure OF + число',
              note: 'FOR = категория (for Ozon), OF = число (of 35,000)',
            },
            {
              formula: '40 percent / a large percentage',
              note: 'percent только с числом; percentage / proportion — без',
            },
            {
              formula: 'accounted for / made up / represented / constituted',
              note: '4 равноценных глагола для долей и процентов',
            },
            {
              formula: '25% = a quarter · 33% = a third · 48% = just under half',
              note: 'Словесные дроби, чтобы не повторять сухие проценты',
            },
          ],
          watchOut:
            'Не пиши «the figure of Ozon» и не совмещай «the figure for the percentage of».',
        },
        keyTakeaway:
          'Различай предлоги: the figure FOR + категория (the figure for Ozon), но a figure OF + число (a figure of 40,000). Число идёт с percent (35%), а существительное без числа — percentage / proportion. Для доли работают account for, make up, represent, constitute.',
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
            id: 'm1-l2-e1b',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 5–6',
            prompt: 'Какая пара предлогов со словом figure написана правильно?',
            options: [
              {
                id: 'a',
                text: 'the figure of Ozon / a figure for 35,000 visitors',
              },
              {
                id: 'b',
                text: 'the figure for Ozon / a figure of 35,000 visitors',
              },
              {
                id: 'c',
                text: 'the figure for Ozon / a figure for 35,000 visitors',
              },
              {
                id: 'd',
                text: 'the figure of Ozon / a figure of 35,000 visitors',
              },
            ],
            correctOptionId: 'b',
            explanation:
              'С категорией или периодом — «the figure FOR + категория» (the figure for Ozon), а перед конкретным числом — «a figure OF + число» (ended the day with a figure of around 35,000 visitors).',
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
            id: 'm1-l2-e4',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8–9',
            prompt: 'Впиши глагол в Past Simple со значением «составлять долю»',
            hint: 'Подойдёт любой из 4 глаголов памятки (стр. 8–9): a... f..., m... u..., r..., c...',
            sentenceWithGap:
              'Online marketplaces ___ 45% of total retail spending in 2023.',
            inputMode: 'type',
            placeholder: 'Введи глагол в Past Simple...',
            acceptedAnswers: [
              'accounted for',
              'made up',
              'represented',
              'constituted',
            ],
            explanation:
              'В памятке (стр. 8–9) даны 4 равноценных глагола для долей: accounted for, made up, represented, constituted. Чередуй их, чтобы избегать повторов.',
          },
          {
            id: 'm1-l2-e7',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 8–9',
            prompt: 'Опиши две самые крупные доли на этой диаграмме',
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
        title: 'Цифры, рейтинги и глаголы',
        subtitle: 'stand at, rank first, followed by, fewest vs least',
        estimatedMinutes: 6,
        source: 'tutor_pdf',
        sourcePages: 'стр. 10–12',
        brief: {
          bullets: [
            {
              formula: 'stood at + число',
              note: 'Точное значение в точке (вместо «was»)',
            },
            {
              formula: 'ranked first, at X% · by far the largest',
              note: 'Лидер рейтинга и заметный отрыв',
            },
            {
              formula: '…, followed closely by Y',
              note: 'Плавный переход ко 2-му месту',
            },
            {
              formula: 'fewest + исчисл. / least + неисчисл.',
              note: 'the fewest visitors vs spent the least',
            },
          ],
          watchOut:
            'После stand и rank ставим предлог AT (stood at 40%), а не «in» или «on».',
        },
        keyTakeaway:
          'Вместо однообразного «was 40%» чередуй stand at, have a figure of, rank first/second/last, be followed by и тематические глаголы (attract visitors, spend money on) — и помни разницу fewest (исчисл.) vs least (неисчисл.).',
        exercises: [
          {
            id: 'm1-l3-e4',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10–12',
            prompt: 'Соедини английскую конструкцию с её функцией',
            explanation:
              'Эти 4 конструкции со стр. 10–12 закрывают большую часть описаний рейтингов, лидеров и тематических показателей.',
            leftHeader: 'Конструкция',
            rightHeader: 'Функция',
            pairs: [
              { id: 'rank', left: 'ranked first, at 38%', right: 'Назвать 1-е место в рейтинге с цифрой' },
              { id: 'follow', left: 'was followed by', right: 'Показать порядок категорий (следующий за лидером)' },
              { id: 'byfar', left: 'was by far the largest category', right: 'Подчеркнуть лидера с большим отрывом' },
              { id: 'attract', left: 'attracted the most visitors', right: 'Сделать саму компанию подлежащим с тематическим глаголом' },
            ],
          },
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
            id: 'm1-l3-e3',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 11–12',
            prompt:
              'Какое предложение правильно использует «fewest / least» для исчисляемого слова visitors?',
            options: [
              { id: 'a', text: 'Yandex Market attracted the least visitors throughout the day.' },
              { id: 'b', text: 'Yandex Market attracted the fewest visitors throughout the day.' },
              { id: 'c', text: 'Yandex Market attracted less visitors throughout the day.' },
              { id: 'd', text: 'Yandex Market attracted the smallest visitors throughout the day.' },
            ],
            correctOptionId: 'b',
            explanation:
              'Правило со стр. 12: «fewest» используем с исчисляемыми существительными (the fewest visitors), а «least» — с неисчисляемыми или как наречие (spent the least on food).',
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
            id: 'm1-l3-e2',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10',
            prompt: 'Впиши 2 слова в Past Simple со значением «находиться на уровне»',
            hint: 'Неправильный глагол stand в прошедшем времени + предлог',
            sentenceWithGap:
              'In 2018, the number of applicants ___ 12,000.',
            inputMode: 'type',
            placeholder: 'Введи 2 слова на английском...',
            acceptedAnswers: ['stood at'],
            explanation:
              '«stood at» — отличный способ назвать конкретную цифру без скучного «was».',
          },
          {
            id: 'm1-l3-e6',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 10–12',
            prompt: 'Сравни лидера и аутсайдера в этой таблице',
            taskInstruction:
              'Напиши 1–2 предложения про Python и Ruby. Используй минимум две конструкции из урока (ranked first / by far the largest / stood at / followed by / ranked last).',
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
      {
        id: 'm1-l4-trends-prepositions-time',
        moduleId: 'module-1-task1',
        order: 4,
        title: 'Тренды, числа и предлоги',
        subtitle: 'by vs of, приближения, between/from, before + V-ing',
        estimatedMinutes: 7,
        source: 'tutor_pdf',
        sourcePages: 'стр. 13–18',
        brief: {
          bullets: [
            {
              formula: 'increased sharply / a sharp increase',
              note: 'Чередуй «глагол + наречие» и «прил. + существительное»',
            },
            {
              formula: 'глагол + BY · сущ. + OF · итог → TO',
              note: 'increased BY 20k · an increase OF 20k · rose TO 40k',
            },
            {
              formula: 'peaked at X · before + V-ing',
              note: 'Пик и переход без Past Simple (before falling, не before fell)',
            },
            {
              formula: 'just under / nearly · between X AND Y · FOR 3 hours',
              note: 'Приближения и жёсткие пары предлогов времени',
            },
          ],
          watchOut:
            'Ошибки-магниты: «between 2010 to 2020» (нужно AND) и «during two years» (нужно FOR).',
        },
        keyTakeaway:
          'Запомни пары предлогов: increased BY 20,000 (глагол) vs an increase OF 20,000 (существительное); between X AND Y, но from X TO Y; for three years (длительность), а не during three years.',
        exercises: [
          {
            id: 'm1-l4-e1',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 13',
            prompt: 'Соедини характер изменения на графике с точной английской парой',
            explanation:
              'Чередование «глагол + наречие» (increased sharply) и «прилагательное + существительное» (a sharp increase) сразу поднимает оценку за грамматическое разнообразие.',
            leftHeader: 'Что видим на графике',
            rightHeader: 'Конструкция из памятки',
            pairs: [
              { id: 'sharp', left: 'Резкий рост', right: 'increased sharply / a sharp increase' },
              { id: 'steady', left: 'Равномерный рост', right: 'grew steadily / steady growth' },
              { id: 'slight', left: 'Небольшое снижение', right: 'declined slightly / a slight decline' },
              { id: 'level', left: 'Рост и стабилизация', right: 'rose before levelling off' },
            ],
          },
          {
            id: 'm1-l4-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 14',
            prompt:
              'Показатель вырос с 20,000 до 40,000 (то есть НА 20,000). Какая пара предложений написана БЕЗ предложной ошибки?',
            options: [
              {
                id: 'a',
                text: 'The figure increased of 20,000. / There was an increase by 20,000.',
              },
              {
                id: 'b',
                text: 'The figure increased by 20,000. / There was an increase of 20,000.',
              },
              {
                id: 'c',
                text: 'The figure increased to 20,000. / There was an increase at 20,000.',
              },
              {
                id: 'd',
                text: 'The figure increased in 20,000. / There was an increase to 20,000.',
              },
            ],
            correctOptionId: 'b',
            explanation:
              'С глаголом величина изменения идёт через BY (increased by 20,000), а с существительным — через OF (an increase of 20,000). Конечная точка всегда через TO (increased to 40,000).',
          },
          {
            id: 'm1-l4-e3',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 14',
            prompt:
              'Значение на шкале — примерно 38,500 (чуть меньше 40,000). Выбери самое точное приближение',
            sentenceWithGap:
              'By 14:00, the figure for Ozon reached ___ 40,000 visitors.',
            inputMode: 'choice',
            options: ['just under', 'just over', 'well under', 'exactly'],
            acceptedAnswers: ['just under'],
            explanation:
              'Не придумывай точность, которой нет на графике: 38,500 — это «just under 40,000» или «nearly 40,000», а не «exactly».',
          },
          {
            id: 'm1-l4-e4',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 18',
            prompt: 'Найди классическую ошибку в предлогах периода времени',
            segments: [
              'The number of birthday posts',
              'grew significantly',
              'between 2021 to 2025,',
              'reaching almost 50,000.',
            ],
            errorIndex: 2,
            correctedSegment: 'between 2021 and 2025,',
            explanation:
              'Запомни жёсткие пары: «between 2021 AND 2025», но «from 2021 TO 2025». Смешивать их — одна из самых частых ошибок.',
          },
          {
            id: 'm1-l4-e5',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 15, 18',
            prompt: 'Найди ошибку в обозначении длительности состояния',
            segments: [
              'The figure for Ozon',
              'remained relatively stable',
              'during three hours',
              'before rising sharply.',
            ],
            errorIndex: 2,
            correctedSegment: 'for three hours',
            explanation:
              'Длительность (сколько времени держалось состояние) всегда передаётся предлогом FOR (for three hours / for three years), а не during.',
          },
          {
            id: 'm1-l4-e7',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 17',
            prompt: 'Собери плавное предложение с последовательностью событий (before + V-ing)',
            cue: '«Число постов выросло почти до 30,000 в 2022, прежде чем слегка снизиться в следующем году.»',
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
              'После «before» при одном и том же подлежащем ставим герундий (before falling slightly), а вместо повторения года используем «the following year».',
          },
          {
            id: 'm1-l4-e6',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 14',
            prompt: 'Впиши 2 слова в Past Simple со значением «достичь максимума на уровне»',
            hint: 'Глагол peak в прошедшем времени + предлог',
            sentenceWithGap:
              'Visitor numbers ___ 70,000 at 20:00 before falling sharply.',
            inputMode: 'type',
            placeholder: 'Введи 2 слова на английском...',
            acceptedAnswers: ['peaked at'],
            explanation:
              '«peaked at + число» — компактная замена для «reached a peak of + число».',
          },
          {
            id: 'm1-l4-e8',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 13–17',
            prompt: 'Опиши динамику постов о днях рождения с 2021 по 2025 год',
            taskInstruction:
              'Напиши 2 предложения: назови старт (чуть больше 20 тыс. в 2021), лёгкий спад в 2023 и итог к 2025 (почти 50 тыс.). Используй before + V-ing или There was a sharp increase.',
            minWords: 20,
            chart: {
              kind: 'line',
              title: 'Birthday Posts (2021–2025)',
              subtitle: 'Thousands of posts',
              unit: 'k',
              xLabels: ['2021', '2022', '2023', '2024', '2025'],
              series: [
                { name: 'Birthday posts', color: '#1D4ED8', values: [22, 29, 27, 40, 48] },
              ],
            },
            modelAnswer:
              'In 2021, just over 20,000 birthday posts were published, and this figure rose to nearly 30,000 in 2022 before falling slightly the following year. However, there was a sharp increase to 40,000 in 2024, reaching just under 50,000 by 2025.',
            alternativeAnswer:
              'Between 2021 and 2025, the number of birthday posts grew from just over 20,000 to nearly 50,000 despite a slight decline in 2023.',
            checklist: [
              'Использованы приближения (just over / nearly / just under)',
              'Правильные предлоги (from... to... / between... and... / by 2025)',
              'Отражён и рост, и небольшой спад в 2023 году',
              'Нет ошибок вроде «between 2021 to 2025» или «increased of»',
            ],
            explanation:
              'Такое описание объединяет сразу 4 точки графика в 2 связных предложения без монотонного перечисления каждого года.',
          },
        ],
      },
      {
        id: 'm1-l5-comparisons-pp-linkers',
        moduleId: 'module-1-task1',
        order: 5,
        title: 'Сравнения, p.p. и связки',
        subtitle: 'that for, percentage points, compared with, however',
        estimatedMinutes: 7,
        source: 'tutor_pdf',
        sourcePages: 'стр. 19–23',
        brief: {
          bullets: [
            {
              formula: 'higher than THAT for B (мн. ч. — THOSE)',
              note: 'Сравнивай показатель с показателем, не с названием компании',
            },
            {
              formula: '38% − 27% = 11 percentage points',
              note: 'Разница процентов — это p.p., а не «11%»',
            },
            {
              formula: 'twice as MANY (исчисл.) / MUCH (неисчисл.) … as',
              note: 'Кратные сравнения',
            },
            {
              formula: 'Despite / In contrast to + сущ. · whereas + предложение',
              note: 'После compared with и respectively соблюдай порядок цифр',
            },
          ],
          watchOut:
            'Не соединяй два предложения запятой с however — ставь точку (. However,) или точку с запятой (; however,).',
        },
        keyTakeaway:
          'Сравнивай показатель с показателем (that for B, не просто B). Разница между 38% и 27% — это 11 percentage points, а не 11%. Не соединяй два предложения одной запятой с however.',
        exercises: [
          {
            id: 'm1-l5-e5',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 21–23',
            prompt: 'Соедини связку с правильной грамматической конструкцией после неё',
            explanation:
              'Точное управление после связок (существительное vs полное предложение) отличает уверенный академический текст от дословного перевода.',
            leftHeader: 'Связка',
            rightHeader: 'Что ставим после неё',
            pairs: [
              { id: 'despite', left: 'Despite', right: 'Существительное или V-ing (Despite a slight decline...)' },
              { id: 'whereas', left: 'whereas', right: 'Полное предложение (подлежащее + сказуемое)' },
              { id: 'contrast', left: 'In contrast to', right: 'Именная группа (In contrast to the figure for A...)' },
              { id: 'resp', left: 'respectively', right: 'В конце предложения, когда порядок цифр = порядку категорий' },
            ],
          },
          {
            id: 'm1-l5-e1',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 6, 19, 23',
            prompt: 'Найди логическую ошибку в сравнении двух показателей',
            hint: 'Нельзя сравнивать числовой показатель напрямую с названием компании.',
            segments: [
              'At 14:00,',
              'the figure for Ozon',
              'was higher than',
              'Yandex Market.',
            ],
            errorIndex: 3,
            correctedSegment: 'that for Yandex Market.',
            explanation:
              'Сравниваем показатель с показателем: «the figure for Ozon was higher than THAT for Yandex Market» (для множественного числа figures — «those for»).',
          },
          {
            id: 'm1-l5-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 20',
            prompt:
              'Доля фитнеса — 38%, доля постов о животных — 27%. Как правильно назвать разницу (38% − 27% = 11)?',
            options: [
              {
                id: 'a',
                text: 'Fitness was 11% higher than pet-related posts.',
              },
              {
                id: 'b',
                text: 'The proportion of fitness posts was 11 percentage points higher than that of pet-related posts.',
              },
              {
                id: 'c',
                text: 'The percentage of fitness was 11 percents more than pets.',
              },
              {
                id: 'd',
                text: 'Fitness accounted for 11% more than pet posts.',
              },
            ],
            correctOptionId: 'b',
            explanation:
              'Разница между двумя процентами (38% − 27%) называется «11 percentage points», а не «11%» (относительно 27% рост составил бы ~41%).',
          },
          {
            id: 'm1-l5-e3',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 19',
            prompt: 'Выбери правильную формулу кратного сравнения для исчисляемого слова visitors',
            sentenceWithGap:
              'Wildberries attracted twice ___ visitors as Yandex Market at 08:00.',
            inputMode: 'choice',
            options: ['as many', 'as much', 'more', 'as high'],
            acceptedAnswers: ['as many'],
            explanation:
              'С исчисляемыми существительными (visitors, posts, cars) используем «twice as many ... as», с неисчисляемыми (water, money) — «twice as much ... as».',
          },
          {
            id: 'm1-l5-e4',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 22–23',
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
              'Нельзя соединять два самостоятельных предложения одной запятой с however (comma splice). Ставь точку (. However, ...) или точку с запятой (; however, ...).',
          },
          {
            id: 'm1-l5-e7',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 20',
            prompt: 'Собери компактное сравнение с «compared with» без повторов',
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
              '«compared with + цифра + for + категория» — один из самых лаконичных способов дать сразу две цифры и сравнение в одном предложении.',
          },
          {
            id: 'm1-l5-e6',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 20, 23',
            prompt: 'Впиши 1 слово со значением «соответственно» в конце фразы',
            hint: 'Наречие на r..., стоит после запятой в конце фразы',
            sentenceWithGap:
              'Pets and food accounted for 27% and 21%, ___.',
            inputMode: 'type',
            placeholder: 'Введи 1 слово на английском...',
            acceptedAnswers: ['respectively'],
            explanation:
              '«respectively» аккуратно распределяет две цифры по двум категориям в том же порядке. Перед ним обычно ставится запятая.',
          },
          {
            id: 'm1-l5-e8',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 19–23',
            prompt: 'Сравни категории контента с помощью связок и точных сравнений',
            taskInstruction:
              'Напиши 2 предложения по данным 2025 года: сравни Fitness (38%) с Other (14%) через «more than twice» или «compared with», а Pets (27%) и Food (21%) объедини через «respectively».',
            minWords: 20,
            chart: {
              kind: 'pie',
              title: 'Content Categories in 2025 (%)',
              subtitle: 'Share of all posts',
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
              'Использовано «respectively» в правильном порядке категорий и цифр',
              'Нет ошибки «38% − 27% = 11% higher» (если называешь разницу — percentage points)',
              'Нет запятой перед however (если использовал связки контраста)',
            ],
            explanation:
              'Эта пара предложений почти дословно соответствует уровню готового Body 2 из памятки репетитора (стр. 26).',
          },
        ],
      },
      {
        id: 'm1-l6-checklist-full-essays',
        moduleId: 'module-1-task1',
        order: 6,
        title: 'Чек-лист и полные образцы',
        subtitle: 'Online marketplaces, Mixed charts и проверка работы',
        estimatedMinutes: 7,
        source: 'tutor_pdf',
        sourcePages: 'стр. 24–26',
        brief: {
          bullets: [
            {
              formula: 'Типичный день (без года) → Present Simple',
              note: 'climbs, reaches a peak, falls sharply',
            },
            {
              formula: 'Группировка в Body 1 и Body 2',
              note: 'До перелома (Body 1) → пик и спад (Body 2), либо по графикам',
            },
            {
              formula: 'The line graph illustrates…, WHILE the pie chart shows…',
              note: 'Объединяем Mixed charts во вступлении',
            },
            {
              formula: 'As for / Turning to the pie chart,…',
              note: 'Чёткий переход ко второму графику в Body 2',
            },
          ],
          watchOut:
            'Не добавляй отдельный Conclusion в конце и не выдумывай причины, которых нет на графике.',
        },
        keyTakeaway:
          'Перед сдачей проверь 5 критичных вещей: ≥150 слов, есть Overview без цифр, нет лишнего Conclusion, время совпадает с графиком (типичный день = Present Simple!), а данные сгруппированы в 2 логичных Body.',
        exercises: [
          {
            id: 'm1-l6-e1',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 1, 25',
            prompt:
              'На графике — обычный день (08:00–23:00), год не указан. Почему эталонный текст написан в Present Simple?',
            chart: {
              kind: 'line',
              title: 'Online Marketplaces Visitors by Time of Day',
              subtitle: 'Thousands of visitors (typical day)',
              unit: 'k',
              xLabels: ['08:00', '11:00', '14:00', '17:00', '20:00', '23:00'],
              series: [
                { name: 'Wildberries', color: '#B45309', values: [18, 31, 43, 48, 72, 46] },
                { name: 'Ozon', color: '#1D4ED8', values: [15, 27, 37, 41, 67, 35] },
                { name: 'Yandex Market', color: '#059669', values: [9, 18, 31, 34, 49, 29] },
              ],
            },
            options: [
              { id: 'a', text: 'Потому что любой Line graph всегда пишется в Present Simple' },
              {
                id: 'b',
                text: 'Потому что график показывает типичный день без привязки к прошедшему году',
              },
              { id: 'c', text: 'Потому что в тексте нет точных цифр' },
              { id: 'd', text: 'Это просто авторская вольность, время не важно' },
            ],
            correctOptionId: 'b',
            explanation:
              'Правило из стр. 1 и 25: если показан типичный день или общие данные без дат в прошлом — используем Present Simple (climbs, reaches, stands at).',
          },
          {
            id: 'm1-l6-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 2, 25',
            prompt:
              'Как в эталонном Essay 1 логично разделили данные графика на Body 1 и Body 2?',
            chart: {
              kind: 'line',
              title: 'Online Marketplaces Visitors by Time of Day',
              subtitle: 'Thousands of visitors (typical day)',
              unit: 'k',
              xLabels: ['08:00', '11:00', '14:00', '17:00', '20:00', '23:00'],
              series: [
                { name: 'Wildberries', color: '#B45309', values: [18, 31, 43, 48, 72, 46] },
                { name: 'Ozon', color: '#1D4ED8', values: [15, 27, 37, 41, 67, 35] },
                { name: 'Yandex Market', color: '#059669', values: [9, 18, 31, 34, 49, 29] },
              ],
            },
            options: [
              { id: 'a', text: 'Body 1: только Wildberries. Body 2: Ozon и Yandex Market.' },
              {
                id: 'b',
                text: 'Body 1: 08:00–17:00 (старт и плавный рост). Body 2: 17:00–23:00 (резкий рост, пик в 20:00 и спад).',
              },
              { id: 'c', text: 'Body 1: чётные часы. Body 2: нечётные часы.' },
              { id: 'd', text: 'Body 1: все цифры подряд. Body 2: личный вывод, почему Wildberries популярнее.' },
            ],
            correctOptionId: 'b',
            explanation:
              'Деление по двум фазам дня (до 17:00 и 17:00–23:00) позволяет в каждом абзаце естественно сравнивать все три площадки в ключевых точках.',
          },
          {
            id: 'm1-l6-e4',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 22, 26',
            prompt:
              'Выбери фразу-переход, с которой в Essay 2 начинается Body 2 (переход от линейного графика к круговой диаграмме)',
            sentenceWithGap:
              '___ the pie chart, fitness accounted for 38% of all posts.',
            inputMode: 'choice',
            options: ['As for', 'However,', 'Despite', 'Respectively'],
            acceptedAnswers: ['As for'],
            explanation:
              '«As for the pie chart, ...» (или «Turning to the pie chart, ...» / «In terms of content categories, ...») чётко сигнализирует проверяющему о переходе ко второму графику.',
          },
          {
            id: 'm1-l6-e5',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 24',
            prompt: 'Найди пункт, который нарушает чек-лист Writing Task 1',
            segments: [
              'Написал 175 слов,',
              'добавил Overview без цифр,',
              'сгруппировал данные в Body 1 и Body 2,',
              'в конце дописал Conclusion с личным объяснением причин роста.',
            ],
            errorIndex: 3,
            correctedSegment:
              'обошёлся без отдельного Conclusion и без выдуманных причин.',
            explanation:
              'Чек-лист стр. 24: в Task 1 не нужен отдельный Conclusion, повторяющий Overview, и нельзя придумывать причины, которых нет на графике.',
          },
          {
            id: 'm1-l6-e3',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 23, 26',
            prompt:
              'Собери вступление (Introduction) для Mixed charts (линейный график + круговая диаграмма)',
            cue: '«Линейный график показывает изменения числа постов, тогда как круговая диаграмма показывает распределение категорий.»',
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
              'В Mixed charts союз «while» идеально объединяет описание двух графиков в одно плавное вступительное предложение.',
          },
          {
            id: 'm1-l6-e6',
            type: 'open_write',
            source: 'tutor_pdf',
            sourceRef: 'стр. 25',
            prompt:
              'Финальный перенос: напиши короткий Body 2 (17:00–23:00) по графику маркетплейсов',
            taskInstruction:
              'Опиши пик в 20:00 (72k / 67k / 49k) и спад к 23:00 (46k / 35k / 29k) в Present Simple. Используй минимум 2 конструкции (reaches a peak of / followed closely by / falls sharply / respectively).',
            minWords: 30,
            chart: {
              kind: 'line',
              title: 'Online Marketplaces: Evening Peak & Decline (17:00–23:00)',
              subtitle: 'Thousands of visitors (typical day)',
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
              'From 17:00 to 20:00, all three platforms experience sharp growth, with Wildberries peaking at just over 70,000 and Ozon close behind at nearly 70,000. After 20:00, figures drop considerably, ending the day at roughly 45,000, 35,000 and 30,000 for Wildberries, Ozon and Yandex Market, respectively.',
            checklist: [
              'Весь абзац выдержан в Present Simple (типичный день)',
              'Назван пик в 20:00 с приближениями (just over / nearly / around)',
              'Описано резкое снижение после 20:00 и итоговые точки к 23:00',
              'Есть хотя бы одно сравнение (followed closely by / one and a half times / while)',
              'Нет ошибок с предлогами (between... and..., by 23:00, at around, figure for)',
            ],
            explanation:
              'Отлично! Ты освоил структуру и логику обоих полных образцов из памятки. В финальном мини-уроке 1.7 закрепим тонкие грамматические ловушки и глаголы по темам.',
          },
        ],
      },
      {
        id: 'm1-l7-traps-forecasts-topic-verbs',
        moduleId: 'module-1-task1',
        order: 7,
        title: 'Грамматика, прогнозы и темы',
        subtitle: 'number vs amount, expected to, by vs at, doubled/halved',
        estimatedMinutes: 6,
        source: 'tutor_pdf',
        sourcePages: 'стр. 1, 6, 15–16, 20–21',
        brief: {
          bullets: [
            {
              formula: 'the number (ед. ч.) → WAS · numbers (мн. ч.) → WERE',
              note: 'the number of visitors was vs visitor numbers were',
            },
            {
              formula: 'number of (исчисл.) / amount of (неисчисл.)',
              note: 'number of visitors vs amount of money',
            },
            {
              formula: 'is expected to reach … · BY = к точке · AT = в точке',
              note: 'Прогнозы; by the end (результат к) vs at the end (в конце)',
            },
            {
              formula: 'doubled / tripled / halved · opt for / commute / dine out',
              note: 'Кратность изменений и точные тематические глаголы',
            },
          ],
          watchOut:
            'Используй «prefer» только если данные измеряют предпочтения; не пиши «in a five-year time» (правильно: in five years’ time).',
        },
        keyTakeaway:
          'The number of + WAS (ед. ч.), но visitor numbers + WERE (мн. ч.). Исчисляемое — number of, неисчисляемое — amount of. Используй prefer только если график реально измеряет предпочтения, а для прогнозов — is expected to reach.',
        exercises: [
          {
            id: 'm1-l7-e6',
            type: 'matching',
            source: 'tutor_pdf',
            sourceRef: 'стр. 21',
            prompt: 'Подбери точный глагол к теме графика',
            explanation:
              'Точные глаголы по теме делают текст естественным. Важная оговорка со стр. 21: используй «prefer» только если график реально показывает предпочтения, а не просто факт действия.',
            leftHeader: 'Тема графика',
            rightHeader: 'Глаголы из памятки',
            pairs: [
              { id: 'choice', left: 'Выбор / опрос', right: 'opt for, select, choose' },
              { id: 'transport', left: 'Транспорт', right: 'commute, travel by, drive' },
              { id: 'edu', left: 'Образование', right: 'enrol in, graduate from, study' },
              { id: 'rest', left: 'Рестораны', right: 'dine out, eat out' },
            ],
          },
          {
            id: 'm1-l7-e2',
            type: 'multiple_choice',
            source: 'tutor_pdf',
            sourceRef: 'стр. 6–7',
            prompt:
              'В какой паре правильно выбраны «the number of» (исчисляемое) и «the amount of» (неисчисляемое)?',
            options: [
              { id: 'a', text: 'the amount of visitors / the number of money' },
              { id: 'b', text: 'the number of visitors / the amount of money' },
              { id: 'c', text: 'the amount of visitors / the amount of money' },
              { id: 'd', text: 'the number of visitors / the number of money' },
            ],
            correctOptionId: 'b',
            explanation:
              'Посетителей можно посчитать поштучно → «the number of visitors». Деньги и воду не считаем поштучно → «the amount of money / water».',
          },
          {
            id: 'm1-l7-e1',
            type: 'error_spotter',
            source: 'tutor_pdf',
            sourceRef: 'стр. 6',
            prompt: 'Найди ошибку в согласовании подлежащего и сказуемого',
            hint: 'Подлежащее здесь — «the number» (единственное число), а не «visitors».',
            segments: [
              'In 2023,',
              'the number of visitors',
              'were',
              'higher than in 2022.',
            ],
            errorIndex: 2,
            correctedSegment: 'was',
            explanation:
              'Запомни пару со стр. 6: «the number of visitors WAS» (главное слово number — ед. ч.), но «visitor numbers WERE» (главное слово numbers — мн. ч.).',
          },
          {
            id: 'm1-l7-e4',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 16, 18',
            prompt:
              'Выбери правильный предлог для выражения «к концу периода показатель достиг 50,000»',
            sentenceWithGap:
              '___ the end of the period, the number of posts had reached 50,000.',
            inputMode: 'choice',
            options: ['By', 'In', 'To', 'On'],
            acceptedAnswers: ['By'],
            explanation:
              '«By the end of the period» = «к концу периода» (результат к точке). «At the end of the period» = «в конце периода» (состояние: stood at). «In the end of» и «to the end of» — ошибки.',
          },
          {
            id: 'm1-l7-e3',
            type: 'chip_builder',
            source: 'tutor_pdf',
            sourceRef: 'стр. 1, 15',
            prompt: 'Собери фразу для прогноза на будущее',
            cue: '«Ожидается, что показатель достигнет 50,000 к 2030 году.»',
            chips: [
              'The figure',
              'is expected to reach',
              '50,000',
              'by 2030.',
              'in a five-year time.',
            ],
            acceptedSentences: [
              'The figure is expected to reach 50,000 by 2030.',
            ],
            explanation:
              'Для прогнозов используем «is expected to reach ... by 2030». И помни ловушку со стр. 15: нельзя писать «in a five-year time» — правильно «in five years’ time» или «over a five-year period».',
          },
          {
            id: 'm1-l7-e5',
            type: 'gap_fill',
            source: 'tutor_pdf',
            sourceRef: 'стр. 20',
            prompt: 'Впиши 1 глагол в Past Simple со значением «сократились вдвое»',
            hint: 'От слова half (начинается на h..., заканчивается на -ed)',
            sentenceWithGap:
              'Car sales ___ in 2024, dropping from 40,000 to 20,000.',
            inputMode: 'type',
            placeholder: 'Введи 1 слово в Past Simple...',
            acceptedAnswers: ['halved'],
            explanation:
              'Компактная тройка глаголов со стр. 20: «doubled» (удвоилось), «tripled» (утроилось), «halved» (сократилось вдвое).',
          },
        ],
      },
    ],
  },
];

