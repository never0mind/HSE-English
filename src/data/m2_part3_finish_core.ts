import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_3_GROUP: LessonStageGroup = {
  number: 3,
  title: 'Финальная сборка и Боевой минимум',
  description:
    'Сводим воедино все 6 типов эссе на одном экране, закрепляем 26 опорных фраз и собираем полное эссе на 250+ слов.',
};

export const M2_PART3_LESSONS: Lesson[] = [
  {
    id: 'm2-l7',
    moduleId: 'module-2-task2',
    order: 7,
    stageGroup: STAGE_3_GROUP,
    title: 'Боевой минимум Task 2: Матрица 6 типов, Ядро-26 и 3 эталона',
    subtitle: 'Вся система на одном экране: чем отличаются 6 типов, 26 универсальных фраз и сборка за 40 минут',
    estimatedMinutes: 16,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора 1 стр. 11-17; Opinion Essay PDF стр. 4-6; Essays стр. 1-3',
    theory: {
      summary:
        'Перед экзаменом не нужно зубрить десятки шаблонов под каждую тему. Достаточно держать в голове единую матрицу отличий 6 типов эссе, 26 универсальных конструкций Ядра-26 (которые закрывают оба файла репетитора и все 6 форматов) и 5-минутный фильтр типичных ошибок перед сдачей работы.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 3, Урок 7 из 7 (Финал)',
          whereInEssay: 'Полная сборка эссе любого из 6 типов (270-300 слов за 40 минут)',
          prevLink: 'В Уроках 1-3 освоили PEEL, грамматику и Hedging; в Уроках 4-6 все 6 форматов.',
          currentGoal:
            'Свести 6 типов эссе в одну шпаргалку, закрепить Ядро-26, разобрать 3 разных полных эссе и написать финальное эссе.',
        },
        {
          type: 'visual',
          kind: 't2_checklist_pillars',
          title: '4 критерия оценки и тайминг 5 / 30 / 5 минут',
          caption:
            'Первые 5 минут: разбор 3 слоёв вопроса и план 2+2. 30 минут: письмо 4 абзацев. Последние 5 минут: вычитка артиклей, предлогов, запятых и согласованности Intro/Conclusion.',
        },
        {
          type: 'table',
          title: 'Единая матрица всех 6 типов эссе (что меняется под вопрос)',
          intro:
            '80% текста (PEEL на 95-110 слов, связки, Hedging) одинаковы во всех типах. Меняются только эти опорные точки:',
          headers: ['Тип эссе', 'Intro (2-3 фразы)', 'Body 1 и Body 2 + Conclusion'],
          rows: [
            [
              '1. Opinion (Agree / Disagree)',
              'Перефраз + степень согласия (I strongly agree / agree to some extent) + 2 аргумента',
              'Body 1: First and foremost, ... / Body 2: Secondly, there is no doubt that ... (или On the one hand / On the other hand при частичном). Conclusion: подтвердить степень согласия.',
            ],
            [
              '2. Adv / Disadv (Outweigh / Neutral)',
              'Перефраз + (если outweigh) чёткий перевес через While I acknowledge...',
              'Body 1: One major benefit of... / Body 2: Despite these advantages, / A major drawback of... Conclusion: итог + перевес.',
            ],
            [
              '3. Discussion (Both views + opinion)',
              'Some people argue that..., while others believe that... + твоя позиция',
              'Body 1: Proponents of this view argue that... / Body 2: вторая сторона + твоё мнение. Conclusion: баланс + выбор.',
            ],
            [
              '4. Cause & Solution',
              'Перефраз + коротко главная причина и ключевое решение',
              'Body 1: One primary factor leading to... / Body 2: To address this issue, (Actor + Measure + Mechanism + Outcome). Conclusion: причина + мера.',
            ],
            [
              '5. Problem & Solution',
              'Перефраз + главная проблема и путь решения',
              'Body 1: One major problem associated with... / Body 2: To address this issue, (схема решений). Conclusion: проблема + мера.',
            ],
            [
              '6. Double / Mixed Question',
              'Перефраз + краткий ответ сразу на ОБА вопроса задания',
              'Body 1: полный ответ на Вопрос 1 / Body 2: полный ответ на Вопрос 2. Conclusion: сжатый ответ на оба вопроса.',
            ],
          ],
        },
        {
          type: 'table',
          title: 'Ядро Task 2: 26 универсальных фраз (нажми на закладку, чтобы сохранить)',
          intro:
            'Эти 26 конструкций полностью покрывают обе памятки репетитора и все 6 типов эссе. Отработать их по памяти можно в режиме «Ядро Task 2 (26)» в Банке фраз.',
          headers: ['Раздел', 'Фраза из Ядра-26', 'Зачем и когда ставить'],
          rows: [
            ['Intro', 'It is widely believed that', 'Академический старт перефраза вместо Nowadays'],
            ['Intro', 'Some people argue that', 'Старт перефраза двух сторон в Discussion'],
            ['Intro', 'I strongly agree that', 'Прямая позиция полного согласия в Opinion'],
            ['Intro', 'While I acknowledge that', 'Взвешенный Thesis с уступкой'],
            ['Intro', 'In my opinion', 'Чёткий маркер личного мнения'],
            ['Intro', 'the benefits outweigh the drawbacks', 'Ответ на вопрос формата outweigh'],
            ['Body', 'First and foremost', 'Открытие Body 1 в Opinion'],
            ['Body', 'One major benefit of', 'Открытие Body 1 в Adv/Disadv'],
            ['Body', 'Proponents of this view argue that', 'Нейтральная подача чужой стороны в Discussion'],
            ['Body', 'One primary factor leading to', 'Открытие причин в Cause & Solution'],
            ['Body', 'One major problem associated with', 'Открытие последствий в Problem & Solution'],
            ['Body', 'Despite these advantages', 'Мостик к Body 2 с минусами'],
            ['Body', 'A major drawback of', 'Открытие недостатков в Body 2'],
            ['Body', 'To address this issue', 'Старт Body 2 с решениями (вместо On the contrary)'],
            ['PEEL', 'In other words', 'Пояснение тезиса простыми словами'],
            ['PEEL', 'This is because', 'Шаг Explanation (почему так происходит)'],
            ['PEEL', 'For example', 'Реалистичный пример без выдуманной статистики'],
            ['PEEL', 'Moreover', '2-й слой аргумента для набора 100-110 слов'],
            ['PEEL', 'As a result', 'Итоговый результат цепочки PEEL'],
            ['PEEL', 'which can lead to', 'Следствие через запятую + предлог to + сущ./V-ing'],
            ['PEEL', 'Admittedly', 'Уступка перед контраргументом для объективности'],
            ['Стиль', 'On the other hand', 'Вторая сторона в частичном согласии или Discussion'],
            ['Стиль', 'However', 'Контраст с нового предложения (после точки!)'],
            ['Стиль', 'tend to', 'Осторожный Hedging вместо always / everyone'],
            ['Стиль', 'provided that', 'Точное условие для сбалансированной позиции'],
            ['Финал', 'In conclusion', 'Чистый старт 4-го абзаца без новых аргументов'],
          ],
        },
        {
          type: 'annotated_example',
          title: 'Эталон 1. Opinion Essay про экологию (по Образцу 1 нового PDF репетитора, 257 слов)',
          intro: 'Полное согласие на тему заботы о природе. Смотри, как связки из Ядра-26 скрепляют все 4 абзаца.',
          segments: [
            {
              en: 'It is stated that the majority of people do not pay sufficient attention to environmental problems. I strongly agree with this statement. I truly believe that personal convenience and a lack of individual responsibility are the main reasons why many people fail to protect the environment adequately.',
              tag: 'Introduction (47 слов)',
              note: 'Перефраз + твёрдая позиция + 2 аргумента на два будущих Body.',
              color: 'blue',
            },
            {
              en: 'First and foremost, many people prioritise convenience over environmental protection. In other words, they may continue to choose the easiest option even when it harms nature. For example, some commuters prefer travelling by private car rather than using public transport, even when eco-friendly alternatives are available. By using public transport more frequently, they could reduce their environmental impact. Moreover, consumers often buy products with excessive plastic packaging because such items are widely available, which makes them particularly convenient. These choices suggest that personal comfort may matter more to individuals than protecting the planet.',
              tag: 'Body 1: Convenience (93 слова)',
              note: 'First and foremost + In other words + For example + By + V-ing + Moreover + , which.',
              color: 'emerald',
            },
            {
              en: 'Secondly, there is no doubt that individual actions matter, yet many people consider environmental protection to be primarily the duty of governments and large companies. As a result, they may underestimate the importance of their own behaviour. For instance, some households do not separate waste or reduce electricity use because they believe personal efforts cannot make a difference. However, government policies cannot fully replace individual action, as the combined behaviour of millions can have a significant impact. This unwillingness to take responsibility provides further evidence that concern for nature is often insufficient.',
              tag: 'Body 2: Responsibility (92 слова)',
              note: 'Secondly + As a result + For instance + . However, (после точки) + осторожное may / can / often.',
              color: 'indigo',
            },
            {
              en: 'In conclusion, I firmly believe that most people do not care enough about environmental issues, as they frequently prioritise convenience and underestimate their own responsibility.',
              tag: 'Conclusion (25 слов)',
              note: 'Повтор степени согласия и сжатие обеих идей без новых примеров.',
              color: 'amber',
            },
          ],
          fullRu:
            '257 слов чистого академического текста без выдуманной статистики и без разговорных клише.',
        },
        {
          type: 'annotated_example',
          title: 'Эталон 2. Benefits & Drawbacks + Opinion про конкуренцию (17-стр. PDF репетитора, 252 слова)',
          intro: 'Здесь обязателен охват ОБЕИХ сфер Scope: и учёба (studying), и работа (working).',
          segments: [
            {
              en: 'It is widely believed that a highly competitive environment has a positive impact on both academic and professional life. While I acknowledge that excessive pressure can create stress, I believe that the benefits of healthy competition outweigh its drawbacks.',
              tag: 'Introduction (39 слов)',
              note: 'Охват обеих сфер (academic and professional) + Thesis с уступкой и перевесом.',
              color: 'blue',
            },
            {
              en: 'One major benefit of competition is that it encourages individuals to work harder and develop stronger practical skills. This is because clear benchmarks motivate people to set ambitious goals and manage their time effectively. For example, university students competing for limited scholarships tend to prepare more thoroughly for exams, while employees aiming for promotions are more likely to propose innovative solutions at work. Furthermore, fair rivalry helps institutions identify talented performers and raise overall quality across departments. As a result, standards in both education and employment can improve steadily.',
              tag: 'Body 1: Benefits (89 слов)',
              note: '«encourage sb to», Hedging «tend to / are more likely to», примеры и для учёбы, и для работы.',
              color: 'emerald',
            },
            {
              en: 'Despite these advantages, intense competition is not without its drawbacks. A major drawback of constant rivalry is that it can prevent colleagues and classmates from cooperating openly, which can lead to chronic stress and burnout. For instance, staff in high-pressure corporate teams may regularly work excessive overtime just to outperform peers rather than sharing useful knowledge. Similarly, learners who fear falling behind may lose genuine interest in their subjects and avoid asking for help. However, these negative effects can be limited provided that universities and employers maintain fair rules and reward teamwork.',
              tag: 'Body 2: Drawbacks (96 слов)',
              note: 'Despite these advantages + prevent from V-ing + , which can lead to + . However, + provided that.',
              color: 'indigo',
            },
            {
              en: 'In conclusion, although uncontrolled rivalry can harm mental well-being and teamwork, a competitive environment brings greater overall benefits to both education and work when healthy boundaries are preserved.',
              tag: 'Conclusion (28 слов)',
              note: 'Итог обеих сторон + сохранение обеих сфер Scope.',
              color: 'amber',
            },
          ],
          fullRu:
            '252 слова с безупречным охватом темы и точным управлением глаголов (проходит минимальный порог 250 слов).',
        },
        {
          type: 'annotated_example',
          title: 'Эталон 3. Cause & Solution про пластиковые отходы (~200 слов, компактный каркас)',
          intro: 'Показывает, как те же фразы Ядра-26 работают в проблемно-решенческом эссе без фальшивых цифр.',
          segments: [
            {
              en: 'It is widely believed that the rapid rise in consumer goods production contributes significantly to environmental pollution. In my opinion, this issue stems primarily from disposable packaging, and it can be addressed through stricter regulations alongside corporate responsibility.',
              tag: 'Introduction (38 слов)',
              note: 'Озвучены и причина, и направление решений.',
              color: 'blue',
            },
            {
              en: 'One primary factor leading to this issue is that manufacturers rely heavily on single-use plastic packaging because it is cheap and lightweight. This is because producing reusable alternatives often requires higher upfront costs, making disposable plastics far more attractive to profit-driven companies. Moreover, busy consumers tend to prefer pre-packaged items for everyday convenience. As a result, large volumes of non-recyclable waste accumulate in landfills and oceans, which can lead to long-term ecological damage.',
              tag: 'Body 1: Causes (73 слова)',
              note: 'One primary factor leading to + This is because + Moreover + As a result + , which can lead to.',
              color: 'emerald',
            },
            {
              en: 'To address this issue, governments and corporations should take coordinated steps. First, authorities can introduce financial incentives for businesses that adopt biodegradable or refillable containers, while charging a modest fee for single-use bags. For example, major beverage producers could gradually switch to recycled glass bottles, thereby reducing plastic waste entering the environment. Consequently, both production habits and consumer choices would become more sustainable over time.',
              tag: 'Body 2: Solutions (65 слов)',
              note: 'To address this issue + Actor + Measure + , thereby + V-ing + Outcome.',
              color: 'indigo',
            },
            {
              en: 'In conclusion, plastic pollution is mainly driven by cheap disposable packaging, and solving it requires firm government standards alongside sustainable corporate production.',
              tag: 'Conclusion (22 слова)',
              note: 'Сжатие причины и решения без новых аргументов.',
              color: 'amber',
            },
          ],
          fullRu:
            'Здесь показан компактный каркас на 198 слов: на экзамене добавь ещё по 1-2 предложения в Body 1 и Body 2 (например, про нехватку пунктов переработки), чтобы уверенно выйти за 260-280 слов.',
        },
        {
          type: 'traps',
          title: '5-минутный личный фильтр ошибок перед сдачей эссе',
          items: [
            {
              wrong: 'Comma splice: «...good for grades, however, it causes stress.»',
              right: 'Точка перед However: «...good for grades. However, it causes stress.»',
              why: 'Самая частая пунктуационная потеря балла.',
              checkTip: 'Пробеги глазами все слова however и therefore и проверь знак слева.',
            },
            {
              wrong: 'Запятая перед that: «...overtime, that can lead to burnout.»',
              right: 'После запятой только which: «...overtime, which can lead to burnout.»',
              why: 'Прямая ошибка из шаблонов курса.',
              checkTip: 'Проверь каждую запятую, за которой идёт that.',
            },
            {
              wrong: 'Инфинитив после lead to / prevent: «lead to burn out», «prevent from focus»',
              right: 'Существительное или V-ing: «lead to burning out», «prevent from focusing»',
              why: 'После предлогов to (в lead to) и from нужен герундий или существительное.',
              checkTip: 'Подчеркни все lead to и prevent from при вычитке.',
            },
            {
              wrong: 'Ошибочный переход «On the contrary,» перед решением или одинокое «On the other hand,»',
              right: 'Для решений только «To address this issue,»; «On the other hand» только в паре с «On the one hand»',
              why: 'Нарушает связность (Coherence & Cohesion).',
              checkTip: 'Проверь первые два слова в начале Body 2.',
            },
            {
              wrong: 'Потеря второй части Scope или противоречие между Intro и Conclusion',
              right: 'Затронуты все части условия + позиция в Conclusion совпадает с Intro',
              why: 'Защищает 25% оценки (Task Response).',
              checkTip: 'Перечитай само условие задания в самом конце перед сдачей.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Твоя база на экзамен: 1) разбери 3 слоя вопроса и выбери тип из Матрицы, 2) пиши Body по схеме PEEL + 2-й слой (или Solution Frame), 3) опирайся на Ядро-26 и проверь 5 точек риска в последние 5 минут.',
    exercises: [
      {
        id: 'm2-l7-e1',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь каждый из 6 типов эссе с точной раскладкой Body 1 и Body 2',
        pairs: [
          { id: 't1', left: 'Opinion (100% Agree / Disagree)', right: 'Body 1: First and foremost + Аргумент 1 / Body 2: Secondly + Аргумент 2' },
          { id: 't2', left: 'Discussion (Both views + opinion)', right: 'Body 1: Proponents argue... / Body 2: вторая сторона + твоё мнение' },
          { id: 't3', left: 'Adv / Disadv (Outweigh)', right: 'Body 1: One major benefit... / Body 2: Despite these advantages, drawback...' },
          { id: 't4', left: 'Cause & Solution / Problem & Solution', right: 'Body 1: factor leading to (или major problem) / Body 2: To address this issue...' },
          { id: 't5', left: 'Double / Mixed Question', right: 'Body 1: прямой ответ на Вопрос 1 / Body 2: прямой ответ на Вопрос 2' },
        ],
        explanation:
          'Эта раскладка позволяет за 30 секунд увидеть структуру любого экзаменационного вопроса.',
      },
      {
        id: 'm2-l7-e2',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь конструкцию из Ядра-26 с её ролью в абзаце',
        pairs: [
          { id: 'k1', left: 'While I acknowledge that ..., I believe that ...', right: 'Introduction: взвешенный Thesis с уступкой' },
          { id: 'k2', left: 'In other words, ...', right: 'Body: переформулировка тезиса до примера' },
          { id: 'k3', left: 'Moreover, ...', right: 'Body: добавление 2-го слоя для набора 100 слов' },
          { id: 'k4', left: 'To address this issue, ...', right: 'Body 2: старт абзаца с решениями' },
        ],
        explanation:
          'Чёткое понимание роли каждой фразы избавляет от механического вставления клише наугад.',
      },
      {
        id: 'm2-l7-e3',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Prompt: A competitive environment is good for both studying and working. What is your opinion on the benefits and drawbacks? | Student Intro: I believe the benefits outweigh the drawbacks in workplaces. | Student Conclusion: In conclusion, intense competition brings more harm than good to office staff.',
        prompt: 'Какие ДВЕ ошибки сразу поймает 5-минутный фильтр в этом черновике?',
        options: [
          { id: 'a', text: 'Потерян Scope (ни слова про учёбу / studying) + позиция в Conclusion противоречит Intro' },
          { id: 'b', text: 'Не хватает фейкового исследования Forbes и слова Nowadays в начале' },
          { id: 'c', text: 'Нельзя использовать слова benefits и drawbacks в одном предложении' },
        ],
        correctOptionId: 'a',
        explanation:
          'Пропуск половины темы (studying) и смена позиции на противоположную к финалу - это две самые опасные ошибки Task Response.',
      },
      {
        id: 'm2-l7-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слово с ошибкой в придаточном предложении после запятой',
        segments: [
          'Many',
          'graduates',
          'face',
          'intense',
          'competition,',
          'that',
          'can',
          'increase',
          'their',
          'anxiety.',
        ],
        errorIndex: 5,
        correctedSegment: 'which',
        acceptedCorrections: ['which'],
        explanation:
          'После запятой в значении «что (именно это)» всегда пишется «which», никогда «that».',
      },
      {
        id: 'm2-l7-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово после предлога «to» в конструкции «lead to»',
        segments: [
          'Unrealistic',
          'sales',
          'targets',
          'can',
          'lead',
          'to',
          'exhaust',
          'among',
          'new',
          'employees.',
        ],
        errorIndex: 6,
        correctedSegment: 'exhaustion',
        acceptedCorrections: ['exhaustion', 'burnout'],
        explanation:
          'После «lead to» нужно существительное (exhaustion / burnout) или глагол с -ing.',
      },
      {
        id: 'm2-l7-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова переформулировки мысли внутри Body (Ядро-26)',
        hint: 'I... o... w...',
        sentenceWithGap:
          'Many people prioritise convenience. ___, they choose the easiest option even when it pollutes.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['In other words', 'In other words,'],
        explanation:
          '«In other words,» помогает развернуть Point до примера.',
      },
      {
        id: 'm2-l7-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 4 слова перехода к абзацу с решениями (Ядро-26)',
        hint: 'T... a... t... i...',
        sentenceWithGap:
          '___, authorities should subsidise reusable packaging for local producers.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['To address this issue', 'To address this issue,'],
        explanation:
          'Стандартный старт для Body 2 в Cause/Problem & Solution.',
      },
      {
        id: 'm2-l7-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова условного союза для сбалансированного вывода (Ядро-26)',
        hint: 'p... t...',
        sentenceWithGap:
          'Workplace rivalry remains constructive, ___ managers reward collaboration as well.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['provided that', 'as long as'],
        explanation:
          '«provided that» (или «as long as») задаёт точное условие в Thesis и Conclusion.',
      },
      {
        id: 'm2-l7-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова Hedging вместо категоричного «always» (Ядро-26)',
        hint: 't... t...',
        sentenceWithGap:
          'Students who receive supportive feedback ___ stay motivated longer.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['tend to'],
        explanation:
          '«tend to + V» убирает опасную категоричность.',
      },
      {
        id: 'm2-l7-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную пунктуацию перед «However» между двумя предложениями',
        sentenceWithGap:
          'Competition motivates top performers___ it can discourage less confident staff.',
        inputMode: 'choice',
        options: ['. However,', ', however,', ' however ', ', therefore,'],
        acceptedAnswers: ['. However,'],
        explanation:
          'Перед «However,» между двумя полными предложениями всегда нужна точка (или точка с запятой).',
      },
      {
        id: 'm2-l7-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Выбери верный переход к Body 2, если в Body 1 описаны причины проблемы',
        sentenceWithGap:
          '___, universities should offer confidential counselling to reduce student stress.',
        inputMode: 'choice',
        options: [
          'To address this issue',
          'On the other hand',
          'On the contrary',
          'Despite these advantages',
        ],
        acceptedAnswers: ['To address this issue'],
        explanation:
          'Меры решения вводятся через «To address this issue,», а не через «On the other hand» или «On the contrary».',
      },
      {
        id: 'm2-l7-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери 4 предложения Body 1 в правильном порядке PEEL',
        cue: 'Point, Explanation, Example, Result',
        chips: [
          'One major benefit of competition is that it encourages people to raise their standards.',
          'This is because clear benchmarks push individuals to work consistently.',
          'For example, students competing for scholarships often organize their study schedules better.',
          'As a result, both academic results and self-discipline tend to improve.',
        ],
        acceptedSentences: [
          'One major benefit of competition is that it encourages people to raise their standards. This is because clear benchmarks push individuals to work consistently. For example, students competing for scholarships often organize their study schedules better. As a result, both academic results and self-discipline tend to improve.',
        ],
        explanation:
          'Классический порядок PEEL, готовый к расширению 2-м слоем через Moreover.',
      },
      {
        id: 'm2-l7-e13',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери сбалансированный Thesis для Introduction из смысловых блоков',
        cue: 'Хотя я признаю, что сильное соперничество вызывает стресс, я считаю, что преимущества перевешивают недостатки.',
        chips: [
          'While I acknowledge that',
          'intense rivalry can cause stress,',
          'I believe that',
          'the benefits outweigh the drawbacks.',
          'nowadays many people say',
        ],
        acceptedSentences: [
          'While I acknowledge that intense rivalry can cause stress, I believe that the benefits outweigh the drawbacks.',
        ],
        explanation:
          'Сильное 2-е предложение Introduction для заданий с плюсами и минусами.',
      },
      {
        id: 'm2-l7-e14',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери улучшенный вариант Band 7+ (управление + Hedging + , which)',
        cue: 'Чрезмерная конкуренция может мешать коллегам сотрудничать, что способно привести к выгоранию.',
        chips: [
          'Excessive competition',
          'can prevent colleagues',
          'from cooperating openly,',
          'which may lead to burnout.',
          'that can lead',
          'to cooperate',
        ],
        acceptedSentences: [
          'Excessive competition can prevent colleagues from cooperating openly, which may lead to burnout.',
        ],
        explanation:
          'Здесь сразу 3 маркера высокого балла: Hedging (can / may), «prevent sb from V-ing» и «, which».',
      },
      {
        id: 'm2-l7-e15',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Трансформация одной темы под 2 разных типа эссе (70+ слов)',
        taskInstruction:
          'Тема: «Air pollution in large cities is growing rapidly.» Напиши два разных Introduction (по 2 предложения каждое): 1) если вопрос «The best way to reduce pollution is to raise fuel prices. Do you agree?» (Opinion); 2) если вопрос «What are the causes and what solutions can you suggest?» (Cause & Solution).',
        minWords: 70,
        modelAnswer:
          '1. Opinion: It is often argued that raising fuel prices is the most effective way to curb urban air pollution. I agree with this statement to some extent, as higher costs can discourage private driving, yet improving public transport is equally vital.\n\n2. Cause & Solution: It is widely believed that air pollution in major cities has worsened considerably. This issue stems largely from heavy reliance on private vehicles, and it can be addressed by expanding affordable public transit.',
        checklist: [
          'В 1-м Intro дана степень согласия (Opinion) и 2 аргумента',
          'Во 2-м Intro названы причина и решение (Cause & Solution)',
          'Оба вступления перефразированы без дословного копирования',
        ],
        explanation:
          'Когда ты умеешь за минуту перестроить вступление под другой вопрос на ту же тему, ни один тип эссе не застанет врасплох.',
      },
      {
        id: 'm2-l7-e16',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Связка Intro + Conclusion: проверь согласованность позиции (70+ слов)',
        taskInstruction:
          'Тема: «Some people think remote work improves productivity, while others believe it harms team communication. Discuss both sides and give your opinion.» Напиши 1) Introduction и 2) Conclusion, сохранив единую позицию.',
        minWords: 70,
        modelAnswer:
          'Introduction: Some people argue that working remotely boosts employee efficiency, while others believe that it weakens collaboration within teams. While I acknowledge that remote arrangements can reduce spontaneous daily communication, I believe that their overall benefits for individual focus and schedule flexibility outweigh this drawback.\n\nConclusion: In conclusion, although remote work may make informal teamwork more challenging, it offers substantial productivity gains when companies maintain clear and regular digital communication.',
        checklist: [
          'В Introduction перефразированы ОБЕ точки зрения (продуктивность и связь в команде)',
          'В Conclusion позиция полностью совпадает со вступлением (перефразирована)',
          'В Conclusion нет новых аргументов и примеров',
        ],
        explanation:
          'Единство Intro и Conclusion страхует критерии Task Response и Coherence.',
      },
      {
        id: 'm2-l7-e17',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Финальная сборка: напиши полное эссе из 4 абзацев (250+ слов)',
        taskInstruction:
          'Выбери любую из 3 отработанных тем (Opinion про экологию, Benefits/Drawbacks про конкуренцию в учёбе и работе или Cause/Solution про пластиковые отходы) и напиши полное эссе на 250-300 слов за один подход. Обязательно проверь 5 точек риска в конце.',
        minWords: 250,
        modelAnswer:
          'It is widely believed that a highly competitive environment has a positive impact on both academic and professional life. While I acknowledge that excessive pressure can create stress, I believe that the benefits of healthy competition outweigh its drawbacks.\n\nOne major benefit of competition is that it encourages individuals to work harder and develop stronger practical skills. This is because clear benchmarks motivate people to set ambitious goals and manage their time effectively. For example, university students competing for limited scholarships tend to prepare more thoroughly for exams, while employees aiming for promotions are more likely to propose innovative solutions at work. Moreover, fair rivalry helps institutions identify talented performers and raise overall quality across departments. As a result, standards in both education and employment can improve steadily.\n\nDespite these advantages, intense competition is not without its drawbacks. A major drawback of constant rivalry is that it can prevent colleagues and classmates from cooperating openly, which can lead to chronic stress and burnout. For instance, staff in high-pressure corporate teams may regularly work excessive overtime just to outperform peers rather than sharing useful knowledge. Similarly, learners who constantly fear falling behind may lose genuine interest in their subjects and avoid asking for help. However, these negative effects can be limited provided that universities and employers maintain fair rules and recognize collaborative achievements alongside individual results.\n\nIn conclusion, although uncontrolled rivalry can harm mental well-being and teamwork, a competitive environment brings greater overall benefits to both education and work when healthy boundaries are preserved.',
        checklist: [
          'Написано 250+ слов (оптимум 270-300) в 4 чётких абзацах',
          'Выполнен весь Scope вопроса (все сферы/стороны затронуты)',
          'В Body 1 и Body 2 идеи раскрыты по PEEL + 2-й слой (без выдуманной статистики)',
          'Есть Hedging (can, may, tend to, are more likely to)',
          'Проверены . However, / , which / prevent from V-ing / lead to + сущ.',
        ],
        explanation:
          'После завершения скопируй ответ из «Моих ответов» в чат на разбор по 4 критериям Writing Task 2.',
      },
    ],
  },
];
