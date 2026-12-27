import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_3_GROUP: LessonStageGroup = {
  number: 3,
  title: 'Финал и боевой минимум',
  description:
    'Как логично завершить эссе без новых аргументов, повторить 20 универсальных фраз и собрать полный текст на 270-310 слов за 40 минут.',
};

export const M2_PART3_LESSONS: Lesson[] = [
  {
    id: 'm2-l6',
    moduleId: 'module-2-task2',
    order: 6,
    stageGroup: STAGE_3_GROUP,
    title: 'Заключение (Conclusion) и согласованность позиции',
    subtitle: 'Как закрыть эссе за 30-40 слов под любой из 6 типов без новых аргументов и противоречий',
    estimatedMinutes: 11,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 10-15; How to write an Essay стр. 14-17',
    theory: {
      summary:
        'Заключение в Task 2 занимает всего 30-40 слов (1-2 предложения), но именно оно проверяет цельность всего текста. Хорошее Conclusion кратко суммирует оба Body-абзаца и подтверждает твою позицию из Introduction, не добавляя новых аргументов или примеров.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 3, Урок 6 из 7',
          whereInEssay: 'Абзац 4 из 4: Conclusion (30-40 слов)',
          prevLink: 'Из Урока 2 берём исходную позицию, из Уроков 3-5 аргументы Body 1 и Body 2.',
          currentGoal:
            'Подвести итог сказанному за 1-2 предложения, не противоречить вступлению и не вбрасывать новые идеи.',
          nextLink: 'В Уроке 7 соберём весь Боевой минимум Task 2, Ядро-20 и целое эссе за 40 минут.',
        },
        {
          type: 'visual',
          kind: 't2_essay_skeleton',
          title: 'Место Conclusion в 4-абзацном скелете',
          caption:
            '14% от объёма эссе (30-40 слов). Короткое, чёткое завершение без воды и без новых цифр.',
        },
        {
          type: 'table',
          title: 'Как завершить каждый из 6 типов эссе (1-2 предложения)',
          intro:
            'Стартуй с «In conclusion,» (Ядро-20). Дополнительно можно узнавать «To conclude,», «On balance,», «In summary,».',
          headers: ['Тип эссе', 'Что обязательно включить в Conclusion', 'Готовый образец'],
          rows: [
            [
              '1. Benefits & Drawbacks + Opinion',
              'Синтез плюсов/минусов + перефраз одной из 5 позиций',
              'In conclusion, although intense rivalry can cause stress, its advantages outweigh the drawbacks when competition stays healthy.',
            ],
            [
              '2. Opinion (100% Agree / Disagree)',
              'Краткий повтор 2 главных причин + твёрдая позиция',
              'In conclusion, I strongly believe that travelling remains irreplaceable because it offers authentic cultural immersion and personal growth.',
            ],
            [
              '3. Discussion (Both views + opinion)',
              'Баланс обеих сторон + чёткий выбор своей стороны',
              'In conclusion, while financial security is essential, pursuing a meaningful career ultimately brings greater long-term satisfaction.',
            ],
            [
              '4. Cause / Problem & Solution',
              'Главная причина/проблема + ключевая мера (логический итог Body 2)',
              'In conclusion, plastic pollution stems mainly from disposable packaging, and addressing it requires stricter rules alongside corporate action.',
            ],
            [
              '5. Neutral Adv / Disadv (без outweigh)',
              'Взвешенный итог плюсов и минусов без навязанного перевеса',
              'In conclusion, remote work offers greater flexibility and lower commuting costs, though it can also reduce team cohesion.',
            ],
            [
              '6. Double / Mixed Question',
              'Сжатый ответ сразу на Вопрос 1 и Вопрос 2',
              'In conclusion, people choose self-employment mainly for independence, yet they must manage the risk of social isolation.',
            ],
          ],
          footnote:
            'Новые аргументы и примеры в Conclusion запрещены. Исключение: итоговая рекомендация в Cause/Problem-Solution или финальный совет (как в Эссе 3 памятки), если они прямо вытекают из уже написанного в Body 2.',
        },
        {
          type: 'compare_grid',
          title: 'Согласованность: Intro и Conclusion должны смотреть в одну сторону',
          pairs: [
            {
              heading: 'Смена позиции (частая потеря балла)',
              leftLabel: 'Ошибка: в Intro одно, в Conclusion другое',
              leftRule: 'В начале автор сказал «преимущества перевешивают», а в конце передумал.',
              leftExampleEn:
                'Intro: I believe the benefits outweigh the drawbacks. Conclusion: In conclusion, excessive competition causes too much harm.',
              leftExampleRu: 'Противоречие между началом и концом разрушает Task Response.',
              rightLabel: 'Единая позиция через весь текст',
              rightRule: 'Перефразируем ту же мысль другими словами.',
              rightExampleEn:
                'Intro: the benefits outweigh the drawbacks. Conclusion: In conclusion, despite its potential risks, a competitive environment brings greater overall value.',
              rightExampleRu: 'Позиция та же, но лексика обновлена (value, potential risks).',
              takeaway:
                'Во время 5-минутной проверки в конце обязательно сверь второе предложение Intro с Conclusion.',
            },
          ],
        },
        {
          type: 'traps',
          title: '5 главных ошибок в Conclusion',
          items: [
            {
              wrong: 'Добавлять новый аргумент или пример («For example, schools in Japan...»)',
              right: 'Суммировать только то, что уже разобрано в Body 1 и Body 2',
              why: 'Новый довод в финале не раскрыт и ломает структуру эссе.',
            },
            {
              wrong: 'Дословно копировать предложения из Introduction',
              right: 'Перефразировать мысль через синонимы (benefits на advantages, stress на pressure)',
              why: 'Дословный повтор снижает балл за Lexical Resource.',
            },
            {
              wrong: 'Писать огромное заключение на 75-90 слов',
              right: 'Уложиться в 30-40 слов (1-2 ёмких предложения)',
              why: 'Длинное заключение превращается в третий Body-абзац и тратит время.',
            },
            {
              wrong: 'В задании «To what extent do you agree?» закончить без своей позиции',
              right: 'Прямо подтвердить степень согласия в последнем предложении',
              why: 'Размытый финал «it has both good and bad sides» снижает Task Response.',
            },
            {
              wrong: 'Ставить разговорное «To sum it all up, I reckon...»',
              right: 'Использовать чистое «In conclusion,» или «On balance,»',
              why: 'Стиль до самого последнего слова должен оставаться нейтрально-академическим.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Conclusion - это 30-40 слов (1-2 предложения): «In conclusion,» + сжатый итог обоих Body + подтверждение позиции из вступления другими словами. Без новых аргументов.',
    exercises: [
      {
        id: 'm2-l6-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Какой объём оптимален для Conclusion в Writing Task 2?',
        options: [
          { id: 'a', text: '30-40 слов (1-2 предложения: итог + позиция)' },
          { id: 'b', text: '90-110 слов (как полноценный Body-абзац с новым примером)' },
          { id: 'c', text: 'Заключение вообще не нужно, достаточно Overview' },
        ],
        correctOptionId: 'a',
        explanation:
          'В Task 2 всегда есть Conclusion на 30-40 слов (1-2 предложения). Overview используется только в Task 1.',
      },
      {
        id: 'm2-l6-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Body 1: motivation for scholarships. Body 2: workplace burnout. No mention of salaries.',
        prompt: 'Какое предложение НЕЛЬЗЯ писать в Conclusion этого эссе?',
        options: [
          { id: 'a', text: 'In conclusion, while intense pressure may trigger burnout, healthy competition drives achievement.' },
          { id: 'b', text: 'Furthermore, higher salaries in IT companies also prove that competition is useful.' },
          { id: 'c', text: 'On balance, its advantages outweigh the drawbacks provided that fair limits exist.' },
        ],
        correctOptionId: 'b',
        explanation:
          'Зарплаты в IT - это совершенно новый аргумент, которого не было в Body 1 и Body 2. В Conclusion новые идеи запрещены.',
      },
      {
        id: 'm2-l6-e3',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Introduction Thesis: In my opinion, the drawbacks of excessive competition outweigh its benefits.',
        prompt: 'Какой вывод полностью согласован с этим вступлением?',
        options: [
          { id: 'a', text: 'In conclusion, I believe that the advantages of competition clearly outweigh any risks.' },
          { id: 'b', text: 'In conclusion, although competition can boost effort, its negative impact on mental health makes the drawbacks greater.' },
          { id: 'c', text: 'In conclusion, nobody can decide whether competition is good or bad.' },
        ],
        correctOptionId: 'b',
        explanation:
          'В варианте A позиция перевернулась на противоположную, а в варианте C вообще нет позиции. Вариант B последовательно подтверждает Thesis.',
      },
      {
        id: 'm2-l6-e4',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь стратегию позиции с её точным финальным перефразом',
        pairs: [
          {
            id: 'c1',
            left: 'Benefits outweigh drawbacks',
            right: 'the positive effects clearly exceed the potential risks',
          },
          {
            id: 'c2',
            left: 'Beneficial as long as healthy',
            right: 'valuable provided that fair boundaries are maintained',
          },
          {
            id: 'c3',
            left: 'Balance is essential',
            right: 'combining individual ambition with teamwork is crucial',
          },
          {
            id: 'c4',
            left: 'Excessive = more harm than good',
            right: 'uncontrolled rivalry creates more problems than progress',
          },
        ],
        explanation:
          'Синонимичный перефраз позиции в Conclusion показывает высокий уровень Lexical Resource.',
      },
      {
        id: 'm2-l6-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 неформальное слово в начале заключения и замени на академическое',
        segments: [
          'In',
          'conclusion,',
          'although',
          'competition',
          'involves',
          'certain',
          'risks,',
          'I',
          'reckon',
          'that',
          'its',
          'benefits',
          'are',
          'greater.',
        ],
        errorIndex: 8,
        correctedSegment: 'believe',
        acceptedCorrections: ['believe', 'consider', 'think', 'maintain', 'argue', 'feel'],
        explanation:
          'Разговорное «I reckon» в заключении портит впечатление; используй «I believe» или «I consider».',
      },
      {
        id: 'm2-l6-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова универсального старта заключения (Ядро-20)',
        hint: 'I... c...',
        sentenceWithGap:
          '___, a balance between personal ambition and cooperation is essential.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['In conclusion', 'In conclusion,'],
        explanation:
          '«In conclusion,» самый надёжный и чистый старт 4-го абзаца.',
      },
      {
        id: 'm2-l6-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную связку для взвешенного вывода (на чаше весов)',
        sentenceWithGap:
          '___, the advantages of healthy competition clearly outweigh its potential drawbacks.',
        inputMode: 'choice',
        options: ['On balance', 'On the contrary', 'For instance', 'This is because'],
        acceptedAnswers: ['On balance'],
        explanation:
          '«On balance,» (взвесив все за и против) отлично подходит для выводов в Adv/Disadv и Discussion.',
      },
      {
        id: 'm2-l6-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши союз уступки в начало 1-го предложения заключения (Ядро-20)',
        hint: 'A... (Хотя)',
        sentenceWithGap:
          '___ intense rivalry can cause stress, it remains beneficial when kept fair.',
        inputMode: 'type',
        placeholder: 'Впиши 1 слово...',
        acceptedAnswers: ['Although'],
        explanation:
          '«Although [минус], [твой тезис]» позволяет уместить итог и позицию в одно ёмкое предложение.',
      },
      {
        id: 'm2-l6-e9',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери Conclusion для эссе про баланс конкуренции и сотрудничества',
        cue: 'В заключение, хотя сильное давление несёт риски, здоровая конкуренция остаётся ценной при условии сотрудничества.',
        chips: [
          'In conclusion,',
          'although intense pressure carries risks,',
          'healthy competition remains valuable,',
          'provided that cooperation is preserved.',
          'for example, higher bonuses',
        ],
        acceptedSentences: [
          'In conclusion, although intense pressure carries risks, healthy competition remains valuable, provided that cooperation is preserved.',
        ],
        explanation:
          'Чистое однопредложенное Conclusion: старт + уступка + перефраз позиции + условие (без лишнего примера).',
      },
      {
        id: 'm2-l6-e10',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери Conclusion для Cause & Solution эссе о пластиковых отходах',
        cue: 'В заключение, эта проблема вызвана в основном одноразовой упаковкой, и её решение требует более строгих правил.',
        chips: [
          'In conclusion,',
          'this issue stems mainly from',
          'disposable packaging,',
          'and addressing it requires stricter regulations.',
          'on the contrary, plastics are cheap',
        ],
        acceptedSentences: [
          'In conclusion, this issue stems mainly from disposable packaging, and addressing it requires stricter regulations.',
        ],
        explanation:
          'Итог причин и итог решений соединены в одном компактном предложении.',
      },
      {
        id: 'm2-l6-e11',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Когда рекомендация («governments should...») уместна в Conclusion?',
        options: [
          { id: 'a', text: 'В Cause/Problem-Solution (или как логичный итог уже описанных в Body 2 мер)' },
          { id: 'b', text: 'Всегда, даже если в Body 1 и Body 2 об этой мере не было ни слова' },
          { id: 'c', text: 'Только если нужно набрать 250 слов любой ценой' },
        ],
        correctOptionId: 'a',
        explanation:
          'Рекомендация работает хорошо, только если она вытекает из твоих же идей в Body 2 (не как внезапный новый аргумент).',
      },
      {
        id: 'm2-l6-e12',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши Conclusion (30-40 слов) для эссе о конкуренции',
        taskInstruction:
          'Исходные данные: Intro - «I believe the benefits outweigh the drawbacks provided competition remains healthy». Body 1 про мотивацию в учёбе и на работе. Body 2 про риск стресса и выгорания. Перефразируй итог в 1-2 предложениях без новых аргументов.',
        minWords: 30,
        modelAnswer:
          'In conclusion, while excessive pressure can trigger anxiety and reduce teamwork, a competitive atmosphere drives stronger academic and professional results. Provided that fair limits are maintained, its advantages clearly outweigh the drawbacks.',
        checklist: [
          'Уложился в 30-40 слов (1-2 предложения)',
          'Отражены обе стороны (стресс и мотивация) без новых примеров',
          'Позиция совпадает со вступлением и перефразирована',
        ],
        explanation:
          'Такое заключение закрывает круг: читатель видит чёткую связь с Introduction и обоими Body.',
      },
      {
        id: 'm2-l6-e13',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Conclusion (35+ слов) для Cause & Solution эссе о пластиковых отходах',
        taskInstruction:
          'Подытожь главную причину (одноразовая упаковка) и главные меры (регулирование и переработка) за 1-2 предложения.',
        minWords: 35,
        modelAnswer:
          'In conclusion, environmental damage from plastic waste is largely driven by excessive reliance on single-use packaging. To tackle this challenge effectively, governments must enforce stricter standards while encouraging corporations to adopt recyclable and biodegradable alternatives.',
        checklist: [
          'Начато с In conclusion,',
          'Отражены и причина (причины Body 1), и решение (меры Body 2)',
          'Нет выдуманной статистики и новых примеров',
        ],
        explanation:
          'Чёткое завершение проблемного эссе без логического разрыва.',
      },
    ],
  },
  {
    id: 'm2-l7',
    moduleId: 'module-2-task2',
    order: 7,
    stageGroup: STAGE_3_GROUP,
    title: 'Боевой минимум Task 2: Ядро-20, 3 разбора и сборка за 40 минут',
    subtitle: 'Всё самое нужное перед экзаменом: 20 универсальных фраз, главные ловушки и полное эссе',
    estimatedMinutes: 16,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора стр. 11-17; Essays стр. 1-3',
    theory: {
      summary:
        'Перед экзаменом не нужно заучивать 100 вводных слов или шаблонов под каждый вопрос. Достаточно 20 универсальных фраз, которые работают на всех 6 типах эссе, чёткого тайминга 5 + 30 + 5 минут и 5-минутной проверки самых частых ошибок. Ниже вся система в одном месте.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 3, Урок 7 из 7 (Финал)',
          whereInEssay: 'Полная сборка 4 абзацев за 40 минут (270-310 слов)',
          prevLink: 'Мы уже отработали план, Intro, PEEL/Solution, связки, глаголы, Hedging и Conclusion.',
          currentGoal:
            'Закрепить 20 опорных конструкций Ядра Task 2, разобрать 3 полных эссе и прогнать 5-минутный чек-лист вычитки.',
        },
        {
          type: 'visual',
          kind: 't2_checklist_pillars',
          title: '4 критерия оценки и тайминг 5 / 30 / 5 минут',
          caption:
            'Последние 5 минут посвяти проверке 5 точек риска: артикли, предлоги (to + V-ing / impact on), запятые перед However и which, орфография и повторы.',
        },
        {
          type: 'table',
          title: 'Ядро Task 2: 20 универсальных фраз (закрывают все 6 типов эссе)',
          intro:
            'Нажми на закладку рядом с нужной фразой, чтобы добавить её в свой Банк фраз. Именно эти 20 конструкций тренируются в режиме «Ядро Task 2».',
          headers: ['Абзац', 'Фраза из Ядра-20', 'Зачем и когда ставить'],
          rows: [
            ['Intro', 'It is widely believed that', 'Академичный старт перефраза вместо Nowadays'],
            ['Intro', 'Some people argue that ..., while others believe that ...', 'Перефраз двух сторон в Discussion'],
            ['Intro', 'While I acknowledge that ..., I believe that ...', 'Взвешенный Thesis с уступкой'],
            ['Intro', 'In my opinion,', 'Прямой ответ на вопрос Opinion / Double Q'],
            ['Body 1', 'One major benefit of ... is that ...', 'Открытие плюсов (при 100% Agree меняем One на Another в Body 2)'],
            ['Body 1', 'One primary factor leading to ... is that ...', 'Открытие причин в Cause & Solution'],
            ['Body 1', 'Proponents of this view argue that', 'Нейтральная подача чужой стороны в Discussion'],
            ['Body 2', 'Despite these advantages,', 'Плавный мостик к минусам или рискам'],
            ['Body 2', 'A major drawback of ... is that ...', 'Открытие недостатков или проблем'],
            ['Body 2', 'To address this issue,', 'Старт абзаца с решениями (вместо On the contrary)'],
            ['PEEL', 'Furthermore,', 'Второй аргумент внутри того же Body'],
            ['PEEL', 'This is because', 'Шаг Explanation (почему так происходит)'],
            ['PEEL', 'For example,', 'Реалистичный пример без выдуманной статистики'],
            ['PEEL', 'As a result,', 'Итоговый результат цепочки PEEL'],
            ['PEEL', ', which can lead to', 'Следствие через запятую + предлог to + сущ./V-ing'],
            ['Стиль', 'However,', 'Контраст с нового предложения (после точки!)'],
            ['Стиль', 'Although', 'Уступка внутри одного предложения (без but)'],
            ['Стиль', 'tend to', 'Осторожный Hedging вместо always / everyone'],
            ['Условие', 'provided that', 'Условие для сбалансированного тезиса или решения'],
            ['Финал', 'In conclusion,', 'Чистый старт 4-го абзаца без новых аргументов'],
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор 1. Эталон Band 7.5+: Benefits & Drawbacks + Opinion (~250 слов)',
          intro:
            'Тема из памятки репетитора: конкурентная среда в учёбе и работе. Обрати внимание на охват обеих сфер (Scope), реальные примеры и аккуратный Hedging.',
          segments: [
            {
              en: 'It is widely believed that a highly competitive environment has a positive impact on both academic and professional life. While I acknowledge that excessive pressure can create stress, I believe that the benefits of healthy competition outweigh its drawbacks.',
              tag: 'Introduction (39 слов)',
              note: 'Точный перефраз (studying/working на academic and professional life) + взвешенный Thesis.',
              color: 'blue',
            },
            {
              en: 'One major benefit of competition is that it encourages individuals to work harder and develop stronger practical skills. This is because clear benchmarks motivate people to set ambitious goals and manage their time effectively. For example, university students competing for limited scholarships tend to prepare more thoroughly for exams, while employees aiming for promotions are more likely to propose innovative solutions at work. Furthermore, fair rivalry helps institutions identify talented performers. As a result, overall standards in both education and employment can improve steadily.',
              tag: 'Body 1: Benefits (85 слов)',
              note: 'Чёткий PEEL сразу по обеим сферам (students + employees), реалистичный пример, Hedging «tend to / are more likely to».',
              color: 'emerald',
            },
            {
              en: 'Despite these advantages, intense competition is not without its drawbacks. A major drawback of constant rivalry is that it can prevent colleagues and classmates from cooperating openly, which can lead to chronic stress and burnout. For instance, staff in high-pressure corporate teams may regularly work excessive overtime just to outperform peers rather than sharing useful knowledge. Similarly, students who fear falling behind may lose interest in learning. However, these negative effects can be limited provided that universities and employers maintain fair rules and recognize collaborative achievements.',
              tag: 'Body 2: Drawbacks (91 слово)',
              note: 'Плавный переход, «prevent from V-ing», «, which can lead to», «Similarly,», «However,» после точки, условие «provided that».',
              color: 'indigo',
            },
            {
              en: 'In conclusion, although uncontrolled rivalry can harm mental well-being and teamwork, a competitive environment brings greater overall benefits to both education and work when healthy boundaries are preserved.',
              tag: 'Conclusion (29 слов)',
              note: 'Итог обеих сторон + подтверждение Thesis другими словами. Никаких новых аргументов.',
              color: 'amber',
            },
          ],
          fullRu:
            'Весь текст держится на 10-12 фразах из Ядра-20, охватывает и учёбу, и работу, не содержит выдуманной статистики и укладывается в строгие 4 абзаца.',
        },
        {
          type: 'annotated_example',
          title: 'Разбор 2. Как те же 20 фраз работают в Cause & Solution (пластиковые отходы)',
          intro:
            'Очищенная версия эссе из курса (убраны фейковые исследования UNEP, запяточные склейки и «On the other hand» перед решением).',
          segments: [
            {
              en: 'It is widely believed that the rapid rise in consumer goods production contributes significantly to environmental pollution. In my opinion, this issue stems primarily from disposable packaging, and it can be addressed through stricter regulations and corporate responsibility.',
              tag: 'Introduction',
              note: 'Сразу отвечает на оба вопроса задания: причина + решение.',
              color: 'blue',
            },
            {
              en: 'One primary factor leading to this issue is that manufacturers rely heavily on single-use plastic packaging because it is cheap and lightweight. This is because producing reusable alternatives often requires higher upfront costs. As a result, large volumes of non-recyclable waste accumulate in landfills and oceans, which can lead to long-term ecological damage.',
              tag: 'Body 1: Causes (PEEL)',
              note: 'Причина раскрыта через «This is because», «As a result» и «, which can lead to» без выдуманных 20 млн тонн.',
              color: 'emerald',
            },
            {
              en: 'To address this issue, governments and corporations should take coordinated steps. Authorities can introduce financial incentives for businesses that adopt biodegradable materials, while charging a small fee for disposable bags. For example, major beverage producers could switch to refillable glass or recycled containers, thereby reducing plastic waste over time.',
              tag: 'Body 2: Solutions (Actor + Measure + Mechanism)',
              note: 'Старт с «To address this issue,», конкретные исполнители и реалистичный механизм.',
              color: 'indigo',
            },
            {
              en: 'In conclusion, plastic pollution is mainly driven by cheap disposable packaging, and solving it requires firm government standards alongside sustainable production.',
              tag: 'Conclusion',
              note: 'Чёткое сжатие причины и решения в 1 предложении.',
              color: 'amber',
            },
          ],
          fullRu:
            'Те же опорные конструкции Ядра-20 полностью закрывают эссе совершенно другого типа.',
        },
        {
          type: 'annotated_example',
          title: 'Разбор 3. За счёт чего текст растёт с Band 6.5 (Эссе 5) до Band 7.5+ (Эссе 1-4)',
          intro:
            'Даже простой и аккуратный текст даёт уверенную базу Band 6.5, если в нём нет грубых ошибок. А 3 точных шага поднимают его к Band 7.5+.',
          segments: [
            {
              en: 'Band 6.5 база: Competition helps students study better. However, it makes people stressed. In conclusion, it has good and bad sides, but benefits are bigger.',
              tag: 'Уровень 6.5 (простые связки и глаголы)',
              note: 'Логика правильная, но короткие простые фразы и слабая лексика (good/bad/bigger).',
              color: 'rose',
            },
            {
              en: 'Band 7.5+ апгрейд: Healthy competition encourages students to manage their time effectively. However, excessive rivalry can lead to burnout, which may harm teamwork. In conclusion, its advantages outweigh the drawbacks provided that fair limits exist.',
              tag: 'Уровень 7.5+ (управление + Hedging + придаточное)',
              note: 'Три точечных улучшения: модель «encourage sb to», Hedging «can / may» и сложное «, which / provided that».',
              color: 'emerald',
            },
          ],
          fullRu:
            'Не нужно усложнять язык искусственно: достаточно точного управления глаголов, одного придаточного с «, which» и аккуратного Hedging.',
        },
        {
          type: 'traps',
          title: 'Сводный чек-лист 5-минутной проверки (личный фильтр ошибок)',
          items: [
            {
              wrong: 'Comma splice: «...good for grades, however, it causes stress.»',
              right: 'Точка или точка с запятой: «...good for grades. However, it causes stress.»',
              why: 'Самая частая пунктуационная ошибка из прошлых ответов.',
              checkTip: 'Найди все слова however и therefore и проверь знак слева от них.',
            },
            {
              wrong: 'Запятая перед that: «...overtime, that can lead to burnout.»',
              right: 'После запятой только which: «...overtime, which can lead to burnout.»',
              why: 'Встречается и в шаблонах курса, и в частых ошибках студентов.',
              checkTip: 'Проверь все «, that» в тексте.',
            },
            {
              wrong: 'Инфинитив после lead to / prevent: «lead to burn out», «prevent to speak»',
              right: 'Предлог + сущ./V-ing: «lead to burning out», «prevent sb from speaking»',
              why: 'Частая потеря балла по Grammar.',
              checkTip: 'Подчеркни lead to и prevent и проверь окончание следующего слова.',
            },
            {
              wrong: 'Выдуманная статистика или неформальные клише («Forbes 2022», «I reckon», «Nowadays»)',
              right: 'Реальный обобщённый пример + академический тон',
              why: 'Прямое требование памятки репетитора.',
              checkTip: 'Убери любые выдуманные % и годы опросов.',
            },
            {
              wrong: 'Потеря второй части вопроса (Scope) или новые аргументы в Conclusion',
              right: 'Проверены обе части темы + Conclusion только суммирует Body 1 и Body 2',
              why: 'Страхует критерий Task Response (25% всей оценки).',
              checkTip: 'Перечитай условие задания в самом конце перед сдачей.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'Ядро-20 закрывает все 6 типов эссе. Соблюдай структуру 4 абзацев (270-310 слов), тайминг 5 + 30 + 5 минут и 5-минутный фильтр ошибок в конце.',
    exercises: [
      {
        id: 'm2-l7-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Как правильно распределить 40 минут на Writing Task 2?',
        options: [
          { id: 'a', text: '5 минут план (тип, Scope, 2+2 идеи), 30 минут письмо, 5 минут проверка' },
          { id: 'b', text: 'Сразу писать без плана 39 минут и 1 минуту считать слова' },
          { id: 'c', text: '20 минут на Introduction и 20 минут на всё остальное' },
        ],
        correctOptionId: 'a',
        explanation:
          'План страхует от ухода от темы, а 5 минут проверки спасают от обидных ошибок в артиклях, предлогах и запятых.',
      },
      {
        id: 'm2-l7-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Чем отличается первый критерий оценки в Task 2 от первого критерия в Task 1?',
        options: [
          { id: 'a', text: 'В Task 1 оценивают Task Achievement (точность фактов), а в Task 2 нужен Task Response (позиция и раскрытие вопроса)' },
          { id: 'b', text: 'В Task 2 оценивают только лексику и грамматику' },
          { id: 'c', text: 'Разницы нет, в обоих заданиях нужен Overview без личного мнения' },
        ],
        correctOptionId: 'a',
        explanation:
          'Task Response в Task 2 проверяет прямоту ответа на все части вопроса, чёткую позицию и глубину раскрытия идей.',
      },
      {
        id: 'm2-l7-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь конструкцию из Ядра-20 с её точным местом в эссе',
        pairs: [
          { id: 'k1', left: 'While I acknowledge that ..., I believe that ...', right: 'Introduction (2-е предложение с позицией)' },
          { id: 'k2', left: 'Proponents of this view argue that ...', right: 'Body 1 в Discussion (чужая точка зрения)' },
          { id: 'k3', left: 'To address this issue, ...', right: 'Body 2 в Cause/Problem-Solution (переход к мерам)' },
          { id: 'k4', left: 'In conclusion, ...', right: 'Conclusion (старт итогового абзаца)' },
        ],
        explanation:
          'Когда у каждой фразы из Ядра-20 есть своё точное место, эссе собирается как конструктор.',
      },
      {
        id: 'm2-l7-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово в связке с «lead to» (проверка 5-минутного фильтра)',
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
          'После «lead to» нужно существительное (exhaustion / burnout) или герундий, а не глагол exhaust.',
      },
      {
        id: 'm2-l7-e5',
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
          'После запятой пишется только «which», никогда «that».',
      },
      {
        id: 'm2-l7-e6',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слишком категоричное слово и замени на более осторожное',
        segments: [
          'Strict',
          'ranking',
          'systems',
          'never',
          'help',
          'struggling',
          'students',
          'gain',
          'confidence.',
        ],
        errorIndex: 3,
        correctedSegment: 'rarely',
        acceptedCorrections: ['rarely', 'seldom', 'infrequently'],
        explanation:
          'Слово «never» слишком категорично и уязвимо для критики. В академическом тексте лучше «rarely» или «seldom».',
      },
      {
        id: 'm2-l7-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для шага Explanation в PEEL (Ядро-20)',
        hint: 'Th... is b...',
        sentenceWithGap:
          'Competition boosts focus. ___ clear goals give students a concrete target.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['This is because', 'That is because'],
        explanation:
          '«This is because» сразу связывает тезис (Point) с объяснением (Explanation).',
      },
      {
        id: 'm2-l7-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова условного союза для сбалансированного вывода (Ядро-20)',
        hint: 'p... t...',
        sentenceWithGap:
          'Workplace rivalry remains constructive, ___ managers reward cooperation as well.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['provided that'],
        explanation:
          '«provided that» точно задаёт условие, при котором тезис остаётся верным.',
      },
      {
        id: 'm2-l7-e9',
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
          'Между двумя самостоятельными предложениями перед «However,» обязательно ставится точка (или точка с запятой).',
      },
      {
        id: 'm2-l7-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 2 слова Hedging вместо «always» (Ядро-20)',
        hint: 't... t...',
        sentenceWithGap:
          'Students who receive supportive feedback ___ stay motivated longer.',
        inputMode: 'type',
        placeholder: 'Впиши 2 слова...',
        acceptedAnswers: ['tend to'],
        explanation:
          '«tend to + V» показывает общую закономерность без опасной категоричности.',
      },
      {
        id: 'm2-l7-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для перехода к Body 2 с недостатками (Ядро-20)',
        hint: 'D... t... a...',
        sentenceWithGap:
          '___, excessive pressure can damage employee morale.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['Despite these advantages', 'Despite these advantages,'],
        explanation:
          '«Despite these advantages,» плавно переводит читателя от плюсов Body 1 к минусам Body 2.',
      },
      {
        id: 'm2-l7-e12',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Выбери верный переход к Body 2 в эссе Problem & Solution',
        sentenceWithGap:
          '___, employers should introduce reasonable limits on after-hours messaging.',
        inputMode: 'choice',
        options: [
          'To address this issue',
          'On the contrary',
          'Despite these advantages',
          'One major benefit is',
        ],
        acceptedAnswers: ['To address this issue'],
        explanation:
          'Перед предложением мер всегда ставь «To address this issue,», а не «On the contrary».',
      },
      {
        id: 'm2-l7-e13',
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
          'Идеальная последовательность PEEL из 4 предложений: тезис, причина, реальный пример, итог.',
      },
      {
        id: 'm2-l7-e14',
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
          'Это 2-е предложение Introduction сразу задаёт зрелую позицию на Band 7+.',
      },
      {
        id: 'm2-l7-e15',
        type: 'multiple_choice',
        stage: 2,
        source: 'sorokina_course',
        contextSentence:
          'Topic: Some people think universities should focus on practical job skills, while others believe they should prioritize theoretical knowledge. Discuss both views and give your own opinion.',
        prompt: 'Какой план эссе принесёт максимальный балл по Task Response и Coherence?',
        options: [
          { id: 'a', text: 'Intro (обе стороны + мнение) / Body 1 (сторонники практики: Proponents argue...) / Body 2 (сторонники теории + твоё мнение) / Conclusion (итог и позиция)' },
          { id: 'b', text: 'Intro (только про практику) / Body 1 (плюсы практики) / Body 2 (ещё плюсы практики) / Conclusion (итог)' },
          { id: 'c', text: 'Intro / Body 1 (выдуманное исследование Forbes про вузы) / Body 2 (причины безработицы) / Conclusion' },
        ],
        correctOptionId: 'a',
        explanation:
          'В Discussion Essay нужно обязательно раскрыть обе стороны вопроса в отдельных абзацах и чётко выразить своё мнение.',
      },
      {
        id: 'm2-l7-e16',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Что нужно обязательно проверить в последние 5 минут экзамена (по памятке репетитора)?',
        options: [
          { id: 'a', text: 'Артикли, предлоги (lead to + V-ing / impact on), пунктуацию (. However, / , which), орфографию и охват всех частей вопроса' },
          { id: 'b', text: 'Добавить в Conclusion новый пример с цифрами, чтобы увеличить число слов' },
          { id: 'c', text: 'Заменить все «can» и «tend to» на «always» и «100%»' },
        ],
        correctOptionId: 'a',
        explanation:
          '5-минутная вычитка по конкретным зонам риска убирает мелкие грамматические ошибки, которые часто удерживают оценку на уровне 6.5 вместо 7.0+.',
      },
      {
        id: 'm2-l7-e17',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Связка Intro + Conclusion: проверь согласованность позиции (70+ слов)',
        taskInstruction:
          'Тема: «Some people think remote work improves productivity, while others believe it harms team communication. Discuss both sides and give your opinion.» Напиши отдельно 1) Introduction (2 предложения) и 2) Conclusion (1-2 предложения), сохранив единую позицию.',
        minWords: 70,
        modelAnswer:
          'Introduction: Some people argue that working remotely boosts employee efficiency, while others believe that it weakens collaboration within teams. While I acknowledge that remote arrangements can reduce spontaneous communication, I believe that their overall benefits for focus and flexibility outweigh this drawback.\n\nConclusion: In conclusion, although remote work may make informal teamwork more challenging, it offers substantial productivity gains when companies maintain clear and regular digital communication.',
        checklist: [
          'В Introduction перефразированы ОБЕ точки зрения (продуктивность и командная связь)',
          'В Conclusion позиция полностью совпадает со вступлением (перефразирована, не скопирована)',
          'В Conclusion нет новых аргументов и примеров',
        ],
        explanation:
          'Навык держать единую позицию между Intro и Conclusion напрямую защищает критерии Task Response и Coherence.',
      },
      {
        id: 'm2-l7-e18',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Финальная сборка: напиши полное эссе из 4 абзацев (250+ слов) на тему из памятки',
        taskInstruction:
          'Тема: «A highly competitive environment is believed to be good for both studying and working. Drawing on this, what is your opinion on the benefits and drawbacks of such an environment?» Напиши Introduction, Body 1 (польза для учёбы и работы по PEEL), Body 2 (риски и ограничения) и Conclusion. Используй минимум 6 фраз из Ядра-20 и Hedging.',
        minWords: 250,
        modelAnswer:
          'It is widely believed that a highly competitive environment has a positive impact on both academic and professional life. While I acknowledge that excessive pressure can create stress, I believe that the benefits of healthy competition outweigh its drawbacks.\n\nOne major benefit of competition is that it encourages individuals to work harder and develop stronger practical skills. This is because clear benchmarks motivate people to set ambitious goals and manage their time effectively. For example, university students competing for limited scholarships tend to prepare more thoroughly for exams, while employees aiming for promotions are more likely to propose innovative solutions at work. Furthermore, fair rivalry helps institutions identify talented performers and raise quality. As a result, overall standards in both education and employment can improve steadily.\n\nDespite these advantages, intense competition is not without its drawbacks. A major drawback of constant rivalry is that it can prevent colleagues and classmates from cooperating openly, which can lead to chronic stress and burnout. For instance, staff in high-pressure corporate teams may regularly work excessive overtime just to outperform peers rather than sharing useful knowledge. Similarly, learners who constantly fear falling behind may lose genuine interest in their subjects. However, these negative effects can be limited provided that universities and employers maintain fair rules and recognize collaborative achievements alongside individual results.\n\nIn conclusion, although uncontrolled rivalry can harm mental well-being and teamwork, a competitive environment brings greater overall benefits to both education and work when healthy boundaries are preserved.',
        checklist: [
          'Написано 250+ слов (оптимум 270-310) в 4 чётких абзацах',
          'Затронуты ОБЕ сферы задания: и учёба (studying), и работа (working)',
          'В Body 1 и Body 2 идеи раскрыты по PEEL без выдуманной статистики',
          'Есть аккуратный Hedging (can, may, tend to, are more likely to)',
          'Проверены пунктуация (. However, / , which) и управление (prevent from V-ing / lead to + сущ.)',
        ],
        explanation:
          'После завершения обязательно скопируй ответ из «Моих ответов» в чат на разбор по 4 критериям Writing Task 2.',
      },
    ],
  },
];
