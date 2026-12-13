import type { Lesson } from '../types/curriculum';

export const M1_PART4_LESSONS: Lesson[] = [
  {
    id: 'm1-l9-comparisons-verbs-linkers',
    moduleId: 'module-1-task1',
    order: 9,
    stageGroup: {
      number: 4,
      title: 'Сравнения, связки и сборка работы',
      description:
        'Учимся соединять факты в связные сравнения, подбирать живые глаголы под тему и проверять готовую работу по чек-листу.',
    },
    title: 'Сравнения, глаголы по темам и связки',
    subtitle: 'Как сравнивать цифры в разы и п. п., менять «use» и не ошибаться в запятых',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'стр. 19-23',
    theory: {
      summary:
        'В каждом задании Task 1 написано «make comparisons where relevant». Если просто перечислить значения по очереди, балл за Task Achievement и Coherence останется средним. Этот урок собирает воедино все способы сравнения цифр (в разы, в процентных пунктах, на равных), 12 тематических глаголов вместо скучного «use» и строгие правила пунктуации для связок контраста.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 4 из 4: Сравнения и связность',
          whereInEssay:
            'Склеивает разрозненные факты внутри Body 1 и Body 2 в единый аналитический текст и даёт плавный переход между абзацами.',
          prevLink:
            'В Уроках 4-8 ты научился называть числа, доли, рейтинги, тренды и время. Теперь пора положить категории на весы и сравнить их друг с другом.',
          currentGoal:
            'Освоить кратные сравнения (twice as many/much as), percentage points, 12 тематических глаголов и чётко различать союзы внутри предложения (while/whereas) и вводные связки между предложениями (However, In contrast).',
          nextLink:
            'В финальном Уроке 10 ты соединишь всё пройденное в полные тексты и проверишь их по официальному чек-листу.',
        },
        {
          type: 'visual',
          kind: 'comparison_bridge',
          title: 'Главное правило пунктуации связок контраста',
          caption:
            'Ошибка с запятой перед however (comma splice) - одна из самых частых потерь баллов по грамматике. Разделяй в голове союзы (внутри одного предложения) и вводные слова (с нового предложения).',
        },
        {
          type: 'decision',
          title: 'Как красиво сравнить две цифры на графике',
          cases: [
            {
              condition: 'Нужно назвать точную числовую разницу (на сколько штук или п. п. больше)',
              choice: '15,000 more visitors than ... / 11 percentage points higher than ...',
              why: 'Для штук ставится число + more + сущ. + than (или more/fewer с исчисляемыми, more/less с неисчисляемыми). Для процентов - percentage points (38% - 27% = 11 p.p.).',
              exampleEn: 'Wildberries attracted 15,000 more visitors than Ozon, while fitness was 11 percentage points higher than pets.',
              exampleRu: 'Wildberries привлёк на 15 тысяч посетителей больше, чем Ozon, а доля фитнеса была на 11 п. п. выше доли животных.',
            },
            {
              condition: 'Одно число больше другого в 1.5, 2 или 3 раза',
              choice: 'one and a half times / twice / three times as high as ... / more than twice that of ... / doubled / tripled / halved',
              why: 'Кратные сравнения (включая «almost twice as high as») экономят слова и показывают умение оценивать масштаб разрыва.',
              exampleEn: 'The figure for A was one and a half times as high as that for B, while London had more than twice as many students as Paris.',
              exampleRu: 'Показатель A был в полтора раза выше показателя B, а в Лондоне было более чем вдвое больше студентов, чем в Париже.',
            },
            {
              condition: 'Две категории нужно сопоставить компактно в одном предложении',
              choice: 'compared with / compared to / ..., respectively',
              why: 'Compared with мгновенно привязывает второе число, а respectively распределяет два значения по двум категориям в строгом порядке.',
              exampleEn: 'Turkey and China surged by 33% and 55%, respectively.',
              exampleRu: 'Показатели Турции и Китая резко выросли на 33% и 55% соответственно.',
            },
            {
              condition: 'Показатели почти равны или совпадают',
              choice: 'as high as / not as high as / similar to / the same as',
              why: 'Обрати внимание на предлоги: similar всегда с TO, а the same всегда с AS.',
              exampleEn: 'The popularity of the art gallery is as high as that of the history museum, while tram use was similar to bus use.',
              exampleRu: 'Популярность художественной галереи так же высока, как и исторического музея, а доля трамваев была близка к автобусам.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Живые глаголы по всем 12 экзаменационным темам (стр. 21 памятки)',
          headers: ['Тема графика', 'Точные глаголы', 'Пример использования'],
          rows: [
            ['Выбор и предпочтения', 'opt for, choose, select, favour, prefer (только если опрос мнений!)', '40% of respondents selected online courses.'],
            ['Посещение (сайты, места)', 'visit, attract, use a platform', 'Wildberries attracted the most visitors during the day.'],
            ['Рестораны и питание вне дома', 'eat out, dine out', 'Young adults dined out twice as often as older groups.'],
            ['Покупки и расходы', 'purchase, buy, spend money on', 'Customers purchased twice as many e-books in 2020.'],
            ['Доходы и бюджет', 'earn, allocate to, pay for, invest in', 'Local authorities allocated 75% of the budget to salaries.'],
            ['Технологии и интернет', 'use, access, own', 'Over 80% of households owned a computer and accessed the web daily.'],
            ['Транспорт и дорога', 'commute, travel by, drive, cycle, walk', 'Most residents commuted to work by train.'],
            ['Досуг и спорт', 'participate in, attend, watch', 'Fewer teenagers participated in team sports by 2020.'],
            ['Время (чем занимались)', 'spend time + V-ing', 'Young adults spent the most time watching films.'],
            ['Производство и потребление', 'produce, manufacture, consume', 'Households consumed considerably less milk by 2015.'],
            ['Образование и работа', 'enrol in, graduate from, work in, be employed in', 'Enrolments in IT courses doubled over the decade.'],
            ['Доли и части целого', 'account for, make up, represent, constitute', 'Fitness accounted for 38% of all posts.'],
          ],
          footnote:
            'Осторожно со словом prefer: если на графике просто показано, сколько людей ездили на автобусе, пиши travelled by bus / commuted by bus, а не preferred (возможно, у них просто не было машины).',
        },
        {
          type: 'table',
          title: 'Как не повторять числа однообразно: 4 шаблона (п. 9.6) и 3 роли while/whereas',
          headers: ['Приём / конструкция', 'Зачем нужна', 'Пример'],
          rows: [
            ['more/fewer + исч. vs more/less + неисч.', 'Сравнение объёмов без повтора higher/lower', 'Ozon had fewer visitors than Wildberries, while elders spent less money.'],
            ['..., at 38% and 27%, respectively', 'Заменяет два отдельных предложения с was', 'Pets and food accounted for 27% and 21%, respectively.'],
            ['..., compared with 14% for other content', 'Компактно привязывает вторую цифру через предлог', 'Fitness made up 38%, compared with 14% for other content.'],
            ['higher than that for B / those for B and C', 'Убирает повтор слова figure / figures в сравнении', 'The figure for Ozon was higher than that for Yandex Market.'],
            ['while / whereas (3 роли в тексте)', '1) Mixed Intro, 2) контраст в Overview, 3) цифры в Body', 'The line graph illustrates..., while the pie chart shows...'],
          ],
        },
        {
          type: 'table',
          title: 'Связки для переходов, добавления и контраста (из Lesson 2 Vocabulary)',
          headers: ['Задача связки', 'Английские выражения', 'Пунктуация и нюанс'],
          rows: [
            ['Переход к новой группе (старт Body 2)', 'Regarding ..., Turning to ..., As for ..., Taking a closer look at ...', 'После вводной фразы ставь запятую: «Turning to the pie chart, ...».'],
            ['Контраст внутри предложения', 'while, whereas, although, compared with', 'Запятая перед while/whereas. После while/whereas идёт подлежащее + глагол.'],
            ['Контраст между предложениями', 'However, In contrast, By contrast, On the other hand,', 'Точка или точка с запятой ДО связки, запятая сразу ПОСЛЕ.'],
            ['Контраст с существительным', 'Despite + сущ./V-ing, In contrast to + сущ.', 'После despite нет предлога of! Например: Despite falling to 9%, ...'],
            ['Сходство и добавление', 'Similarly, Likewise, Moreover, Furthermore, In addition,', 'Ставятся в начале нового предложения с запятой после них.'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Три частые грамматические пары в сравнениях',
          pairs: [
            {
              heading: 'twice as MANY as vs twice as MUCH as',
              leftLabel: 'twice as MANY + исчисляемые (мн. ч.)',
              leftRule: 'Люди, посетители, машины, билеты, посты.',
              leftExampleEn: 'Wildberries attracted twice as many visitors as Yandex Market.',
              leftExampleRu: 'Wildberries привлёк вдвое больше посетителей, чем Яндекс Маркет.',
              rightLabel: 'twice as MUCH + неисчисляемые (ед. ч.)',
              rightRule: 'Деньги, вода, время, энергия, молоко.',
              rightExampleEn: 'Families spent twice as much money on housing as on leisure.',
              rightExampleRu: 'Семьи тратили на жильё вдвое больше денег, чем на досуг.',
              takeaway: 'Проверяй существительное: во множественном числе ставь many, в единственном неисчисляемом - much.',
            },
            {
              heading: 'Despite (+ сущ. / V-ing) vs Although (+ полное предложение)',
              leftLabel: 'Despite + существительное или глагол с -ing',
              leftRule: 'После despite нельзя ставить подлежащее + личный глагол (и нельзя писать despite of!).',
              leftExampleEn: 'Despite the initial decline (или: Despite falling to 9%), the figure soon recovered.',
              leftExampleRu: 'Несмотря на начальный спад (снижение до 9%), показатель вскоре восстановился.',
              rightLabel: 'Although + подлежащее + глагол',
              rightRule: 'Если хочешь написать целое предложение с глаголом, бери although или though.',
              rightExampleEn: 'Although the figure fell to 9% initially, it soon recovered.',
              rightExampleRu: 'Хотя сначала показатель упал до 9%, вскоре он восстановился.',
              takeaway: 'Если хочется добавить подлежащее после despite, используй оборот «Despite the fact that...».',
            },
            {
              heading: 'similar TO vs the same AS',
              leftLabel: 'similar TO',
              leftRule: 'После similar всегда ставится предлог to (никогда не as и не with).',
              leftExampleEn: 'The share of Spain was similar to that of the UK.',
              leftExampleRu: 'Доля Испании была схожа с долей Великобритании.',
              rightLabel: 'the same AS',
              rightRule: 'После the same всегда ставится as (никогда не to и не like).',
              rightExampleEn: 'Spending on transport remained the same as in 2017.',
              rightExampleRu: 'Расходы на транспорт остались такими же, как в 2017 году.',
              takeaway: 'Запомни жёсткие пары: similar TO, the same AS, different FROM.',
            },
            {
              heading: 'In contrast to (+ сущ.) vs By contrast, / In contrast, (+ предложение)',
              leftLabel: 'In contrast to + именная группа',
              leftRule: 'Открывает сравнение с конкретным объектом или показателем, после него идёт запятая и главное предложение.',
              leftExampleEn: 'In contrast to Asia, which grew, Europe experienced a decline.',
              leftExampleRu: 'В отличие от Азии, которая выросла, в Европе наблюдался спад.',
              rightLabel: 'By contrast, / In contrast, + целое предложение',
              rightRule: 'Ставится в начале нового предложения (или после точки с запятой) с обязательной запятой.',
              rightExampleEn: 'Fitness accounted for 38%. By contrast, other content made up only 14%.',
              rightExampleRu: 'На фитнес приходилось 38%. Напротив, прочий контент составлял лишь 14%.',
              takeaway: 'Есть «to» - жди существительное; стоит запятая сразу после слова - пиши целое предложение.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор сравнительного абзаца (Police Budget 2017-2018 из Graphs.pdf)',
          segments: [
            {
              en: 'Regarding budgetary allocation,',
              tag: 'Плавный переход к новой теме',
              note: 'Связка Regarding сразу сигнализирует экзаменатору, что мы перешли от таблицы доходов к круговым диаграммам расходов.',
              color: 'blue',
            },
            {
              en: 'three-quarters of the police budget was spent on salaries in 2017.',
              tag: 'Дробь + пассив + spent on',
              note: '75% заменили на three-quarters, а глагол spent поставили в пассив с точным предлогом on.',
              color: 'emerald',
            },
            {
              en: 'However, the following year the proportion decreased to 69%.',
              tag: 'Точка + However + запятая',
              note: 'Безупречная пунктуация: новое предложение, вводное слово However, запятая.',
              color: 'indigo',
            },
            {
              en: 'In contrast, the share allocated to technology rose from 8% to 14%, whereas spending on buildings and transport remained unchanged at 17%.',
              tag: 'Двойной контраст (In contrast + whereas)',
              note: 'В одном предложении соединили и рост технологий, и стабильность зданий через правильные связки.',
              color: 'amber',
            },
          ],
          fullRu:
            'Что касается распределения бюджета, три четверти средств полиции в 2017 году тратилось на зарплаты. Однако в следующем году эта доля снизилась до 69%. Напротив, доля, выделенная на технологии, выросла с 8% до 14%, тогда как расходы на здания и транспорт остались неизменными на уровне 17%.',
        },
        {
          type: 'traps',
          title: '6 частых ошибок в сравнениях и связках',
          items: [
            {
              wrong: 'The number of posts fell in 2023, however, it recovered in 2024.',
              right: 'The number of posts fell in 2023. However, it recovered in 2024.',
              why: 'Нельзя соединять два самостоятельных предложения запятой со словом however. Нужна точка или точка с запятой.',
              checkTip: 'Видишь however в середине? Проверь, стоит ли перед ним точка (.) или точка с запятой (;).',
            },
            {
              wrong: 'Despite of the initial drop, sales grew sharply.',
              right: 'Despite the initial drop, sales grew sharply. (или: In spite of the initial drop, ...)',
              why: 'После despite предлог of никогда не ставится (он есть только в выражении in spite of).',
              checkTip: 'Despite = без of. In spite = с of.',
            },
            {
              wrong: 'The figure for Spain was similar as that for the UK.',
              right: 'The figure for Spain was similar to that for the UK.',
              why: 'Перепутали предлоги у similar и the same.',
              checkTip: 'similar TO, но the same AS.',
            },
            {
              wrong: 'The share of cycling was 11% higher than walking (38% vs 27%).',
              right: 'The share of cycling was 11 percentage points higher than that of walking.',
              why: 'Разница между 38% и 27% это 11 процентных пунктов (percentage points), плюс нужно сравнивать долю с долей (that of walking).',
              checkTip: 'Если вычитаешь один процент из другого, пиши percentage points.',
            },
            {
              wrong: 'In contrast to Asia, Europe declined. (когда до этого про Азию ничего не сказали)',
              right: 'In contrast to Asia, which rose to 45%, Europe declined to 28%.',
              why: 'Связка In contrast to должна ссылаться на уже понятный факт (либо добавь уточнение через which).',
              checkTip: 'Проверяй, ясно ли читателю, в чём именно состоит контраст.',
            },
            {
              wrong: '40% of commuters preferred travelling by bus. (в графике про реальные поездки)',
              right: '40% of commuters travelled by bus.',
              why: 'Если в задании нет слова «preferences / favourite», не приписывай людям предпочтения - описывай сам факт действия.',
              checkTip: 'Используй prefer только когда в условии прямо указан опрос предпочтений.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      '1-2 точных сравнения в каждом Body (percentage points, twice as many/much, compared with, respectively) + живые тематические глаголы + верная пунктуация связок (while/whereas внутри, . However, между) выводят текст на высокий балл.',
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
      {
        id: 'm1-l9-e16',
        stage: 2,
        type: 'error_spotter',
        source: 'sorokina_course',
        sourceRef: 'Lesson 2, стр. 14',
        prompt: 'Найди грамматическую ошибку в связке контраста',
        segments: [
          'Despite of',
          'the initial decline',
          'to 9%,',
          'the figures soon',
          'recovered.',
        ],
        errorIndex: 0,
        correctedSegment: 'Despite',
        explanation:
          'После despite предлог of никогда не ставится (он нужен только в выражении in spite of).',
      },
      {
        id: 'm1-l9-e17',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Впиши 2 слова для компактного сравнения («по сравнению с»)',
        hint: 'c... w... (или i... c... w...)',
        sentenceWithGap: 'Fitness accounted for 38% of all posts, ___ 14% for other content.',
        inputMode: 'type',
        placeholder: '2 слова на английском...',
        acceptedAnswers: ['compared with', 'compared to', 'in comparison with'],
        explanation:
          '«compared with» (или «in comparison with») позволяет сравнить две цифры без второго полного предложения.',
      },
      {
        id: 'm1-l9-e18',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 22',
        prompt: 'Впиши 2 слова для перехода к круговой диаграмме в начале Body 2 («Что касается»)',
        hint: 'A... f... или T... t...',
        sentenceWithGap: '___ the pie chart, fitness accounted for the largest share.',
        inputMode: 'type',
        placeholder: '2 слова с заглавной буквы...',
        acceptedAnswers: ['As for', 'Turning to', 'Regarding'],
        explanation:
          'Связки «As for», «Turning to» и «Regarding» плавно переключают внимание читателя на второй график.',
      },
      {
        id: 'm1-l9-e19',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Собери сравнение с точной числовой разницей (15 000)',
        cue: '«Wildberries привлёк на 15 000 посетителей больше, чем Ozon.»',
        chips: [
          'Wildberries attracted',
          '15,000 more visitors',
          'than Ozon.',
          '15,000 visitors more',
        ],
        acceptedSentences: [
          'Wildberries attracted 15,000 more visitors than Ozon.',
        ],
        explanation:
          'Порядок слов в английском: число + more + существительное + than (15,000 more visitors than).',
      },
      {
        id: 'm1-l9-e20',
        stage: 1,
        type: 'error_spotter',
        source: 'tutor_pdf',
        sourceRef: 'стр. 23',
        prompt: 'Найди ошибку в вводной связке контраста в начале предложения',
        segments: [
          'Fitness accounted for 38%.',
          'In contrast to,',
          'other content',
          'made up only 14%.',
        ],
        errorIndex: 1,
        correctedSegment: 'By contrast, (или In contrast,)',
        explanation:
          'После «In contrast to» обязательно идёт существительное («In contrast to fitness, ...»). Для начала нового предложения перед запятой нужно «By contrast,» или «In contrast,».',
      },
      {
        id: 'm1-l9-e21',
        stage: 1,
        type: 'matching',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19 и 22',
        prompt: 'Соедини роль связки или сравнения с правилом',
        explanation:
          'Помни про исчисляемость (fewer / less) и три разные задачи союза while в одном эссе.',
        pairs: [
          { id: 'wmix', left: 'while в Mixed Introduction', right: 'Соединяет описание двух разных графиков' },
          { id: 'wov', left: 'while в Overview', right: 'Противопоставляет лидера и аутсайдера без цифр' },
          { id: 'few', left: 'fewer + исчисляемые', right: 'fewer visitors / fewer posts' },
          { id: 'less', left: 'less + неисчисляемые', right: 'less money / less water' },
        ],
      },
      {
        id: 'm1-l9-e22',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 20',
        prompt: 'Впиши 2 слова для разницы между двумя процентами (38% - 27% = 11)',
        hint: 'p... p... (существительное во мн. ч.)',
        sentenceWithGap:
          'Fitness (38%) was 11 ___ higher than pets (27%).',
        inputMode: 'type',
        placeholder: '2 слова на английском...',
        acceptedAnswers: ['percentage points'],
        explanation:
          'Разница двух процентов по вычитанию всегда измеряется в percentage points.',
      },
      {
        id: 'm1-l9-e23',
        stage: 3,
        isNew: true,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 19-23',
        prompt: 'Переведи 2 сравнительных предложения с «twice as many... as» и «respectively»',
        taskInstruction:
          'Переведи: «Wildberries привлёк вдвое больше посетителей, чем Яндекс Маркет. Посты о животных и еде составляли 27% и 21% соответственно.»',
        minWords: 18,
        modelAnswer:
          'Wildberries attracted twice as many visitors as Yandex Market. Pet-related and food-related posts accounted for 27% and 21%, respectively.',
        alternativeAnswer:
          'Wildberries had twice as many visitors as Yandex Market, while pets and food made up 27% and 21%, respectively.',
        checklist: [
          'Использовано «twice as many visitors as» (many, так как visitors исчисляемые)',
          'Использовано «, respectively» в конце предложения после запятой',
          'Порядок цифр (27% и 21%) строго совпадает с порядком категорий',
        ],
        explanation:
          'Две самые полезные конструкции Stage 4 для сжатого сравнения данных.',
      },
    ],
  },
  {
    id: 'm1-l10-checklist-full-essays',
    moduleId: 'module-1-task1',
    order: 10,
    stageGroup: {
      number: 4,
      title: 'Сравнения, связки и сборка работы',
      description:
        'Учимся соединять факты в связные сравнения, подбирать живые глаголы под тему и проверять готовую работу по чек-листу.',
    },
    title: 'Чек-лист экзамена и сборка полных работ',
    subtitle: '4 критерия оценки, план на 20 минут и разбор готовых образцов',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'стр. 24-26',
    theory: {
      summary:
        'В финальном уроке все детали из Уроков 1-9 складываются в единую систему. Ты увидишь, по каким 4 критериям проверяют твою работу (из Graph description Checklist), как уложиться в 20 минут без спешки и как устроены два полных образца из памятки: типичный день маркетплейсов и смешанное задание с двумя графиками.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 4 из 4: Финальная сборка',
          whereInEssay:
            'Полный цикл написания работы целиком: планирование (3 минуты), письмо всех 4 абзацев (15 минут) и проверка по чек-листу (2 минуты).',
          prevLink:
            'В Уроках 1-9 ты освоил все строительные блоки: структуру, Introduction, Overview, figure, доли, рейтинги, тренды, время и сравнения.',
          currentGoal:
            'Научиться собирать целый текст 170-190 слов на незнакомом графике и ловить собственные ошибки за 2 минуты по 4 критериям экзамена.',
        },
        {
          type: 'visual',
          kind: 'checklist_pillars',
          title: 'По каким 4 критериям оценивают твою работу (Graph description Checklist)',
          caption:
            'Каждый критерий весит ровно 25% оценки. Сильный текст держится на всех четырёх опорах сразу: даже идеальный словарь не спасёт, если забыть Overview или написать меньше 150 слов.',
        },
        {
          type: 'decision',
          title: 'План на 20 минут и как сгруппировать Body 1 и Body 2',
          cases: [
            {
              condition: 'Минуты 1-3: Анализ и план (ещё ничего не пишем)',
              choice: 'Определи тип, время, 2 идеи для Overview и принцип деления на Body 1 и Body 2',
              why: 'Если начать писать с первой секунды, к середине текста закончится логика, и придётся зачёркивать абзацы.',
              exampleEn: 'Online marketplaces (no years) = Present Simple; Body 1: 08:00-17:00, Body 2: peak at 20:00 and drop to 23:00.',
              exampleRu: 'Маркетплейсы (без лет) = Present Simple; Body 1: 08:00-17:00, Body 2: пик в 20:00 и спад к 23:00.',
            },
            {
              condition: 'Минуты 4-18: Написание 4 абзацев (цель 170-190 слов)',
              choice: '4 абзаца по порядку: Intro (1-2 предл.), Overview (2 предл. без цифр), Body 1 (3-4 предл.) и Body 2 (3-4 предл.)',
              why: 'Чёткий ритм не даёт утонуть в мелких деталях и гарантирует нужный объём.',
              exampleEn: 'As for the pie chart, travel accounted for 42% of bookings, more than twice the share of business trips (18%).',
              exampleRu: 'Что касается круговой диаграммы, путешествия составляли 42% бронирований, что более чем вдвое превышало долю деловых поездок (18%).',
            },
            {
              condition: 'Минуты 19-20: Быстрая проверка по 5 точкам',
              choice: 'Проверь: 1) минимум 150 слов, 2) Overview без цифр, 3) единое время, 4) предлоги (by/of/in/to/at/between...and), 5) нет личного мнения',
              why: 'Две минуты холодной проверки почти всегда возвращают 0.5-1.0 балла, снятых за обидные опечатки.',
              exampleEn: 'By the end of the period, the figure had more than doubled.',
              exampleRu: 'К концу периода показатель более чем удвоился.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Финальный чек-лист самопроверки перед сдачей (из Checklist и памятки)',
          headers: ['Что проверить', 'Как должно быть', 'Красный флаг (исправь сразу)'],
          rows: [
            ['Объём и абзацы', '170-190 слов (минимум 150 слов), 4 абзаца без Conclusion', 'Меньше 150 слов, текст одним сплошным кирпичом или есть «In conclusion»'],
            ['Overview', 'Начинается с Overall, 2-3 главные особенности, без точных цифр', 'В Overview стоят проценты, суммы или выдуманные причины («because...»)'],
            ['Времена и пассив', 'Intro в Present; данные по годам графика (+ Past Perfect с by); процессы в Passive', 'Соскользнул с Past Simple на Present Simple в середине Body 2'],
            ['Точность данных', 'Честные приближения (just under, roughly), верные единицы, % vs p.p.', 'Назвал 48% «exactly half» или спутал % с percentage points'],
            ['Разнообразие', 'Чередуешь «глагол + наречие», «There was + прил. + сущ.», причастный оборот (reaching...)', 'Четыре предложения подряд начинаются с «The number of... increased»'],
            ['Предлоги и артикли', 'figure FOR, a figure OF, stood AT, increased BY, an increase OF/IN, between...AND, the + of-phrase', 'figure of Ozon, stood in 40%, between 2010 to 2020, despite of'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Два главных экзаменационных сценария из памятки (Essay 1 vs Essay 2)',
          pairs: [
            {
              heading: 'Essay 1 (Online marketplaces) vs Essay 2 (Mixed charts)',
              leftLabel: 'Essay 1: Один линейный график за типичный день',
              leftRule: 'Годов нет, поэтому весь текст идёт в Present Simple. Делим график по фазам дня: утро и день (08:00-17:00) в Body 1, вечерний пик (20:00) и спад к 23:00 в Body 2.',
              leftExampleEn: 'Wildberries reaches a peak of just over 70,000 visitors, followed closely by Ozon at nearly 70,000.',
              leftExampleRu: 'Wildberries достигает пика чуть выше 70 тысяч посетителей, сразу за ним идёт Ozon почти с 70 тысячами.',
              rightLabel: 'Essay 2: Два графика (Line graph + Pie chart)',
              rightRule: 'Годы 2021-2025, поэтому используем Past Simple. Во вступлении соединяем оба графика через while, в Overview упоминаем оба, Body 1 отдаём линейному графику, а Body 2 начинаем с «As for the pie chart,».',
              rightExampleEn: 'The line graph illustrates changes in birthday posts, while the pie chart shows the distribution by category.',
              rightExampleRu: 'Линейный график показывает изменения числа постов о днях рождения, а круговая диаграмма отражает распределение по категориям.',
              takeaway: 'Способ группировки всегда диктует сама картинка: для 1 графика дели по времени или трендам, для 2 графиков дели по графикам.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор мини-сборки из 4 абзацев (Mixed type: Police Budget 2017-2018 из Graphs.pdf)',
          intro:
            'Посмотри, как все 4 абзаца работают вместе на реальном смешанном задании (таблица доходов + круговые диаграммы расходов).',
          segments: [
            {
              en: 'The table details the sources of police funding in 2017 and 2018, while the pie charts illustrate how the budget was spent.',
              tag: '1. Introduction (while для 2 графиков)',
              note: 'Оба графика представлены в одном чётком предложении в Present Simple, без слова below.',
              color: 'blue',
            },
            {
              en: 'Overall, the total budget increased significantly, with local taxes being the main contributor to this rise, whereas salaries accounted for the largest share of spending despite declining slightly.',
              tag: '2. Overview (оба графика, без цифр)',
              note: 'Названы главные особенности и таблицы, и круговых диаграмм, при этом ни одной конкретной цифры.',
              color: 'emerald',
            },
            {
              en: 'In 2017, national government contributed £175.5m, rising slightly to £177.8m the following year. Meanwhile, funding from local taxes surged from £91.2m to £102.3m.',
              tag: '3. Body 1 (таблица + причастный оборот rising)',
              note: 'Точные числа с единицами (£m), причастный оборот rising slightly и плавная связка Meanwhile.',
              color: 'indigo',
            },
            {
              en: 'Regarding expenditure, salaries accounted for three-quarters of the budget in 2017 before falling to 69% in 2018. In contrast, the share for technology grew from 8% to 14%, while spending on buildings remained unchanged at 17%.',
              tag: '4. Body 2 (круги + дробь + контраст)',
              note: 'Открыли абзац связкой Regarding, перевели 75% в three-quarters и соединили остаток через In contrast и while.',
              color: 'amber',
            },
          ],
          fullRu:
            'Таблица подробно показывает источники финансирования полиции в 2017 и 2018 годах, тогда как круговые диаграммы иллюстрируют, как был потрачен бюджет. В целом общий бюджет заметно вырос, причём главным источником роста стали местные налоги, а на зарплаты приходилась наибольшая доля расходов, несмотря на её небольшое снижение. В 2017 году центральное правительство выделило 175,5 млн фунтов, а в следующем году сумма немного выросла до 177,8 млн. Тем временем финансирование из местных налогов резко увеличилось с 91,2 млн до 102,3 млн фунтов. Что касается расходов, три четверти бюджета в 2017 году ушли на зарплаты, прежде чем доля снизилась до 69% в 2018 году. Напротив, доля на технологии выросла с 8% до 14%, а расходы на здания остались неизменными на уровне 17%.',
        },
        {
          type: 'annotated_example',
          title: 'Полный эталон Essay 1: Online marketplaces (типичный день, Present Simple, стр. 25)',
          intro:
            'Годов на графике нет, поэтому все 4 абзаца написаны в Present Simple. Обрати внимание на логику деления дня: 08:00-17:00 в Body 1, пик 20:00 и спад до 23:00 в Body 2.',
          segments: [
            {
              en: 'The line graph illustrates changes in the number of visitors to three online marketplaces, namely Wildberries, Ozon and Yandex Market, during a typical day.',
              tag: '1. Introduction (Present Simple)',
              note: 'Перефразирована тема, перечислены три площадки через namely, указано время (during a typical day).',
              color: 'blue',
            },
            {
              en: 'Overall, all three marketplaces follow a similar pattern, with visitor numbers increasing until 20:00 before declining. Wildberries attracts the most visitors throughout the day, while Yandex Market has the lowest figures.',
              tag: '2. Overview (без цифр)',
              note: 'Два предложения: общая кривая до 20:00 и спад после, плюс лидер и аутсайдер. Ни одной конкретной цифры.',
              color: 'emerald',
            },
            {
              en: 'At 08:00, Wildberries has just under 20,000 visitors, compared with around 15,000 for Ozon and under 10,000 for Yandex Market. Thereafter, visitor numbers rise steadily on all three platforms, reaching just under 50,000, roughly 40,000 and around 35,000, respectively, at 17:00.',
              tag: '3. Body 1 (08:00-17:00)',
              note: 'Использованы приближения (just under, roughly, around), предлоги at, compared with и причастный оборот reaching... respectively.',
              color: 'indigo',
            },
            {
              en: 'Between 17:00 and 20:00, visitor numbers grow considerably. Wildberries reaches a peak of just over 70,000 visitors, followed closely by Ozon at nearly 70,000, while the figure for Yandex Market stands at around 50,000. After 20:00, visitor numbers fall sharply. By 23:00, Wildberries has approximately one and a half times as many visitors as Yandex Market, at around 45,000 and 30,000, respectively. The corresponding figure for Ozon is about 35,000.',
              tag: '4. Body 2 (17:00-23:00)',
              note: 'Пик через reaches a peak of, 2-е место через followed closely by, кратное сравнение one and a half times as many... as и ссылка the corresponding figure for.',
              color: 'amber',
            },
          ],
          fullRu:
            'Линейный график показывает изменения числа посетителей трёх онлайн-маркетплейсов, а именно Wildberries, Ozon и Яндекс Маркета, в течение типичного дня. В целом все три площадки следуют схожей модели: число посетителей растёт до 20:00, прежде чем снизиться. Wildberries привлекает больше всего посетителей на протяжении дня, тогда как у Яндекс Маркета самые низкие показатели. В 08:00 у Wildberries чуть меньше 20 тысяч посетителей по сравнению с примерно 15 тысячами у Ozon и менее 10 тысячами у Яндекс Маркета. После этого число посетителей устойчиво растёт на всех трёх платформах, достигая чуть меньше 50 тысяч, примерно 40 тысяч и около 35 тысяч соответственно в 17:00. С 17:00 до 20:00 число посетителей заметно растёт. Wildberries достигает пика чуть выше 70 тысяч посетителей, сразу за ним идёт Ozon почти с 70 тысячами, а показатель Яндекс Маркета составляет около 50 тысяч. После 20:00 число посетителей резко падает. К 23:00 у Wildberries примерно в полтора раза больше посетителей, чем у Яндекс Маркета (около 45 и 30 тысяч соответственно). Соответствующий показатель Ozon составляет около 35 тысяч.',
        },
        {
          type: 'annotated_example',
          title: 'Полный эталон Essay 2: Birthday posts + Content categories (Mixed, Past Simple, стр. 26)',
          intro:
            'Смешанное задание за 2021-2025 годы: все события в прошлом, поэтому в Overview и Body работает Past Simple. Обрати внимание, как оба графика разделены строго на Body 1 и Body 2.',
          segments: [
            {
              en: 'The line graph illustrates changes in the number of birthday posts, measured in thousands, between 2021 and 2025, while the pie chart shows the distribution of content by category in 2025.',
              tag: '1. Introduction (while для 2 графиков)',
              note: 'Первый график введён с единицами измерения (measured in thousands), второй присоединён через союз while.',
              color: 'blue',
            },
            {
              en: 'Overall, the number of birthday posts increased considerably over the period despite a slight decline in 2023. In terms of content categories, fitness accounted for the largest proportion of posts, whereas other content represented the smallest share.',
              tag: '2. Overview (оба графика, без цифр)',
              note: 'Первое предложение закрывает линейный график (рост несмотря на спад в 2023), второе с переходом In terms of - круговую диаграмму.',
              color: 'emerald',
            },
            {
              en: 'In 2021, there were just over 20,000 birthday posts, after which the figure rose gradually to nearly 30,000 in 2022 before falling slightly in 2023. From 2023 onwards, the number of posts grew sharply, reaching 40,000 in 2024. By the end of the period, the figure had more than doubled, standing at nearly 50,000 in 2025.',
              tag: '3. Body 1 (динамика постов)',
              note: 'Плавные связки времени: after which, before falling, from 2023 onwards, by the end of the period + had more than doubled.',
              color: 'indigo',
            },
            {
              en: 'As for the pie chart, fitness made up 38% of all posts, which was more than twice the figure for other content, at 14%. Pet-related posts accounted for a slightly larger proportion than food-related posts, at 27% and 21%, respectively.',
              tag: '4. Body 2 (круговая диаграмма)',
              note: 'Открытие через As for the pie chart, кратное сравнение (more than twice the figure for) и финал с respectively.',
              color: 'amber',
            },
          ],
          fullRu:
            'Линейный график показывает изменения числа постов о днях рождения, измеренных в тысячах, с 2021 по 2025 год, тогда как круговая диаграмма отражает распределение контента по категориям в 2025 году. В целом число постов о днях рождения значительно выросло за период, несмотря на небольшое снижение в 2023 году. Что касается категорий контента, на фитнес приходилась наибольшая доля постов, тогда как прочий контент представлял наименьшую долю. В 2021 году было опубликовано чуть более 20 тысяч постов о днях рождения, после чего показатель постепенно вырос почти до 30 тысяч в 2022 году, прежде чем слегка снизиться в 2023 году. Начиная с 2023 года число постов резко выросло, достигнув 40 тысяч в 2024 году. К концу периода показатель более чем удвоился, составив почти 50 тысяч в 2025 году. Что касается круговой диаграммы, фитнес составлял 38% всех постов, что более чем вдвое превышало показатель прочего контента (14%). Посты о животных занимали немного большую долю, чем посты о еде: 27% и 21% соответственно.',
        },
        {
          type: 'traps',
          title: '5 финальных ловушек на проверке готовой работы',
          items: [
            {
              wrong: 'Исказить единицы измерения: написать «76 tourists» вместо «76 million tourists».',
              right: 'Всегда сверяй подпись оси и шапку таблицы (in thousands / in millions / in billions / %).',
              why: 'Потеря «thousand» или «million» считается фактическим искажением данных и сильно бьёт по Task Achievement.',
              checkTip: 'В последние 2 минуты проверь каждую цифру в тексте по осям графика.',
            },
            {
              wrong: 'Написать 280 слов, потратив 28 минут и не успев дописать Task 2.',
              right: 'Держись коридора 170-200 слов и строго останавливайся на 20-й минуте.',
              why: 'Task 2 весит вдвое больше, чем Task 1. Избыточная длина в Task 1 не даёт бонусных баллов, но крадёт время и плодит ошибки.',
              checkTip: '4 абзаца по 35 + 40 + 55 + 55 слов дают идеальные 185 слов.',
            },
            {
              wrong: 'Забыть причастные обороты и сложные конструкции, написав весь текст короткими простыми фразами.',
              right: 'Добавь хотя бы 2-3 сложные связки: reaching / rising / after which / whereas / by 2020 had reached.',
              why: 'В критерии Grammatical Range & Accuracy прямо требуется разнообразие сложных конструкций (это отмечено и в Graph description Checklist).',
              checkTip: 'Посмотри на Body 1 и Body 2: есть ли в каждом хотя бы по одному сложному предложению?',
            },
            {
              wrong: 'Использовать сокращения (didn\'t, wasn\'t, can\'t) и разговорные слова (a lot of, kids, big jump).',
              right: 'Пиши полные формы (did not, was not) и академический словарь (considerably, children, sharp rise).',
              why: 'Task 1 оценивается в формальном/академическом стиле.',
              checkTip: 'Пробеги глазами по тексту на предмет апострофов в глаголах (n\'t) и слов вроде a lot / huge / really.',
            },
            {
              wrong: 'Оставить время на «потом» и сдать работу без единой вычитки.',
              right: 'Всегда оставляй 2 минуты на вычитку артиклей, окончаний -s/-ed и предлогов.',
              why: 'Именно на последних 2 минутах ловятся 80% мелких опечаток вроде «felt» вместо «fell» или «the number of tourists were».',
              checkTip: 'Вычитывай текст снизу вверх по одному критерию: сначала цифры, потом глаголы, потом предлоги.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Ты прошёл весь маршрут Task 1 от алгоритма до сборки полных работ. На экзамене держи ритм 3+15+2, опирайся на 4 критерия чек-листа и не забывай про 2 минуты финальной вычитки.',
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
          hidePointLabels: true,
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
          hidePointLabels: true,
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
          hidePointLabels: true,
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
      {
        id: 'm1-l10-e13',
        stage: 3,
        type: 'open_write',
        source: 'sorokina_course',
        sourceRef: 'Graphs.pdf, Police Budget + Checklist',
        prompt: 'Опиши расходы бюджета полиции в 2017 и 2018 годах (круговые диаграммы из Graphs.pdf)',
        taskInstruction:
          'В 2017 на зарплаты ушло 75%, на технологии 8%, на здания 17%. В 2018: зарплаты 69%, технологии 14%, здания 17%. Напиши 2-3 предложения, используя дробь (three-quarters), связку перехода (Regarding...) и контраст (However / In contrast).',
        minWords: 22,
        chart: {
          kind: 'table',
          title: 'Police Budget Allocation: 2017 vs 2018 (%)',
          headers: ['Category', '2017', '2018'],
          rows: [
            ['Salaries (officers & staff)', '75%', '69%'],
            ['Technology', '8%', '14%'],
            ['Buildings & transport', '17%', '17%'],
          ],
        },
        modelAnswer:
          'Regarding expenditure, three-quarters of the police budget was spent on salaries in 2017. However, the following year this proportion decreased to 69%. In contrast, the share allocated to technology grew from 8% to 14%, while spending on buildings and transport remained unchanged at 17%.',
        alternativeAnswer:
          'Turning to spending, salaries accounted for three-quarters of the budget in 2017 before falling to 69% in 2018. Meanwhile, technology rose from 8% to 14%, whereas spending on buildings stayed constant at 17%.',
        checklist: [
          'Есть плавный переход в начале (Regarding / Turning to)',
          '75% передано дробью (three-quarters)',
          'Использован контраст с верной пунктуацией (. However, / In contrast, / while)',
          'Отмечена стабильность зданий (17% в оба года)',
        ],
        explanation:
          'Отличная тренировка по реальному смешанному заданию из Graphs.pdf с опорой на официальный чек-лист.',
      },
      {
        id: 'm1-l10-e14',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Впиши 1 вводное слово второго абзаца в эталонном Essay 1',
        hint: 'Главное слово для старта Overview (на O...)',
        sentenceWithGap:
          '___, all three marketplaces follow a similar pattern, with visitor numbers increasing until 20:00.',
        inputMode: 'type',
        placeholder: '1 слово с заглавной буквы...',
        acceptedAnswers: ['Overall', 'Overall,'],
        explanation:
          'Любой Overview надёжнее всего открывать словом «Overall,».',
      },
      {
        id: 'm1-l10-e15',
        stage: 2,
        type: 'chip_builder',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Собери первое предложение Body 1 из эталонного Essay 1 (Online marketplaces)',
        cue: '«В 08:00 у Wildberries чуть меньше 20 000 посетителей по сравнению с примерно 15 000 у Ozon.»',
        chips: [
          'At 08:00,',
          'Wildberries has',
          'just under 20,000 visitors,',
          'compared with',
          'around 15,000 for Ozon.',
          'than around 15,000',
        ],
        acceptedSentences: [
          'At 08:00, Wildberries has just under 20,000 visitors, compared with around 15,000 for Ozon.',
        ],
        explanation:
          'Обрати внимание на Present Simple (has), точное приближение (just under) и компактный предлог compared with.',
      },
      {
        id: 'm1-l10-e16',
        stage: 2,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 26',
        prompt: 'Впиши 3 слова для кратного сравнения из эталонного Essay 2 («более чем вдвое»)',
        hint: 'm... t... t... (3 слова перед the figure for)',
        sentenceWithGap:
          'Fitness made up 38% of all posts, which was ___ the figure for other content, at 14%.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['more than twice'],
        explanation:
          '38% по сравнению с 14% - это более чем в два раза (14 × 2 = 28): «more than twice the figure for».',
      },
      {
        id: 'm1-l10-e17',
        stage: 2,
        isNew: true,
        type: 'gap_fill',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Впиши 3 слова для 2-го места с малым отрывом («сразу за ним шёл»)',
        hint: 'f... c... b... (причастие + наречие + предлог)',
        sentenceWithGap:
          'Wildberries reaches a peak of just over 70,000, ___ Ozon at nearly 70,000.',
        inputMode: 'type',
        placeholder: '3 слова на английском...',
        acceptedAnswers: ['followed closely by'],
        explanation:
          '«followed closely by» сразу показывает и порядок мест, и минимальный отрыв.',
      },
      {
        id: 'm1-l10-e18',
        stage: 3,
        isNew: true,
        type: 'open_write',
        source: 'tutor_pdf',
        sourceRef: 'стр. 25',
        prompt: 'Напиши 3-й абзац (Body 1: 08:00-17:00) для Online Marketplaces в Present Simple',
        taskInstruction:
          'Опиши старт в 08:00 (Wildberries ~18k, Ozon ~15k, Yandex ~9k) и устойчивый рост всех трёх до 17:00 (около 48k, 41k и 34k) с приближениями, «compared with» и «respectively».',
        minWords: 25,
        modelAnswer:
          'At 08:00, Wildberries has just under 20,000 visitors, compared with around 15,000 for Ozon and under 10,000 for Yandex Market. Thereafter, visitor numbers rise steadily on all three platforms, reaching just under 50,000, roughly 40,000 and around 35,000, respectively, at 17:00.',
        alternativeAnswer:
          'At 08:00, the number of visitors to Wildberries stands at 18,000, while the figure for Ozon is about 15,000 and Yandex Market records just under 10,000. Over the next nine hours, all three figures climb steadily to roughly 48,000, 41,000 and 34,000, respectively.',
        checklist: [
          'Present Simple во всём абзаце',
          'Использованы приближения (just under / around / roughly)',
          'Использованы связки «compared with» и «respectively»',
        ],
        explanation:
          'Финальная проверка сборки 3-го абзаца целиком по стандарту памятки.',
      },
    ],
  },
];
