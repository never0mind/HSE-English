import type { Lesson } from '../types/curriculum';

export const M1_PART2_LESSONS: Lesson[] = [
  {
    id: 'm1-l4-figure-substitutes',
    moduleId: 'module-1-task1',
    order: 4,
    stageGroup: {
      number: 2,
      title: 'Цифры, доли и статичные рейтинги',
      description:
        'Учимся называть показатели без ошибок, описывать проценты дробями и строить рейтинги без повтора глагола was.',
    },
    title: '«Figure» и названия показателей',
    subtitle: 'Как называть числа без ошибок и не писать «Ozon вырос»',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'стр. 5-7',
    theory: {
      summary:
        'Главная ошибка в Body 1 и Body 2 у русскоязычных студентов: они пишут «Ozon вырос до 40 тысяч» или «молоко упало на 15%». В английском академическом письме компания или продукт сами по себе не становятся цифрами. Растёт и падает только показатель на табло: the figure for Ozon, the share of, the amount of. В этом уроке ты освоишь все 7 конструкций с figure и 10 точных замен.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2 из 4: Цифры и показатели',
          whereInEssay:
            'Мы переходим к Body Paragraph 1 и Body Paragraph 2. Здесь в каждом предложении ты будешь называть конкретные числа, и слово figure станет твоим главным спасательным кругом от повторов.',
          prevLink:
            'В Уроках 1-3 ты собрал каркас: Introduction и Overview без цифр. Теперь пора опуститься внутрь графика и описать сами значения.',
          currentGoal:
            'Научиться отделять объект (Ozon, Spain, milk) от его числового показателя (the figure for Ozon), безошибочно ставить предлоги for/of и заменять figure точными словами по теме.',
          nextLink:
            'В Уроке 5 ты научишься красиво подавать проценты и дроби, а в Уроке 6 - выстраивать рейтинги категорий.',
        },
        {
          type: 'visual',
          kind: 'figure_anatomy',
          title: 'Почему нельзя писать «Ozon increased to 40,000»',
          caption:
            'Всегда проверяй подлежащее предложения: если на его место можно поставить «цифра на табло», значит фраза построена правильно.',
        },
        {
          type: 'decision',
          title: 'Когда брать figure, а когда точную замену по смыслу',
          intro:
            'Слово figure универсально, но его нельзя ставить в самом первом предложении абзаца, пока читатель не знает, что именно мы измеряем (людей, литры или рубли).',
          cases: [
            {
              condition: 'Первое упоминание в абзаце (вводим единицу измерения)',
              choice: 'Назови точный показатель: the number of visitors / milk consumption / household spending',
              why: 'Если начать абзац с «The figure for Ozon was 15,000», непонятно, 15 тысяч чего: заказов, рублей или посетителей.',
              exampleEn: 'At 08:00, the number of visitors to Ozon stood at around 15,000.',
              exampleRu: 'В 08:00 число посетителей Ozon составляло около 15 тысяч.',
            },
            {
              condition: 'Второе и третье упоминание (нужно сравнить с другой категорией)',
              choice: 'Бери the figure for / the corresponding figure for / that for',
              why: 'Читатель уже знает, что речь о посетителях. Теперь figure убирает громоздкий повтор.',
              exampleEn: 'The corresponding figure for Wildberries was slightly higher, at 18,000.',
              exampleRu: 'Соответствующий показатель Wildberries был немного выше и составлял 18 тысяч.',
            },
            {
              condition: 'Нужно назвать само число после предлога',
              choice: 'Бери a figure of + число',
              why: 'После «с показателем...» (with a figure of) или «достиг показателя...» (reached a figure of) предлог меняется с for на of.',
              exampleEn: 'Yandex Market ended the day with a figure of around 12,000.',
              exampleRu: 'Яндекс Маркет завершил день с показателем около 12 тысяч.',
            },
            {
              condition: 'Говоришь сразу про две или три категории',
              choice: 'Бери both figures / all three figures + глагол во множественном числе',
              why: 'Удобный способ обобщить несколько линий одной фразой.',
              exampleEn: 'By 21:00, all three figures had reached their highest levels of the day.',
              exampleRu: 'К 21:00 все три показателя достигли своих дневных максимумов.',
            },
          ],
        },
        {
          type: 'table',
          title: '10 точных замен слова figure (чтобы не повторяться)',
          intro:
            'Подбирай слово под тему графика - так твой Lexical Resource сразу поднимется выше базового уровня.',
          headers: ['Слово-замена', 'Перевод', 'Для каких графиков подходит', 'Пример'],
          rows: [
            ['the number of + мн. ч.', 'число (штук/людей)', 'Туристы, посты, студенты, машины', 'the number of birthday posts'],
            ['the amount of + ед. ч.', 'объём / количество', 'Вода, деньги, энергия, молоко', 'the amount of water used'],
            ['the proportion / share of', 'доля', 'Проценты, круговые диаграммы', 'the share of adult fiction'],
            ['the rate of / ... rate', 'уровень / ставка / коэффициент', 'Безработица, рождаемость, занятость', 'the unemployment rate'],
            ['the level of / ... levels', 'уровень', 'Загрязнение, трафик, шум, доход', 'air pollution levels'],
            ['spending / expenditure on', 'расходы на', 'Бюджеты семей и государств', 'spending on education'],
            ['consumption of', 'потребление', 'Еда, молоко, мясо, электричество', 'electricity consumption'],
            ['sales of', 'продажи', 'Книги, авто, онлайн-товары', 'book sales in 2012'],
            ['output / production of', 'выпуск / производство', 'Промышленность, энергия, сталь', 'manufacturing output'],
            ['attendance / visitor numbers', 'посещаемость / число гостей', 'Кино, музеи, сайты, парки', 'cinema attendance'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Три пары, где чаще всего теряют баллы по грамматике',
          pairs: [
            {
              heading: 'the figure FOR vs a figure OF',
              leftLabel: 'the figure FOR + категория или год',
              leftRule: 'Показывает, чей это показатель (для страны, компании или года).',
              leftExampleEn: 'The figure for Spain was 55 million in 2009.',
              leftExampleRu: 'Показатель Испании составлял 55 миллионов в 2009 году.',
              rightLabel: 'a figure OF + само число',
              rightRule: 'Ставится непосредственно перед конкретной цифрой.',
              rightExampleEn: 'France recorded a figure of 76 million visitors.',
              rightExampleRu: 'Франция зафиксировала показатель в 76 миллионов посетителей.',
              takeaway: 'Категория или год - FOR. Сама цифра - OF.',
            },
            {
              heading: 'the number of visitors WAS vs visitor numbers WERE',
              leftLabel: 'the number of visitors WAS (ед. ч.)',
              leftRule: 'Главное слово здесь number (оно одно!), поэтому глагол стоит в единственном числе.',
              leftExampleEn: 'The number of visitors was highest in the evening.',
              leftExampleRu: 'Число посетителей было самым высоким вечером.',
              rightLabel: 'visitor numbers WERE (мн. ч.)',
              rightRule: 'Главное слово numbers стоит во множественном числе, поэтому и глагол во множественном.',
              rightExampleEn: 'Visitor numbers were highest in the evening.',
              rightExampleRu: 'Показатели посещаемости были самыми высокими вечером.',
              takeaway: 'Смотри на главное слово до предлога of: если number (ед. ч.), ставь was; если numbers (мн. ч.), ставь were.',
            },
            {
              heading: 'higher than THAT for B vs higher than B',
              leftLabel: 'higher than THAT for B (правильно)',
              leftRule: 'Местоимение that заменяет слово figure (а those заменяет figures). Сравниваем число с числом.',
              leftExampleEn: 'The figure for Ozon was higher than that for Yandex Market.',
              leftExampleRu: 'Показатель Ozon был выше показателя Яндекс Маркета.',
              rightLabel: 'higher than B (логическая ошибка)',
              rightRule: 'Получается, что ты сравниваешь число на табло с самой компанией.',
              rightExampleEn: 'Неверно: The figure for Ozon was higher than Yandex Market.',
              rightExampleRu: 'Буквально: «число Ozon было выше, чем сам Яндекс Маркет».',
              takeaway: 'Вместо повтора «the figure for» во второй части сравнения всегда ставь «that for».',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого фрагмента Body 1 (онлайн-маркетплейсы)',
          chart: {
            kind: 'line',
            title: 'Visitors to three online marketplaces (typical day)',
            subtitle: 'Measured in thousands of users',
            unit: 'k',
            xLabels: ['08:00', '12:00', '16:00', '21:00', '23:00'],
            series: [
              { name: 'Wildberries', color: '#7c3aed', values: [18, 32, 38, 62, 41] },
              { name: 'Ozon', color: '#2563eb', values: [15, 28, 34, 54, 36] },
              { name: 'Yandex Market', color: '#d97706', values: [9, 17, 21, 31, 18] },
            ],
          },
          segments: [
            {
              en: 'At 08:00, the number of visitors to Wildberries stands at 18,000,',
              tag: 'Точный показатель на старте (Present Simple)',
              note: 'Годов на графике нет (типичный день), поэтому используем Present Simple и вводим единицу измерения (the number of visitors).',
              color: 'blue',
            },
            {
              en: 'while the figure for Ozon is slightly lower, at 15,000.',
              tag: 'Замена на figure for',
              note: 'Вместо повтора «the number of visitors to Ozon» аккуратно подставили «the figure for Ozon».',
              color: 'emerald',
            },
            {
              en: 'The corresponding figure for Yandex Market is only half that of Wildberries, at 9,000.',
              tag: 'Corresponding figure + that of',
              note: 'Связка «соответствующий показатель» и местоимение «that» (вместо повтора figure) показывают уровень C1.',
              color: 'indigo',
            },
            {
              en: 'At 21:00, all three figures reach their highest levels of the day, with Wildberries recording a figure of 62,000.',
              tag: 'Обобщение + a figure of',
              note: 'Сначала обобщили все три линии (all three figures), а перед конкретным числом 62,000 использовали предлог of.',
              color: 'amber',
            },
          ],
          fullRu:
            'В 08:00 число посетителей Wildberries составляет 18 тысяч, тогда как показатель Ozon немного ниже - 15 тысяч. Соответствующий показатель Яндекс Маркета вдвое меньше, чем у Wildberries, и равняется 9 тысячам. В 21:00 все три показателя достигают дневного максимума, причём Wildberries фиксирует значение в 62 тысячи.',
        },
        {
          type: 'traps',
          title: '6 частых ошибок со словом figure',
          intro:
            'Все эти ошибки взяты напрямую из памятки репетитора (стр. 5-6) - они встречаются в 8 из 10 студенческих работ.',
          items: [
            {
              wrong: 'Ozon increased sharply between 08:00 and 21:00.',
              right: 'The figure for Ozon (или: Visitor numbers on Ozon) increased sharply between 08:00 and 21:00.',
              why: 'Сама компания Ozon не растёт по оси Y - растёт число её посетителей или продаж.',
              checkTip: 'Если подлежащее - название страны, бренда или товара, добавь перед ним the figure for или точный показатель.',
            },
            {
              wrong: 'The figure of Wildberries was higher than the figure of Ozon.',
              right: 'The figure for Wildberries was higher than that for Ozon.',
              why: 'С названием категории всегда идёт предлог FOR, а не OF. Плюс второй повтор figure лучше заменить на that.',
              checkTip: 'figure FOR + название, figure OF + число.',
            },
            {
              wrong: 'The figure for the percentage of students was 40%.',
              right: 'The percentage of students stood at 40%.',
              why: 'Слова figure и percentage дублируют друг друга (получается «показатель процента»). Выбирай что-то одно.',
              checkTip: 'Никогда не ставь рядом figure for + percentage / proportion / number.',
            },
            {
              wrong: 'The number of tourists were 55 million in 2009.',
              right: 'The number of tourists was 55 million in 2009.',
              why: 'Подлежащее здесь number (единственное число), а не tourists.',
              checkTip: 'Мысленно закрой «of tourists»: останется «The number WAS».',
            },
            {
              wrong: 'The figures for Germany was much lower than for France.',
              right: 'The figure for Germany was much lower than that for France.',
              why: 'Если речь об одном значении одной страны, используй единственное число figure. Если выбрал figures (мн. ч.), нужен глагол were.',
              checkTip: 'Проверяй связку: the figure WAS / the figures WERE.',
            },
            {
              wrong: 'Figure for milk fell to 120 litres.',
              right: 'The figure for milk fell to 120 litres.',
              why: 'Перед конкретным показателем с графика всегда нужен определённый артикль THE (речь идёт о конкретной цифре с картинки).',
              checkTip: 'Слово figure почти никогда не ходит без артикля: либо THE figure for, либо A figure of.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Figure - это число на табло, а не сама компания. Сначала назови единицу измерения, затем чередуй the figure for, the corresponding figure for, that for и точные замены по теме.',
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
    stageGroup: {
      number: 2,
      title: 'Цифры, доли и статичные рейтинги',
      description:
        'Учимся называть показатели без ошибок, описывать проценты дробями и строить рейтинги без повтора глагола was.',
    },
    title: 'Доли, проценты и дроби',
    subtitle: '5 глаголов доли, словесные дроби и маркеры точности',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 8-9',
    theory: {
      summary:
        'На круговых диаграммах и в процентных таблицах главный враг - однообразное «was 38%, was 27%, was 21%». Если чередовать 5 академических глаголов доли (account for, make up, represent, constitute, comprise), разбавлять сухие числа дробями (a quarter, a third, just under half) и добавлять точные маркеры приближения (nearly, just over, roughly), текст сразу читается как сильная работа.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2 из 4: Цифры и показатели',
          whereInEssay:
            'Используется в Body 1 и Body 2 для любых графиков с процентами (Pie charts, Bar charts и таблицы в %).',
          prevLink:
            'В Уроке 4 ты научился правильно называть само подлежащее (the figure for / the share of). Теперь дадим ему сильные глаголы и живые дроби.',
          currentGoal:
            'Освоить 5 глаголов со значением «составлять долю», всю шкалу дробей от 2% до 90% и маркеры точности (just under / well over / exactly).',
          nextLink:
            'В Уроке 6 ты объединишь эти доли с рейтингами (ranked first, followed by) и научишься описывать не только проценты, но и абсолютные числа.',
        },
        {
          type: 'visual',
          kind: 'shares_pie_scale',
          title: 'Шкала перевода процентов в живые английские дроби',
          caption:
            'Не нужно переводить в дробь каждое число. Достаточно заменить 2-3 наглядных процента за работу (например, 25% на a quarter, 48% на just under half, 10% на one in ten).',
        },
        {
          type: 'table',
          title: '5 академических глаголов со значением «составлять долю»',
          intro:
            'Все пять глаголов взаимозаменяемы, но будь внимателен к предлогам: предлог FOR нужен только первому!',
          headers: ['Глагол (Present / Past)', 'Нужен предлог?', 'Живой пример', 'Перевод'],
          rows: [
            [
              'account for / accounted for',
              'Да: только FOR',
              'Adult fiction accounted for 45% of sales in 2012.',
              'На взрослую художественную литературу приходилось 45% продаж в 2012 году.',
            ],
            [
              'make up / made up',
              'Нет',
              'Fitness posts made up the largest share of all content.',
              'Посты о фитнесе составляли наибольшую долю всего контента.',
            ],
            [
              'represent / represented',
              'Нет',
              'Food posts represented just over a fifth of the total.',
              'Посты о еде составляли чуть больше пятой части от общего числа.',
            ],
            [
              'constitute / constituted',
              'Нет',
              'Travel books constituted only one in ten sales.',
              'Книги о путешествиях составляли лишь одну десятую продаж.',
            ],
            [
              'comprise / comprised',
              'Нет (без of!)',
              'In 1960, Europe and the rest of the world comprised equal proportions.',
              'В 1960 году на Европу и остальной мир приходились равные доли.',
            ],
          ],
          footnote:
            'Лайфхак: запомни, что в этом списке предлог стоит только у account FOR. После make up, represent, constitute и comprise сразу идёт число или доля.',
        },
        {
          type: 'table',
          title: 'Маркеры точности и приближения (из Lesson 2 Vocabulary)',
          intro:
            'На линейных и столбчатых графиках цифра часто лежит не точно на линии сетки. Эти слова помогают назвать её честно и академично.',
          headers: ['Смысл', 'Английские варианты', 'Пример'],
          rows: [
            ['Точно (=)', 'exactly, precisely', 'exactly 30% / precisely one in ten'],
            ['Примерно (~)', 'approximately, about, around, roughly, in the region of', 'roughly 55% / in the region of 40%'],
            ['Чуть меньше (<)', 'just under, slightly under, nearly, almost, close to', 'just under a quarter (24%), nearly half (48%)'],
            ['Заметно меньше (<<)', 'well under, considerably less than', 'well under 40% (например, 31%)'],
            ['Чуть больше (>)', 'just over, slightly over, marginally above', 'just over a third (35%), marginally above 60%'],
            ['Заметно больше (>>)', 'well over, considerably more than', 'well over three-quarters (79%)'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Две ловушки с процентами и долями',
          pairs: [
            {
              heading: 'percent vs percentage',
              leftLabel: 'percent (только рядом с числом)',
              leftRule: 'Всегда стоит сразу после цифры (40 percent = 40%). Без числа не употребляется.',
              leftExampleEn: 'Around 40 percent of respondents preferred online shopping.',
              leftExampleRu: 'Около 40 процентов респондентов предпочли онлайн-покупки.',
              rightLabel: 'percentage / proportion (без числа)',
              rightRule: 'Используется с прилагательными (a high/small percentage) и в обороте the percentage of.',
              rightExampleEn: 'A large percentage of respondents preferred online shopping.',
              rightExampleRu: 'Большой процент респондентов предпочёл онлайн-покупки.',
              takeaway: 'Есть число - пиши percent (или %). Нет числа - пиши percentage или proportion.',
            },
            {
              heading: 'percentage (%) vs percentage points (п. п.)',
              leftLabel: 'percent (относительный рост)',
              leftRule: 'Если доля выросла с 20% до 40%, она удвоилась (increased by 100%, или doubled).',
              leftExampleEn: 'Adult fiction sales more than doubled, from 20% to 45%.',
              leftExampleRu: 'Доля взрослой прозы выросла более чем вдвое, с 20% до 45%.',
              rightLabel: 'percentage points (разница между двумя %)',
              rightRule: 'Когда вычитаешь один процент из другого (45% - 20% = 25), корректнее сказать 25 percentage points.',
              rightExampleEn: 'Between 1972 and 1992, adult fiction rose by 5 percentage points, from 20% to 25%.',
              rightExampleRu: 'С 1972 по 1992 год доля взрослой прозы выросла на 5 процентных пунктов, с 20% до 25%.',
              takeaway: 'Фраза «rose by 5 percentage points» звучит исключительно грамотно и точно (прямо из разборов Graphs.pdf).',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого абзаца по круговой диаграмме (книжный магазин 1972-2012 из Graphs.pdf)',
          chart: {
            kind: 'pie',
            title: 'Book sales by genre (2012)',
            subtitle: 'Percentage of total sales',
            items: [
              { label: 'Adult fiction', value: 45, color: '#2563eb' },
              { label: 'Children\'s fiction', value: 25, color: '#f97316' },
              { label: 'Others', value: 12, color: '#0284c7' },
              { label: 'Travel', value: 10, color: '#eab308' },
              { label: 'Biography', value: 8, color: '#64748b' },
            ],
          },
          segments: [
            {
              en: 'In 2012, adult fiction accounted for 45% of all sales,',
              tag: 'Лидер через account for',
              note: 'Начинаем с самого крупного сектора и используем главный академический глагол для долей.',
              color: 'blue',
            },
            {
              en: 'making up just under half of the market.',
              tag: 'Перефраз процента в дробь',
              note: '45% красиво расшифровано как «чуть меньше половины» через причастный оборот making up.',
              color: 'emerald',
            },
            {
              en: 'Children\'s fiction represented exactly a quarter (25%),',
              tag: 'Смена глагола + точная дробь',
              note: 'Заменили account for на represent и подали 25% через «ровно четверть».',
              color: 'indigo',
            },
            {
              en: 'whereas travel books constituted one in ten sales and biography made up a small fraction, at 8%.',
              tag: 'Контраст + мелкие секторы',
              note: 'Два маленьких сектора объединили в одно предложение через whereas, показав дроби one in ten и a small fraction.',
              color: 'amber',
            },
          ],
          fullRu:
            'В 2012 году на взрослую художественную литературу приходилось 45% всех продаж, что составляло чуть меньше половины рынка. Детская литература занимала ровно четверть (25%), тогда как книги о путешествиях составляли одну десятую продаж, а биографии - небольшую долю в 8%.',
        },
        {
          type: 'traps',
          title: '5 частых ошибок с процентами и долями',
          items: [
            {
              wrong: 'Food posts represented for 21% of the total.',
              right: 'Food posts represented 21% of the total. (или: accounted for 21%.)',
              why: 'Студенты переносят предлог for из account for на остальные глаголы (make up, represent, constitute, comprise).',
              checkTip: 'Только account FOR. У остальных четырёх предлога нет.',
            },
            {
              wrong: 'The percent of people using smartphones grew sharply.',
              right: 'The percentage of people using smartphones grew sharply.',
              why: 'Без конкретного числа перед ним слово percent ставить нельзя.',
              checkTip: 'Видишь «the ___ of» - всегда пиши percentage или proportion.',
            },
            {
              wrong: 'About 48% is half of the respondents.',
              right: 'About 48% is just under half of the respondents.',
              why: 'Называть 48% просто «half» неточно, а «just under half» или «almost half» показывает аккуратность с данными.',
              checkTip: 'Для 46-49% бери just under / nearly half, для 51-54% бери just over half.',
            },
            {
              wrong: 'The vast majority of people (55%) chose drama.',
              right: 'Over half of respondents (55%) chose drama.',
              why: 'Выражение «the vast majority» (подавляющее большинство) подходит для 80-95%, но никак не для 55%.',
              checkTip: 'Для 55-65% говори «over half» или «a slight majority», а «the vast majority» береги для 80%+.',
            },
            {
              wrong: 'Others comprised of 12% of total sales.',
              right: 'Others comprised 12% of total sales.',
              why: 'Глагол comprise в активном залоге уже включает смысл «включать в себя / составлять» и не требует предлога of.',
              checkTip: 'Запомни: consist OF, но comprise БЕЗ of.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Чередуй 5 глаголов доли (account for, make up, represent, constitute, comprise), переводи наглядные проценты в дроби (a quarter, a third, just under half) и не путай percent с percentage.',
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
      {
        id: 'm1-l5-e13',
        stage: 2,
        type: 'error_spotter',
        source: 'sorokina_course',
        sourceRef: 'Lesson 2, стр. 9 и Graphs.pdf',
        prompt: 'Найди лишнее слово в предложении с глаголом comprise',
        segments: [
          'In 2012,',
          'travel books',
          'comprised of',
          'exactly one in ten',
          'sales.',
        ],
        errorIndex: 2,
        correctedSegment: 'comprised',
        explanation:
          'Глагол comprise в активном залоге употребляется без предлога of (в отличие от consist of). Правильно: «comprised exactly one in ten sales».',
      },
    ],
  },
  {
    id: 'm1-l6-numbers-ranking',
    moduleId: 'module-1-task1',
    order: 6,
    stageGroup: {
      number: 2,
      title: 'Цифры, доли и статичные рейтинги',
      description:
        'Учимся называть показатели без ошибок, описывать проценты дробями и строить рейтинги без повтора глагола was.',
    },
    title: 'Числа, рейтинги и статичные показатели',
    subtitle: 'Как описать таблицу или столбцы без повтора «was»',
    estimatedMinutes: 10,
    source: 'tutor_pdf',
    sourcePages: 'стр. 10-12',
    theory: {
      summary:
        'Не все графики двигаются во времени: часто попадаются таблицы за один год или столбчатые диаграммы без лет. Здесь нельзя использовать слова «рос» и «падал» - нужно красиво расставить категории по местам и назвать их точные значения. Для этого ты будешь менять три «ракурса камеры»: отметка на шкале, место в рейтинге и живой тематический глагол.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2 из 4: Цифры и показатели',
          whereInEssay:
            'Основной инструмент для Body 1 и Body 2 в статичных графиках (таблицах, столбцах за один год) и для фиксации стартовых и финальных точек в динамике.',
          prevLink:
            'В Уроке 4 ты освоил figure, в Уроке 5 - проценты и дроби. Теперь учимся работать с любыми числами (миллионы, фунты, места в рейтинге).',
          currentGoal:
            'Научиться чередовать 3 способа подачи числа (stood at / ranked first / attracted visitors), правильно использовать followed by и не путать fewest с least.',
          nextLink:
            'С Урока 7 мы переходим к Этапу 3: запускаем график в движение и разбираем тренды, предлоги разницы и время.',
        },
        {
          type: 'visual',
          kind: 'static_ranking',
          title: 'Лестница рейтинга: как расставить категории от 1-го места к последнему',
          caption:
            'Когда категорий 4-6, не описывай их в случайном порядке. Иди сверху вниз (от лидера к аутсайдеру) или сгруппируй лидеров отдельно от аутсайдеров.',
        },
        {
          type: 'decision',
          title: '3 ракурса, чтобы ни разу не повторить скучный глагол «was»',
          cases: [
            {
              condition: 'Ракурс 1: нужно точно зафиксировать отметку на оси',
              choice: 'stand at (stood at) / have a figure of / record',
              why: 'Глагол stand at буквально означает «стоять на отметке». Он идеально подходит для старта периода и статичных точек.',
              exampleEn: 'In 2009, France recorded 76 million tourist arrivals, while the figure for Italy stood at 44 million.',
              exampleRu: 'В 2009 году Франция зафиксировала 76 миллионов визитов туристов, тогда как показатель Италии находился на уровне 44 миллионов.',
            },
            {
              condition: 'Ракурс 2: нужно показать место в списке и разрыв',
              choice: 'rank first/second/last, at X / by far the highest / followed closely by',
              why: 'Рейтинговые формулы позволяют в одном предложении описать сразу 2-3 столбца по убыванию.',
              exampleEn: 'France ranked first at 76 million, followed by the USA at 66 million.',
              exampleRu: 'Франция заняла первое место с 76 миллионами, за ней следовали США с 66 миллионами.',
            },
            {
              condition: 'Ракурс 3: хочется оживить текст действием',
              choice: 'Сделай категорию подлежащим + тематический глагол (attract, spend, consume, produce)',
              why: 'Когда подлежащим становятся сами люди, семьи или компании, предложение читается намного живее.',
              exampleEn: 'Wildberries attracted the most visitors, whereas Yandex Market attracted the fewest.',
              exampleRu: 'Wildberries привлекал больше всего посетителей, тогда как Яндекс Маркет привлекал меньше всего.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Готовые формулы для рейтингов, равенства и отрывов',
          headers: ['Конструкция', 'Перевод', 'Когда уместна'],
          rows: [
            ['by far the highest / most popular', 'с большим отрывом самый высокий', 'Только когда лидер опережает 2-е место действительно заметно.'],
            ['slightly higher than / marginally ahead of', 'немного выше / чуть впереди', 'Когда два столбца почти равны (например, 55 млн и 56 млн).'],
            ['followed closely by / followed distantly by', 'сразу за ним / с большим отставанием за ним', 'Показывает 2-е место и сразу даёт понять размер разрыва.'],
            ['had equal figures / tied at 20%', 'имели равные показатели / делили место на уровне 20%', 'Когда две категории совпадают (например, Spain и UK по 55 млн).'],
            ['ranked last / lagged behind at', 'занял последнее место / отставал с показателем', 'Для аутсайдера списка.'],
            ['the former ... while the latter ...', 'первый ..., тогда как второй ...', 'Чтобы не повторять названия двух только что упомянутых стран.'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Две частые путаницы в рейтингах',
          pairs: [
            {
              heading: 'the fewest vs the least',
              leftLabel: 'the fewest + исчисляемые (мн. ч.)',
              leftRule: 'Люди, посетители, посты, автомобили, билеты - всё, что считается поштучно.',
              leftExampleEn: 'Yandex Market attracted the fewest visitors of the three platforms.',
              leftExampleRu: 'Яндекс Маркет привлёк меньше всего посетителей среди трёх платформ.',
              rightLabel: 'the least + неисчисляемые или как наречие',
              rightRule: 'Деньги, вода, время, энергия, либо в связке «тратить/потреблять меньше всего».',
              rightExampleEn: 'Older people spent the least money on cinema tickets.',
              rightExampleRu: 'Пожилые люди тратили меньше всего денег на билеты в кино.',
              takeaway: 'Можно посчитать поштучно - fewest. Нельзя посчитать или это глагол «тратить меньше всего» - least.',
            },
            {
              heading: 'followed by (в рейтинге) vs followed by (во времени)',
              leftLabel: 'Порядок категорий (убывание в списке)',
              leftRule: 'В статичных графиках followed by означает «на следующем месте по величине».',
              leftExampleEn: 'Others led the market at 25%, followed by adult fiction and biography at 20% each.',
              leftExampleRu: 'Категория «Другое» лидировала с 25%, за ней шли взрослая проза и биографии по 20% каждая.',
              rightLabel: 'Не путай с «потом по времени»',
              rightRule: 'Если пишешь про хронологию, уточняй год или слово «a sharp rise, followed by a decline».',
              rightExampleEn: 'There was a sharp rise in 2010, followed by a gradual decline until 2015.',
              rightExampleRu: 'В 2010 году произошёл резкий рост, за которым последовало постепенное снижение до 2015 года.',
              takeaway: 'Конструкция универсальна, но следи, чтобы контекст ясно показывал: это рейтинг или следующий этап во времени.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор живого абзаца по таблице (International Tourist Arrivals из Graphs.pdf)',
          chart: {
            kind: 'table',
            title: 'International Tourist Arrivals (millions)',
            headers: ['Country', '2009', '2010', '% Change'],
            rows: [
              ['France', '76', '76', '0%'],
              ['USA', '66', '67', '+1.5%'],
              ['Spain', '55', '56', '+1.8%'],
              ['UK', '55', '57', '+3.6%'],
              ['Hong Kong', '10', '9', '-10%'],
            ],
          },
          segments: [
            {
              en: 'In both years, France was by far the most visited country, recording 76 million arrivals.',
              tag: 'Лидер с отрывом',
              note: 'Отрыв от 2-го места 10 миллионов, поэтому усиление by far полностью оправдано.',
              color: 'blue',
            },
            {
              en: 'The USA ranked second, standing at 66 million in 2009 and rising slightly to 67 million in 2010.',
              tag: 'Второе место + stand at',
              note: 'Сменили конструкцию на ranked second и стоящее значение через standing at.',
              color: 'emerald',
            },
            {
              en: 'Spain and the UK had equal figures in 2009 (55 million each),',
              tag: 'Объединение равных значений',
              note: 'Вместо двух скучных предложений про 55 млн объединили две страны фразой equal figures.',
              color: 'indigo',
            },
            {
              en: 'whereas Hong Kong attracted the fewest tourists, lagging far behind at just 9 million in 2010.',
              tag: 'Аутсайдер + fewest',
              note: 'Использовали тематический глагол attracted, корректное fewest (tourists исчисляемые) и lag behind.',
              color: 'amber',
            },
          ],
          fullRu:
            'В оба года Франция была с большим отрывом самой посещаемой страной, зафиксировав 76 миллионов визитов. США занимали второе место с показателем 66 миллионов в 2009 году и небольшим ростом до 67 миллионов в 2010 году. Испания и Великобритания имели равные показатели в 2009 году (по 55 миллионов), тогда как Гонконг привлёк меньше всего туристов, сильно отставая на уровне всего 9 миллионов в 2010 году.',
        },
        {
          type: 'traps',
          title: '5 частых ошибок в числах и рейтингах',
          items: [
            {
              wrong: 'In 2009, the figure for Italy stood in 44 million.',
              right: 'In 2009, the figure for Italy stood at 44 million.',
              why: 'Перед конкретной отметкой на шкале после stand и rank всегда стоит предлог AT (как точка на линейке).',
              checkTip: 'stood AT, ranked first AT, peaked AT - везде точка = AT.',
            },
            {
              wrong: 'Yandex Market attracted the least visitors.',
              right: 'Yandex Market attracted the fewest visitors.',
              why: 'Visitors можно посчитать поштучно, поэтому нужна превосходная степень от few (the fewest), а не от little (the least).',
              checkTip: 'Видишь множественное число (visitors, posts, cars) - ставь fewest.',
            },
            {
              wrong: 'The figure for the UK was by far higher than that for Spain in 2010 (57 million vs 56 million).',
              right: 'The figure for the UK was slightly higher than that for Spain in 2010 (57 million vs 56 million).',
              why: 'Разница в 1 миллион при базе 56 миллионов это меньше 2%. Называть это «by far» (с огромным отрывом) - фактическая ошибка.',
              checkTip: 'Береги «by far» только для реально заметного отрыва.',
            },
            {
              wrong: 'France ranked the first place at 76 million.',
              right: 'France ranked first, at 76 million.',
              why: 'После глагола rank не нужно слово place и артикль the: просто rank first / second / third / last.',
              checkTip: 'rank first (без the и без place), либо took first place.',
            },
            {
              wrong: 'Germany was 24 million and China was 34 million.',
              right: 'Germany recorded 24 million arrivals, while China accounted for 34 million.',
              why: 'Страна не может «быть 24 миллионами» - называй действие или показатель (recorded, stood at, attracted).',
              checkTip: 'Если поймал себя на «Country was 24 million», замени was на recorded или had a figure of.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Чтобы не повторять «was», чередуй три ракурса: отметка (stood at), место в списке (ranked first, followed by, equal figures) и живое действие (attracted the fewest / spent the least).',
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
