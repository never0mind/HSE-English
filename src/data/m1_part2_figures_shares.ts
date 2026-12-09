import type { Lesson } from '../types/curriculum';

export const M1_PART2_LESSONS: Lesson[] = [
  {
    id: 'm1-l4-figure-substitutes',
    moduleId: 'module-1-task1',
    order: 4,
    title: '«Figure» и названия показателей',
    subtitle: '7 конструкций figure, 10 ошибок и 10 замен',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'стр. 5-7',
    theory: {
      summary:
        'Думай о слове figure как о «цифре на табло». Компания Ozon не может сама «вырасти до 40 тысяч», растёт именно число на табло для Ozon (the figure for Ozon). Сначала в абзаце назови, что именно измеряется (посетители, продажи, литры воды), а дальше смело используй figure, this figure и the corresponding figure for, чтобы не повторять одно и то же длинное название.',
      items: [
        {
          phrase: 'the figure for + категория / период',
          meaning: '«Показатель для кого-то или за какой-то год». С категорией всегда идёт предлог for.',
          exampleEn: 'The figure for Ozon stood at around 15,000 at 08:00.',
          exampleRu: 'Показатель Ozon в 08:00 составлял около 15 тысяч.',
        },
        {
          phrase: 'a figure of + число',
          meaning: '«Значение, равное такому-то числу». Перед самой цифрой предлог меняется на of.',
          exampleEn: 'The city ended the year with a figure of around 42,000 tourists.',
          exampleRu: 'Город завершил год с показателем около 42 тысяч туристов.',
        },
        {
          phrase: 'the corresponding figure for',
          meaning: '«Соответствующий показатель для другой категории» в ту же самую минуту или год. Отлично связывает соседние предложения.',
          exampleEn: 'In 2020, Spain recorded nearly 25,000 applications. The corresponding figure for Italy was around 18,000.',
          exampleRu: 'В 2020 году в Испании зафиксировали почти 25 тысяч заявок. Соответствующий показатель Италии составлял около 18 тысяч.',
        },
        {
          phrase: 'Точные замены по смыслу (level, rate, consumption, spending)',
          meaning: 'Не тяни везде одно слово figure. Для загрязнения берём level, для безработицы rate, для электричества consumption, для расходов spending или expenditure.',
          exampleEn: 'Electricity consumption rose steadily, while the unemployment rate declined.',
          exampleRu: 'Потребление электроэнергии равномерно росло, тогда как уровень безработицы снижался.',
        },
      ],
      compare: {
        title: 'Согласование числа и исчисляемость',
        left: {
          label: 'Единственное число и исчисляемые',
          example: 'the number of visitors WAS (главное слово number); the number of + люди/машины.',
        },
        right: {
          label: 'Множественное число и неисчисляемые',
          example: 'visitor numbers WERE (главное слово numbers); the amount of + деньги/вода.',
        },
      },
      trap: {
        wrong: 'The figure of Ozon was higher than Yandex Market.',
        right: 'The figure for Ozon was higher than that for Yandex Market.',
        why: 'Во-первых, с категорией нужен предлог for, а не of. Во-вторых, нельзя сравнивать число на табло с самой компанией: местоимение that заменяет слово figure.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'the figure FOR + категория/период, a figure OF + число',
          note: 'the figure for Ozon, the figure for 2025, a figure of 35,000',
        },
        {
          formula: 'this figure, the corresponding figure for, both / all three figures',
          note: 'Ссылка на уже названный показатель без повторов',
        },
        {
          formula: 'the figure WAS, the figures WERE, higher than THAT for B',
          note: 'Согласование числа; that заменяет figure, those - figures',
        },
        {
          formula: 'number of (исчисл.), amount of (неисчисл.), level / rate / spending / consumption',
          note: 'Выбирай название показателя по единицам измерения',
        },
      ],
      watchOut:
        'Не пиши «Ozon increased» вместо «the figure for Ozon increased», и не путай «the number of visitors WAS» с «visitor numbers WERE».',
    },
    keyTakeaway:
      'Figure - это числовой показатель, а не компания. Сначала назови, что измеряется, потом чередуй figure for, corresponding figure и точные замены по теме.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l4-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 5',
        prompt: 'Соедини конструкцию со словом figure с её смыслом',
        explanation:
          'Чередование этих 4 форм позволяет не повторять длинное название показателя в каждом предложении.',
        pairs: [
          { id: 'for', left: 'the figure for Ozon', right: 'Показатель конкретной категории' },
          { id: 'corr', left: 'the corresponding figure for', right: 'Соответствующий показатель другой категории в той же точке' },
          { id: 'of', left: 'a figure of around 35,000', right: 'Конкретное числовое значение' },
          { id: 'all', left: 'all three figures', right: 'Все три показателя (если уже названы)' },
        ],
      },
      {
        id: 'm1-l4-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 7',
        prompt: 'Подбери точную замену слову figure по теме графика',
        explanation:
          'Выбирай слово по единицам измерения: загрязнение - level, безработица - rate, электричество - consumption, еда - expenditure/spending.',
        pairs: [
          { id: 'poll', left: 'Загрязнение / безработица', right: 'the level of pollution / unemployment rate' },
          { id: 'elec', left: 'Электричество / вода', right: 'electricity consumption / amount of water' },
          { id: 'food', left: 'Расходы на еду', right: 'spending on food / expenditure on food' },
          { id: 'cars', left: 'Автомобили', right: 'car sales / production of cars' },
        ],
      },
      {
        id: 'm1-l4-e3',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'Найди ошибку в предлоге после figure',
        segments: ['At 08:00,', 'the figure of Ozon', 'stood at', 'around 15,000.'],
        errorIndex: 1,
        correctedSegment: 'the figure for Ozon',
        explanation:
          'С категорией всегда используется «the figure FOR + категория».',
      },
      {
        id: 'm1-l4-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'Найди ошибку перед числовым значением',
        segments: ['Ozon ended the day', 'with', 'a figure for 35,000', 'visitors.'],
        errorIndex: 2,
        correctedSegment: 'a figure of 35,000',
        explanation:
          'Перед самим числом ставим OF: «a figure OF 35,000».',
      },
      {
        id: 'm1-l4-e5',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'Найди ошибку согласования числа',
        segments: ['In 2023,', 'the number of visitors', 'were', 'higher than in 2022.'],
        errorIndex: 2,
        correctedSegment: 'was',
        explanation:
          'Главное слово - «number» (ед. ч.), поэтому «the number of visitors WAS». Но «visitor numbers WERE».',
      },
      // Stage 2
      {
        id: 'm1-l4-e6',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'В какой паре правильно выбраны «the number of» и «the amount of»?',
        options: [
          { id: 'a', text: 'the amount of visitors / the number of money' },
          { id: 'b', text: 'the number of visitors / the amount of money' },
          { id: 'c', text: 'the amount of visitors / the amount of money' },
          { id: 'd', text: 'the number of visitors / the number of money' },
        ],
        correctOptionId: 'b',
        explanation:
          'Исчисляемое (visitors, posts): the number of. Неисчисляемое (money, water): the amount of.',
      },
      {
        id: 'm1-l4-e7',
        stage: 2,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6-7',
        prompt: 'Какое предложение грамматически и логически ВЕРНО?',
        options: [
          { id: 'a', text: 'Ozon increased from 15,000 to 40,000.' },
          { id: 'b', text: 'The figure for Ozon was higher than Yandex Market.' },
          { id: 'c', text: 'Visitor numbers for Wildberries were the highest.' },
          { id: 'd', text: 'The figure for Ozon stood on 40,000.' },
        ],
        correctOptionId: 'c',
        explanation:
          '«Visitor numbers were» - верно. Нельзя писать «Ozon increased» (растёт показатель, не компания), «higher than Yandex Market» (нужно «that for») и «stood on» (нужно «stood at»).',
      },
      {
        id: 'm1-l4-e8',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'Выбери правильную форму глагола',
        sentenceWithGap: 'Throughout the morning, visitor numbers for Ozon ___ steadily.',
        inputMode: 'choice',
        options: ['were rising', 'was rising', 'is rising', 'rises'],
        acceptedAnswers: ['were rising'],
        explanation:
          '«visitor numbers» - множественное число: were.',
      },
      {
        id: 'm1-l4-e9',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 5-6',
        prompt: 'Выбери местоимение, заменяющее «the figure» при сравнении',
        sentenceWithGap: 'The figure for Ozon was higher than ___ for Yandex Market.',
        inputMode: 'choice',
        options: ['that', 'those', 'it', 'which'],
        acceptedAnswers: ['that'],
        explanation:
          '«that» заменяет единственное число (figure), а «those» - множественное (figures).',
      },
      {
        id: 'm1-l4-e10',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 5',
        prompt: 'Собери фразу с «the corresponding figure for»',
        cue: '«Соответствующий показатель Яндекс Маркета составлял около 30 000.»',
        chips: [
          'The corresponding figure',
          'for Yandex Market',
          'was',
          'around 30,000.',
          'of Yandex Market',
        ],
        acceptedSentences: ['The corresponding figure for Yandex Market was around 30,000.'],
        explanation:
          'Отличная фраза для перехода ко второй компании в той же временной точке.',
      },
      {
        id: 'm1-l4-e11',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 7',
        prompt: 'Собери фразу, где название компании выступает подлежащим с правильным глаголом',
        cue: '«Wildberries привлекал больше всего посетителей на протяжении дня.»',
        chips: [
          'Wildberries',
          'attracted',
          'the most visitors',
          'throughout the day.',
          'increased',
        ],
        acceptedSentences: ['Wildberries attracted the most visitors throughout the day.'],
        explanation:
          'Компания может быть подлежащим, если глагол подходит по смыслу (attracted visitors, не increased).',
      },
      {
        id: 'm1-l4-e12',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 5',
        prompt: 'Впиши 3 слова для ссылки на показатель периода («показатель за 2025»)',
        hint: 'the f... f... (3 слова)',
        sentenceWithGap: '___ 2025 was just under 50,000 birthday posts.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['the figure for'],
        explanation:
          'С годом или периодом тоже используется «the figure for + период».',
      },
      // Stage 3
      {
        id: 'm1-l4-e13',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 6',
        prompt: 'График показывает число посетителей (тысячи). Какую замену использовать НЕЛЬЗЯ?',
        options: [
          { id: 'a', text: 'visitor numbers for Ozon' },
          { id: 'b', text: 'the number of visitors to Ozon' },
          { id: 'c', text: 'the percentage of visitors to Ozon' },
          { id: 'd', text: 'the figure for Ozon' },
        ],
        correctOptionId: 'c',
        explanation:
          'Правило со стр. 6: не заменяй абсолютное число процентом или долей, если график измеряет именно количество.',
      },
      {
        id: 'm1-l4-e14',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 5-7',
        prompt: 'Напиши 2 предложения по данным таблицы без повтора слова «visitors» в каждом',
        taskInstruction:
          'В 1-м предложении назови показатель Ozon (15,000) через «the number of visitors» или «a figure of», во 2-м - Яндекс Маркет (10,000) через «the corresponding figure for».',
        minWords: 15,
        chart: {
          kind: 'table',
          title: 'Marketplace Visitors at 08:00',
          headers: ['Platform', 'Visitors'],
          rows: [
            ['Wildberries', '18,000'],
            ['Ozon', '15,000'],
            ['Yandex Market', '10,000'],
          ],
        },
        modelAnswer:
          'At 08:00, Ozon had a figure of 15,000 visitors. The corresponding figure for Yandex Market stood at 10,000.',
        alternativeAnswer:
          'At 08:00, the number of visitors to Ozon was 15,000, while the figure for Yandex Market was lower than that for Ozon, at 10,000.',
        checklist: [
          'Нет ошибки «the figure of Ozon»',
          'Использована ссылка «the corresponding figure for» или «that for»',
          'Правильное согласование числа (figure was / numbers were)',
        ],
        explanation:
          'Умение свободно чередовать «number of», «a figure of» и «the corresponding figure for» делает текст чистым и разнообразным.',
      },
    ],
  },
  {
    id: 'm1-l5-shares-percentages',
    moduleId: 'module-1-task1',
    order: 5,
    title: 'Доли и проценты',
    subtitle: 'account for, make up, represent, constitute и дроби',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 8-9',
    theory: {
      summary:
        'Представь круговую диаграмму как разрезанный пирог: если про каждый кусок писать одно и то же «was 38%, was 27%, was 21%», текст быстро утомляет. В памятке есть четыре равноценных глагола со значением «составлять долю»: account for, make up, represent и constitute. Если чередовать их и иногда заменять сухие проценты дробями (четверть, треть, почти половина), описание сразу звучит на высокий балл.',
      items: [
        {
          phrase: 'account for (accounted for)',
          meaning: 'Самый популярный академический глагол для долей и процентов. Единственный из четвёрки, которому нужен предлог for.',
          exampleEn: 'Fitness posts accounted for 38% of all posts.',
          exampleRu: 'Публикации о фитнесе составляли 38% всех публикаций.',
        },
        {
          phrase: 'make up (made up)',
          meaning: 'Естественный фразовый глагол «составлять». Работает и с точным процентом, и со словами the largest / smallest share.',
          exampleEn: 'Fitness posts made up the largest share of all posts.',
          exampleRu: 'Публикации о фитнесе составляли наибольшую долю всех публикаций.',
        },
        {
          phrase: 'represent / constitute',
          meaning: 'Два строгих академических синонима. После них сразу идёт процент или доля, без предлога for.',
          exampleEn: 'Food-related posts represented 21% of the total, while other content constituted 14%.',
          exampleRu: 'Посты о еде составляли 21% от общего числа, тогда как на другой контент приходилось 14%.',
        },
        {
          phrase: 'a quarter (25%) / a third (33%) / just under half (48%)',
          meaning: 'Словесные дроби. Используй их для наглядных долей, чтобы экзаменатор видел богатство лексики.',
          exampleEn: 'Together, pets and food represented almost half of all posts.',
          exampleRu: 'Вместе животные и еда составляли почти половину всех постов.',
        },
      ],
      compare: {
        title: 'Percent или Percentage?',
        left: {
          label: 'percent (только рядом с числом)',
          example: '40 percent of students (40% студентов). Без числа слово percent не используется.',
        },
        right: {
          label: 'percentage / proportion (без числа)',
          example: 'A large percentage of students (большой процент студентов). С прилагательными только так.',
        },
      },
      trap: {
        wrong: 'The figure for the percentage of students represented for 40%.',
        right: 'The percentage of students stood at 40%. (или: Students represented 40%.)',
        why: 'Нельзя лепить «figure for» и «percentage of» вместе (это масло масляное), и нельзя ставить предлог «for» после глаголов represent, constitute и make up.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'account for, make up, represent, constitute',
          note: '4 равноценных глагола для долей и процентов',
        },
        {
          formula: 'the largest / smallest proportion, share',
          note: 'Для Overview без цифр; в Body добавляем точный %',
        },
        {
          formula: '38 percent (с числом), a large percentage (без числа)',
          note: 'Не пиши «the percent of» и «the figure for the percentage of»',
        },
        {
          formula: '25% = a quarter, 33% = a third, 48% = just under half, 52% = just over half',
          note: 'Словесные дроби для разнообразия лексики',
        },
      ],
      watchOut:
        'Глаголы make up, represent и constitute не требуют предлога «for» - предлог нужен только после account (account FOR).',
    },
    keyTakeaway:
      'Чередуй 4 глагола доли (account for / make up / represent / constitute) и разбавляй сухие проценты дробями (a quarter, a third, almost half).',
    exercises: [
      // Stage 1
      {
        id: 'm1-l5-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Соедини процент с естественным словесным эквивалентом',
        explanation:
          'Замена части процентов на дроби заметно повышает оценку за Lexical Resource.',
        pairs: [
          { id: '25', left: '25%', right: 'a quarter' },
          { id: '33', left: '33%', right: 'a third' },
          { id: '48', left: '48%', right: 'just under half' },
          { id: '52', left: '52%', right: 'just over half' },
        ],
      },
      {
        id: 'm1-l5-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Соедини глагол доли с его формой в Past Simple',
        explanation:
          'Все 4 глагола взаимозаменяемы в описании круговых диаграмм и таблиц процентов.',
        pairs: [
          { id: 'acc', left: 'account for', right: 'accounted for' },
          { id: 'make', left: 'make up', right: 'made up' },
          { id: 'rep', left: 'represent', right: 'represented' },
          { id: 'con', left: 'constitute', right: 'constituted' },
        ],
      },
      {
        id: 'm1-l5-e3',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Какое предложение написано ГРАМОТНО, без лишних слов и ошибок?',
        options: [
          { id: 'a', text: 'The figure for the percentage of students rose to 40%.' },
          { id: 'b', text: 'The percentage of students rose to 40%.' },
          { id: 'c', text: 'The percent of students rose to 40%.' },
          { id: 'd', text: 'Fitness posts represented for 38% of all posts.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Не совмещаем «figure for» + «percentage of», не пишем «the percent of» и не ставим «for» после «represent».',
      },
      {
        id: 'm1-l5-e4',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 9',
        prompt: 'Найди лишний предлог',
        segments: ['Fitness posts', 'constituted for', 'the largest share', 'of all posts.'],
        errorIndex: 1,
        correctedSegment: 'constituted',
        explanation:
          'Предлог «for» нужен только после «account» (account for). После constitute, represent и make up предлог «for» не ставится.',
      },
      // Stage 2
      {
        id: 'm1-l5-e5',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8',
        prompt: 'Выбери правильное слово после прилагательного «a large»',
        sentenceWithGap: 'A large ___ of respondents preferred short videos.',
        inputMode: 'choice',
        options: ['percentage', 'percent', 'percents', 'figure'],
        acceptedAnswers: ['percentage'],
        explanation:
          'С прилагательными (a large / small / high) используется существительное «percentage» или «proportion».',
      },
      {
        id: 'm1-l5-e6',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Выбери правильный глагол с предлогом',
        sentenceWithGap: 'Other content ___ the smallest proportion of all posts.',
        inputMode: 'choice',
        options: ['accounted for', 'made for', 'represented for', 'constituted of'],
        acceptedAnswers: ['accounted for'],
        explanation:
          'Только «accounted for» сочетается с предлогом «for».',
      },
      {
        id: 'm1-l5-e7',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8',
        prompt: 'Собери фразу о самой крупной доле',
        cue: '«На Writing пришлось 42% всего времени подготовки.»',
        chips: ['Writing', 'accounted for', '42%', 'of total', 'preparation time.', 'percentage'],
        acceptedSentences: ['Writing accounted for 42% of total preparation time.'],
        explanation:
          'Чистая формула: [Категория] + accounted for + [X%] + of [целое].',
      },
      {
        id: 'm1-l5-e8',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Собери фразу с «made up» для Overview (без цифр)',
        cue: '«Публикации о фитнесе составляли наибольшую долю всех постов.»',
        chips: [
          'Fitness posts',
          'made up',
          'the largest share',
          'of all posts.',
          'for',
        ],
        acceptedSentences: ['Fitness posts made up the largest share of all posts.'],
        explanation:
          '«made up the largest share» - компактная альтернатива для «accounted for the largest proportion».',
      },
      {
        id: 'm1-l5-e9',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8',
        prompt: 'Впиши 2 слова в Past Simple («составляли долю», на a... f...)',
        hint: 'account + предлог в прошедшем времени',
        sentenceWithGap: 'Online marketplaces ___ 45% of total retail spending.',
        inputMode: 'type',
        placeholder: '2 слова в Past Simple...',
        acceptedAnswers: ['accounted for'],
        explanation:
          '«accounted for» - главный глагол для долей и процентов.',
      },
      {
        id: 'm1-l5-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 9',
        prompt: 'Впиши 1 глагол в Past Simple (синоним account for на c... или r...)',
        hint: 'constitute или represent в прошедшем времени',
        sentenceWithGap: 'Food-related posts ___ 21% of the total.',
        inputMode: 'type',
        placeholder: '1 слово в Past Simple...',
        acceptedAnswers: ['constituted', 'represented'],
        explanation:
          '«constituted» и «represented» помогают не повторять «accounted for» в соседних предложениях.',
      },
      // Stage 3
      {
        id: 'm1-l5-e11',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Посмотри на диаграмму. Как описать суммарную долю Pets (27%) и Food (21%) одним предложением?',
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
        options: [
          { id: 'a', text: 'Together, these two categories represented almost half of all posts.' },
          { id: 'b', text: 'Together, these two categories represented just over half of all posts.' },
          { id: 'c', text: 'Together, they accounted for a quarter of all posts.' },
          { id: 'd', text: 'Together, they made up a third of all posts.' },
        ],
        correctOptionId: 'a',
        explanation:
          '27% + 21% = 48%, что буквально означает «almost half» или «just under half».',
      },
      {
        id: 'm1-l5-e12',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 8-9',
        prompt: 'Опиши две самые крупные доли на этой диаграмме двумя разными глаголами',
        taskInstruction:
          'Напиши 1-2 предложения про Writing (42%) и Reading (28%), использовав два разных глагола из урока (accounted for / made up / represented / constituted).',
        minWords: 15,
        chart: {
          kind: 'bar',
          title: 'Student Exam Prep Time (2024, %)',
          unit: '%',
          items: [
            { label: 'Writing', value: 42, highlight: true },
            { label: 'Reading', value: 28, highlight: true },
            { label: 'Speaking', value: 18 },
            { label: 'Listening', value: 12 },
          ],
        },
        modelAnswer:
          'Writing accounted for 42% of total study time, while Reading made up 28%.',
        alternativeAnswer:
          'Writing constituted the largest share at 42%, whereas Reading represented just over a quarter of weekly hours (28%).',
        checklist: [
          'Использованы два разных глагола доли',
          'Указаны точные значения (42% и 28%)',
          'Нет лишнего «for» после make up / represent / constitute',
        ],
        explanation:
          'Свободное чередование 4 глаголов доли делает Body-абзац естественным и академичным.',
      },
    ],
  },
  {
    id: 'm1-l6-numbers-ranking',
    moduleId: 'module-1-task1',
    order: 6,
    title: 'Числа, рейтинги и показатели',
    subtitle: 'stand at, have a figure of, rank, followed by, attract/spend',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 10-12',
    theory: {
      summary:
        'Представь, что ты снимаешь таблицу камерой с трёх разных точек, чтобы не повторять в каждой строчке скучный глагол «was». Первая точка - назвать саму отметку на шкале (stood at, had a figure of). Вторая - показать место в рейтинге (ranked first, followed by). Третья - сделать саму компанию или людей подлежащим и взять живой тематический глагол (Wildberries attracted visitors, households spent money).',
      items: [
        {
          phrase: 'stand at (stood at) / have a figure of',
          meaning: 'Два чистых способа зафиксировать точное значение в конкретной точке времени.',
          exampleEn: 'The figure for Ozon stood at around 15,000 at 08:00.',
          exampleRu: 'Показатель Ozon в 08:00 составлял около 15 тысяч.',
        },
        {
          phrase: 'rank first / second / last, at X%',
          meaning: 'Показывает позицию в рейтинге. Удобно сразу добавить цифру через запятую и предлог at.',
          exampleEn: 'Fitness ranked first, at 38%, while other content ranked last, at 14%.',
          exampleRu: 'Фитнес занимал первое место с 38%, тогда как другой контент оказался на последнем месте с 14%.',
        },
        {
          phrase: 'by far the largest / ..., followed closely by',
          meaning: 'By far подчёркивает огромный отрыв лидера. Оборот followed by перечисляет следующие категории по убыванию (это порядок в рейтинге, а не во времени).',
          exampleEn: 'Japan ranked first at 62 million, followed closely by South Korea.',
          exampleRu: 'Япония заняла первое место с 62 миллионами, сразу за ней шла Южная Корея.',
        },
        {
          phrase: 'attract the most / fewest visitors, spend the most / least',
          meaning: 'Тематические глаголы делают текст живым. Запомни: с людьми и предметами ставим fewest, с деньгами и как наречие ставим least.',
          exampleEn: 'Wildberries attracted the most visitors, whereas Yandex Market attracted the fewest.',
          exampleRu: 'Wildberries привлекал больше всего посетителей, тогда как Яндекс Маркет привлекал меньше всего.',
        },
      ],
      compare: {
        title: 'Fewest против Least',
        left: {
          label: 'fewest (можно посчитать поштучно)',
          example: 'the fewest visitors / the fewest cars / the fewest posts.',
        },
        right: {
          label: 'least (неисчисляемое или наречие)',
          example: 'the least water / spent the least on food (потратили меньше всего).',
        },
      },
      trap: {
        wrong: 'At the beginning of the period, unemployment stood in 6.5%.',
        right: 'At the beginning of the period, unemployment stood at 6.5%.',
        why: 'После глаголов stand и rank перед конкретным числом всегда используется предлог at (как точка на шкале), но не in и не on.',
      },
    },
    brief: {
      bullets: [
        {
          formula: 'stood at + число, had a figure of + число',
          note: 'Два точных способа назвать значение вместо «was»',
        },
        {
          formula: 'had the highest / lowest figure, the highest / lowest figures',
          note: 'Фиксация максимума и минимума (в точке и за весь период)',
        },
        {
          formula: 'ranked first / second / last, at X%, by far the largest, followed by',
          note: 'Порядок категорий в рейтинге (by far - только при большом отрыве)',
        },
        {
          formula: 'attracted the most / fewest visitors, spent £600 on, spent the most / least',
          note: 'fewest - исчисляемое; least - неисчисляемое или наречие',
        },
      ],
      watchOut:
        'После stand и rank всегда предлог AT (stood at 40%), а «followed by» здесь означает порядок категорий, а не время.',
    },
    keyTakeaway:
      'Чередуй «stood at», «had a figure of», «ranked first/second/last», «followed by» и тематические глаголы «attract / spend» - и твой текст перестанет звучать однообразно.',
    exercises: [
      // Stage 1
      {
        id: 'm1-l6-e1',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10-11',
        prompt: 'Соедини конструкцию с её функцией',
        explanation:
          'Эти 4 конструкции закрывают описание лидеров, вторых мест и точных цифр в таблицах.',
        pairs: [
          { id: 'stand', left: 'stood at 15,000', right: 'Назвать точное значение в точке' },
          { id: 'rank', left: 'ranked second, at 27%', right: 'Назвать 2-е место с цифрой' },
          { id: 'byfar', left: 'was by far the largest category', right: 'Подчеркнуть лидера с большим отрывом' },
          { id: 'follow', left: '…, followed by pets and food', right: 'Перечислить следующие категории по порядку' },
        ],
      },
      {
        id: 'm1-l6-e2',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10, 12',
        prompt: 'Соедини английскую фразу с её значением',
        explanation:
          'Обрати внимание на число: «the highest figure» (в 1 точке) vs «the highest figures» (на протяжении всего дня).',
        pairs: [
          { id: 'h1', left: 'had the highest figure at 20:00', right: 'Самый высокий показатель в 20:00' },
          { id: 'h2', left: 'had the lowest figures throughout the day', right: 'Самые низкие показатели весь день' },
          { id: 'attr', left: 'attracted the fewest visitors', right: 'Привлёк меньше всего посетителей' },
          { id: 'spend', left: 'spent the least on food', right: 'Потратили меньше всего на еду' },
        ],
      },
      {
        id: 'm1-l6-e3',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10',
        prompt: 'Найди ошибку в предлоге после stand',
        segments: ['At the start of the period,', 'unemployment', 'stood in', '6.5%.'],
        errorIndex: 2,
        correctedSegment: 'stood at',
        explanation:
          'Устойчивая связка - «stand AT + число» (stood at 6.5%).',
      },
      {
        id: 'm1-l6-e4',
        stage: 1,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 12',
        prompt: 'Как правильно сказать «привлёк меньше всего посетителей»?',
        options: [
          { id: 'a', text: 'attracted the least visitors' },
          { id: 'b', text: 'attracted the fewest visitors' },
          { id: 'c', text: 'attracted less visitors' },
          { id: 'd', text: 'attracted the smallest visitors' },
        ],
        correctOptionId: 'b',
        explanation:
          '«fewest» ставится с исчисляемыми существительными (visitors, users, posts), «least» - с неисчисляемыми или как наречие.',
      },
      // Stage 2
      {
        id: 'm1-l6-e5',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 12',
        prompt: 'Выбери правильное слово для «потратили меньше всего»',
        sentenceWithGap: 'Households in A spent the most on food, while those in B spent the ___.',
        inputMode: 'choice',
        options: ['least', 'fewest', 'smallest', 'lowest'],
        acceptedAnswers: ['least'],
        explanation:
          'В «spent the least» слово «least» выступает как наречие («меньше всего»).',
      },
      {
        id: 'm1-l6-e6',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 11',
        prompt: 'Отрыв большой (58% против 24%). Выбери усилитель перед «the largest category»',
        sentenceWithGap: 'With 58% compared with 24% for B, category A was ___ the largest category.',
        inputMode: 'choice',
        options: ['by far', 'slightly', 'nearly', 'closely'],
        acceptedAnswers: ['by far'],
        explanation:
          '«by far» используется только при действительно заметном отрыве от остальных категорий.',
      },
      {
        id: 'm1-l6-e7',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10',
        prompt: 'Собери предложение с «had a figure of»',
        cue: '«У Ozon в 08:00 было около 15 000 посетителей.»',
        chips: ['Ozon', 'had a figure of', 'around 15,000', 'visitors', 'at 08:00.', 'for'],
        acceptedSentences: ['Ozon had a figure of around 15,000 visitors at 08:00.'],
        explanation:
          '«have a figure of + число» - удобная конструкция, когда подлежащим стоит сама компания.',
      },
      {
        id: 'm1-l6-e8',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 11',
        prompt: 'Собери фразу о 1-м и 2-м месте в рейтинге',
        cue: '«Германия заняла первое место с 54 млн, сразу за ней шла Франция.»',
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
          '«ranked first at…, followed closely by…» компактно объединяет две позиции рейтинга.',
      },
      {
        id: 'm1-l6-e9',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10',
        prompt: 'Впиши 2 слова в Past Simple («составлял / находился на уровне»)',
        hint: 'Неправильный глагол stand + предлог',
        sentenceWithGap: 'In 2018, the number of applicants ___ 12,000.',
        inputMode: 'type',
        placeholder: '2 слова в Past Simple...',
        acceptedAnswers: ['stood at'],
        explanation:
          '«stood at» - универсальная замена для «was» перед цифрой.',
      },
      {
        id: 'm1-l6-e10',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 11',
        prompt: 'Впиши 2 слова в Past Simple («занимал последнее место»)',
        hint: 'r... l... (в прошедшем времени)',
        sentenceWithGap: 'Other content ___, at 14%.',
        inputMode: 'type',
        placeholder: '2 слова в Past Simple...',
        acceptedAnswers: ['ranked last'],
        explanation:
          'Тройка позиций со стр. 11: ranked first / ranked second / ranked last.',
      },
      // Stage 3
      {
        id: 'm1-l6-e11',
        stage: 3,
        type: 'multiple_choice',
        source: 'tutor_pdf',
        sourceRef: 'стр. 11',
        prompt: 'В таблице: Fitness 38%, Pets 27%, Food 21%, Other 14%. Какое предложение ТОЧНО описывает порядок?',
        options: [
          { id: 'a', text: 'Fitness ranked first at 38%, followed by pets (27%) and food (21%).' },
          { id: 'b', text: 'Fitness ranked last at 38%, followed by other content.' },
          { id: 'c', text: 'Pets was by far the largest category at 27%.' },
          { id: 'd', text: 'Other content had the highest figure at 14%.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант A верно передаёт и цифры, и порядок убывания категорий.',
      },
      {
        id: 'm1-l6-e12',
        stage: 3,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 10-12',
        prompt: 'Сравни лидера и аутсайдера в этой таблице',
        taskInstruction:
          'Напиши 1-2 предложения про Python (58%), JavaScript (24%) и Ruby (6%). Используй минимум 2 конструкции (ranked first / by far the largest / followed by / stood at / ranked last).',
        minWords: 15,
        chart: {
          kind: 'table',
          title: 'Popular Languages Among First-Year Students (2024)',
          headers: ['Language', 'Students (%)'],
          rows: [
            ['Python', '58%'],
            ['JavaScript', '24%'],
            ['C++', '12%'],
            ['Ruby', '6%'],
          ],
        },
        modelAnswer:
          'Python was by far the largest category at 58%, followed by JavaScript at 24%, whereas Ruby ranked last with just 6%.',
        alternativeAnswer:
          'Python ranked first at 58%, while the figure for Ruby stood at only 6%.',
        checklist: [
          'Указаны точные значения (58% и 6%)',
          'Использованы конструкции урока вместо «was»',
          'Предлог после stood/ranked - «at» (без «in»)',
        ],
        explanation:
          'Комбинация «by far the largest», «followed by» и «ranked last» сразу структурирует описание таблицы.',
      },
    ],
  },
];
