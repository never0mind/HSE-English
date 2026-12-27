import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_2_GROUP: LessonStageGroup = {
  number: 2,
  title: 'Основная часть: логика, связки и грамматика',
  description:
    'Как разворачивать идеи в Body 1 и Body 2 по PEEL и схеме решений, связывать предложения без ошибок пунктуации и писать осторожно на Band 7+.',
};

export const M2_PART2_LESSONS: Lesson[] = [
  {
    id: 'm2-l3',
    moduleId: 'module-2-task2',
    order: 3,
    stageGroup: STAGE_2_GROUP,
    title: 'Body 1 и Body 2: PEEL для аргументов и схема решений',
    subtitle: 'Как разделить 2 абзаца под любой из 6 типов эссе и не выдумывать статистику',
    estimatedMinutes: 13,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 2, 4-5, 11-15; How to write an Essay стр. 10-13',
    theory: {
      summary:
        'Самая частая потеря баллов в основной части - это «список из пяти мыслей без доказательства». В каждом Body-абзаце (90-110 слов) нужна строгая опора: для аргументов и причин работает цепочка PEEL, а для решений проблемы используется схема Actor, Measure, Mechanism, Outcome.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 3 из 7',
          whereInEssay: 'Абзацы 2 и 3 из 4: Body 1 и Body 2 (по 90-110 слов)',
          prevLink: 'Из Урока 2 берём тезис и план двух сторон.',
          currentGoal:
            'Выбрать правильную схему деления Body 1 / Body 2 и развернуть 1-2 идеи через PEEL или Solution Frame.',
          nextLink: 'В Уроке 4 соединим части абзацев точными связками без ошибок запятых.',
        },
        {
          type: 'visual',
          kind: 't2_peel_vs_solution',
          title: 'Два движка основной части: PEEL и Solution Frame',
          caption:
            'PEEL отвечает на вопросы What? Why? For example? What is the result? Для абзаца с решениями задавай вопросы: Кто действует? Какая мера? Как сработает? Какой эффект?',
        },
        {
          type: 'table',
          title: '4 схемы деления Body 1 и Body 2 под все 6 типов эссе',
          intro:
            'Не ставь «On the other hand» автоматически в начале каждого Body 2. Переход зависит от логики твоего эссе.',
          headers: ['Тип эссе', 'Как начинать Body 1', 'Как начинать Body 2'],
          rows: [
            [
              '1. Adv / Disadv (или сбалансированное Opinion)',
              'One major benefit of ... is that ... (Ядро-20)',
              'Despite these advantages, ... / A major drawback of ... is that ... (Ядро-20)',
            ],
            [
              '2. Discussion (Both views + opinion)',
              'Proponents of this view argue that ... (Ядро-20: чужая позиция)',
              'However, critics / opponents believe that ... + твоя оценка',
            ],
            [
              '3. Сильное 100% Agree Opinion или уступка',
              'One major benefit of ... (или уступка: Admittedly, ... в Body 1)',
              'Another key reason is that ... (при 100% согласии) / Despite this, ... (после уступки)',
            ],
            [
              '4. Cause / Problem & Solution',
              'One primary factor leading to this issue is that ... (Cause) / One major problem associated with this trend is that ... (Problem)',
              'To address this issue, ... should ... (Ядро-20: никогда On the contrary!)',
            ],
          ],
          footnote:
            'Приём «Admittedly, ...» (Эссе 3 памятки репетитора, стр. 13) используется в Body 1 для краткого признания слабой стороны, чтобы потом убедительно разгромить её в Body 2.',
        },
        {
          type: 'annotated_example',
          title: 'Живой разбор Body 1 по модели PEEL (конкуренция в учёбе и работе)',
          intro: 'Пример из памятки репетитора (стр. 2 и 4), где все 4 шага PEEL видны по очереди.',
          segments: [
            {
              en: 'One major benefit of a competitive environment is that it encourages individuals to work harder and improve their performance.',
              tag: 'Point (What?)',
              note: 'Чёткий тезис абзаца в 1 предложении (Ядро-20).',
              color: 'blue',
            },
            {
              en: 'This is because people are more motivated when they strive to outperform others or achieve clear goals.',
              tag: 'Explanation (Why?)',
              note: 'Объяснение механизма через «This is because» (Ядро-20).',
              color: 'emerald',
            },
            {
              en: 'For example, university students competing for scholarships often manage their time more effectively, while employees aiming for promotions tend to develop stronger professional skills.',
              tag: 'Example (For example?)',
              note: 'Реалистичный пример сразу по ОБЕИМ сферам (учёба + работа), без выдуманной статистики!',
              color: 'indigo',
            },
            {
              en: 'As a result, both academic results and workplace productivity can rise.',
              tag: 'Link / Result',
              note: 'Возврат к теме задания с осторожным модальным can.',
              color: 'amber',
            },
          ],
          fullRu:
            'Одно из главных преимуществ конкурентной среды заключается в том, что она побуждает людей работать усерднее и улучшать результаты. Это объясняется тем, что люди более мотивированы, когда стремятся превзойти других или достичь чётких целей. Например, студенты, борющиеся за стипендии, часто эффективнее распределяют время, а сотрудники, нацеленные на повышение, развивают более сильные профессиональные навыки. В результате могут расти как учебные показатели, так и производительность на работе.',
        },
        {
          type: 'compare_grid',
          title: 'Какой пример засчитают на экзамене, а за какой снизят балл',
          pairs: [
            {
              heading: 'Правдоподобный пример vs Выдуманная статистика',
              leftLabel: 'Ловушка из шаблонов курса (НЕЛЬЗЯ)',
              leftRule: 'Выдуманные опросы Forbes, HSE и точные проценты из головы.',
              leftExampleEn:
                'According to a study conducted by HSE in 2022, 78% of employees feel stressed.',
              leftExampleRu: 'По исследованию ВШЭ 2022 года 78% сотрудников испытывают стресс.',
              rightLabel: 'Стандарт памятки репетитора (ВЕРНО)',
              rightRule: 'Общеизвестная жизненная ситуация, понятная любому экзаменатору.',
              rightExampleEn:
                'For instance, employees in high-pressure sales teams may regularly work overtime to meet targets, which can lead to burnout.',
              rightExampleRu:
                'Например, сотрудники отделов продаж в условиях высокого давления могут регулярно перерабатывать ради планов, что способно привести к выгоранию.',
              takeaway:
                'Никогда не придумывай названия исследований, годы и точные % в Task 2: проверяющие видят шаблонную фальсификацию.',
            },
            {
              heading: 'Переход к решениям в Cause/Problem-Solution',
              leftLabel: 'Логическая ошибка',
              leftRule: 'Использовать On the contrary или On the other hand перед решением.',
              leftExampleEn: 'On the contrary, governments should ban plastic bags.',
              leftExampleRu: 'Напротив, правительствам следует запретить пластиковые пакеты.',
              rightLabel: 'Точная логика (Ядро-20)',
              rightRule: 'Решение продолжает тему, а не спорит с ней.',
              rightExampleEn:
                'To address this issue, governments should introduce stricter packaging regulations.',
              rightExampleRu:
                'Чтобы решить эту проблему, правительствам следует ввести более строгие правила для упаковки.',
              takeaway:
                'On the contrary означает «вовсе нет, всё наоборот». Для решений пиши «To address this issue, ...».',
            },
          ],
        },
        {
          type: 'traps',
          title: 'Типичные ошибки в Body 1 и Body 2',
          items: [
            {
              wrong: 'Писать 4-5 разных причин в одном абзаце по одной строчке на каждую',
              right: 'Взять 1-2 идеи и провести каждую через Point, Explanation, Example, Result',
              why: 'Нераскрытые идеи выглядят как конспект и не дают подняться выше Band 6 по Task Response.',
            },
            {
              wrong: 'Придумывать статистику («As Forbes showed in 2022, 90% of...»)',
              right: 'Опираться на реалистичные обобщённые примеры («For example, students aiming for...»)',
              why: 'Памятка репетитора прямо запрещает фальшивые исследования.',
            },
            {
              wrong: 'В Discussion Body 1 писать от первого лица без атрибуции («One benefit is...»)',
              right: 'Указать, что это точка зрения сторонников («Proponents of this view argue that...»)',
              why: 'Без атрибуции непонятно, где чужое мнение, а где твоё собственное.',
            },
            {
              wrong: 'При 100% Agree начинать Body 2 словами «On the other hand»',
              right: 'Использовать «Another major benefit is that...» или «Furthermore, ...»',
              why: 'On the other hand вводит противоположную сторону, а не второй аргумент в пользу той же позиции.',
            },
            {
              wrong: 'В Solution-абзаце писать абстрактно («People should care more»)',
              right: 'Назвать субъекта и конкретную меру (Actor + Measure + Mechanism + Outcome)',
              why: 'Экзаменатор ждёт реалистичного механизма, а не лозунга.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'В Body 1 и Body 2 раскрывай 1-2 идеи по цепочке PEEL (или по схеме Actor-Measure-Mechanism-Outcome для решений), приводи реальные примеры без выдуманной статистики и подбирай переход под тип эссе.',
    exercises: [
      {
        id: 'm2-l3-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Что означает буква E (Explanation) в модели абзаца PEEL?',
        options: [
          { id: 'a', text: 'Конкретный пример из жизни с выдуманными процентами' },
          { id: 'b', text: 'Объяснение причины: почему или как работает заявленный тезис' },
          { id: 'c', text: 'Переход к противоположной точке зрения в заключении' },
        ],
        correctOptionId: 'b',
        explanation:
          'PEEL расшифровывается как Point (что?), Explanation (почему?), Example (пример?), Link/Result (итог?).',
      },
      {
        id: 'm2-l3-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какой пример в эссе НЕ соответствует стандарту памятки репетитора?',
        options: [
          { id: 'a', text: 'For example, students competing for scholarships often manage their time better.' },
          { id: 'b', text: 'According to a 2022 Forbes survey, 84% of managers prefer competitive candidates.' },
          { id: 'c', text: 'For instance, excessive overtime in sales teams can result in chronic fatigue.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Выдуманная статистика (84%, Forbes 2022) запрещена памяткой репетитора. Реальные обобщённые примеры без фальшивых цифр работают надёжнее.',
      },
      {
        id: 'm2-l3-e3',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Ты пишешь эссе «Discuss both views and give your own opinion». Как лучше открыть Body 1 со сторонней точкой зрения?',
        options: [
          { id: 'a', text: 'Proponents of this view argue that a high salary ensures stability.' },
          { id: 'b', text: 'To address this issue, salaries should be raised.' },
          { id: 'c', text: 'On the contrary, a high salary is always the best choice.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Конструкция «Proponents of this view argue that...» чётко отделяет описываемую позицию сторонников от твоего собственного мнения.',
      },
      {
        id: 'm2-l3-e4',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь элементы абзаца с решениями (Solution Frame) с их примерами',
        pairs: [
          { id: 's1', left: '1. Actor (Кто)', right: 'Governments and corporations' },
          { id: 's2', left: '2. Measure (Мера)', right: 'should introduce stricter rules on disposable packaging' },
          { id: 's3', left: '3. Mechanism (Как)', right: 'by offering tax incentives for recyclable materials' },
          { id: 's4', left: '4. Outcome (Результат)', right: 'which can significantly reduce plastic waste' },
        ],
        explanation:
          'Четыре шага (Actor, Measure, Mechanism, Outcome) превращают пустой лозунг «надо беречь природу» в сильный абзац Band 7+.',
      },
      {
        id: 'm2-l3-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово перед именной группой «these advantages» (союз вместо предлога)',
        segments: [
          'Although',
          'these',
          'advantages,',
          'excessive',
          'competition',
          'can',
          'create',
          'unnecessary',
          'pressure.',
        ],
        errorIndex: 0,
        correctedSegment: 'Despite',
        acceptedCorrections: ['Despite', 'In spite of'],
        explanation:
          'Перед существительным без глагола («these advantages») нужен предлог «Despite» (или «In spite of»), а не союз «Although».',
      },
      {
        id: 'm2-l3-e6',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Расставь 4 предложения в правильном порядке PEEL (Point, Explanation, Example, Result)',
        cue: 'Собери логичный абзац Body 1 про мотивацию на учёбе.',
        chips: [
          'One major benefit of competition is that it motivates learners to reach higher goals.',
          'This is because clear targets encourage students to stay focused and disciplined.',
          'For example, undergraduates aiming for scholarships often prepare more thoroughly for exams.',
          'As a result, their overall academic performance improves steadily.',
        ],
        acceptedSentences: [
          'One major benefit of competition is that it motivates learners to reach higher goals. This is because clear targets encourage students to stay focused and disciplined. For example, undergraduates aiming for scholarships often prepare more thoroughly for exams. As a result, their overall academic performance improves steadily.',
        ],
        explanation:
          'Классическая цепочка PEEL: тезис (Point), причина (This is because), пример (For example), итог (As a result).',
      },
      {
        id: 'm2-l3-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Вставь 3 слова для шага Explanation в PEEL (Ядро-20)',
        hint: 'Th... is b... (Это объясняется тем, что)',
        sentenceWithGap:
          'Healthy rivalry raises productivity. ___ employees try to deliver stronger results.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['This is because', 'That is because'],
        explanation:
          '«This is because + подлежащее + глагол» сразу раскрывает механизм того, о чём ты сказал в Point.',
      },
      {
        id: 'm2-l3-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Выбери правильный переход к абзацу с решениями (Body 2 в Cause & Solution)',
        sentenceWithGap:
          '___, authorities should encourage companies to switch to biodegradable materials.',
        inputMode: 'choice',
        options: [
          'To address this issue',
          'On the contrary',
          'On the other hand',
          'Despite these advantages',
        ],
        acceptedAnswers: ['To address this issue'],
        explanation:
          'Для перехода от причин или проблем к решениям используй «To address this issue, ...». «On the contrary» и «On the other hand» здесь логически неверны.',
      },
      {
        id: 'm2-l3-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши предлог в фразу открытия преимуществ (Ядро-20)',
        hint: 'o... (из)',
        sentenceWithGap:
          'One major benefit ___ a competitive atmosphere is stronger self-discipline.',
        inputMode: 'type',
        placeholder: 'Впиши 1 слово...',
        acceptedAnswers: ['of'],
        explanation:
          'Конструкция из Ядра-20: One major benefit of ... is (that)...',
      },
      {
        id: 'm2-l3-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши слово для начала абзаца о недостатках (Ядро-20)',
        hint: 'dr... (недостаток)',
        sentenceWithGap:
          'A major ___ of intense workplace rivalry is that it reduces trust among colleagues.',
        inputMode: 'type',
        placeholder: 'Впиши 1 слово...',
        acceptedAnswers: ['drawback', 'disadvantage'],
        explanation:
          'A major drawback of ... is that ... - это чистый Topic sentence для Body 2 с минусами.',
      },
      {
        id: 'm2-l3-e11',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Для какой стратегии эссе в начале Body 1 уместно вводное слово «Admittedly,»?',
        options: [
          { id: 'a', text: 'Когда хочешь кратко признать аргумент другой стороны перед тем, как доказать перевес своей' },
          { id: 'b', text: 'В самом начале Conclusion вместо In conclusion' },
          { id: 'c', text: 'Для введения нового примера в конце абзаца' },
        ],
        correctOptionId: 'a',
        explanation:
          'В Эссе 3 памятки репетитора «Admittedly,» открывает Body 1 как уступка противоположной стороне перед её опровержением.',
      },
      {
        id: 'm2-l3-e12',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильный переход для 2-й поддерживающей идеи внутри одного абзаца',
        sentenceWithGap:
          '___, clear performance targets allow managers to reward top contributors fairly.',
        inputMode: 'choice',
        options: ['Furthermore', 'On the contrary', 'Despite', 'In conclusion'],
        acceptedAnswers: ['Furthermore'],
        explanation:
          '«Furthermore,» (из Ядра-20) добавляет второй аргумент внутри того же Body-абзаца.',
      },
      {
        id: 'm2-l3-e13',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери Topic sentence для Body 1 в эссе Cause & Solution',
        cue: 'Один из главных факторов, ведущих к этой проблеме, это широкое использование одноразового пластика.',
        chips: [
          'One primary factor',
          'leading to this issue',
          'is the widespread use',
          'of disposable plastic.',
          'on the contrary,',
          'address this problem',
        ],
        acceptedSentences: [
          'One primary factor leading to this issue is the widespread use of disposable plastic.',
        ],
        explanation:
          'Каркас «One primary factor leading to this issue is...» сразу задаёт фокус причинного абзаца.',
      },
      {
        id: 'm2-l3-e14',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши полный абзац Body 1 (75+ слов) по модели PEEL про пользу конкуренции',
        taskInstruction:
          'Раскрой 1-2 преимущества конкуренции (для учёбы и/или работы). Обязательно пройди шаги Point, Explanation (This is because), Example (жизненный, без выдуманных %) и Result (As a result).',
        minWords: 75,
        modelAnswer:
          'One major benefit of a competitive environment is that it encourages both students and employees to perform at their best. This is because clear benchmarks motivate individuals to sharpen their skills and manage their time efficiently. For example, university students aiming for limited scholarships often study more consistently, while professionals striving for promotion tend to develop innovative solutions at work. Furthermore, healthy rivalry helps teams raise overall standards. As a result, productivity and personal achievement can grow significantly.',
        checklist: [
          'Есть чёткий Point (One major benefit of...)',
          'Есть объяснение причины (This is because...)',
          'Есть реалистичный пример без выдуманной статистики',
          'Есть итоговый вывод абзаца (As a result...)',
        ],
        explanation:
          'Один полностью раскрытый абзац по PEEL даёт гораздо больший балл, чем перечень из 4-5 тезисов без пояснений.',
      },
      {
        id: 'm2-l3-e15',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши абзац решений Body 2 (70+ слов) для проблемы пластиковых отходов',
        taskInstruction:
          'Начни с «To address this issue,». Используй схему Actor (правительства/компании) + Measure (мера) + Mechanism/Example + Outcome (результат). Не выдумывай статистику.',
        minWords: 70,
        modelAnswer:
          'To address this issue, both governments and manufacturers should take coordinated action. First, authorities can introduce financial incentives for companies that switch to biodegradable or recycled packaging. For example, large beverage producers could gradually replace single-use plastic bottles with reusable glass or recycled alternatives. Furthermore, supermarkets may encourage consumers to bring reusable bags by charging a small fee for disposable ones. As a result, the volume of non-recyclable waste entering landfills would decline over time.',
        checklist: [
          'Абзац начинается с «To address this issue,» (без On the contrary)',
          'Названы конкретные исполнители (Actor) и реальные меры (Measure)',
          'Показано, как мера сработает и к какому результату приведёт',
        ],
        explanation:
          'Такой абзац читается логично и конкретно, без пустых призывов «люди должны стать ответственнее».',
      },
    ],
  },
  {
    id: 'm2-l4',
    moduleId: 'module-2-task2',
    order: 4,
    stageGroup: STAGE_2_GROUP,
    title: '6 семейств связок и грамматика границ предложений',
    subtitle: 'Причина, следствие, пример, добавление, контраст и условие без ошибок запятых',
    estimatedMinutes: 13,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 4, 6-8; How to write an Essay стр. 18',
    theory: {
      summary:
        'Связки в Task 2 оценивают не по их количеству, а по точности грамматики и пунктуации. Если запомнить, после какого слова идёт полное предложение, после какого существительное, а какое слово требует новой точки, сразу исчезают две самые частые ошибки на экзамене: comma splice и «, that».',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 4 из 7',
          whereInEssay: 'Внутри и между предложениями в Body 1 и Body 2',
          prevLink: 'В Уроке 3 собрали каркас PEEL и Solution Frame.',
          currentGoal:
            'Правильно соединять причины, следствия, примеры, контрасты и условия без запяточных склеек.',
          nextLink: 'В Уроке 5 добавим глагольные конструкции и осторожный стиль (Hedging).',
        },
        {
          type: 'visual',
          kind: 't2_linkers_bridge',
          title: '3 синтаксические полки для всех связок',
          caption:
            'Каждая связка жёстко привязана к своей грамматике: союз требует глагол, предлог требует существительное или V-ing, а вводное слово ставится после точки.',
        },
        {
          type: 'table',
          title: '6 семейств связок (активное ядро vs доп. варианты)',
          intro:
            'Выучи по 1-2 базовых инструмента на каждое семейство (отмечены как Ядро-20), а остальные уверенно узнавай.',
          headers: ['Функция', 'Ядро-20 + грамматика', 'Доп. варианты (узнавать)'],
          rows: [
            [
              '1. Добавление и сходство',
              'Furthermore, (+ новое предложение)',
              'Moreover, / In addition, / Similarly, / Not only ... but also ...',
            ],
            [
              '2. Причина',
              'This is because (+ S + V) / because of (+ сущ.)',
              'since / as (+ S + V) / due to (+ сущ.)',
            ],
            [
              '3. Следствие',
              'As a result, (+ S + V) / , which can lead to (+ сущ./V-ing)',
              'Consequently, / Therefore, / , thereby + V-ing',
            ],
            [
              '4. Пример',
              'For example, (+ S + V)',
              'For instance, / such as (+ сущ.) / Consider, for example, ...',
            ],
            [
              '5. Контраст и уступка',
              'However, (новое предл.) / Although (+ S + V)',
              'Nevertheless, / whereas (+ S + V) / despite (+ сущ./V-ing)',
            ],
            [
              '6. Условие',
              'provided that (+ S + V)',
              'if / as long as / unless (= if not)',
            ],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Главные стыки, на которых теряют баллы в Task 2',
          pairs: [
            {
              heading: 'However (новое предложение) vs Although (внутри одного)',
              leftLabel: 'Ошибка: comma splice',
              leftRule: 'Нельзя соединять два полных предложения через запятую и however.',
              leftExampleEn: 'Competition raises grades, however, it creates stress.',
              leftExampleRu: 'Ошибочная склейка двух независимых основ.',
              rightLabel: 'Верно: точка (или точка с запятой)',
              rightRule: 'Ставь точку перед However и запятую после него.',
              rightExampleEn: 'Competition raises grades. However, it creates stress.',
              rightExampleRu: 'Конкуренция повышает оценки. Однако она создаёт стресс.',
              takeaway:
                'Если хочешь уложиться в одно предложение, бери союз «although» или «whereas», а не «however».',
            },
            {
              heading: 'because (основа) vs because of / due to (существительное)',
              leftLabel: 'Ошибка: основа после due to / because of',
              leftRule: 'После предлогов нельзя сразу ставить подлежащее и глагол.',
              leftExampleEn: 'Stress rises due to employees work long hours.',
              leftExampleRu: 'Неверно: после due to пошло полное предложение.',
              rightLabel: 'Верно: сущ. или V-ing',
              rightRule: 'Либо свёрни в существительное, либо замени на because.',
              rightExampleEn: 'Stress rises due to long working hours.',
              rightExampleRu: 'Стресс растёт из-за длинных рабочих часов.',
              takeaway:
                'После because / since / as идёт кто-что-делает; после because of / due to только существительное или V-ing.',
            },
            {
              heading: ', which (придаточное следствия) vs , that',
              leftLabel: 'Ошибка из шаблонов: запятая перед that',
              leftRule: 'В английском запрещено писать «, that» для продолжения мысли.',
              leftExampleEn: 'Staff work overtime, that can lead to burnout.',
              leftExampleRu: 'Неверно: запятая + that.',
              rightLabel: 'Верно: только «, which»',
              rightRule: 'Описывает результат всей предыдущей части предложения.',
              rightExampleEn: 'Staff work overtime, which can lead to burnout.',
              rightExampleRu: 'Сотрудники перерабатывают, что может привести к выгоранию.',
              takeaway:
                'Видишь запятую перед «что (именно это)» - сразу пиши «, which».',
            },
          ],
        },
        {
          type: 'traps',
          title: '5 частых ловушек со связками и условиями',
          items: [
            {
              wrong: 'Although competition is useful, but it causes stress.',
              right: 'Although competition is useful, it causes stress.',
              why: 'В английском «Although» и «but» никогда не ставятся вместе в одном предложении.',
            },
            {
              wrong: 'Despite of the pressure, many students succeed.',
              right: 'Despite the pressure, many students succeed.',
              why: 'После despite нет предлога of (of есть только в in spite of).',
            },
            {
              wrong: 'Unless companies do not reduce overtime, burnout will grow.',
              right: 'Unless companies reduce overtime, burnout will grow.',
              why: 'Слово unless уже означает «если не», поэтому второе отрицание (do not) не нужно.',
            },
            {
              wrong: 'For example, long hours and tight deadlines.',
              right: 'Issues such as long hours and tight deadlines raise stress.',
              why: 'После «For example,» должно идти полное предложение (подлежащее + глагол). Список существительных вводится через «such as».',
            },
            {
              wrong: 'Using «therefore» in every second sentence',
              right: 'Чередовать As a result, / , which can lead to / , thereby + V-ing',
              why: 'Повтор одной и той же связки показывает ограниченный диапазон Coherence & Cohesion.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Запомни три границы: союзы (although, because, provided that) требуют полную основу, предлоги (due to, despite, such as) только существительное или V-ing, а вводные слова (However, As a result,) ставятся после точки.',
    exercises: [
      {
        id: 'm2-l4-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'В каком предложении пунктуация перед «however» оформлена ПРАВИЛЬНО?',
        options: [
          { id: 'a', text: 'Competition boosts effort, however, it can increase anxiety.' },
          { id: 'b', text: 'Competition boosts effort. However, it can increase anxiety.' },
          { id: 'c', text: 'Competition boosts effort however it can increase anxiety.' },
        ],
        correctOptionId: 'b',
        explanation:
          'However является вводным словом, а не союзом. Между двумя законченными предложениями нужна точка (или точка с запятой), а не запятая.',
      },
      {
        id: 'm2-l4-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какой вариант правильно продолжает мысль после запятой?',
        options: [
          { id: 'a', text: 'Many employees work late, that can damage their health.' },
          { id: 'b', text: 'Many employees work late, which can damage their health.' },
          { id: 'c', text: 'Many employees work late, what can damage their health.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Для комментария ко всей предыдущей части предложения после запятой всегда используется «, which», никогда «, that» или «, what».',
      },
      {
        id: 'm2-l4-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Соедини связку с тем, что должно стоять сразу после неё',
        pairs: [
          { id: 'l1', left: 'because / since / although', right: 'полное предложение (подлежащее + глагол)' },
          { id: 'l2', left: 'due to / because of / despite', right: 'существительное или V-ing' },
          { id: 'l3', left: 'such as', right: 'перечень примеров (существительные)' },
          { id: 'l4', left: 'However, / As a result,', right: 'новое предложение с заглавной буквы после точки' },
        ],
        explanation:
          'Это правило за 5 секунд убирает большинство грамматических ошибок в связках.',
      },
      {
        id: 'm2-l4-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово в придаточном следствия',
        segments: [
          'Excessive',
          'pressure',
          'often',
          'causes',
          'sleep',
          'loss,',
          'that',
          'can',
          'reduce',
          'concentration.',
        ],
        errorIndex: 6,
        correctedSegment: 'which',
        acceptedCorrections: ['which'],
        explanation:
          'После запятой нельзя ставить «that» в значении «что (именно это)». Правильно: «, which can reduce concentration».',
      },
      {
        id: 'm2-l4-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово перед полной грамматической основой (подлежащее + глагол)',
        segments: [
          'Workplace',
          'stress',
          'increased',
          'sharply',
          'despite',
          'the',
          'team',
          'cooperated',
          'well.',
        ],
        errorIndex: 4,
        correctedSegment: 'although',
        acceptedCorrections: ['although', 'though', 'even though'],
        explanation:
          'Перед полной основой (the team cooperated) нужен союз «although», а предлог «despite» требует существительного или V-ing.',
      },
      {
        id: 'm2-l4-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную связку причины перед существительным',
        sentenceWithGap:
          'Many talented graduates feel anxious ___ intense academic competition.',
        inputMode: 'choice',
        options: ['due to', 'because', 'since', 'as'],
        acceptedAnswers: ['due to'],
        explanation:
          '«Intense academic competition» - это существительное (без глагола), поэтому нужен предлог «due to» (или «because of»).',
      },
      {
        id: 'm2-l4-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильный способ ввести перечень существительных без глагола',
        sentenceWithGap:
          'Workplace stress can trigger physical symptoms, ___ headaches and insomnia.',
        inputMode: 'choice',
        options: ['such as', 'for example', 'therefore', 'although'],
        acceptedAnswers: ['such as'],
        explanation:
          'После запятой идёт список существительных (headaches and insomnia) без сказуемого, значит нужен предлог «such as».',
      },
      {
        id: 'm2-l4-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова условной связки «при условии, что» (Ядро-20)',
        hint: 'p... t...',
        sentenceWithGap:
          'Competition remains productive, ___ fair rules are strictly enforced.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['provided that'],
        explanation:
          '«provided that» (при условии, что) звучит академично и отлично работает в тезисах и решениях.',
      },
      {
        id: 'm2-l4-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши связку для шага Result (3 слова, Ядро-20)',
        hint: 'A... a r...',
        sentenceWithGap:
          'Students receive clear feedback. ___, they correct their mistakes faster.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['As a result', 'As a result,'],
        explanation:
          '«As a result,» (в результате) подводит итог аргумента в конце абзаца.',
      },
      {
        id: 'm2-l4-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную форму глагола после связки «, thereby»',
        sentenceWithGap:
          'Companies can offer flexible schedules, thereby ___ employee burnout.',
        inputMode: 'choice',
        options: ['reducing', 'reduce', 'to reduce', 'reduced'],
        acceptedAnswers: ['reducing'],
        explanation:
          'Конструкция результата «, thereby + V-ing» (тем самым снижая...) требует причастия с -ing.',
      },
      {
        id: 'm2-l4-e11',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери сложное предложение с уступкой «Although» без лишнего «but»',
        cue: 'Хотя конкуренция может повышать продуктивность, она нередко снижает командный дух.',
        chips: [
          'Although',
          'competition can raise productivity,',
          'it often weakens',
          'team spirit.',
          'but it often',
          'despite',
        ],
        acceptedSentences: [
          'Although competition can raise productivity, it often weakens team spirit.',
        ],
        explanation:
          'После придаточного с «Although» во второй части сразу идёт подлежащее и сказуемое (без «but»).',
      },
      {
        id: 'm2-l4-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери предложение со связкой «, which can lead to»',
        cue: 'Чрезмерная нагрузка вызывает хроническую усталость, что может привести к выгоранию.',
        chips: [
          'Excessive workload',
          'causes chronic fatigue,',
          'which can lead to',
          'severe burnout.',
          'that can lead',
        ],
        acceptedSentences: [
          'Excessive workload causes chronic fatigue, which can lead to severe burnout.',
        ],
        explanation:
          '«..., which can lead to + существительное» связывает причину и возможное последствие в одно гладкое предложение.',
      },
      {
        id: 'm2-l4-e13',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Какая связка логичнее всего показывает сходство между учёбой и работой?',
        options: [
          { id: 'a', text: 'Similarly, employees face tight deadlines in corporate offices.' },
          { id: 'b', text: 'On the contrary, employees face tight deadlines in corporate offices.' },
          { id: 'c', text: 'Because of employees face tight deadlines in corporate offices.' },
        ],
        correctOptionId: 'a',
        explanation:
          '«Similarly,» (подобным образом) переносит аргумент с первой сферы (учёба) на вторую (работа), что репетитор активно применяет в эталонных эссе.',
      },
      {
        id: 'm2-l4-e14',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Перепиши 4 рубленых предложения в связный мини-абзац (55+ слов)',
        taskInstruction:
          'Исходник: «Students compete for grades. They study harder. Some students feel anxious. Healthy rules are important.» Объедини мысли с помощью «This is because», «However,», «, which can lead to» и «provided that».',
        minWords: 55,
        modelAnswer:
          'When students compete for high grades, they often study much harder each week. This is because clear academic targets push them to stay disciplined and organized. However, intense pressure can make some learners overly anxious, which can lead to lower concentration during important exams. Therefore, competition remains beneficial provided that schools maintain supportive and fair grading standards.',
        checklist: [
          'Использованы связка причины (This is because) и контраст с новой точки (However,)',
          'Есть придаточное следствия «, which can lead to» (не «, that»)',
          'Добавлено условие через «provided that»',
        ],
        explanation:
          'Плавная смена коротких и сложных конструкций с правильной пунктуацией напрямую поднимает балл по Coherence и Grammar.',
      },
    ],
  },
  {
    id: 'm2-l5',
    moduleId: 'module-2-task2',
    order: 5,
    stageGroup: STAGE_2_GROUP,
    title: '5 полок глаголов, Hedging и связность текста',
    subtitle: 'Как не ошибиться в "encourage to / prevent from / make do / lead to + V-ing" и убрать категоричность',
    estimatedMinutes: 13,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 9-10; How to write an Essay стр. 19-26',
    theory: {
      summary:
        'Для Band 7+ недостаточно знать тему, нужно точно управлять глаголами и избегать категоричных заявлений вроде «always» или «everyone». Все 16 конструкций из памятки репетитора легко запоминаются, если разложить их по 5 грамматическим полкам.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 5 из 7',
          whereInEssay: 'Язык аргументации внутри Body 1 и Body 2',
          prevLink: 'Из Урока 4 берём связки между предложениями.',
          currentGoal:
            'Правильно ставить частицу to / предлог from / V-ing после глаголов, смягчать тезисы через Hedging и убирать повторы слов.',
          nextLink: 'В Уроке 6 научимся закрывать эссе точным Conclusion без новых аргументов.',
        },
        {
          type: 'visual',
          kind: 't2_hedging_scale',
          title: 'Академическая осторожность (Hedging): почему «can / tend to» сильнее «always»',
          caption:
            'Категоричные заявления легко опровергнуть одним контрпримером. Осторожные формулировки звучат объективно и академично.',
        },
        {
          type: 'table',
          title: '16 конструкций из памятки репетитора на 5 чистых полках',
          intro:
            'Выучи 1-2 опорных глагола на каждой полке (выделены жирным), а остальные уверенно узнавай по той же модели.',
          headers: ['Полка и формула', 'Опорные глаголы + доп. список', 'Живой пример'],
          rows: [
            [
              '1. V + sb + to do',
              'encourage (+ motivate, allow, enable, force) sb to do',
              'Competition encourages students to manage time well.',
            ],
            [
              '2. V + sb + from + V-ing',
              'prevent (+ discourage) sb from doing',
              'Fear of failure can prevent staff from sharing ideas.',
            ],
            [
              '3. Без частицы to: V + sb + do',
              'make sb do / help sb (to) do',
              'Strict deadlines make employees work faster.',
            ],
            [
              '4. Предлог + сущ. / V-ing',
              'lead to / result in / contribute to / have an impact on',
              'Overwork can lead to burning out (не lead to burn out!).',
            ],
            [
              '5. Hedging и решения',
              'tend to do / be likely to do / can / may / should / would',
              'Graduates are more likely to succeed with support.',
            ],
          ],
          footnote:
            'Особая ловушка 4-й полки: в выражениях lead to, result in, contribute to слова to и in являются предлогами, поэтому после них ставится существительное или глагол с -ing (lead to burnout / lead to burning out).',
        },
        {
          type: 'compare_grid',
          title: 'Связность (Referencing) и безличные конструкции',
          pairs: [
            {
              heading: 'Убираем повторы существительных: this / such / those who',
              leftLabel: 'Повтор одного слова',
              leftRule: 'Слово competition или people повторяется в каждой строке.',
              leftExampleEn:
                'Competition creates stress. Competition also reduces trust among people who work together.',
              leftExampleRu: 'Конкуренция создаёт стресс. Конкуренция также снижает доверие между людьми.',
              rightLabel: 'Точная связность (Band 7+)',
              rightRule: 'Заменяем повтор на this pressure / such an environment / those who.',
              rightExampleEn:
                'Intense competition creates stress. Such pressure can also reduce trust among those who work in teams.',
              rightExampleRu:
                'Сильная конкуренция создаёт стресс. Такое давление может снижать доверие среди тех, кто работает в командах.',
              takeaway:
                'Тройка «this issue / such measures / those who» за один вечер убирает половину лексических повторов.',
            },
            {
              heading: 'Правдоподобные решения: реальные модальные и 2nd Conditional',
              leftLabel: 'Прямой приказ',
              leftRule: 'Звучит слишком резко: «должны немедленно сделать».',
              leftExampleEn: 'Companies must stop giving tough targets.',
              leftExampleRu: 'Компании обязаны прекратить ставить жёсткие планы.',
              rightLabel: 'Гибкое решение (should / would / could)',
              rightRule: 'Показывает причину и ожидаемый результат.',
              rightExampleEn:
                'If companies rewarded teamwork alongside individual goals, workplace stress would decrease.',
              rightExampleRu:
                'Если бы компании поощряли командную работу наряду с личными целями, рабочий стресс снизился бы.',
              takeaway:
                'Условные предложения (1st / 2nd Conditional) сразу добавляют разнообразия в критерий Grammar.',
            },
          ],
        },
        {
          type: 'traps',
          title: '5 главных грамматических ловушек этой темы',
          items: [
            {
              wrong: 'Excessive pressure makes employees to leave the company.',
              right: 'Excessive pressure makes employees leave the company.',
              why: 'После make (в активном залоге) частица to не ставится.',
            },
            {
              wrong: 'Fear of mistakes prevents students to speak in class.',
              right: 'Fear of mistakes prevents students from speaking in class.',
              why: 'После prevent и discourage всегда идёт предлог from + V-ing.',
            },
            {
              wrong: 'Chronic overtime can lead to burn out quickly.',
              right: 'Chronic overtime can lead to burnout / burning out quickly.',
              why: 'В lead to слово to является предлогом, а не инфинитивом, поэтому нужно либо существительное (burnout), либо глагол с -ing.',
            },
            {
              wrong: 'Competition always causes depression and ruins all friendships.',
              right: 'Excessive competition can cause anxiety and may weaken teamwork.',
              why: 'Слова always, all, never, proves делают утверждение уязвимым и неакадемичным.',
            },
            {
              wrong: 'High stress affects on productivity negatively.',
              right: 'High stress affects productivity negatively (или has a negative impact on).',
              why: 'Глагол affect используется без предлога on; предлог on нужен только после существительного impact/effect.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Запомни 4 жёстких управления (encourage sb to do, prevent sb from V-ing, make sb do, lead to + сущ./V-ing) и всегда смягчай выводы через can, may, tend to, are likely to.',
    exercises: [
      {
        id: 'm2-l5-e1',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слово с неверной формой глагола после «prevents ... from»',
        segments: [
          'Fear',
          'of',
          'failure',
          'often',
          'prevents',
          'students',
          'from',
          'experiment',
          'with',
          'creative',
          'ideas.',
        ],
        errorIndex: 7,
        correctedSegment: 'experimenting',
        acceptedCorrections: ['experimenting'],
        explanation:
          'С глаголом prevent нужна модель «prevent someone from doing» (после предлога from идёт глагол с окончанием -ing: from experimenting).',
      },
      {
        id: 'm2-l5-e2',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 лишнее/неверное категоричное слово и замени на более осторожное',
        segments: [
          'Strict',
          'deadlines',
          'always',
          'cause',
          'chronic',
          'burnout',
          'among',
          'young',
          'specialists.',
        ],
        errorIndex: 2,
        correctedSegment: 'often',
        acceptedCorrections: ['often', 'can', 'may', 'frequently', 'could', 'might', 'sometimes', 'usually'],
        explanation:
          'Абсолютное «always» делает тезис уязвимым. В академическом стиле заменяем на «often», «can» или «may».',
      },
      {
        id: 'm2-l5-e3',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слово с ошибкой в управлении существительного «impact»',
        segments: [
          'Supportive',
          'mentoring',
          'has',
          'a',
          'positive',
          'impact',
          'for',
          'new',
          'employees.',
        ],
        errorIndex: 6,
        correctedSegment: 'on',
        acceptedCorrections: ['on'],
        explanation:
          'После «have a positive/negative impact» всегда ставится предлог «on», не «for».',
      },
      {
        id: 'm2-l5-e4',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь глагол с его точным грамматическим управлением',
        pairs: [
          { id: 'v1', left: 'encourage / motivate / allow', right: '+ кого-то + to do' },
          { id: 'v2', left: 'prevent / discourage', right: '+ кого-то + from + V-ing' },
          { id: 'v3', left: 'make (в активе)', right: '+ кого-то + do (без to)' },
          { id: 'v4', left: 'lead to / result in / contribute to', right: '+ существительное или V-ing' },
        ],
        explanation:
          'Эти 4 модели закрывают практически любую причинно-следственную связь в эссе.',
      },
      {
        id: 'm2-l5-e5',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какой вариант правильно использует конструкцию «make someone do»?',
        options: [
          { id: 'a', text: 'High expectations can make students to study more seriously.' },
          { id: 'b', text: 'High expectations can make students study more seriously.' },
          { id: 'c', text: 'High expectations can make students studying more seriously.' },
        ],
        correctOptionId: 'b',
        explanation:
          'После «make someone» ставится чистый инфинитив без частицы to: make students study.',
      },
      {
        id: 'm2-l5-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верную форму после «lead to» (помни: to здесь предлог!)',
        sentenceWithGap:
          'Unclear evaluation rules can lead to ___ trust within the team.',
        inputMode: 'choice',
        options: ['losing', 'lose', 'lost', 'to lose'],
        acceptedAnswers: ['losing'],
        explanation:
          'После «lead to» нужен герундий (V-ing) или существительное: lead to losing trust.',
      },
      {
        id: 'm2-l5-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова Hedging «склонны / как правило» (Ядро-20)',
        hint: 't... t...',
        sentenceWithGap:
          'Employees who receive fair feedback ___ feel more committed to their work.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['tend to'],
        explanation:
          '«tend to + V» (склонны, как правило) смягчает утверждение и поднимает академический тон.',
      },
      {
        id: 'm2-l5-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши предлог после «discourage» (2-я полка глаголов)',
        hint: 'f... (от)',
        sentenceWithGap:
          'Harsh criticism can discourage beginners ___ participating in discussions.',
        inputMode: 'type',
        placeholder: 'Впиши предлог...',
        acceptedAnswers: ['from'],
        explanation:
          'Оба глагола 2-й полки (prevent и discourage) требуют предлога «from» перед V-ing.',
      },
      {
        id: 'm2-l5-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова, чтобы завершить конструкцию «вероятнее всего» (be ___ ___)',
        hint: 'l... t...',
        sentenceWithGap:
          'Students who set clear targets are more ___ achieve better exam results.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['likely to'],
        explanation:
          '«be likely to / be more likely to» - это ещё один надёжный инструмент Hedging из памятки репетитора.',
      },
      {
        id: 'm2-l5-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери слово для замены повтора «people» в академическом предложении',
        sentenceWithGap:
          '___ who balance competition with cooperation tend to build stronger careers.',
        inputMode: 'choice',
        options: ['Those', 'Them', 'Which', 'Peoples'],
        acceptedAnswers: ['Those'],
        explanation:
          'Связка «Those who...» (те, кто...) звучит намного естественнее и академичнее, чем повтор «People who...».',
      },
      {
        id: 'm2-l5-e11',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери предложение с «encourage ... to» и Hedging',
        cue: 'Здоровая конкуренция может побуждать студентов ставить чёткие учебные цели.',
        chips: [
          'Healthy competition',
          'can encourage students',
          'to set clear',
          'academic goals.',
          'set',
          'from setting',
        ],
        acceptedSentences: [
          'Healthy competition can encourage students to set clear academic goals.',
        ],
        explanation:
          'Модальный «can» + управление «encourage someone to do» дают чистую, осторожную и грамматически точную фразу.',
      },
      {
        id: 'm2-l5-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери условное предложение (2nd Conditional) для решения проблемы',
        cue: 'Если бы компании поощряли командную работу, выгорание среди сотрудников снизилось бы.',
        chips: [
          'If companies rewarded',
          'teamwork more fairly,',
          'employee burnout',
          'would decline.',
          'will decline',
          'reward',
        ],
        acceptedSentences: [
          'If companies rewarded teamwork more fairly, employee burnout would decline.',
        ],
        explanation:
          'Во 2nd Conditional: If + Past Simple (rewarded), ... would + инфинитив (would decline).',
      },
      {
        id: 'm2-l5-e13',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Какой вариант предложения наиболее академичен (без категоричности и ошибок управления)?',
        options: [
          { id: 'a', text: 'Working overtime always makes people to hate their jobs and leads to quit.' },
          { id: 'b', text: 'Working excessive overtime can discourage employees from staying in their roles and may lead to burnout.' },
          { id: 'c', text: 'Working overtime prevents employees to stay happy and affects on performance.' },
        ],
        correctOptionId: 'b',
        explanation:
          'В варианте B идеально соблюдены Hedging (can, may), «discourage ... from V-ing» и «lead to + существительное».',
      },
      {
        id: 'm2-l5-e14',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Улучши категоричный текст до уровня Band 7+ (55+ слов)',
        taskInstruction:
          'Исправь и расширь: «Competition always makes workers feel stressed. It prevents people to cooperate and leads to quit. Every company must ban individual bonuses.» Используй «can / tend to», «make sb do», «prevent sb from V-ing» и «lead to + сущ./V-ing».',
        minWords: 55,
        modelAnswer:
          'Excessive workplace competition can make employees feel constantly stressed and anxious over time. Furthermore, intense rivalry tends to prevent colleagues from cooperating openly, which may eventually lead to losing trust or higher staff turnover. Rather than banning individual bonuses altogether, companies should encourage teams to share rewards fairly for their collective achievements.',
        checklist: [
          'Убраны категоричные слова «always» и «every» (заменены на can / tend to / may)',
          'После make нет частицы to',
          'После prevent стоит from + V-ing',
          'После lead to стоит существительное или V-ing',
        ],
        explanation:
          'Апгрейд тона и точное управление глаголами сразу переводят текст из уровня Band 5-6 в Band 7+.',
      },
    ],
  },
];
