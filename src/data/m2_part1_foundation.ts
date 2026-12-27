import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_1_GROUP: LessonStageGroup = {
  number: 1,
  title: 'Каркас и старт эссе',
  description:
    'Как разобрать тему за 5 минут, выбрать точную позицию под любой из 6 типов эссе и написать чистое вступление.',
};

export const M2_PART1_LESSONS: Lesson[] = [
  {
    id: 'm2-l1',
    moduleId: 'module-2-task2',
    order: 1,
    stageGroup: STAGE_1_GROUP,
    title: 'Формат Task 2, 6 типов эссе и план за 5 минут',
    subtitle: 'Чем эссе отличается от графиков, как не потерять части вопроса и собрать 2+2 идеи',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 1-2, 16; Essay Overview стр. 4-15',
    theory: {
      summary:
        'В Writing Task 2 нельзя просто пересказывать факты, как на графиках: здесь оценивают твою позицию, глубину аргументов и умение уложиться в 4 чётких абзаца за 40 минут. Если потратить первые 5 минут на правильный разбор типа вопроса и план 2+2, дальше текст пишется без ступора.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1, Урок 1 из 7',
          whereInEssay: 'Подготовка до письма (0-5 минута экзамена)',
          currentGoal:
            'Определить тип вопроса, проверить охват всех частей темы (Scope) и набросать по 2 идеи в Body 1 и Body 2.',
          nextLink: 'В Уроке 2 превратим этот план во вступление (Introduction) на 35-50 слов.',
        },
        {
          type: 'visual',
          kind: 't2_essay_skeleton',
          title: 'Скелет эссе: 4 абзаца и точный объём',
          caption:
            'В отличие от Task 1, здесь нет Overview, но обязателен Conclusion. Вес эссе в 2 раза выше описания графика.',
        },
        {
          type: 'visual',
          kind: 't2_six_types_map',
          title: 'Карта 6 экзаменационных типов эссе',
          caption:
            'Прежде чем писать первое слово, определи, что именно пойдёт в Body 1 и Body 2, и просят ли твоё мнение.',
        },
        {
          type: 'table',
          title: '3 слоя анализа задания (чтобы не уйти от темы)',
          intro:
            'Перед составлением плана раздели формулировку на три слоя. Пропуск хотя бы одного слова из Scope ограничивает оценку по Task Response.',
          headers: ['Слой вопроса', 'На что смотрим', 'Пример разбора'],
          rows: [
            [
              '1. Topic (тема)',
              'О чём вообще идёт речь',
              'A highly competitive environment (конкурентная среда)',
            ],
            [
              '2. Scope (охват и рамки)',
              'Какие сферы или группы названы',
              'for both studying and working (обязательно затронуть и учёбу, и работу!)',
            ],
            [
              '3. Instruction (задача)',
              'Какой тип ответа требуют',
              'what is your opinion on the benefits and drawbacks (плюсы, минусы и чёткая позиция)',
            ],
          ],
          footnote:
            'Правило 2+2: выбери 2 сильные идеи для Body 1 и 2 для Body 2. Две глубоко раскрытые идеи всегда дают балл выше, чем пять нераскрытых тезисов.',
        },
        {
          type: 'decision',
          title: '5 готовых стратегий позиции (из памятки репетитора)',
          intro:
            'Для заданий с плюсами/минусами или мнением заранее выбери одну из 5 чётких рамок. Не придумывай позицию в конце текста.',
          cases: [
            {
              condition: 'Плюсов заметно больше, чем минусов',
              choice: 'I believe that the benefits outweigh the drawbacks.',
              why: 'Самая частая и удобная позиция: в Body 1 сильные плюсы, в Body 2 минусы с оговоркой.',
              exampleEn:
                'In my view, the benefits of competition in education and work outweigh its drawbacks.',
              exampleRu:
                'На мой взгляд, преимущества конкуренции в учёбе и работе перевешивают её недостатки.',
            },
            {
              condition: 'Риски и минусы перевешивают',
              choice: 'In my opinion, the drawbacks outweigh the benefits.',
              why: 'Работает, если проще доказать вред (стресс, выгорание, потеря командного духа).',
              exampleEn:
                'In my opinion, the drawbacks of a hyper-competitive culture outweigh the benefits.',
              exampleRu:
                'По моему мнению, недостатки чрезмерно конкурентной культуры перевешивают её пользу.',
            },
            {
              condition: 'Польза есть только при разумных границах',
              choice: 'Competition is beneficial as long as it remains healthy.',
              why: 'Отличная сбалансированная позиция с условием.',
              exampleEn:
                'I believe that competition is beneficial as long as it remains healthy and fair.',
              exampleRu:
                'Я считаю, что конкуренция полезна до тех пор, пока она остаётся здоровой и честной.',
            },
            {
              condition: 'Чрезмерность приносит больше вреда',
              choice: 'Excessive competition does more harm than good.',
              why: 'Подчеркивает границу между нормой и перегибом.',
              exampleEn:
                'In my view, excessive competition does more harm than good in modern workplaces.',
              exampleRu:
                'С моей точки зрения, чрезмерная конкуренция приносит современным офисам больше вреда, чем пользы.',
            },
            {
              condition: 'Нужен баланс конкуренции и сотрудничества',
              choice: 'A balance between competition and cooperation is essential.',
              why: 'Показывает зрелую аргументацию для тем про работу и образование.',
              exampleEn:
                'I believe that a balance between competition and cooperation is essential for long-term progress.',
              exampleRu:
                'Я считаю, что для долгосрочного прогресса необходим баланс между конкуренцией и сотрудничеством.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор задания по 3 слоям на практике',
          intro:
            'Задание: «A highly competitive environment is believed to be good for both studying and working. Drawing on this, what is your opinion on the benefits and drawbacks of such an environment?»',
          segments: [
            {
              en: 'A highly competitive environment',
              tag: 'Topic',
              note: 'Главная тема: конкурентная атмосфера.',
              color: 'blue',
            },
            {
              en: 'for both studying and working',
              tag: 'Scope (обе сферы!)',
              note: 'Обязательно нужны примеры и про студентов, и про сотрудников.',
              color: 'emerald',
            },
            {
              en: 'what is your opinion on the benefits and drawbacks',
              tag: 'Instruction',
              note: 'Нужны И плюсы (Body 1), И минусы (Body 2), И твоя личная оценка.',
              color: 'amber',
            },
          ],
          fullRu:
            'План за 5 минут: Body 1 (плюсы: мотивация учиться ради стипендий + рост продуктивности на работе). Body 2 (минусы: тревожность у студентов + переработки и выгорание в офисе). Позиция: плюсы перевешивают, если конкуренция здоровая.',
        },
        {
          type: 'traps',
          title: 'Главные ошибки на этапе планирования',
          items: [
            {
              wrong: 'Писать 160-180 слов, как в Task 1',
              right: 'Цель: 270-310 слов (строго не меньше 250)',
              why: 'Недобор ниже 250 слов автоматически режет балл за Task Response.',
            },
            {
              wrong: 'В теме «studying and working» писать только про работу',
              right: 'Затронуть обе сферы: и учёбу, и работу',
              why: 'Потеря второй части Scope сразу снижает оценку за выполнение задания.',
            },
            {
              wrong: 'Начинать писать без плана и накидать 5 разных идей в один абзац',
              right: 'Выбрать 1-2 идеи на абзац и глубоко их раскрыть',
              why: 'Список из 5 нераскрытых идей даёт потолок Band 5-6 по Coherence и Task Response.',
            },
            {
              wrong: 'В задании Discuss both views описать только одну точку зрения',
              right: 'Посвятить Body 1 первой позиции, а Body 2 второй + мнению',
              why: 'Нельзя игнорировать половину вопроса, даже если ты с ней не согласен.',
            },
            {
              wrong: 'Путать Cause & Solution и Problem & Solution',
              right: 'Cause = почему возникло; Problem = какие последствия',
              why: 'Если спрашивают причины, а ты пишешь только про вред, ответ не отвечает на вопрос.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Первые 5 минут решают половину оценки: определи тип вопроса, проверь Scope (все ли части затронуты), выбери позицию и набросай 2 идеи для Body 1 и 2 для Body 2.',
    exercises: [
      {
        id: 'm2-l1-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сколько слов нужно написать в Writing Task 2 и сколько времени заложить на задачу?',
        options: [
          { id: 'a', text: 'Минимум 150 слов (цель 170-190), 20 минут, 4 абзаца без Conclusion' },
          { id: 'b', text: 'Минимум 250 слов (цель 270-310), 40 минут, 4 абзаца с Conclusion' },
          { id: 'c', text: 'Ровно 200 слов, 30 минут, 5 абзацев с Overview' },
        ],
        correctOptionId: 'b',
        explanation:
          'Task 2 весит в 2 раза больше Task 1: на него отводится 40 минут (5 мин план, 30 мин письмо, 5 мин вычитка), минимум 250 слов, оптимум 270-310 слов.',
      },
      {
        id: 'm2-l1-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        contextSentence:
          'Many people believe that the goal of one\'s career should be to pursue a passion, while others feel it is merely a way to earn a livelihood. Discuss both sides and give your own opinion.',
        prompt: 'Какой это тип эссе и что должно быть в Body 1 и Body 2?',
        options: [
          { id: 'a', text: 'Opinion: оба абзаца доказывают только твою любимую точку зрения' },
          { id: 'b', text: 'Discussion: Body 1 разбирает одну сторону, Body 2 вторую сторону и оценку' },
          { id: 'c', text: 'Cause & Solution: Body 1 причины выбора работы, Body 2 решения проблемы' },
        ],
        correctOptionId: 'b',
        explanation:
          'Формулировка «Discuss both sides and give your own opinion» требует разобрать обе позиции в отдельных Body-абзацах и чётко выразить свою.',
      },
      {
        id: 'm2-l1-e3',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'A highly competitive environment is believed to be good for both studying and working. What is your opinion on the benefits and drawbacks?',
        prompt: 'Студент написал 290 слов только про конкуренцию в офисах и ни слова про учёбу. Что будет с оценкой?',
        options: [
          { id: 'a', text: 'Балл не снизят, если лексика и грамматика на уровне Band 7+' },
          { id: 'b', text: 'Снизят Task Response за неполный охват темы (упущено studying)' },
          { id: 'c', text: 'Снизят только Coherence & Cohesion за порядок слов' },
        ],
        correctOptionId: 'b',
        explanation:
          'В вопросе стоит «for both studying and working». Пропуск одной из сфер (Scope) напрямую ограничивает балл по критерию Task Response.',
      },
      {
        id: 'm2-l1-e4',
        type: 'matching',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Сопоставь тип вопроса эссе с тем, что пишется в Body 1 и Body 2',
        pairs: [
          {
            id: 'p1',
            left: 'Cause & Solution',
            right: 'Body 1: причины проблемы / Body 2: конкретные меры',
          },
          {
            id: 'p2',
            left: 'Problem & Solution',
            right: 'Body 1: негативные последствия / Body 2: пути решения',
          },
          {
            id: 'p3',
            left: 'Advantages & Disadvantages',
            right: 'Body 1: плюсы / Body 2: минусы',
          },
          {
            id: 'p4',
            left: 'Double Question',
            right: 'Body 1: ответ на вопрос 1 / Body 2: ответ на вопрос 2',
          },
        ],
        explanation:
          'У каждого из 6 форматов своя жёсткая раскладка Body 1 и Body 2. Если сразу распределить абзацы, структура не развалится.',
      },
      {
        id: 'm2-l1-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди грамматическую ошибку в форме глагола в условии (1 слово)',
        segments: [
          'Competition',
          'is',
          'beneficial',
          'as',
          'long',
          'as',
          'it',
          'remain',
          'healthy.',
        ],
        errorIndex: 7,
        correctedSegment: 'remains',
        acceptedCorrections: ['remains'],
        explanation:
          'После подлежащего it в Present Simple (условие с as long as) глагол получает окончание -s: it remains.',
      },
      {
        id: 'm2-l1-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную концовку позиции про перевес преимуществ',
        sentenceWithGap: 'I believe that the benefits ___ the drawbacks.',
        inputMode: 'choice',
        options: ['outweigh', 'overweight', 'outnumber', 'overcome'],
        acceptedAnswers: ['outweigh'],
        explanation:
          'Устойчивое выражение экзамена: the benefits outweigh the drawbacks (преимущества перевешивают недостатки). Не путай с overweight (лишний вес).',
      },
      {
        id: 'm2-l1-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Дополни позицию с балансом (1 слово из памятки)',
        hint: 'b... (баланс)',
        sentenceWithGap:
          'I believe that a ___ between competition and cooperation is essential.',
        inputMode: 'type',
        placeholder: 'Впиши 1 слово...',
        acceptedAnswers: ['balance'],
        explanation:
          'A balance between X and Y is essential (баланс между X и Y крайне важен).',
      },
      {
        id: 'm2-l1-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши недостающее слово в формулу «приносит больше вреда, чем пользы»',
        hint: 'h... (вред)',
        sentenceWithGap: 'In my view, excessive competition does more ___ than good.',
        inputMode: 'type',
        placeholder: 'Впиши существительное...',
        acceptedAnswers: ['harm'],
        explanation:
          'Устойчивая идиома: do more harm than good (приносить больше вреда, чем пользы). Глагол всегда do, не make.',
      },
      {
        id: 'm2-l1-e9',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери позицию с условием из смысловых блоков',
        cue: 'Я считаю, что конкуренция полезна, пока остаётся здоровой.',
        chips: [
          'I believe that',
          'competition is beneficial',
          'as long as',
          'it remains healthy.',
          'despite it is',
          'more harm than',
        ],
        acceptedSentences: [
          'I believe that competition is beneficial as long as it remains healthy.',
        ],
        explanation:
          'После as long as ставится Present Simple (it remains), никаких вспомогательных глаголов будущего времени не нужно.',
      },
      {
        id: 'm2-l1-e10',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Сколько времени из 40 минут стоит отвести на финальную проверку эссе?',
        options: [
          { id: 'a', text: '0 минут, лучше писать до последней секунды' },
          { id: 'b', text: '5 минут на вычитку артиклей, предлогов, запятых и повторов' },
          { id: 'c', text: '15 минут на переписывание черновика набело' },
        ],
        correctOptionId: 'b',
        explanation:
          'Рабочий тайминг репетитора: 5 минут план, 30 минут написание 4 абзацев, 5 минут проверка грамматики, артиклей, предлогов и орфографии.',
      },
      {
        id: 'm2-l1-e11',
        type: 'multiple_choice',
        stage: 2,
        source: 'sorokina_course',
        contextSentence:
          'People today choose to be self-employed rather than work for a company. Why might this be the case? What could be the disadvantages of being self-employed?',
        prompt: 'Какой это формат задания и как распределить абзацы?',
        options: [
          { id: 'a', text: 'Double Question: Body 1 причины фриланса (Why?), Body 2 минусы (Disadvantages)' },
          { id: 'b', text: 'Opinion: Body 1 и Body 2 только про плюсы работы на себя' },
          { id: 'c', text: 'Problem & Solution: Body 1 проблемы компаний, Body 2 законы' },
        ],
        correctOptionId: 'a',
        explanation:
          'В двойном вопросе каждый вопрос задания получает отдельный Body-абзац: Body 1 отвечает на первый вопрос, Body 2 на второй.',
      },
      {
        id: 'm2-l1-e12',
        type: 'matching',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Сопоставь этап 40-минутного тайминга с его главной задачей',
        pairs: [
          { id: 't1', left: '0-5 минута (План)', right: 'Определить тип, Scope, позицию и 2+2 идеи' },
          { id: 't2', left: '5-10 минута (Intro)', right: 'Перефразировать тему и дать Thesis (35-50 слов)' },
          { id: 't3', left: '10-35 минута (Body 1-2 + Conclusion)', right: 'Раскрыть идеи по PEEL и подвести итог' },
          { id: 't4', left: '35-40 минута (Проверка)', right: 'Проверить артикли, предлоги, запятые и объём 250+' },
        ],
        explanation:
          'План и финальная проверка спасают от главных потерь балла: неполного ответа на вопрос и мелких опечаток.',
      },
      {
        id: 'm2-l1-e13',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Составь короткий план (на английском) для эссе о конкуренции',
        taskInstruction:
          'Тема: «A highly competitive environment is believed to be good for both studying and working. What is your opinion on the benefits and drawbacks?» Напиши свою позицию (1 фраза) + 2 идеи для Body 1 (учёба и работа) + 2 идеи для Body 2.',
        minWords: 25,
        modelAnswer:
          'Position: Healthy competition brings more benefits than drawbacks. Body 1 (Benefits): 1) motivates students to earn scholarships; 2) pushes employees to innovate and meet targets. Body 2 (Drawbacks): 1) increases anxiety in academic settings; 2) can cause workplace burnout and reduce teamwork.',
        checklist: [
          'Указана чёткая позиция (outweigh / healthy / balance)',
          'В Body 1 есть 2 конкретных плюса',
          'В Body 2 есть 2 конкретных минуса',
          'Затронуты ОБЕ сферы: и учёба (studying), и работа (working)',
        ],
        explanation:
          'Такой конспект занимает 3-4 минуты на экзамене, но гарантирует, что оба Body будут логичными и покроют весь Scope задания.',
      },
    ],
  },
  {
    id: 'm2-l2',
    moduleId: 'module-2-task2',
    order: 2,
    stageGroup: STAGE_1_GROUP,
    title: 'Вступление (Introduction): перефраз и позиция',
    subtitle: 'Как уложить старт в 35-50 слов без шаблонов "Nowadays" и "This essay will discuss"',
    estimatedMinutes: 12,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 2-4; How to write an Essay стр. 2-9',
    theory: {
      summary:
        'Хорошее вступление в Task 2 занимает всего 35-50 слов и состоит из двух точных предложений: перефраза вопроса и твоей чёткой позиции (Thesis). Если сразу на старте убрать клише вроде «Nowadays» и пустые фразы без мнения, проверяющий с первых строк видит уровень Band 7+.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 1, Урок 2 из 7',
          whereInEssay: 'Абзац 1 из 4: Introduction (35-50 слов)',
          prevLink: 'Из Урока 1 берём тип вопроса, Scope и выбранную позицию.',
          currentGoal:
            'Перефразировать тему своими словами и сразу заявить позицию (или план для нейтрального задания).',
          nextLink: 'В Уроке 3 развернём аргументы в Body 1 и Body 2.',
        },
        {
          type: 'visual',
          kind: 't2_intro_formula',
          title: 'Формула Introduction: 2 предложения вместо воды',
          caption:
            'Перефраз сохраняет точный смысл и охват задания, а второе предложение даёт прямой ответ на вопрос.',
        },
        {
          type: 'table',
          title: 'Активный минимум (Ядро-20) и доп. варианты для Intro',
          intro:
            'Не нужно учить 15 синонимов. Запомни 4 опорные конструкции из Ядра-20 (отмечены как Ядро), а остальные просто узнавай.',
          headers: ['Роль во вступлении', 'Фраза и уровень', 'Когда и как применять'],
          rows: [
            [
              'Фон темы (Opinion / Adv)',
              'It is widely believed that ... (Ядро-20)',
              'Универсальный академический старт вместо Nowadays или Many people say.',
            ],
            [
              'Фон двух сторон (Discussion)',
              'Some people argue that ..., while others believe that ... (Ядро-20)',
              'Когда в задании даны две противоположные точки зрения.',
            ],
            [
              'Взвешенный Thesis с уступкой',
              'While I acknowledge that ..., I believe that ... (Ядро-20)',
              'Идеально для Opinion и Adv/Disadv: показывает баланс и чёткий выбор.',
            ],
            [
              'Прямой Thesis',
              'In my opinion, ... (Ядро-20)',
              'Короткий и чистый способ выразить позицию в Opinion и Double Question.',
            ],
            [
              'Доп. варианты (узнавать)',
              'It is often argued that / I would argue that / From my perspective',
              'Хорошие академические синонимы, если хочется разнообразия.',
            ],
          ],
        },
        {
          type: 'table',
          title: '8 универсальных замен для перефраза (из памятки репетитора)',
          intro:
            'Повторять формулировку задания слово в слово нельзя. Используй эти точные академические замены без потери смысла.',
          headers: ['Слово в задании', 'Точный перефраз', 'Зачем так лучше'],
          rows: [
            ['is believed to', 'is widely regarded as', 'Убирает повтор и звучит академично'],
            ['be good for', 'have a positive impact on', 'Точная коллокация вместо простого good'],
            ['studying', 'academic life / education', 'Стиль Band 7+ без потери смысла'],
            ['working', 'professional life / employment', 'Сохраняет Scope про работу'],
            ['benefits and drawbacks', 'advantages and disadvantages', 'Прямой формальный синоним (не pros and cons!)'],
            ['people', 'individuals / citizens', 'Академично (но не пиши peoples!)'],
            ['solve a problem', 'address an issue', 'Ключевая связка для эссе с решениями'],
            ['important', 'essential / crucial', 'Точная оценка значимости'],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Как адаптировать 2-е предложение вступления под тип эссе',
          pairs: [
            {
              heading: 'Opinion / Outweigh vs Механический шаблон',
              leftLabel: 'Механический шаблон (Band 5-6)',
              leftRule: 'Называет тему, но скрывает мнение автора.',
              leftExampleEn:
                'This essay will discuss both the benefits and drawbacks of competition.',
              leftExampleRu: 'В этом эссе будут рассмотрены плюсы и минусы конкуренции.',
              rightLabel: 'Прямой Thesis (Band 7+)',
              rightRule: 'Сразу даёт твою оценку и отвечает на вопрос.',
              rightExampleEn:
                'While I acknowledge that intense rivalry causes stress, I believe that the benefits outweigh the drawbacks.',
              rightExampleRu:
                'Хотя я признаю, что сильное соперничество вызывает стресс, я считаю, что плюсы перевешивают минусы.',
              takeaway:
                'Если в вопросе есть «your opinion» или «outweigh», обязательно скажи своё мнение уже во вступлении.',
            },
            {
              heading: 'Cause & Solution / Double Question',
              leftLabel: 'Слишком общо',
              leftRule: 'Не называет конкретный фокус Body 1 и Body 2.',
              leftExampleEn: 'This essay will look at the causes and solutions.',
              leftExampleRu: 'Это эссе рассмотрит причины и решения.',
              rightLabel: 'Конкретный Thesis',
              rightRule: 'Коротко называет главную причину и ключевое решение.',
              rightExampleEn:
                'This issue stems largely from single-use packaging, and it can be addressed through stricter regulations.',
              rightExampleRu:
                'Эта проблема во многом связана с одноразовой упаковкой, и её можно решить более строгими правилами.',
              takeaway:
                'Конкретный план во 2-м предложении сразу поднимает оценки за Task Response и Coherence.',
            },
          ],
        },
        {
          type: 'traps',
          title: 'Ловушки во вступлении (в том числе из шаблонов курса)',
          items: [
            {
              wrong: 'Nowadays, all countries face environmental problems...',
              right: 'It is widely believed that environmental damage is a pressing concern...',
              why: 'Слишком общее начало «Nowadays...» уводит от конкретного вопроса и звучит как заученный штамп.',
            },
            {
              wrong: 'This essay totally agrees / I reckon that...',
              right: 'I strongly agree that... / In my opinion, ...',
              why: 'I reckon разговорный вариант, а эссе само по себе не может «соглашаться» (пиши от первого лица I).',
            },
            {
              wrong: 'Taking into account both pros and cons...',
              right: 'Considering both the advantages and disadvantages...',
              why: 'Выражение pros and cons слишком неформальное для академического письма.',
            },
            {
              wrong: 'Списывать 6-8 слов подряд прямо из условия',
              right: 'Заменить ключевые глаголы и существительные синонимами',
              why: 'Скопированные из задания фрагменты вычитаются проверяющим из подсчёта слов и снижают Lexical Resource.',
            },
            {
              wrong: 'Пересказывать примеры и статистику уже во вступлении',
              right: 'Оставить все доказательства и примеры для Body 1 и Body 2',
              why: 'Задача Introduction состоит в том, чтобы ввести тему и позицию за 35-50 слов.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Идеальное Introduction состоит из 2 предложений (35-50 слов): точный перефраз темы со всеми деталями охвата + прямой Thesis с твоей позицией.',
    exercises: [
      {
        id: 'm2-l2-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        contextSentence: 'Most people do not care enough about environmental issues. To what extent do you agree or disagree?',
        prompt: 'Какое 1-е предложение вступления подходит лучше всего?',
        options: [
          { id: 'a', text: 'Nowadays, all countries in the world face many environmental challenges.' },
          { id: 'b', text: 'It is widely argued that the majority of individuals pay insufficient attention to environmental protection.' },
          { id: 'c', text: 'Most people do not care enough about environmental issues today.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Вариант A слишком общий («Nowadays, all countries...»), вариант C почти дословно копирует вопрос, а вариант B точно перефразирует тему.',
      },
      {
        id: 'm2-l2-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какая фраза НЕ подходит для академического эссе из-за разговорного или нелогичного стиля?',
        options: [
          { id: 'a', text: 'While I acknowledge that ..., I believe that ...' },
          { id: 'b', text: 'This essay totally agrees and I reckon that ...' },
          { id: 'c', text: 'It is widely believed that ...' },
        ],
        correctOptionId: 'b',
        explanation:
          'Неформальное «I reckon» и «This essay totally agrees» встречаются в слабых шаблонах, но снижают балл за стиль в академическом эссе.',
      },
      {
        id: 'm2-l2-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Соедини слова из условия с точным академическим перефразом',
        pairs: [
          { id: 'p1', left: 'be good for', right: 'have a positive impact on' },
          { id: 'p2', left: 'benefits and drawbacks', right: 'advantages and disadvantages' },
          { id: 'p3', left: 'studying and working', right: 'educational and professional settings' },
          { id: 'p4', left: 'is believed to be', right: 'is widely regarded as' },
        ],
        explanation:
          'Эти 4 замены закрывают большинство вступлений без потери смысла и без искажения охвата темы.',
      },
      {
        id: 'm2-l2-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 разговорное слово во вступлении и замени на более формальное',
        segments: [
          'Although',
          'some',
          'critics',
          'highlight',
          'the',
          'stress',
          'of',
          'competition,',
          'I',
          'reckon',
          'that',
          'its',
          'benefits',
          'outweigh',
          'the',
          'risks.',
        ],
        errorIndex: 9,
        correctedSegment: 'believe',
        acceptedCorrections: ['believe', 'think', 'argue', 'consider', 'maintain', 'feel'],
        explanation:
          '«I reckon» слишком разговорное для Task 2. В академическом стиле пиши «I believe», «I argue» или «I think».',
      },
      {
        id: 'm2-l2-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди грамматическую ошибку в слове «люди» (1 слово)',
        segments: [
          'Many',
          'peoples',
          'believe',
          'that',
          'a',
          'competitive',
          'atmosphere',
          'improves',
          'overall',
          'productivity.',
        ],
        errorIndex: 1,
        correctedSegment: 'people',
        acceptedCorrections: ['people', 'individuals', 'citizens'],
        explanation:
          '«People» уже множественное число (люди). Форма «peoples» означает «народы/нации» и здесь ошибочна.',
      },
      {
        id: 'm2-l2-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Вставь 1 слово в стандартный академический старт из Ядра-20',
        hint: 'w... (широко)',
        sentenceWithGap:
          'It is ___ believed that healthy competition motivates students to achieve more.',
        inputMode: 'type',
        placeholder: 'Впиши наречие...',
        acceptedAnswers: ['widely'],
        explanation:
          'Устойчивая рамка из Ядра-20: It is widely believed that... (широко распространено мнение, что...).',
      },
      {
        id: 'm2-l2-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Вставь глагол во взвешенный Thesis с уступкой (Ядро-20)',
        hint: 'ac... (признаю, из Ядра-20)',
        sentenceWithGap:
          'While I ___ that competition can create stress, I believe that it builds resilience.',
        inputMode: 'type',
        placeholder: 'Впиши глагол...',
        acceptedAnswers: ['acknowledge', 'admit'],
        explanation:
          'Фраза «While I acknowledge that ..., I believe that ...» показывает баланс перед выдвижением твоей главной позиции.',
      },
      {
        id: 'm2-l2-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильный предлог в коллокации «положительно влиять на»',
        sentenceWithGap:
          'Healthy competition can have a positive impact ___ both academic and professional performance.',
        inputMode: 'choice',
        options: ['on', 'for', 'to', 'at'],
        acceptedAnswers: ['on'],
        explanation:
          'После impact / influence / effect всегда ставится предлог on (have an impact on something).',
      },
      {
        id: 'm2-l2-e9',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери второе предложение вступления (Thesis) для задания Discuss both views',
        cue: 'Хотя я признаю важность зарплаты, я считаю, что удовлетворение от работы важнее.',
        chips: [
          'While I acknowledge that',
          'financial stability is essential,',
          'I believe that',
          'job satisfaction',
          'matters more in the long run.',
          'this essay will discuss',
        ],
        acceptedSentences: [
          'While I acknowledge that financial stability is essential, I believe that job satisfaction matters more in the long run.',
        ],
        explanation:
          'В одном предложении уступка (While I acknowledge...) сразу соединяется с твоей позицией (I believe that...).',
      },
      {
        id: 'm2-l2-e10',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери 1-е предложение вступления для Discussion Essay',
        cue: 'Одни утверждают, что конкуренция помогает учёбе, тогда как другие считают, что она вредит командной работе.',
        chips: [
          'Some people argue that',
          'competition supports learning,',
          'while others believe that',
          'it harms teamwork.',
          'nowadays many individuals',
        ],
        acceptedSentences: [
          'Some people argue that competition supports learning, while others believe that it harms teamwork.',
        ],
        explanation:
          'Конструкция «Some people argue that ..., while others believe that ...» из Ядра-20 идеально подходит для перефраза спорных тем.',
      },
      {
        id: 'm2-l2-e11',
        type: 'multiple_choice',
        stage: 2,
        source: 'sorokina_course',
        contextSentence:
          'Topic: Today many people choose to be self-employed. Why might this be the case? What could be the disadvantages?',
        prompt: 'Какое 2-е предложение вступления лучше всего отвечает на оба вопроса Double Question?',
        options: [
          { id: 'a', text: 'In my opinion, self-employment is great and everyone should try it.' },
          { id: 'b', text: 'This trend is largely driven by a desire for flexibility, though it can also lead to social isolation.' },
          { id: 'c', text: 'This essay will discuss why people are self-employed and the pros and cons.' },
        ],
        correctOptionId: 'b',
        explanation:
          'В Double Question не просят согласиться или поспорить, а задают два конкретных вопроса (почему + минусы). Вариант B сразу даёт контур ответов на оба вопроса без неформальных «pros and cons».',
      },
      {
        id: 'm2-l2-e12',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши предлог в выражение «широко воспринимается как»',
        hint: 'a... (как)',
        sentenceWithGap:
          'A competitive environment is widely regarded ___ beneficial for personal growth.',
        inputMode: 'type',
        placeholder: 'Впиши предлог...',
        acceptedAnswers: ['as'],
        explanation:
          'Глагол regard в пассиве требует предлога as: is widely regarded as + прилагательное/существительное.',
      },
      {
        id: 'm2-l2-e13',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши готовое Introduction (2 предложения, 35-50 слов) для темы о конкуренции',
        taskInstruction:
          'Задание: «A highly competitive environment is believed to be good for both studying and working. What is your opinion on the benefits and drawbacks?» Используй перефраз (studying/working) и чёткий Thesis.',
        minWords: 35,
        modelAnswer:
          'It is widely believed that an atmosphere with a high level of competition has a positive impact on both academic and professional life. While I acknowledge that excessive pressure can cause stress, I believe that the benefits of healthy competition outweigh its drawbacks.',
        alternativeAnswer:
          'A competitive environment is widely regarded as beneficial for both education and employment. In my opinion, such an atmosphere is advantageous as long as it remains healthy and supportive.',
        checklist: [
          'Уложился в 2 предложения (35-50 слов)',
          'Перефразировал тему, не потеряв ни учёбу, ни работу',
          'Чётко выразил свою позицию уже во вступлении',
          'Нет фраз Nowadays, I reckon, pros and cons',
        ],
        explanation:
          'Такое вступление задаёт академический тон и сразу даёт проверяющему ответ на вопрос задания.',
      },
      {
        id: 'm2-l2-e14',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Introduction для задания формата Discussion Essay',
        taskInstruction:
          'Задание: «Many believe that the goal of one\'s career should be to pursue a passion, while others feel it is merely a way to earn a livelihood. Discuss both sides and give your own opinion.» Напиши 2 предложения.',
        minWords: 35,
        modelAnswer:
          'Some people argue that a career should be chosen based on personal passion, while others believe that its primary purpose is to secure financial stability. In my opinion, although earning a decent income is necessary, pursuing meaningful work brings greater long-term fulfilment.',
        checklist: [
          'В 1-м предложении перефразированы ОБЕ точки зрения (passion и income)',
          'Во 2-м предложении чётко указано собственное мнение',
          'Нет сленга и выдуманных фактов',
        ],
        explanation:
          'В Discussion Essay важно не потерять ни одну из двух позиций во вступлении и сразу обозначить собственный баланс.',
      },
    ],
  },
];
