import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_1_GROUP: LessonStageGroup = {
  number: 1,
  title: 'Универсальный движок эссе (вход с нуля)',
  description:
    '80% любого эссе строится по одной схеме: сначала осваиваем скелет из 4 абзацев, генерацию идей, развёрнутый Body и точную грамматику, а потом разбираем отличия 6 типов.',
};

export const M2_PART1_LESSONS: Lesson[] = [
  {
    id: 'm2-l1',
    moduleId: 'module-2-task2',
    order: 1,
    stageGroup: STAGE_1_GROUP,
    title: 'Как устроено эссе с нуля: 4 абзаца, перефраз и план за 5 минут',
    subtitle: 'Видим всё эссе целиком, учимся не терять части вопроса и находить 2+2 идеи на любую тему',
    estimatedMinutes: 14,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора 1 стр. 1-2, 16; Opinion Guide стр. 1; Essay Overview стр. 12-18',
    theory: {
      summary:
        'Не нужно учить 6 разных эссе с нуля: в 80% случаев любое задание в Task 2 строится из одних и тех же 4 абзацев (270-300 слов за 40 минут). Прежде чем углубляться в детали, посмотри на целое готовое эссе сверху донизу и научись трём базовым действиям: разобрать вопрос на 3 слоя, перефразировать тему и выбрать по 2 идеи в каждый Body.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1, Урок 1 из 7',
          whereInEssay: 'Весь скелет эссе целиком + первые 5 минут планирования',
          currentGoal:
            'Увидеть связь всех 4 абзацев на одном примере, освоить универсальные правила Intro и Conclusion и научиться находить 2+2 идеи.',
          nextLink: 'В Уроке 2 научимся разворачивать одну идею в полноценный Body-абзац на 100 слов.',
        },
        {
          type: 'visual',
          kind: 't2_essay_skeleton',
          title: 'Скелет любого эссе: 4 абзаца и вес в оценке',
          caption:
            'В отличие от графиков (Task 1), здесь обязателен Conclusion и личная позиция там, где о ней просят. Вес Task 2 в 2 раза выше.',
        },
        {
          type: 'annotated_example',
          title: 'Как выглядит целое эссе сверху донизу (укороченная схема связи)',
          intro:
            'Тема: «Most people do not care enough about environmental issues. To what extent do you agree or disagree?» Смотри, как все 4 абзаца держатся за одну логику.',
          segments: [
            {
              en: 'It is stated that the majority of individuals pay insufficient attention to environmental problems. I strongly agree that personal convenience and a lack of individual responsibility prevent people from protecting nature.',
              tag: 'Introduction (перефраз + 2 аргумента)',
              note: 'Перефразировали тему (без списывания слов) и сразу назвали 2 причины для Body 1 и Body 2.',
              color: 'blue',
            },
            {
              en: 'First and foremost, many people prioritise convenience over environmental protection. In other words, they choose the easiest option even when it harms nature. For example, some commuters drive private cars even when public transport is available.',
              tag: 'Body 1 (1-й аргумент: удобство)',
              note: 'Раскрыли первую мысль из Intro через объяснение и жизненный пример (без выдуманной статистики).',
              color: 'emerald',
            },
            {
              en: 'Secondly, there is no doubt that individual actions matter, yet many leave protection to governments. This is because they believe personal efforts cannot make a difference, such as refusing to sort household waste.',
              tag: 'Body 2 (2-й аргумент: ответственность)',
              note: 'Раскрыли вторую мысль из Intro. Абзацы не повторяют друг друга.',
              color: 'indigo',
            },
            {
              en: 'In conclusion, I firmly believe that most people show insufficient concern for the environment because they put comfort first and underestimate personal responsibility.',
              tag: 'Conclusion (итог без новых идей)',
              note: 'Повторили позицию и кратко сжали оба аргумента другими словами. Никаких новых примеров.',
              color: 'amber',
            },
          ],
          fullRu:
            'Главная логика эссе: во вступлении ты обещаешь 2 мысли, в Body 1 и Body 2 раскрываешь их с примерами, а в Conclusion подводишь итог тем же двум мыслям без новых аргументов.',
        },
        {
          type: 'table',
          title: '3 слоя вопроса и 5 линз для поиска идей за 2 минуты',
          intro:
            'Чтобы не зависнуть над пустым листом и не уйти в сторону, проверь 3 слоя задания и прогони тему через 5 универсальных линз.',
          headers: ['Шаг планирования', 'Что проверяем', 'Как применить на практике'],
          rows: [
            [
              'Слой 1: Topic (тема)',
              'О чём вообще вопрос',
              'Конкуренция, экология, удалённая работа, технологии',
            ],
            [
              'Слой 2: Scope (охват и рамки)',
              'Какие группы или сферы названы',
              'Если сказано «for both studying and working», нельзя писать только про офис!',
            ],
            [
              'Слой 3: Instruction (задача)',
              'Что именно требуется в ответе',
              'Согласиться, сравнить плюсы/минусы или дать причины и решения',
            ],
            [
              '5 линз для идей (2+2)',
              'Деньги, время, здоровье, общество, удобство',
              'Выбери 2 самые простые линзы для Body 1 и 2 для Body 2 (например: время + здоровье).',
            ],
          ],
          footnote:
            'Две хорошо раскрытые идеи всегда дают оценку выше, чем пять нераскрытых тезисов списком.',
        },
        {
          type: 'table',
          title: 'Универсальные правила Intro (перефраз) и Conclusion (итог)',
          intro:
            'Прежде чем разбирать детали 6 типов, запомни базу для крайних абзацев, которая работает всегда.',
          headers: ['Правило', 'Как делать правильно', 'Пример'],
          rows: [
            [
              'Intro: Перефраз без копирования',
              'Меняй структуру и ключевые слова, сохраняя весь Scope',
              'most people (меняем на the majority of individuals); be good for (меняем на have a positive impact on)',
            ],
            [
              'Intro: Прямой ответ',
              'Сразу покажи направление ответа, не прячься за пустыми фразами',
              'Вместо «This essay will discuss...» сразу назови позицию или ответ на вопрос.',
            ],
            [
              'Conclusion: Ноль новых идей',
              'Суммируй только то, что уже было в Body 1 и Body 2',
              'Если в Body не было слова про налоги или школы Японии, в Conclusion их писать нельзя.',
            ],
          ],
        },
        {
          type: 'traps',
          title: '5 главных ошибок новичков на старте эссе',
          items: [
            {
              wrong: 'В теме «studying and working» писать 250 слов только про работу',
              right: 'Обязательно затронуть обе сферы: и учёбу, и работу',
              why: 'Потеря половины Scope сразу ограничивает балл по Task Response.',
            },
            {
              wrong: 'Копировать 7-10 слов подряд прямо из формулировки задания',
              right: 'Перефразировать через синонимы и смену грамматики',
              why: 'Скопированный текст задания вычитается из подсчёта слов и снижает Lexical Resource.',
            },
            {
              wrong: 'Начинать с «Nowadays, all countries face many problems...»',
              right: '«It is widely believed that...» + конкретный перефраз темы',
              why: 'Пустое вступление не относится к конкретному вопросу и звучит как заученный шаблон.',
            },
            {
              wrong: 'Накидать 5 коротких мыслей в один Body-абзац без примеров',
              right: 'Взять 1-2 идеи и раскрыть каждую подробно',
              why: 'Нераскрытые списки идей не поднимаются выше Band 5-6.',
            },
            {
              wrong: 'Добавить в Conclusion новый пример («For example, Japan...»)',
              right: 'Только сжать сказанное в Body 1 и Body 2 и подтвердить позицию',
              why: 'Новые доводы в конце текста нарушают логику и цельность эссе.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Любое эссе строится на одном каркасе: проверь 3 слоя вопроса (особенно Scope!), выбери по 2 идеи через 5 линз, перефразируй тему в Intro и закрой эссе в Conclusion без новых аргументов.',
    exercises: [
      {
        id: 'm2-l1-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Prompt: A highly competitive environment is believed to be good for both studying and working. What is your opinion on the benefits and drawbacks?',
        prompt: 'Студент написал 280 слов о плюсах и минусах конкуренции в IT-компаниях, но ни разу не упомянул школы или вузы. В чём проблема?',
        options: [
          { id: 'a', text: 'Потеряна вторая часть Scope (studying), ответ неполный' },
          { id: 'b', text: 'Нужно было привести больше статистики по зарплатам' },
          { id: 'c', text: 'Проблемы нет, главное написать больше 250 слов' },
        ],
        correctOptionId: 'a',
        explanation:
          'В условии указано «for both studying and working». Игнорирование учебной сферы напрямую снижает оценку по Task Response.',
      },
      {
        id: 'm2-l1-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Body 1: convenience (private cars, plastic packaging). Body 2: personal responsibility (not sorting waste).',
        prompt: 'Какое предложение НЕЛЬЗЯ вставлять в Conclusion этого эссе?',
        options: [
          { id: 'a', text: 'In conclusion, convenience and low personal responsibility explain why people neglect nature.' },
          { id: 'b', text: 'Furthermore, introducing higher fines for factories in Europe could also solve pollution.' },
          { id: 'c', text: 'Overall, everyday habits play a decisive role in environmental protection.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Штрафы для заводов в Европе - это совершенно новый аргумент, которого не было в Body 1 и Body 2. Новые идеи в Conclusion запрещены.',
      },
      {
        id: 'm2-l1-e3',
        type: 'matching',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Определи по формулировке вопроса, что пойдёт в Body 1 и Body 2',
        pairs: [
          { id: 'q1', left: 'To what extent do you agree or disagree?', right: 'Аргумент 1 и Аргумент 2 в защиту выбранной позиции' },
          { id: 'q2', left: 'Discuss both views and give your own opinion.', right: 'Body 1: сторонники взгляда А / Body 2: взгляд Б + оценка' },
          { id: 'q3', left: 'What are the causes and what solutions can you suggest?', right: 'Body 1: причины проблемы / Body 2: конкретные меры' },
          { id: 'q4', left: 'Why is this happening? Is it a positive or negative trend?', right: 'Body 1: ответ на Вопрос 1 / Body 2: ответ на Вопрос 2' },
        ],
        explanation:
          'Чтение последних двух предложений задания сразу определяет раскладку обоих Body-абзацев.',
      },
      {
        id: 'm2-l1-e4',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Подбери идею к каждой из 4 универсальных линз для темы «Работа из дома (Remote work)»',
        pairs: [
          { id: 'b1', left: 'Линза: Время', right: 'отсутствие дороги экономит 1-2 часа ежедневно' },
          { id: 'b2', left: 'Линза: Деньги', right: 'снижение расходов на транспорт и обеды в офисе' },
          { id: 'b3', left: 'Линза: Здоровье', right: 'меньше физической активности и изоляция дома' },
          { id: 'b4', left: 'Линза: Общество / Команда', right: 'сложнее строить доверие и обучать новичков' },
        ],
        explanation:
          'Прогон незнакомой темы через 5 линз (время, деньги, здоровье, общество, удобство) за 2 минуты даёт готовый план 2+2.',
      },
      {
        id: 'm2-l1-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 грамматическую ошибку в перефразе слова «люди»',
        segments: [
          'It',
          'is',
          'widely',
          'believed',
          'that',
          'many',
          'peoples',
          'prioritise',
          'personal',
          'comfort',
          'over',
          'nature.',
        ],
        errorIndex: 6,
        correctedSegment: 'people',
        acceptedCorrections: ['people', 'individuals', 'citizens'],
        explanation:
          'Слово «people» уже стоит во множественном числе. Форма «peoples» означает «народы/нации» и здесь ошибочна.',
      },
      {
        id: 'm2-l1-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери лучший перефраз для «Most people do not care enough about environmental issues»',
        sentenceWithGap:
          'It is stated that ___.',
        inputMode: 'choice',
        options: [
          'the majority of individuals show insufficient concern for nature',
          'most people do not care enough about environmental issues',
          'nowadays all countries have many environmental problems',
          'people are very bad and ignore everything around them',
        ],
        acceptedAnswers: ['the majority of individuals show insufficient concern for nature'],
        explanation:
          'Второй вариант дословно копирует вопрос, третий слишком общий («Nowadays...»), четвёртый разговорный. Первый точно перефразирует смысл.',
      },
      {
        id: 'm2-l1-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 1 слово в универсальный старт перефраза (Ядро-26)',
        hint: 'w... (широко)',
        sentenceWithGap:
          'It is ___ believed that healthy competition improves student motivation.',
        inputMode: 'type',
        placeholder: 'Впиши наречие...',
        acceptedAnswers: ['widely', 'often', 'commonly', 'generally'],
        explanation:
          '«It is widely believed that...» заменяет пустое «Nowadays» и сразу звучит академично.',
      },
      {
        id: 'm2-l1-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши предлог в выражение «воспринимается как»',
        hint: 'a...',
        sentenceWithGap:
          'Remote work is widely regarded ___ a flexible option for modern employees.',
        inputMode: 'type',
        placeholder: 'Впиши предлог...',
        acceptedAnswers: ['as'],
        explanation:
          'Конструкция перефраза: is widely regarded as + существительное или прилагательное.',
      },
      {
        id: 'm2-l1-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова старта итогового абзаца (Ядро-26)',
        hint: 'I... c...',
        sentenceWithGap:
          '___, saving commuting time and cutting expenses make remote work attractive.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['In conclusion', 'In conclusion,', 'To conclude', 'To conclude,'],
        explanation:
          '«In conclusion,» чётко сигнализирует начало 4-го абзаца.',
      },
      {
        id: 'm2-l1-e10',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Перефразируй идею задания на английский: «Высокий уровень конкуренции положительно влияет на учёбу и работу»',
        cue: 'Собери 1-е предложение Introduction (сохраняя обе сферы Scope!).',
        chips: [
          'It is widely believed that',
          'a high level of competition',
          'has a positive impact on',
          'both academic and professional life.',
          'nowadays all people',
          'only in offices.',
        ],
        acceptedSentences: [
          'It is widely believed that a high level of competition has a positive impact on both academic and professional life.',
        ],
        explanation:
          'Сферы «studying and working» точно переданы как «both academic and professional life».',
      },
      {
        id: 'm2-l1-e11',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери прямой Thesis (ответ на вопрос, без шаблона «This essay will discuss»)',
        cue: 'Я твёрдо убеждён, что личное удобство и низкая ответственность мешают людям защищать природу.',
        chips: [
          'I firmly believe that',
          'personal convenience and',
          'a lack of responsibility',
          'prevent people from protecting nature.',
          'this essay will discuss',
        ],
        acceptedSentences: [
          'I firmly believe that personal convenience and a lack of responsibility prevent people from protecting nature.',
        ],
        explanation:
          'Такое 2-е предложение сразу задаёт чёткий план для Body 1 (удобство) и Body 2 (ответственность).',
      },
      {
        id: 'm2-l1-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери чистое Conclusion, опирающееся только на две уже названные идеи',
        cue: 'В заключение, хотя удалённая работа может снижать живое общение, её плюсы для гибкости перевешивают.',
        chips: [
          'In conclusion,',
          'although remote work',
          'can reduce face-to-face communication,',
          'its benefits for flexibility outweigh this drawback.',
          'for example, programmers in London',
        ],
        acceptedSentences: [
          'In conclusion, although remote work can reduce face-to-face communication, its benefits for flexibility outweigh this drawback.',
        ],
        explanation:
          'В Conclusion сжимаем обе идеи без новых примеров.',
      },
      {
        id: 'm2-l1-e13',
        type: 'matching',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Соедини слова из задания с точным академическим перефразом',
        pairs: [
          { id: 'p1', left: 'be good for', right: 'have a positive impact on' },
          { id: 'p2', left: 'care enough about', right: 'pay sufficient attention to' },
          { id: 'p3', left: 'solve a problem', right: 'address an issue' },
          { id: 'p4', left: 'studying and working', right: 'academic and professional life' },
        ],
        explanation:
          'Эти 4 замены сразу убирают дословное копирование условия.',
      },
      {
        id: 'm2-l1-e14',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        contextSentence:
          'Topic: Many students choose to take a gap year before university. What are the advantages and disadvantages?',
        prompt: 'Какой план Body 1 и Body 2 самый сильный и логичный?',
        options: [
          { id: 'a', text: 'Body 1: практический опыт работы + ясность в выборе профессии. Body 2: потеря учебного ритма + финансовые затраты' },
          { id: 'b', text: 'Body 1: 5 коротких мыслей (путешествия, друзья, деньги, языки, отдых) по 1 строчке каждая. Body 2: то же самое, но наоборот' },
          { id: 'c', text: 'Body 1: только история про одного друга. Body 2: выдуманный опрос о том, что 80% студентов за gap year' },
        ],
        correctOptionId: 'a',
        explanation:
          'План 2+2 даёт глубокое раскрытие каждой мысли вместо поверхностного перечисления 5 пунктов.',
      },
      {
        id: 'm2-l1-e15',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Потренируй связку «Перефраз + прямой Thesis» (35+ слов)',
        taskInstruction:
          'Тема: «Working from home is becoming more common for both employees and companies. Do the advantages outweigh the disadvantages?» Перефразируй тему (сохрани и сотрудников, и компании!) и сразу напиши свой чёткий ответ.',
        minWords: 35,
        modelAnswer:
          'It is widely believed that remote work is growing increasingly common for both employees and businesses. In my opinion, although working from home can reduce team interaction, its advantages in terms of flexibility and lower operating costs clearly outweigh the drawbacks.',
        checklist: [
          'Тема перефразирована своими словами (не скопирована дословно)',
          'Затронуты ОБЕ группы из Scope: и сотрудники, и компании',
          'Во 2-м предложении дан прямой ответ (outweigh или твоя позиция)',
        ],
        explanation:
          'Если уже во вступлении сохранены все рамки вопроса и дан ясный ответ, проверяющий сразу видит высокий Task Response.',
      },
      {
        id: 'm2-l1-e16',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Составь план 2+2 (на английском) + напиши к нему Conclusion (35+ слов)',
        taskInstruction:
          'Тема: «Online education is replacing traditional classrooms. Do you agree or disagree?» Набросай короткий план (Position + Body 1 + Body 2) и затем напиши 1-2 предложения Conclusion без новых аргументов.',
        minWords: 35,
        modelAnswer:
          'Plan: Partial agreement. Body 1: online courses offer flexibility and lower costs. Body 2: physical classrooms build discipline and live peer discussion.\n\nConclusion: In conclusion, while online learning provides valuable convenience and affordability, traditional classrooms remain essential for maintaining study discipline and meaningful social interaction.',
        checklist: [
          'В плане есть чёткая позиция и по 1-2 ясные идеи для Body 1 и Body 2',
          'Conclusion начинается с In conclusion, и опирается ТОЛЬКО на идеи плана',
          'В Conclusion нет новых примеров или фактов',
        ],
        explanation:
          'Когда план и Conclusion сходятся в одной точке, эссе остаётся цельным от первой до последней строки.',
      },
    ],
  },
  {
    id: 'm2-l2',
    moduleId: 'module-2-task2',
    order: 2,
    stageGroup: STAGE_1_GROUP,
    title: 'Сердце эссе (Body 1 и Body 2): модель PEEL и 100 слов в абзаце',
    subtitle: 'Как развернуть 1-2 идеи на 95-110 слов без воды, списков и выдуманной статистики',
    estimatedMinutes: 15,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора 1 стр. 2, 4-5; Opinion Guide стр. 2-5',
    theory: {
      summary:
        'Главная причина недобора слов (меньше 250) и низких оценок - короткий абзац на 4 предложения, где мысль просто названа, но не доказана. Чтобы Body уверенно набирал 95-110 слов, нужно провести идею через 4 шага PEEL и добавить «2-й слой» развития через Moreover.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1, Урок 2 из 7',
          whereInEssay: 'Абзацы 2 и 3 из 4: Body 1 и Body 2 (по 95-110 слов)',
          prevLink: 'В Уроке 1 мы выбрали 2 идеи для каждого Body.',
          currentGoal:
            'Научиться разворачивать каждую идею до 95-110 слов по цепочке PEEL + 2-й слой и приводить реальные примеры без выдуманной статистики.',
          nextLink: 'В Уроке 3 отточим пунктуацию, глаголы и осторожный стиль (Hedging) внутри этих абзацев.',
        },
        {
          type: 'visual',
          kind: 't2_peel_vs_solution',
          title: 'Цепочка аргумента PEEL и её 4 вопроса',
          caption:
            'Если последовательно ответить на вопросы What? Why? For example? What is the result?, мысль никогда не оборвётся на половине.',
        },
        {
          type: 'table',
          title: 'Как набрать 95-110 слов в одном Body (два рабочих способа)',
          intro:
            'Обычный 4-предложенный PEEL даёт около 65-75 слов - этого маловато для 270-300 слов всего эссе. Вот два законных способа довести абзац до нужного объёма:',
          headers: ['Способ', 'Как строится абзац', 'Когда удобнее'],
          rows: [
            [
              'Способ А: 1 глубокая идея + 2-й слой',
              'Point, далее In other words / This is because, затем Example (By + V-ing), затем Moreover (уточнение или 2-я сфера: и учёба, и работа), затем As a result',
              'Когда по теме есть одна очень сильная мысль и её легко показать с двух сторон.',
            ],
            [
              'Способ Б: 2 идеи (2+2)',
              'Идея 1 (Point + Explain + Example), далее Moreover и Идея 2 (Point + Explain/Example), затем As a result / Therefore',
              'Когда две чёткие причины отлично дополняют друг друга (как в эссе про экологию и конкуренцию).',
            ],
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор полного Body 1 (~95 слов) из нового файла репетитора',
          intro: 'Смотри, как «2-й слой» через Moreover превращает сухой каркас в плотный абзац Band 7.5+.',
          segments: [
            {
              en: 'First and foremost, many people prioritise convenience over environmental protection.',
              tag: '1. Point (тезис)',
              note: 'Коротко называет 1-ю причину из вступления.',
              color: 'blue',
            },
            {
              en: 'In other words, they may continue to choose the easiest option even when it harms the environment.',
              tag: '2. Explanation (In other words)',
              note: 'Раскрывает суть тезиса простым языком.',
              color: 'emerald',
            },
            {
              en: 'For example, some people prefer travelling by private car rather than using public transport, even when environmentally friendly alternatives are available. By using public transport more frequently, they could reduce their environmental impact.',
              tag: '3. Example + By + V-ing',
              note: 'Жизненный пример про транспорт + грамматический приём By + V-ing.',
              color: 'indigo',
            },
            {
              en: 'Moreover, consumers often buy products with excessive plastic packaging because such products are widely available, which makes them particularly convenient. These choices suggest that personal comfort may matter more to individuals than protecting the planet.',
              tag: '4. 2-й слой (Moreover) + Link',
              note: 'Добавлен второй бытовой пример (пластик в магазинах) и общий итог абзаца. Получилось 95 плотных слов без единой воды.',
              color: 'amber',
            },
          ],
          fullRu:
            'Обрати внимание: ни одного выдуманного опроса, ни одного процента из головы, только понятная логика от тезиса к бытовым примерам и выводу.',
        },
        {
          type: 'compare_grid',
          title: 'Какой пример засчитают, а за какой снизят балл',
          pairs: [
            {
              heading: 'Жизненный пример vs Фейковая статистика',
              leftLabel: 'Ошибка шаблонов курса (ЗАПРЕЩЕНО)',
              leftRule: 'Выдумывать исследования HSE, Forbes, Harvard и точные %.',
              leftExampleEn:
                'According to a 2022 Forbes study of 1,000 workers, 82% feel stressed.',
              leftExampleRu: 'По исследованию Forbes 2022 года 82% работников испытывают стресс.',
              rightLabel: 'Стандарт обеих памяток репетитора',
              rightRule: 'Правдоподобная ситуация из повседневного опыта.',
              rightExampleEn:
                'For instance, some people do not separate household waste because they believe small individual actions make no difference.',
              rightExampleRu:
                'Например, некоторые не сортируют бытовой мусор, поскольку считают, что личные усилия ничего не меняют.',
              takeaway:
                'Никогда не придумывай цифры и названия институтов. Пиши правдоподобную ситуацию с For example / For instance.',
            },
          ],
        },
        {
          type: 'traps',
          title: '5 главных ошибок при написании Body-абзаца',
          items: [
            {
              wrong: 'Остановиться на 3-4 коротких предложениях (60 слов на Body)',
              right: 'Добавить объяснение (In other words / This is because) и 2-й слой (Moreover)',
              why: 'Короткие абзацы оставляют аргумент недосказанным и дают недобор общего объёма (< 250 слов).',
            },
            {
              wrong: 'Писать в качестве объяснения повтор теми же словами',
              right: 'Ответить на вопрос «Почему?» (This is because) или «Что это значит на деле?» (In other words)',
              why: 'Повтор одной мысли дважды не считается развитием аргумента.',
            },
            {
              wrong: 'Приводить личную историю в стиле «My uncle Ivan always drives a car...»',
              right: 'Обобщённый жизненный пример: «some commuters», «university students», «many consumers»',
              why: 'Стиль Task 2 нейтрально-академический, без семейных историй.',
            },
            {
              wrong: 'Придумывать исследования («As statistics show, 75% of...»)',
              right: 'Использовать опыт и логику с маркерами осторожности (can, may, tend to)',
              why: 'Обе памятки репетитора прямо запрещают фейковую статистику.',
            },
            {
              wrong: 'Забыть привязать пример обратно к теме в конце абзаца',
              right: 'Завершить абзац связкой As a result, / Therefore, / These choices suggest that...',
              why: 'Последнее предложение должно показывать, как пример доказал твой Point.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Полноценный Body-абзац (95-110 слов) строится по схеме: Point + Explanation (In other words / This is because) + реальный Example (можно усилить через By + V-ing) + 2-й слой (Moreover) + итог (As a result / Therefore).',
    exercises: [
      {
        id: 'm2-l2-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Draft Body 1: First, private cars pollute the air. Also, people buy plastic bottles. In addition, factories produce waste. People should care more about nature.',
        prompt: 'Чего критически не хватает этому слабому абзацу уровня Band 5?',
        options: [
          { id: 'a', text: 'Объяснений (почему так происходит), примеров и развития одной идеи вместо списка из 3 мыслей' },
          { id: 'b', text: 'Выдуманной статистики ООН или Forbes с точными процентами' },
          { id: 'c', text: 'Вводного слова In conclusion, в самом начале абзаца' },
        ],
        correctOptionId: 'a',
        explanation:
          'Здесь набросаны 3 разные мысли (машины, пластик, заводы) без объяснения причин и примеров. Лучше взять 1-2 идеи и раскрыть каждую по PEEL.',
      },
      {
        id: 'm2-l2-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какой пример полностью соответствует правилам экзамена и памятки репетитора?',
        options: [
          { id: 'a', text: 'According to a 2023 HSE study, 76% of citizens ignore recycling bins.' },
          { id: 'b', text: 'For example, busy shoppers frequently purchase pre-packaged meals to save time after work.' },
          { id: 'c', text: 'My neighbour never separates garbage, which proves nobody cares about nature.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Вариант A выдумывает исследование, вариант C слишком личный и категоричный («proves nobody cares»). Вариант B даёт реалистичный обобщённый пример.',
      },
      {
        id: 'm2-l2-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь каждую фразу абзаца с её ролью в цепочке PEEL',
        pairs: [
          { id: 'p1', left: 'Many people prioritise convenience over nature.', right: 'Point (главный тезис абзаца)' },
          { id: 'p2', left: 'In other words, they pick the easiest option even if it pollutes.', right: 'Explanation (пояснение смысла)' },
          { id: 'p3', left: 'For instance, commuters drive alone when buses are available.', right: 'Example (жизненный пример)' },
          { id: 'p4', left: 'As a result, daily comfort takes priority over ecology.', right: 'Result / Link (возврат к тезису)' },
        ],
        explanation:
          'Чёткая цепочка из 4 ролей не даёт мысли потеряться по дороге.',
      },
      {
        id: 'm2-l2-e4',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Point: Healthy competition motivates students to earn scholarships. Example: Undergraduates prepare harder for exams.',
        prompt: 'Какое предложение лучше всего работает как «2-й слой» (Moreover) для набора нужного объёма?',
        options: [
          { id: 'a', text: 'Moreover, fair rivalry in workplaces encourages employees to propose practical innovations.' },
          { id: 'b', text: 'Moreover, competition is bad because it makes everyone angry and tired.' },
          { id: 'c', text: 'Moreover, in 1995 my school had a math contest with 20 participants.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант A логично расширяет ту же мысль о пользе конкуренции на вторую сферу (работу), не противореча тезису абзаца.',
      },
      {
        id: 'm2-l2-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 грамматическую ошибку в неисчисляемом слове «исследования»',
        segments: [
          'Recent',
          'researches',
          'suggest',
          'that',
          'regular',
          'breaks',
          'can',
          'improve',
          'workplace',
          'focus.',
        ],
        errorIndex: 1,
        correctedSegment: 'studies',
        acceptedCorrections: ['studies', 'findings', 'surveys'],
        explanation:
          'Слово «research» в английском неисчисляемое (у него нет формы researches!). Используй «studies» во мн. ч. или «research» с глаголом suggests.',
      },
      {
        id: 'm2-l2-e6',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери 4 предложения в правильном порядке PEEL (про личную ответственность)',
        cue: 'Тезис, Причина (This is because), Пример, Итог',
        chips: [
          'Secondly, many citizens leave environmental protection entirely to governments.',
          'This is because they assume individual habits cannot make a noticeable difference.',
          'For instance, some households do not sort waste because they view it as pointless.',
          'Therefore, a lack of personal responsibility remains a major barrier to sustainability.',
        ],
        acceptedSentences: [
          'Secondly, many citizens leave environmental protection entirely to governments. This is because they assume individual habits cannot make a noticeable difference. For instance, some households do not sort waste because they view it as pointless. Therefore, a lack of personal responsibility remains a major barrier to sustainability.',
        ],
        explanation:
          'Это готовая последовательность из нового файла репетитора: Point, причина, бытовой пример, итог.',
      },
      {
        id: 'm2-l2-e7',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери «2-й слой» абзаца с конструкцией By + V-ing и связкой Moreover',
        cue: 'Пользуясь общественным транспортом чаще, люди могут снизить вред. Более того, они экономят деньги.',
        chips: [
          'By using public transport',
          'more frequently,',
          'commuters can reduce',
          'their environmental impact.',
          'Moreover, they save money on fuel.',
          'To use public transport',
        ],
        acceptedSentences: [
          'By using public transport more frequently, commuters can reduce their environmental impact. Moreover, they save money on fuel.',
        ],
        explanation:
          'Связка «By + V-ing» (делая что-то, с помощью чего-то) и «Moreover,» естественно удлиняют аргумент и поднимают балл за грамматику.',
      },
      {
        id: 'm2-l2-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для переформулировки тезиса в Body (Ядро-26)',
        hint: 'I... o... w...',
        sentenceWithGap:
          'People prioritise comfort. ___, they continue choosing the easiest option despite pollution.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['In other words', 'In other words,'],
        explanation:
          '«In other words,» (другими словами) плавно переводит от общего тезиса к конкретному пояснению.',
      },
      {
        id: 'm2-l2-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для объяснения причины (шаг Explanation, Ядро-26)',
        hint: 'Th... is b...',
        sentenceWithGap:
          'Many people avoid sorting waste. ___ they doubt their personal actions matter.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['This is because', 'That is because'],
        explanation:
          '«This is because» отвечает на вопрос «Почему?» и ведёт сразу к полному предложению.',
      },
      {
        id: 'm2-l2-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 1 слово для добавления «2-го слоя» внутри того же Body (Ядро-26)',
        hint: 'M... (или F...)',
        sentenceWithGap:
          '___, consumers frequently purchase goods wrapped in excessive plastic.',
        inputMode: 'type',
        placeholder: 'Впиши вводное слово...',
        acceptedAnswers: ['Moreover', 'Moreover,', 'Furthermore', 'Furthermore,'],
        explanation:
          '«Moreover,» или «Furthermore,» вводит вторую деталь в том же абзаце.',
      },
      {
        id: 'm2-l2-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для подведения итога в конце Body (Ядро-26)',
        hint: 'A... a r...',
        sentenceWithGap:
          '___, personal comfort often outweighs ecological concerns in daily life.',
        inputMode: 'type',
        placeholder: 'Впиши связку итога...',
        acceptedAnswers: ['As a result', 'As a result,'],
        explanation:
          '«As a result,» закрывает цепочку PEEL, связывая пример обратно с главным тезисом.',
      },
      {
        id: 'm2-l2-e12',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верную форму глагола в обороте «By + V-ing» (с помощью чего-то)',
        sentenceWithGap:
          'By ___ household appliances instead of replacing them, families reduce electronic waste.',
        inputMode: 'choice',
        options: ['repairing', 'repair', 'to repair', 'repaired'],
        acceptedAnswers: ['repairing'],
        explanation:
          'После предлога «by» глагол всегда стоит с окончанием -ing (By repairing, By using, By taking part).',
      },
      {
        id: 'm2-l2-e13',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верный способ ввести целый пример отдельным предложением',
        sentenceWithGap:
          '___, some consumers still buy bottled water even when safe tap water is available.',
        inputMode: 'choice',
        options: ['For example', 'Such as', 'Because of', 'Despite'],
        acceptedAnswers: ['For example'],
        explanation:
          'Когда после связки идёт целое предложение с подлежащим и глаголом, ставим «For example,» или «For instance,», а не «Such as».',
      },
      {
        id: 'm2-l2-e14',
        type: 'matching',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Соедини русский шаг аргументации с английским каркасом из Ядра-26',
        pairs: [
          { id: 'r1', left: 'Другими словами (раскрыть тезис)', right: 'In other words, ...' },
          { id: 'r2', left: 'Это связано с тем, что (причина)', right: 'This is because ...' },
          { id: 'r3', left: 'Делая что-то (механизм в примере)', right: 'By + V-ing, ...' },
          { id: 'r4', left: 'Более того (2-й слой в абзаце)', right: 'Moreover, ...' },
        ],
        explanation:
          'Эти 4 связки превращают любой короткий тезис в полноценный 100-словный абзац.',
      },
      {
        id: 'm2-l2-e15',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Переведи связку Point + Explanation про конкуренцию на учёбе',
        cue: 'Одно из главных преимуществ конкуренции в том, что она мотивирует студентов. Это связано с тем, что чёткие цели повышают дисциплину.',
        chips: [
          'One major benefit of competition is that',
          'it motivates students.',
          'This is because clear targets',
          'encourage self-discipline.',
          'according to Forbes,',
        ],
        acceptedSentences: [
          'One major benefit of competition is that it motivates students. This is because clear targets encourage self-discipline.',
        ],
        explanation:
          'Точная связка Point + Explanation без лишних слов и фальшивых фактов.',
      },
      {
        id: 'm2-l2-e16',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Дострой готовый Point в связный абзац (70+ слов)',
        taskInstruction:
          'Дано начало: «One major benefit of remote work is that it saves employees a significant amount of time.» Допиши Explanation (In other words / This is because), реалистичный Example (без выдуманных %), 2-й слой (Moreover) и Result (As a result).',
        minWords: 70,
        modelAnswer:
          'One major benefit of remote work is that it saves employees a significant amount of time. In other words, staff no longer have to spend hours commuting through heavy traffic every morning and evening. For example, by working from home three days a week, office workers can redirect that extra time toward exercise, family, or further training. Moreover, flexible schedules help reduce daily exhaustion before work even begins. As a result, both personal well-being and job satisfaction tend to improve.',
        checklist: [
          'Есть пояснение (In other words или This is because)',
          'Есть жизненный пример без выдуманной статистики',
          'Есть 2-й слой через Moreover и итог через As a result',
        ],
        explanation:
          'Так обычный тезис из 1 предложения превращается в сильный, доказанный аргумент.',
      },
      {
        id: 'm2-l2-e17',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши самостоятельный Body 1 целиком (95+ слов) без фейковой статистики',
        taskInstruction:
          'Выбери тему: либо «Люди ставят личное удобство выше защиты природы», либо «Конкуренция мотивирует учиться и работать». Пройди все шаги (Point, Explanation, Example, Moreover, Result) и набери 95-110 слов.',
        minWords: 95,
        modelAnswer:
          'First and foremost, many individuals prioritise personal convenience over environmental protection in their daily routines. In other words, consumers often choose the fastest or easiest option even when they know it damages the planet. For example, commuters frequently drive private cars to work rather than taking buses or trains, although public transport is readily available in most cities. By choosing public transport more often, residents could significantly reduce urban air pollution. Moreover, shoppers regularly buy snacks and drinks in disposable plastic packaging simply because such items are effortless to carry. As a result, everyday comfort continues to outweigh ecological concerns.',
        checklist: [
          'Набрано 95-110 слов (достаточно для 270-300 слов всего эссе)',
          'Использованы связки PEEL + «2-й слой» (Moreover)',
          'Примеры реалистичны (без выдуманных % и опросов)',
          'В конце абзаца есть возврат к тезису',
        ],
        explanation:
          'Когда этот шаблон на 100 слов отработан до автоматизма, написать два Body на экзамене за 20 минут становится легко.',
      },
    ],
  },
  {
    id: 'm2-l3',
    moduleId: 'module-2-task2',
    order: 3,
    stageGroup: STAGE_1_GROUP,
    title: 'Рабочий язык аргументации: связки, 5 полок глаголов и Hedging',
    subtitle: 'Пунктуация границ предложений (. However, / , which), точные предлоги глаголов и отказ от категоричности',
    estimatedMinutes: 15,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора 1 стр. 6-10; How to write an Essay стр. 18-26',
    theory: {
      summary:
        'Даже сильные идеи теряют балл, если предложения склеены запятой перед however, после запятой стоит that вместо which, после prevent забыли from + V-ing, а тезисы звучат как «always» и «everyone». Вся базовая грамматика Task 2 умещается в 3 границы связок, 5 полок глаголов и осторожный стиль (Hedging).',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1, Урок 3 из 7',
          whereInEssay: 'Грамматика и точность внутри каждого предложения эссе',
          prevLink: 'В Уроке 2 собрали 100-словный каркас Body.',
          currentGoal:
            'Убрать ошибки пунктуации (. However, / , which), запомнить 5 полок управления глаголов и научиться смягчать утверждения (Hedging).',
          nextLink: 'На Этапе 2 (Уроки 4-6) перенесём этот движок на все 6 типов эссе.',
        },
        {
          type: 'visual',
          kind: 't2_linkers_bridge',
          title: '3 синтаксические границы для всех связок',
          caption:
            'Перед тем как поставить связку, посмотри, что идёт дальше: основа (S+V), существительное/V-ing или новое предложение.',
        },
        {
          type: 'visual',
          kind: 't2_hedging_scale',
          title: 'Осторожность (Hedging): почему «can / tend to» сильнее «always»',
          caption:
            'Категоричное утверждение «always / everyone» легко опровергнуть. Осторожные слова показывают зрелый академический стиль.',
        },
        {
          type: 'table',
          title: '16 глагольных моделей репетитора на 5 полках (активное vs доп.)',
          intro:
            'Не нужно заучивать все 16 глаголов наизусть сразу: выучи опорный глагол на каждой полке, а остальные узнавай по той же схеме.',
          headers: ['Полка и формула', 'Опорный глагол (+ доп. синонимы)', 'Живой пример и ловушка'],
          rows: [
            [
              '1. V + sb + to do',
              'encourage (+ motivate, allow, enable, force) sb to do',
              'Competition encourages students to manage time well.',
            ],
            [
              '2. V + sb + from + V-ing',
              'prevent (+ discourage) sb from doing',
              'Fear of failure can prevent staff from sharing ideas (не to share!).',
            ],
            [
              '3. Без to: V + sb + do',
              'make sb do / help sb (to) do',
              'Strict deadlines make employees work faster (не to work!).',
            ],
            [
              '4. Предлог + сущ. / V-ing',
              'lead to / result in / contribute to / have an impact on',
              'Overwork can lead to burning out / burnout (to здесь предлог!).',
            ],
            [
              '5. Hedging и решения',
              'tend to do / be likely to do / can / may / should / would',
              'Graduates are more likely to succeed with support.',
            ],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Главные стыки и связность (Referencing)',
          pairs: [
            {
              heading: 'Граница предложения: . However, vs , however, и , which vs , that',
              leftLabel: 'Две частые ошибки пунктуации',
              leftRule: 'Склейка двух основ запятой перед however, а также запятая + that.',
              leftExampleEn:
                'Cars are fast, however, they pollute air, that harms health.',
              leftExampleRu: 'Сразу две грубые ошибки границ в одной строчке.',
              rightLabel: 'Точная пунктуация Band 7+',
              rightRule: 'Точка перед However, и только which после запятой.',
              rightExampleEn:
                'Cars are fast. However, they pollute the air, which can harm public health.',
              rightExampleRu: 'Чистые границы предложений + аккуратный Hedging «can».',
              takeaway:
                'Помни: перед However нужна точка; после запятой в значении «что (именно это)» ставим which.',
            },
            {
              heading: 'Замена повторов слов: such + noun / those who',
              leftLabel: 'Повтор в каждой фразе',
              leftRule: 'Повторять people и competition три раза подряд.',
              leftExampleEn:
                'People buy plastic. People also drive cars. People ignore nature.',
              leftExampleRu: 'Однообразный словарь снижает Lexical Resource.',
              rightLabel: 'Связность Band 7+',
              rightRule: 'Чередуй «such choices», «these measures», «those who».',
              rightExampleEn:
                'Many consumers buy plastic. Such choices worsen pollution, while those who use reusable bags help reduce waste.',
              rightExampleRu: '«Such choices» и «those who» делают текст цельным.',
              takeaway:
                'Пара «such + сущ.» и «those who» легко убирает половину лексических повторов.',
            },
          ],
        },
        {
          type: 'traps',
          title: '6 частых грамматических ошибок в Task 2',
          items: [
            {
              wrong: 'Excessive stress makes employees to leave their jobs.',
              right: 'Excessive stress makes employees leave their jobs.',
              why: 'После глагола make (в активе) частица to не ставится.',
            },
            {
              wrong: 'High prices prevent students from focus on studies.',
              right: 'High prices prevent students from focusing on studies.',
              why: 'После предлога from глагол всегда стоит с окончанием -ing.',
            },
            {
              wrong: 'Chronic overtime can lead to burn out quickly.',
              right: 'Chronic overtime can lead to burnout / burning out quickly.',
              why: 'В выражении lead to слово to является предлогом, поэтому нужно существительное или V-ing.',
            },
            {
              wrong: 'Awareness is growing, however, habits change slowly.',
              right: 'Awareness is growing. However, habits change slowly.',
              why: 'Между двумя самостоятельными предложениями перед However ставится точка (или точка с запятой).',
            },
            {
              wrong: 'People waste electricity, that increases carbon emissions.',
              right: 'People waste electricity, which increases carbon emissions.',
              why: 'После запятой в придаточном предложении ставится только which.',
            },
            {
              wrong: 'Stress affects on productivity negatively.',
              right: 'Stress affects productivity negatively (или has a negative impact on).',
              why: 'Глагол affect употребляется без предлога on; предлог on нужен только после существительного impact/effect.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Контролируй три зоны: границы (точка перед However, только «, which» после запятой), 5 полок глаголов (make do, prevent from V-ing, lead to + сущ./V-ing) и Hedging (can, may, tend to).',
    exercises: [
      {
        id: 'm2-l3-e1',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь связку с тем, что ставится сразу после неё',
        pairs: [
          { id: 's1', left: 'although / because / provided that', right: 'полное предложение (подлежащее + глагол)' },
          { id: 's2', left: 'despite / due to / such as', right: 'существительное или V-ing' },
          { id: 's3', left: 'However, / Moreover, / As a result,', right: 'новое предложение с заглавной буквы после точки' },
          { id: 's4', left: ', which', right: 'продолжение следствия после запятой (вместо , that)' },
        ],
        explanation:
          'Эти 4 правила сразу снимают почти все ошибки стыков предложений.',
      },
      {
        id: 'm2-l3-e2',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь глагол с его точным грамматическим управлением',
        pairs: [
          { id: 'v1', left: 'encourage / motivate / allow', right: '+ кого-то + to do' },
          { id: 'v2', left: 'prevent / discourage', right: '+ кого-то + from + V-ing' },
          { id: 'v3', left: 'make (в активе)', right: '+ кого-то + do (без to)' },
          { id: 'v4', left: 'lead to / contribute to / result in', right: '+ существительное или V-ing' },
        ],
        explanation:
          'Уверенное владение этими 4 моделями напрямую повышает оценку по Grammatical Range & Accuracy.',
      },
      {
        id: 'm2-l3-e3',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово в придаточном следствия после запятой',
        segments: [
          'Employees',
          'often',
          'work',
          'unpaid',
          'overtime,',
          'that',
          'can',
          'harm',
          'their',
          'health.',
        ],
        errorIndex: 5,
        correctedSegment: 'which',
        acceptedCorrections: ['which'],
        explanation:
          'После запятой в значении «что (именно это)» всегда пишется «which», никогда «that».',
      },
      {
        id: 'm2-l3-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слово с неверной частью речи после «lead to»',
        segments: [
          'Constant',
          'workplace',
          'pressure',
          'can',
          'lead',
          'to',
          'exhaust',
          'among',
          'young',
          'specialists.',
        ],
        errorIndex: 6,
        correctedSegment: 'exhaustion',
        acceptedCorrections: ['exhaustion', 'burnout'],
        explanation:
          'В выражении «lead to» слово «to» является предлогом, поэтому после него нужно существительное (exhaustion / burnout) или V-ing, а не глагол exhaust.',
      },
      {
        id: 'm2-l3-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слово с неверной формой глагола после «prevents ... from»',
        segments: [
          'Fear',
          'of',
          'criticism',
          'often',
          'prevents',
          'students',
          'from',
          'focus',
          'on',
          'creative',
          'tasks.',
        ],
        errorIndex: 7,
        correctedSegment: 'focusing',
        acceptedCorrections: ['focusing', 'focussing'],
        explanation:
          'После предлога «from» в конструкции «prevent someone from doing» глагол всегда получает окончание -ing: from focusing.',
      },
      {
        id: 'm2-l3-e6',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слишком категоричное слово и замени на более осторожное',
        segments: [
          'Strict',
          'deadlines',
          'always',
          'cause',
          'anxiety',
          'among',
          'university',
          'students.',
        ],
        errorIndex: 2,
        correctedSegment: 'often',
        acceptedCorrections: ['often', 'can', 'may', 'usually', 'sometimes', 'frequently', 'might', 'could', 'generally', 'typically'],
        explanation:
          'Слово «always» делает тезис уязвимым для критики. Академический Hedging: «often», «can» или «may».',
      },
      {
        id: 'm2-l3-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную пунктуацию перед «However» между двумя предложениями',
        sentenceWithGap:
          'Public transport is widely available___ many commuters still prefer private cars.',
        inputMode: 'choice',
        options: [
          '. However,',
          ', however,',
          ' however ',
          ', that',
        ],
        acceptedAnswers: ['. However,'],
        explanation:
          'Две самостоятельные основы нельзя соединять запятой перед however: ставь точку перед However и запятую после него.',
      },
      {
        id: 'm2-l3-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную связку перед именной группой без глагола',
        sentenceWithGap:
          '___ these clear advantages, excessive competition can damage team spirit.',
        inputMode: 'choice',
        options: ['Despite', 'Although', 'However', 'Because'],
        acceptedAnswers: ['Despite'],
        explanation:
          '«These clear advantages» представляет собой группу существительных без глагола, поэтому нужен предлог «Despite» (без of!).',
      },
      {
        id: 'm2-l3-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верную форму глагола после «make employees»',
        sentenceWithGap:
          'Unrealistic sales quotas can make employees ___ excessive overtime.',
        inputMode: 'choice',
        options: ['work', 'to work', 'working', 'worked'],
        acceptedAnswers: ['work'],
        explanation:
          'После «make someone» ставится чистый инфинитив без частицы to: make employees work.',
      },
      {
        id: 'm2-l3-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верное слово связности, чтобы не повторять слово «efforts»',
        sentenceWithGap:
          'Families can repair appliances and recycle glass. ___ measures help reduce landfill waste.',
        inputMode: 'choice',
        options: ['Such', 'Such as', 'They', 'Which'],
        acceptedAnswers: ['Such'],
        explanation:
          '«Such + существительное» (такие меры) ссылается на уже названные действия, тогда как «such as» вводит список примеров.',
      },
      {
        id: 'm2-l3-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова Hedging «склонны / как правило» (Ядро-26)',
        hint: 't... t...',
        sentenceWithGap:
          'Learners who receive constructive feedback ___ stay motivated longer.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['tend to'],
        explanation:
          '«tend to + V» показывает естественную закономерность без категоричности.',
      },
      {
        id: 'm2-l3-e12',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова условного союза «при условии, что» (Ядро-26)',
        hint: 'p... t...',
        sentenceWithGap:
          'Competition remains productive, ___ fair evaluation rules are applied.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['provided that', 'as long as'],
        explanation:
          '«provided that» (или «as long as») вводит точное условие сохранения плюсов.',
      },
      {
        id: 'm2-l3-e13',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 4 слова придаточного следствия «что может привести к» (Ядро-26)',
        hint: 'w... c... l... t...',
        sentenceWithGap:
          'Many employees skip breaks to meet targets, ___ severe fatigue.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['which can lead to'],
        explanation:
          'После запятой идёт «which», затем Hedging «can» и управление «lead to + существительное».',
      },
      {
        id: 'm2-l3-e14',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Переведи на английский: «Здоровая конкуренция побуждает тех, кто стремится к успеху, развивать навыки»',
        cue: 'Используй модель «encourage ... to» и «those who».',
        chips: [
          'Healthy competition',
          'can encourage',
          'those who seek success',
          'to develop stronger skills.',
          'developing',
          'which seek',
        ],
        acceptedSentences: [
          'Healthy competition can encourage those who seek success to develop stronger skills.',
        ],
        explanation:
          'Связка «those who...» (те, кто...) + «encourage sb to do» звучит естественно и грамотно.',
      },
      {
        id: 'm2-l3-e15',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери 2nd Conditional для предложения меры решения',
        cue: 'Если бы компании поощряли командную работу, выгорание среди сотрудников снизилось бы.',
        chips: [
          'If companies rewarded',
          'teamwork more fairly,',
          'employee burnout',
          'would decline.',
          'will decline',
        ],
        acceptedSentences: [
          'If companies rewarded teamwork more fairly, employee burnout would decline.',
        ],
        explanation:
          'Условие 2-го типа (If + Past Simple, ... would + V) даёт отличное грамматическое разнообразие.',
      },
      {
        id: 'm2-l3-e16',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Апгрейд слабого текста Band 5 до уровня Band 7+ (60+ слов)',
        taskInstruction:
          'Исправь и расширь: «Strict targets always make workers to feel tired, however, bosses ignore it. This leads to quit, that ruins teams.» Убери категоричность, почини пунктуацию (. However, и , which), исправь «make sb do» и «lead to + сущ./V-ing».',
        minWords: 60,
        modelAnswer:
          'Unrealistic workplace targets can often make employees feel exhausted and anxious over time. However, some senior managers fail to notice this growing pressure on their teams. Such neglect may gradually lead to higher staff turnover or losing trust within departments, which can seriously weaken overall team performance. Therefore, companies should balance performance goals with reasonable recovery time and clear support.',
        checklist: [
          'Убрано категоричное «always» (добавлены can / often / may)',
          'После «make employees» нет частицы to',
          'Перед «However,» стоит точка, а не запятая',
          'Использованы «, which» (вместо «, that») и существительное/V-ing после «lead to»',
        ],
        explanation:
          'Умение ловить и чинить эти 4 ошибки в собственном черновике даёт прирост сразу в нескольких критериях.',
      },
      {
        id: 'm2-l3-e17',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Переведи 2 предложения аргументации с русского на английский (35+ слов)',
        taskInstruction:
          'Переведи: «Страх ошибок часто мешает студентам пробовать новые идеи. Однако поддерживающие преподаватели могут побуждать их думать самостоятельно, что может привести к более высоким результатам.»',
        minWords: 35,
        modelAnswer:
          'Fear of making mistakes often prevents university students from trying creative or new ideas during classes. However, supportive teachers can encourage them to think independently and ask questions, which can lead to stronger academic results over time.',
        checklist: [
          'Использована модель prevent someone from + V-ing',
          'Перед However, стоит точка',
          'Использованы encourage someone to do и «, which can lead to»',
        ],
        explanation:
          'В двух коротких предложениях собраны сразу 4 ключевые конструкции из арсенала Band 7+.',
      },
      {
        id: 'm2-l3-e18',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши мини-аргумент (60+ слов) с Hedging и связкой «such + существительное»',
        taskInstruction:
          'Тема: почему людям бывает сложно менять экологические привычки. Используй минимум 2 слова Hedging (tend to / can / may / are likely to) и связку «Such habits...» или «Such choices...».',
        minWords: 60,
        modelAnswer:
          'Changing daily habits can be quite difficult when environmentally friendly options require extra time or careful planning. For instance, busy employees tend to buy pre-packaged lunches and disposable coffee cups during short work breaks. Such choices often feel harmless on an individual level, yet they may accumulate into significant plastic waste when repeated by millions of city residents every day.',
        checklist: [
          'Есть минимум 2 маркера осторожности (can / tend to / may)',
          'Использована связка «Such choices / habits» для ухода от повтора',
          'Объём от 60 слов, мысль доведена до итога',
        ],
        explanation:
          'Такой абзац читается как готовый кусок академического эссе без искусственной сложности.',
      },
    ],
  },
];
