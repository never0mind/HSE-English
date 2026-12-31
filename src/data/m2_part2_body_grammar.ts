import type { Lesson, LessonStageGroup } from '../types/curriculum';

const STAGE_2_GROUP: LessonStageGroup = {
  number: 2,
  title: 'Все 6 типов эссе: 20%, которые меняются под вопрос',
  description:
    'Движок из Уроков 1-3 остаётся тем же. Здесь мы разбираем ровно те 2-3 строки в Intro, Body и Conclusion, которые отличаются в каждом из 6 форматов экзамена.',
};

export const M2_PART2_LESSONS: Lesson[] = [
  {
    id: 'm2-l4',
    moduleId: 'module-2-task2',
    order: 4,
    stageGroup: STAGE_2_GROUP,
    title: 'Тип 1. Opinion Essay (полное согласие, несогласие и «to some extent»)',
    subtitle: '3-шаговое вступление из памятки репетитора, раскладка Body и честный разбор стиля',
    estimatedMinutes: 14,
    source: 'tutor_pdf',
    sourcePages: 'Opinion Essay PDF стр. 1-6',
    theory: {
      summary:
        'В заданиях «To what extent do you agree or disagree?» или «Do you agree?» у тебя есть 3 варианта позиции: полностью согласен, полностью не согласен или согласен частично (to some extent). Внутри Body работает уже знакомый тебе PEEL на 100 слов, а меняются только 3 шага вступления, переходы между Body и финал.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 4 из 7',
          whereInEssay: 'Адаптация 4 абзацев под Тип 1: Opinion Essay',
          prevLink: 'Из Этапа 1 берём PEEL на 100 слов, пунктуацию и Hedging.',
          currentGoal:
            'Выбирать одну из 3 позиций, строить 3-шаговое Intro по новой памятке репетитора и не путать полное согласие с частичным.',
          nextLink: 'В Уроке 5 разберём двусторонние типы: Adv/Disadv и Discussion.',
        },
        {
          type: 'visual',
          kind: 't2_intro_formula',
          title: 'Отличие Opinion Intro: 3 шага (40-50 слов)',
          caption:
            'В Opinion-эссе мало просто перефразировать вопрос: нужно чётко назвать степень согласия и коротко перечислить 2 главных аргумента.',
        },
        {
          type: 'table',
          title: '3-шаговое вступление Opinion Essay (по новому PDF репетитора)',
          intro:
            'Сравни оба допустимых способа выразить позицию на Шаге 2: вариант из памятки репетитора и классический академический стандарт IELTS.',
          headers: ['Шаг Intro', 'Фразы из памятки репетитора', 'Как писать увереннее на Band 7+'],
          rows: [
            [
              'Шаг 1. Перефраз темы',
              'It is stated that ... / It is often argued that ... / Some people believe that ...',
              'It is widely believed that ... (Ядро-26). Не копируй слова условия.',
            ],
            [
              'Шаг 2. Степень согласия',
              'This essay totally agrees / disagrees with this statement. / I agree with this statement to some extent.',
              'В строгом IELTS лучше писать от «I»: I strongly agree / disagree that ... (Ядро-26), хотя фраза репетитора тоже понятна.',
            ],
            [
              'Шаг 3. Превью 2 аргументов',
              'I truly / firmly / strongly believe that [аргумент 1] and [аргумент 2].',
              'Назови две главные мысли сразу, чтобы проверяющий видел план Body 1 и Body 2.',
            ],
          ],
          footnote:
            'Важно: «there is no doubt that» из памятки (стр. 3) задаёт твёрдую позицию автора в начале Body 2 (можно заменить на Another compelling reason is that...). Но внутри самого доказательства и последствий всё равно сохраняй Hedging (can, may, tend to).',
        },
        {
          type: 'compare_grid',
          title: 'Полная позиция (100% Agree/Disagree) vs Частичное согласие (to some extent)',
          pairs: [
            {
              heading: 'Как меняются переходы Body 1 и Body 2',
              leftLabel: '100% Agree или 100% Disagree',
              leftRule: 'Оба абзаца доказывают ОДНУ и ту же сторону (два разных аргумента).',
              leftExampleEn:
                'Body 1: First and foremost, ... Body 2: Secondly, there is no doubt that ... (плюс уступка Admittedly, ... в конце Body 2).',
              leftExampleRu:
                'Оба абзаца бьют в одну цель. Уступка Admittedly в Эссе 2 лишь показывает объективность и сразу опровергается.',
              rightLabel: 'Частичное согласие (to some extent)',
              rightRule: 'Показываешь правду в первой стороне, но затем объясняешь своё ограничение.',
              rightExampleEn:
                'Body 1: On the one hand, ... Body 2: On the other hand, ...',
              rightExampleRu:
                'Пара On the one hand / On the other hand работает только вместе и отлично подходит для частичного согласия.',
              takeaway:
                'Если в Intro ты выбрал 100% Agree, не ставь «On the other hand» в начале Body 2, иначе абзац пойдёт против твоего тезиса.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Сквозной каркас Opinion Essay (по Образцу 1 и 2 репетитора)',
          intro: 'Тема: «Most people do not care enough about environmental issues. To what extent do you agree or disagree?»',
          segments: [
            {
              en: 'It is often argued that most people show too little concern for environmental problems. I strongly agree with this statement. I firmly believe that personal convenience and a lack of individual responsibility are the main reasons why many fail to protect nature.',
              tag: 'Introduction (3 шага)',
              note: 'Перефраз + твёрдое согласие (Ядро-26) + анонс двух причин.',
              color: 'blue',
            },
            {
              en: 'First and foremost, many individuals prioritise convenience over environmental protection. In other words, they choose the easiest option even when it harms nature, such as driving private cars instead of taking public transport.',
              tag: 'Body 1 (First and foremost)',
              note: 'Раскрывает первую причину из Intro (удобство).',
              color: 'emerald',
            },
            {
              en: 'Secondly, there is no doubt that individual actions matter, yet some people leave protection entirely to governments. Admittedly, financial limits can restrict major lifestyle changes, but everyday habits like sorting waste remain realistic for most citizens.',
              tag: 'Body 2 (Secondly + Admittedly)',
              note: 'Второй аргумент (ответственность) + короткая уступка Admittedly с опровержением (как в Эссе 2).',
              color: 'indigo',
            },
            {
              en: 'In conclusion, I firmly believe that most people do not care enough about the environment, as they prioritise comfort and underestimate personal responsibility.',
              tag: 'Conclusion (подтверждение позиции)',
              note: 'Фиксирует ту же степень согласия и оба аргумента в 1 предложении.',
              color: 'amber',
            },
          ],
          fullRu:
            'Обрати внимание, как чётко связаны 3-е предложение Intro, начала Body 1/Body 2 и Conclusion.',
        },
        {
          type: 'traps',
          title: '5 ловушек в Opinion Essay',
          items: [
            {
              wrong: 'В задании «To what extent do you agree?» написать «This essay will discuss both sides» без мнения',
              right: 'Сразу выбрать полное или частичное согласие и назвать 2 причины во вступлении',
              why: 'Если позиция не заявлена в Intro, балл по Task Response ограничивается Band 5-6.',
            },
            {
              wrong: 'При 100% согласии начать Body 2 словами «On the other hand, ...»',
              right: 'Использовать «Secondly, there is no doubt that...» или «Another compelling reason is that...»',
              why: 'On the other hand обещает противоположный лагерь, а при 100% согласии оба Body за одну сторону.',
            },
            {
              wrong: 'В частичном согласии написать только «On the other hand» без «On the one hand» в Body 1',
              right: 'Всегда использовать эти связки только парой: Body 1 = On the one hand, Body 2 = On the other hand',
              why: 'Одинокое «On the other hand» без первой руки звучит грамматически неполно.',
            },
            {
              wrong: 'Писать разговорное «I reckon» или «I totally believe»',
              right: 'Использовать «I strongly agree», «I firmly believe», «I truly believe»',
              why: 'Выражения с firmly/strongly/truly звучат естественно и академично.',
            },
            {
              wrong: 'Забыть повторить свою позицию в Conclusion или передумать в конце',
              right: 'Завершить теми же рамками («In conclusion, I firmly believe / partly agree...»)',
              why: 'Противоречие между началом и концом разрушает логику ответа.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'В Opinion Essay главное: выбрать одну из 3 степеней согласия в Intro + назвать 2 аргумента, согласовать переходы Body (First and foremost + Secondly для 100%, On the one hand + On the other hand для частичного) и подтвердить позицию в Conclusion.',
    exercises: [
      {
        id: 'm2-l4-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Prompt: Universities should spend the same amount of money on sports facilities as on libraries. To what extent do you agree or disagree?',
        prompt: 'Какой вариант Intro лучше всего отвечает на формат Opinion Essay?',
        options: [
          { id: 'a', text: 'It is often argued that universities ought to fund sports and libraries equally. I agree with this statement to some extent: while physical health matters, academic libraries deserve higher priority.' },
          { id: 'b', text: 'Nowadays universities have sports and libraries. This essay will discuss both sides of this topic.' },
          { id: 'c', text: 'I reckon sports are fun, however, libraries are also good for reading books.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант A перефразирует тему, задаёт степень согласия (to some extent) и сразу показывает 2 аргумента. Вариант B прячет мнение, C содержит разговорное I reckon и comma splice.',
      },
      {
        id: 'm2-l4-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'В Образце 2 репетитора (Полностью не согласен) внутри Body 2 написано: «Admittedly, financial limitations may prevent some individuals from making major lifestyle changes, but limited ability should not be interpreted as a lack of concern.»',
        prompt: 'Зачем в эссе «100% не согласен» вставили эту уступку с «Admittedly,»?',
        options: [
          { id: 'a', text: 'Чтобы показать объективность (признать реальное ограничение), но сразу отбить его в пользу своей позиции' },
          { id: 'b', text: 'Чтобы передумать в конце и перейти на противоположную сторону' },
          { id: 'c', text: 'Чтобы просто добавить лишние 20 слов без связи с темой' },
        ],
        correctOptionId: 'a',
        explanation:
          'Уступка «Admittedly, ... but ...» показывает, что ты видишь контраргумент и умеешь его опровергнуть: это признак уровня Band 7.5+.',
      },
      {
        id: 'm2-l4-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь каждый из 3 шагов Opinion Introduction с его примером',
        pairs: [
          { id: 'i1', left: 'Шаг 1: Перефраз утверждения', right: 'It is stated that most individuals pay too little attention to nature.' },
          { id: 'i2', left: 'Шаг 2: Степень согласия', right: 'I strongly agree with this statement.' },
          { id: 'i3', left: 'Шаг 3: Анонс 2 аргументов', right: 'I firmly believe that convenience and low personal responsibility explain this trend.' },
        ],
        explanation:
          'Чёткая 3-шаговая формула из нового PDF репетитора задаёт структуру всего эссе за 40-50 слов.',
      },
      {
        id: 'm2-l4-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 слишком разговорное слово в формулировке позиции и замени на академическое',
        segments: [
          'In',
          'conclusion,',
          'although',
          'changing',
          'habits',
          'takes',
          'effort,',
          'I',
          'reckon',
          'that',
          'personal',
          'choices',
          'matter',
          'greatly.',
        ],
        errorIndex: 8,
        correctedSegment: 'believe',
        acceptedCorrections: ['believe', 'think', 'argue', 'consider', 'maintain', 'feel'],
        explanation:
          'Слово «reckon» слишком разговорное для Task 2. В академическом стиле ставь «believe», «argue» или «consider».',
      },
      {
        id: 'm2-l4-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 ошибочное слово перед полной грамматической основой (предлог вместо союза)',
        segments: [
          'Many',
          'consumers',
          'still',
          'buy',
          'plastic',
          'bottles',
          'despite',
          'they',
          'understand',
          'the',
          'environmental',
          'damage.',
        ],
        errorIndex: 6,
        correctedSegment: 'although',
        acceptedCorrections: ['although', 'though', 'even though'],
        explanation:
          'Перед полной основой (they understand) нужен союз «although», тогда как «despite» используется только перед существительным или V-ing.',
      },
      {
        id: 'm2-l4-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную связку для Body 2 при частичном согласии (после On the one hand в Body 1)',
        sentenceWithGap:
          '___, awareness alone cannot replace consistent everyday action.',
        inputMode: 'choice',
        options: [
          'On the other hand',
          'First and foremost',
          'To address this issue',
          'In conclusion',
        ],
        acceptedAnswers: ['On the other hand'],
        explanation:
          'При частичном согласии («to some extent») пара «On the one hand, ... / On the other hand, ...» логично разводит две стороны.',
      },
      {
        id: 'm2-l4-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери верный перевод «Пользуясь общественным транспортом» (из памятки репетитора)',
        sentenceWithGap:
          '___ public transport more frequently, citizens could cut carbon emissions.',
        inputMode: 'choice',
        options: ['By using', 'Using by', 'To using', 'For use'],
        acceptedAnswers: ['By using'],
        explanation:
          'Способ действия выражается оборотом «By + V-ing»: By using, By repairing, By taking part.',
      },
      {
        id: 'm2-l4-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 4 слова прямой позиции полного согласия (Ядро-26)',
        hint: 'I s... a... t...',
        sentenceWithGap:
          '___ personal convenience prevents many individuals from acting responsibly.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: [
          'I strongly agree that',
          'I firmly believe that',
          'I truly believe that',
        ],
        explanation:
          '«I strongly agree that...» или «I firmly believe that...» дают твёрдую, естественную позицию без неловкого клише.',
      },
      {
        id: 'm2-l4-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 3 слова для старта Body 1 в Opinion Essay (Ядро-26)',
        hint: 'F... a... f...',
        sentenceWithGap:
          '___, many people prioritise comfort over environmental protection.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['First and foremost', 'First and foremost,'],
        explanation:
          '«First and foremost,» (прежде всего) уверенно открывает первый аргумент.',
      },
      {
        id: 'm2-l4-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 1 слово уступки перед признанием ограничения (Ядро-26)',
        hint: 'A... (Следует признать)',
        sentenceWithGap:
          '___, financial constraints may limit major changes, yet small daily habits still matter.',
        inputMode: 'type',
        placeholder: 'Впиши 1 слово...',
        acceptedAnswers: ['Admittedly', 'Admittedly,'],
        explanation:
          '«Admittedly,» показывает, что ты учёл встречный аргумент, прежде чем его опровергнуть.',
      },
      {
        id: 'm2-l4-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 4 слова связки второй стороны в частичном согласии (Ядро-26)',
        hint: 'O... t... o... h...',
        sentenceWithGap:
          '___, caring about nature is insufficient if it rarely shapes real purchases.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['On the other hand', 'On the other hand,'],
        explanation:
          'Парный переход к Body 2 в эссе формата «to some extent».',
      },
      {
        id: 'm2-l4-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери 3-шаговое вступление Opinion Essay про экологию',
        cue: 'Утверждается, что люди недостаточно заботятся о природе. Я твёрдо согласен, что удобство и безответственность являются главными причинами.',
        chips: [
          'It is stated that',
          'most people neglect environmental issues.',
          'I strongly agree that',
          'personal convenience and low responsibility',
          'are the main reasons.',
          'I reckon',
        ],
        acceptedSentences: [
          'It is stated that most people neglect environmental issues. I strongly agree that personal convenience and low responsibility are the main reasons.',
        ],
        explanation:
          'Короткое ёмкое вступление, которое сразу даёт перефраз, позицию и 2 аргумента.',
      },
      {
        id: 'm2-l4-e13',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери начало и итог Body 2 с «Secondly, there is no doubt that» и «Therefore,»',
        cue: 'Во-вторых, нет сомнений, что личные действия важны. Поэтому недостаток ответственности остаётся барьером.',
        chips: [
          'Secondly, there is no doubt that',
          'individual actions matter,',
          'yet many leave protection to governments.',
          'Therefore, a lack of personal responsibility',
          'remains a major obstacle.',
        ],
        acceptedSentences: [
          'Secondly, there is no doubt that individual actions matter, yet many leave protection to governments. Therefore, a lack of personal responsibility remains a major obstacle.',
        ],
        explanation:
          'Точная рамка Body 2 из нового PDF репетитора (стр. 3).',
      },
      {
        id: 'm2-l4-e14',
        type: 'matching',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Сопоставь выбранную позицию Opinion с правильным началом Conclusion',
        pairs: [
          { id: 'c1', left: '100% согласен', right: 'In conclusion, I firmly believe that convenience explains this neglect.' },
          { id: 'c2', left: '100% не согласен', right: 'In conclusion, I disagree with the claim that people ignore nature.' },
          { id: 'c3', left: 'Частично согласен (to some extent)', right: 'In conclusion, I partly agree: awareness exists, yet practical action is weak.' },
        ],
        explanation:
          'Conclusion всегда должен точно повторять ту же степень согласия, что была заявлена в Intro.',
      },
      {
        id: 'm2-l4-e15',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши 3-шаговое Opinion Intro (40+ слов) про общественный транспорт или экологию',
        taskInstruction:
          'Тема: «The best way to reduce traffic pollution is to raise fuel prices. To what extent do you agree or disagree?» Напиши: 1) перефраз, 2) степень согласия (полностью или to some extent), 3) два главных аргумента.',
        minWords: 40,
        modelAnswer:
          'It is often argued that increasing the cost of fuel is the most effective method to curb traffic-related pollution. I agree with this statement to some extent. While higher fuel taxes can encourage commuters to use public transport, I firmly believe that improving transit quality and offering affordable electric options are equally essential.',
        checklist: [
          'Есть перефраз темы без копирования слов',
          'Чётко обозначена степень согласия (полное или to some extent)',
          'Названы 2 аргумента, которые лягут в Body 1 и Body 2',
        ],
        explanation:
          'Такое вступление задаёт прямой маршрут для всего эссе.',
      },
      {
        id: 'm2-l4-e16',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши Body 2 для Opinion Essay (85+ слов) с уступкой «Admittedly,» или «On the other hand,»',
        taskInstruction:
          'Выбери вариант под свою позицию: либо 100% позиция («Secondly, there is no doubt that...» + короткая уступка «Admittedly, ... However, ...»), либо частичное согласие («On the other hand, ...»). Раскрой мысль с жизненным примером.',
        minWords: 85,
        modelAnswer:
          'Secondly, there is no doubt that individual habits play a vital role in protecting the environment, yet many citizens leave this duty entirely to governments. This is because people often assume their personal choices cannot make a meaningful difference on a global scale. For instance, some residents avoid separating household waste or reducing electricity use because they view these steps as insignificant. Admittedly, financial limitations may prevent low-income families from buying expensive eco-friendly products. However, everyday actions such as reusing shopping bags and saving water require almost no extra cost and collectively create substantial benefits.',
        checklist: [
          'Набрано 85-110 слов',
          'Выдержана связка для выбранного варианта позиции',
          'Есть реальный пример без выдуманной статистики',
          'Использован Hedging внутри объяснения (can, may, often)',
        ],
        explanation:
          'Использование «Admittedly, ... However, ...» показывает зрелую аргументацию даже при 100% согласии или несогласии.',
      },
      {
        id: 'm2-l4-e17',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Напиши Opinion Conclusion (35+ слов), сохранив позицию из темы экологии',
        taskInstruction:
          'Сделай вывод для эссе, где ты частично согласен («I partly agree»): люди искренне заботятся о природе (Body 1), но удобство часто мешает ежедневным действиям (Body 2). Уложись в 1-2 предложения без новых примеров.',
        minWords: 35,
        modelAnswer:
          'In conclusion, I partly agree with the claim that people pay too little attention to environmental issues. While many individuals genuinely care about protecting nature, everyday convenience often prevents their good intentions from turning into consistent practical action.',
        checklist: [
          'Начато с In conclusion, (или To sum up,)',
          'Отражены обе части (забота + удобство) без новых аргументов',
          'Позиция чётко сформулирована',
        ],
        explanation:
          'Короткий, плотный и логичный финал эссе.',
      },
    ],
  },
  {
    id: 'm2-l5',
    moduleId: 'module-2-task2',
    order: 5,
    stageGroup: STAGE_2_GROUP,
    title: 'Типы 2 и 3. Advantages & Disadvantages и Discussion (Both views)',
    subtitle: 'Как не перепутать плюсы-минусы одного явления с двумя спорящими лагерями',
    estimatedMinutes: 14,
    source: 'tutor_pdf',
    sourcePages: 'Памятка репетитора 1 стр. 1, 11-15; Essay Overview стр. 11',
    theory: {
      summary:
        'Студенты постоянно путают эти два типа: оба требуют двух сторон, но логика у них разная. В Adv/Disadv ты оцениваешь плюсы и минусы ОДНОГО явления, а в Discussion пересказываешь ДВЕ спорящие группы людей (чужие позиции через нейтральную атрибуцию) и добавляешь собственную оценку.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 5 из 7',
          whereInEssay: 'Адаптация 4 абзацев под Типы 2 и 3 (Adv/Disadv и Discussion)',
          prevLink: 'В Уроке 4 освоили Opinion Essay.',
          currentGoal:
            'Чётко различать Neutral Adv/Disadv, Outweigh Adv/Disadv и Discussion, использовать 5 позиций и не терять атрибуцию чужой стороны.',
          nextLink: 'В Уроке 6 разберём Cause, Problem & Solution и Double Question.',
        },
        {
          type: 'visual',
          kind: 't2_six_types_map',
          title: 'Сравнение двусторонних форматов на общей карте',
          caption:
            'Смотри на вопрос в конце задания: «outweigh?» требует выбрать победителя; «Discuss both views and give your opinion» требует сначала нейтрально объяснить обе стороны.',
        },
        {
          type: 'compare_grid',
          title: 'Три разных эссе на ОДНУ тему (удалённая работа / конкуренция)',
          pairs: [
            {
              heading: 'Neutral Adv/Disadv vs Outweigh vs Discussion',
              leftLabel: 'Adv/Disadv: Нейтральный vs Outweigh',
              leftRule:
                'На «What are the advantages and disadvantages?» мнение не навязываем. На «Do the advantages outweigh...» обязательно выбираем сторону в Intro и Conclusion.',
              leftExampleEn:
                'Outweigh Intro: While I acknowledge that remote work reduces live contact, I believe the benefits outweigh the drawbacks.',
              leftExampleRu:
                'Обязательный выбор перевеса (или любая из 5 рамок памятки).',
              rightLabel: 'Discussion: Discuss both views + opinion',
              rightRule:
                'В Body 1 нельзя писать от себя: покажи, что это аргумент сторонников («Proponents of this view argue that...»).',
              rightExampleEn:
                'Discussion Body 1: Proponents of this view argue that working in an office builds stronger team cohesion.',
              rightExampleRu:
                'Чёткая атрибуция чужой позиции отделяет её от твоего мнения в Body 2.',
              takeaway:
                'Если в Discussion Body 1 просто написать «One benefit of office work is...», проверяющий не поймёт, это твой взгляд или чужой.',
            },
          ],
        },
        {
          type: 'decision',
          title: '5 готовых стратегий позиции для Outweigh / Adv & Disadv (из памятки 1)',
          intro:
            'Выбирай ту формулу, которую проще доказать на твоих двух идеях:',
          cases: [
            {
              condition: 'Плюсы сильнее',
              choice: 'the benefits outweigh the drawbacks',
              why: 'Прямой ответ на слово outweigh (Ядро-26).',
              exampleEn: 'In my opinion, the benefits of healthy competition outweigh the drawbacks.',
              exampleRu: 'По моему мнению, преимущества здоровой конкуренции перевешивают недостатки.',
            },
            {
              condition: 'Минусы сильнее',
              choice: 'the drawbacks outweigh the benefits',
              why: 'Если аргументы вреда (стресс, выгорание) убедительнее.',
              exampleEn: 'In my view, the drawbacks of intense workplace rivalry outweigh the benefits.',
              exampleRu: 'На мой взгляд, недостатки жёсткого соперничества перевешивают плюсы.',
            },
            {
              condition: 'Условный перевес пользы',
              choice: 'beneficial provided that / as long as it remains healthy',
              why: 'Показывает точное условие успеха (Ядро-26).',
              exampleEn: 'Competition is beneficial provided that fair rules are maintained.',
              exampleRu: 'Конкуренция полезна при условии соблюдения честных правил.',
            },
            {
              condition: 'Критическая оценка перегиба',
              choice: 'excessive ... does more harm than good',
              why: 'Отделяет норму от вредной крайности.',
              exampleEn: 'Excessive competition does more harm than good in schools.',
              exampleRu: 'Чрезмерная конкуренция в школах приносит больше вреда, чем пользы.',
            },
            {
              condition: 'Компромисс и баланс',
              choice: 'a balance between X and Y is essential',
              why: 'Подходит для тем про конкуренцию и сотрудничество или работу и дом.',
              exampleEn: 'A balance between competition and cooperation is essential for lasting success.',
              exampleRu: 'Для устойчивого успеха необходим баланс между конкуренцией и сотрудничеством.',
            },
          ],
        },
        {
          type: 'table',
          title: 'Опорные фразы из Ядра-26 для Body 1 и Body 2',
          headers: ['Формат', 'Вход в Body 1', 'Переход в Body 2'],
          rows: [
            [
              'Adv / Disadv',
              'One major benefit of ... is that ...',
              'Despite these advantages, ... / A major drawback of ... is that ...',
            ],
            [
              'Discussion (Both views)',
              'Proponents of this view argue that ...',
              'On the other hand, critics / opponents believe that ... (или However, + твоя позиция)',
            ],
          ],
        },
        {
          type: 'traps',
          title: '5 ловушек в Adv/Disadv и Discussion',
          items: [
            {
              wrong: 'В Discussion Body 1 писать без атрибуции («Office work is good because...»)',
              right: 'Вводить через «Proponents of this view argue that...» или «Supporters believe that...»',
              why: 'Без атрибуции обе половины эссе сливаются в кашу без чёткой позиции автора.',
            },
            {
              wrong: 'На вопрос «Do the advantages outweigh...» ответить «There are both pros and cons»',
              right: 'Прямо сказать, что именно перевешивает (и убрать неформальное pros and cons)',
              why: 'Невыбранная сторона на вопрос outweigh снижает Task Response.',
            },
            {
              wrong: 'Смешивать плюсы и минусы вперемешку внутри одного Body 1',
              right: 'Чёткое разделение: в Body 1 только плюсы (или Взгляд А), в Body 2 только минусы (или Взгляд Б)',
              why: 'Смешение нарушает принцип «один абзац, одна центральная тема».',
            },
            {
              wrong: 'Начинать Body 2 фразой «To address this issue,» в Adv/Disadv',
              right: 'Использовать «Despite these advantages,» или «A major drawback of...»',
              why: '«To address this issue» предназначено для эссе с решениями (Cause/Problem-Solution), а не для плюсов и минусов.',
            },
            {
              wrong: 'Забыть своё мнение в Discussion, где написано «and give your own opinion»',
              right: 'Обозначить мнение в Intro, поддержать его в Body 2 и подтвердить в Conclusion',
              why: 'Если просто пересказать два лагеря без личного вывода, потеряешь балл за Task Response.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'В Adv/Disadv держи плюсы в Body 1 и минусы в Body 2 (с чётким ответом на outweigh). В Discussion в Body 1 обязательно ссылайся на сторонников (Proponents of this view argue that...), а своё мнение явно проводи через Intro, Body 2 и Conclusion.',
    exercises: [
      {
        id: 'm2-l5-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'tutor_pdf',
        contextSentence:
          'Prompt: Many employees now work remotely from home. Do the advantages of this trend outweigh the disadvantages?',
        prompt: 'Какой вариант Intro полностью соответствует формату «outweigh»?',
        options: [
          { id: 'a', text: 'While remote work can reduce spontaneous team contact, I believe that its benefits for flexibility and efficiency outweigh the drawbacks.' },
          { id: 'b', text: 'Remote work has both pros and cons. This essay will list all of them.' },
          { id: 'c', text: 'Some people argue that remote work is good, whereas others hate it. To address this issue, companies should build offices.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант A сразу отвечает на вопрос outweigh чёткой позицией. B не даёт ответа и использует разговорное pros and cons, C уводит в решения.',
      },
      {
        id: 'm2-l5-e2',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        contextSentence:
          'Prompt: Some people believe universities should teach practical job skills, while others think they should focus on academic theory. Discuss both views and give your own opinion.',
        prompt: 'Какой недостаток допущен в начале Body 1 ученика: «Practical job skills are essential because graduates find jobs faster...»?',
        options: [
          { id: 'a', text: 'Нет нейтральной атрибуции («Proponents of this view argue that...»), поэтому неясно, чья это позиция' },
          { id: 'b', text: 'Нужно было сначала предложить решения проблемы безработицы' },
          { id: 'c', text: 'Не указаны точные проценты трудоустройства выпускников' },
        ],
        correctOptionId: 'a',
        explanation:
          'В Discussion Body 1 нужно явно обозначить, что ты раскрываешь аргумент сторонников этой точки зрения.',
      },
      {
        id: 'm2-l5-e3',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Подбери точную стратегию позиции к каждой ситуации в Adv/Disadv',
        pairs: [
          { id: 'p1', left: 'Пользы заметно больше, чем вреда', right: 'the benefits outweigh the drawbacks' },
          { id: 'p2', left: 'Хорошо только при наличии разумных границ', right: 'beneficial provided that fair rules exist' },
          { id: 'p3', left: 'Перегиб приносит вред', right: 'excessive rivalry does more harm than good' },
          { id: 'p4', left: 'Нужно сочетать оба подхода', right: 'a balance between X and Y is essential' },
        ],
        explanation:
          'Эти 4 рамки позволяют гибко занять точную позицию под любую тему.',
      },
      {
        id: 'm2-l5-e4',
        type: 'error_spotter',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Найди 1 грамматическую ошибку согласования подлежащего и глагола',
        segments: [
          'In',
          'my',
          'opinion,',
          'the',
          'benefits',
          'of',
          'flexible',
          'schedules',
          'outweighs',
          'the',
          'drawbacks.',
        ],
        errorIndex: 8,
        correctedSegment: 'outweigh',
        acceptedCorrections: ['outweigh'],
        explanation:
          'Главное подлежащее «the benefits» стоит во множественном числе, поэтому глагол используется без -s: outweigh.',
      },
      {
        id: 'm2-l5-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Найди 1 грамматическую ошибку согласования в рамке Discussion',
        segments: [
          'Proponents',
          'of',
          'this',
          'view',
          'argues',
          'that',
          'theoretical',
          'knowledge',
          'builds',
          'analytical',
          'thinking.',
        ],
        errorIndex: 4,
        correctedSegment: 'argue',
        acceptedCorrections: ['argue', 'claim', 'believe', 'suggest', 'maintain', 'state', 'contend'],
        explanation:
          '«Proponents» (сторонники) стоит во множественном числе, поэтому ставим «argue» (без -s).',
      },
      {
        id: 'm2-l5-e6',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильный переход к Body 2 с недостатками после плюсов Body 1',
        sentenceWithGap:
          '___, excessive pressure at work can lead to burnout and lower trust.',
        inputMode: 'choice',
        options: [
          'Despite these advantages',
          'To address this issue',
          'Proponents of this view argue',
          'First and foremost',
        ],
        acceptedAnswers: ['Despite these advantages'],
        explanation:
          '«Despite these advantages,» плавно переносит фокус от преимуществ Body 1 к минусам Body 2.',
      },
      {
        id: 'm2-l5-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 4 слова для перефраза двух спорящих лагерей в Discussion Intro (Ядро-26)',
        hint: 'S... p... a... t...',
        sentenceWithGap:
          '___ career success depends on passion, while others believe that financial stability matters more.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['Some people argue that', 'Some people believe that'],
        explanation:
          '«Some people argue that ..., while others believe that ...» задаёт чистую структуру Discussion Intro.',
      },
      {
        id: 'm2-l5-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 4 слова нейтральной атрибуции для Body 1 в Discussion (Ядро-26)',
        hint: 'P... o... t... v...',
        sentenceWithGap:
          '___ argue that pursuing one\'s passion leads to greater daily motivation.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['Proponents of this view', 'Supporters of this view'],
        explanation:
          'Эта фраза чётко отделяет описываемый взгляд сторонников от твоей позиции.',
      },
      {
        id: 'm2-l5-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 4 слова открытия преимуществ в Adv/Disadv (Ядро-26)',
        hint: 'O... m... b... o...',
        sentenceWithGap:
          '___ remote work is that it eliminates long daily commutes.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['One major benefit of', 'One main advantage of', 'One major advantage of'],
        explanation:
          'Надёжный Topic sentence для первого Body-абзаца о плюсах.',
      },
      {
        id: 'm2-l5-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Впиши 4 слова открытия недостатков в Adv/Disadv (Ядро-26)',
        hint: 'A m... d... o...',
        sentenceWithGap:
          '___ working solely from home is the risk of social isolation.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['A major drawback of', 'A major disadvantage of'],
        explanation:
          'Точный Topic sentence для абзаца о недостатках.',
      },
      {
        id: 'm2-l5-e11',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери взвешенный Thesis для задания типа «outweigh»',
        cue: 'Хотя я признаю, что сильное давление вызывает стресс, я считаю, что плюсы перевешивают минусы.',
        chips: [
          'While I acknowledge that',
          'intense pressure can cause stress,',
          'I believe that',
          'the benefits outweigh the drawbacks.',
          'Proponents of this view',
        ],
        acceptedSentences: [
          'While I acknowledge that intense pressure can cause stress, I believe that the benefits outweigh the drawbacks.',
        ],
        explanation:
          'Универсальный каркас тезиса с уступкой для Adv/Disadv.',
      },
      {
        id: 'm2-l5-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери начало Body 1 в Discussion Essay (чужая позиция + объяснение)',
        cue: 'Сторонники этой точки зрения утверждают, что стабильная зарплата необходима. Это связано с тем, что базовые потребности требуют надёжного дохода.',
        chips: [
          'Proponents of this view argue that',
          'a stable salary is essential.',
          'This is because basic needs',
          'require a reliable income.',
          'Despite these advantages,',
        ],
        acceptedSentences: [
          'Proponents of this view argue that a stable salary is essential. This is because basic needs require a reliable income.',
        ],
        explanation:
          'Сразу видна атрибуция чужого взгляда и логичное объяснение по PEEL.',
      },
      {
        id: 'm2-l5-e13',
        type: 'matching',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Сопоставь формат вопроса с правильной концовкой (Conclusion)',
        pairs: [
          { id: 'f1', left: 'Neutral: What are the adv and disadv?', right: 'Итог обеих сторон без навязанного перевеса' },
          { id: 'f2', left: 'Evaluative: Do the adv outweigh disadv?', right: 'Итог обеих сторон + чёткий перевес одной из них' },
          { id: 'f3', left: 'Discussion: Discuss both views + opinion', right: 'Учёт обоих лагерей + подтверждение своего выбора' },
        ],
        explanation:
          'Заключение всегда точно отражает формулировку вопроса.',
      },
      {
        id: 'm2-l5-e14',
        type: 'multiple_choice',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Какая фраза лучше заменяет неформальное «Remote work has pros and cons» в Neutral Adv/Disadv?',
        options: [
          { id: 'a', text: 'Working from home offers notable advantages, yet it also presents several drawbacks.' },
          { id: 'b', text: 'I reckon remote work has good and bad stuff.' },
          { id: 'c', text: 'In my opinion, the benefits completely crush the bad sides.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант A нейтральный и академичный, без разговорных слов pros/cons и stuff.',
      },
      {
        id: 'm2-l5-e15',
        type: 'open_write',
        stage: 3,
        source: 'tutor_pdf',
        prompt: 'Сравнительное письмо на ОДНОЙ теме: Neutral Intro vs Outweigh Intro (70+ слов)',
        taskInstruction:
          'Тема: «Working remotely is becoming widespread.» Напиши 2 разных вступления по 2 предложения: 1) под вопрос «What are the advantages and disadvantages?» (нейтрально), 2) под вопрос «Do the advantages outweigh the disadvantages?» (с чёткой позицией).',
        minWords: 70,
        modelAnswer:
          '1. Neutral: It is widely believed that working from home has become increasingly common in modern companies. This trend offers clear advantages in terms of schedule flexibility, while also introducing challenges related to communication.\n\n2. Outweigh: It is widely believed that working from home has become increasingly common in modern companies. While I acknowledge that remote work can reduce informal team interaction, I believe that the benefits of flexibility and saved commuting time outweigh the drawbacks.',
        checklist: [
          'В 1-м вступлении тема подана нейтрально без навязанного перевеса',
          'Во 2-м вступлении дан прямой ответ на слово outweigh',
          'Нет разговорного «pros and cons» и списывания слов задания',
        ],
        explanation:
          'Умение мгновенно перестраивать 2-е предложение под вопрос страхует критерий Task Response.',
      },
      {
        id: 'm2-l5-e16',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Body 1 для Discussion Essay (85+ слов) с нейтральной атрибуцией',
        taskInstruction:
          'Тема: «Some argue that a career should follow personal passion, while others view it mainly as a way to earn money. Discuss both views and give your opinion.» Раскрой Взгляд 2 (заработок важен) в Body 1 через «Proponents of this view argue that...» + PEEL.',
        minWords: 85,
        modelAnswer:
          'Proponents of the view that a career is primarily a source of income argue that financial stability is essential for a secure life. This is because individuals must cover basic necessities such as housing, healthcare, and family expenses before pursuing personal hobbies. For example, young graduates who choose well-paid roles in engineering or finance can quickly become independent and support relatives if needed. Moreover, steady earnings can reduce everyday financial anxiety, allowing workers to enjoy greater peace of mind outside the office. As a result, prioritising salary is often seen as a practical and responsible choice.',
        checklist: [
          'Начато с нейтральной атрибуции (Proponents of this view argue that...)',
          'Идея доведена по PEEL (причина, жизненный пример, 2-й слой, итог)',
          'Нет выдуманной статистики',
        ],
        explanation:
          'Здесь чужая сторона показана убедительно и объективно, что открывает путь для твоего мнения в Body 2.',
      },
      {
        id: 'm2-l5-e17',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Conclusion (35+ слов) для Discussion Essay про карьеру',
        taskInstruction:
          'Подведи итог: одна сторона ценит финансовую безопасность, другая - самореализацию и интерес к делу. Зафиксируй выбор (например, баланс или перевес смысла работы) за 1-2 предложения.',
        minWords: 35,
        modelAnswer:
          'In conclusion, while earning a stable salary is vital for meeting everyday needs, I believe that choosing a career aligned with personal interest leads to greater long-term motivation and professional fulfilment, provided that basic financial security is maintained.',
        checklist: [
          'Учтены оба взгляда из Body 1 и Body 2',
          'Чётко подтверждена собственная позиция',
          'Нет новых аргументов и примеров',
        ],
        explanation:
          'Чистое завершение Discussion Essay с элегантным условием provided that.',
      },
    ],
  },
  {
    id: 'm2-l6',
    moduleId: 'module-2-task2',
    order: 6,
    stageGroup: STAGE_2_GROUP,
    title: 'Типы 4, 5 и 6. Cause & Solution, Problem & Solution и Double Question',
    subtitle: 'Единое правило «Вопрос 1 в Body 1, Вопрос 2 в Body 2» и конкретная схема решений',
    estimatedMinutes: 14,
    source: 'sorokina_course',
    sourcePages: 'Essay Templates стр. 2; Essays стр. 2-3; Памятка 1 стр. 12',
    theory: {
      summary:
        'Три остальных формата (Cause & Solution, Problem & Solution и Double Question) объединяет одно простое правило: в задании есть два вопроса, где Вопрос 1 полностью разбирается в Body 1, а Вопрос 2 в Body 2. Главное здесь не путать причины (Cause) с последствиями (Problem) и писать конкретные решения вместо пустых лозунгов.',
      blocks: [
        {
          type: 'roadmap',
          stageLabel: 'Этап 2, Урок 6 из 7',
          whereInEssay: 'Абзацы 1-4 для Типов 4, 5 и 6 (Cause, Problem, Double Q)',
          prevLink: 'В Уроках 4-5 закрыли Opinion, Adv/Disadv и Discussion.',
          currentGoal:
            'Различать причины и проблемы, строить убедительные решения по схеме Actor-Measure-Mechanism-Outcome и отвечать на оба вопроса Double Question.',
          nextLink: 'В финальном Уроке 7 сведём все 6 типов в единую матрицу и соберём целое эссе.',
        },
        {
          type: 'visual',
          kind: 't2_peel_vs_solution',
          title: 'PEEL (Body 1) + Схема решений (Body 2)',
          caption:
            'Для причин, проблем и первого вопроса работает PEEL. Для абзаца с решениями называй кто действует (Actor), какую конкретную меру вводит (Measure), как она сработает (Mechanism) и какой эффект даст (Outcome).',
        },
        {
          type: 'table',
          title: 'Единое правило: Вопрос 1 в Body 1, Вопрос 2 в Body 2',
          intro:
            'Сразу отвечай на оба вопроса кратко в Intro, затем по абзацу в Body, и оба сжимай в Conclusion.',
          headers: ['Формат', 'Body 1 (Вопрос 1)', 'Body 2 (Вопрос 2)'],
          rows: [
            [
              '4. Cause & Solution',
              'Почему это происходит? Пишем: One primary factor leading to this issue is that ... (Ядро-26)',
              'Как решить? Пишем: To address this issue, [Actor] should ... (Ядро-26)',
            ],
            [
              '5. Problem & Solution',
              'Какие последствия/вред? Пишем: One major problem associated with ... is that ... (Ядро-26)',
              'Как решить? Пишем: To address this issue, [Actor] should ... (Ядро-26)',
            ],
            [
              '6. Double / Mixed Question',
              'Прямой ответ на 1-й вопрос задания (например, Why are people self-employed?)',
              'Прямой ответ на 2-й вопрос (например, What are the disadvantages?)',
            ],
          ],
        },
        {
          type: 'compare_grid',
          title: 'Cause vs Problem и Конкретное решение vs Пустой лозунг',
          pairs: [
            {
              heading: 'Не путай причину (Why?) и проблему (Harm?)',
              leftLabel: 'Cause (почему возникло)',
              leftRule: 'Отвечает на вопрос «из-за чего началось явление?».',
              leftExampleEn:
                'One primary factor leading to plastic waste is that disposable packaging is cheap and convenient for producers.',
              leftExampleRu: 'Главная причина пластикового мусора: дешевизна и удобство упаковки.',
              rightLabel: 'Problem (к чему плохому ведёт)',
              rightRule: 'Отвечает на вопрос «какой вред это создаёт людям или природе?».',
              rightExampleEn:
                'One major problem associated with excessive smartphone use is a decline in teenagers\' sleep quality.',
              rightExampleRu: 'Серьёзная проблема из-за смартфонов: ухудшение сна у подростков.',
              takeaway:
                'Если в вопросе спрашивают «What problems does this cause?», нельзя весь Body 1 рассказывать, почему люди покупают смартфоны.',
            },
            {
              heading: 'Сильное решение (4 звена) vs Лозунг Band 5',
              leftLabel: 'Пустой лозунг (Band 5)',
              leftRule: 'Нет ни конкретного шага, ни объяснения, как это сработает.',
              leftExampleEn:
                'People should be more aware of pollution and stop wasting plastic.',
              leftExampleRu: 'Люди должны лучше осознавать загрязнение и прекратить тратить пластик.',
              rightLabel: 'Solution Frame: Actor + Measure + Mechanism + Outcome',
              rightRule: 'Чёткий исполнитель, реальная мера, механизм и ожидаемый результат.',
              rightExampleEn:
                'To address this issue, governments should tax single-use packaging and fund recycling centres, thereby encouraging companies to adopt reusable materials.',
              rightExampleRu:
                'Правительствам стоит обложить налогом одноразовую упаковку и профинансировать переработку, тем самым побуждая компании менять материалы.',
              takeaway:
                'Используй конструкцию «, thereby + V-ing» (тем самым делая что-то), чтобы показать механизм работы меры.',
            },
          ],
        },
        {
          type: 'annotated_example',
          title: 'Разбор Cause & Solution без ошибок шаблонов курса (пластиковые отходы)',
          intro: 'Здесь убраны выдуманные цифры UNEP из курса Сорокиной и ошибочное «On the other hand» перед решением.',
          segments: [
            {
              en: 'One primary factor leading to environmental damage is the widespread use of single-use plastic packaging. This is because plastic is lightweight and inexpensive, which encourages manufacturers to rely on it instead of sustainable alternatives. As a result, huge volumes of waste accumulate in landfills.',
              tag: 'Body 1: Причина (PEEL)',
              note: 'Точный старт из Ядра-26 + причина + «, which» + итог без фейковых 20 млн тонн.',
              color: 'blue',
            },
            {
              en: 'To address this issue, authorities should introduce financial incentives for businesses that switch to biodegradable or refillable containers. For example, supermarkets can charge a small fee for disposable bags, thereby motivating shoppers to bring reusable ones. Consequently, non-recyclable waste would decline steadily.',
              tag: 'Body 2: Решение (Actor + Measure + Mechanism + Outcome)',
              note: 'Старт с «To address this issue,» (без On the contrary), конкретные меры и «, thereby + V-ing».',
              color: 'emerald',
            },
          ],
          fullRu:
            'Все элементы логично вытекают один из другого и не содержат ни одной выдуманной ссылки на исследования.',
        },
        {
          type: 'traps',
          title: '5 ловушек в проблемных и двойных эссе',
          items: [
            {
              wrong: 'Ставить «On the contrary,» или «On the other hand,» перед абзацем решений',
              right: 'Всегда начинать решения с «To address this issue,» или «To tackle this problem,»',
              why: 'Решения не спорят с причинами, а отвечают на них.',
            },
            {
              wrong: 'На вопрос «What are the problems?» писать о причинах появления явления',
              right: 'Чётко различать Cause (One primary factor leading to...) и Problem (One major problem associated with...)',
              why: 'Ответ не на тот вопрос обрушивает оценку Task Response.',
            },
            {
              wrong: 'В Double Question раскрыть Вопрос 1 в обоих Body и забыть Вопрос 2',
              right: 'Отдавать Body 1 строго под Вопрос 1, а Body 2 строго под Вопрос 2',
              why: 'Оба вопроса равноправны; пропуск второго ограничивает балл на уровне Band 5.',
            },
            {
              wrong: 'Писать в решениях «Companies should be forced...» без объяснения как',
              right: 'Добавить механизм (For example, ... / , thereby + V-ing) и результат',
              why: 'Нераскрытое решение выглядит как лозунг.',
            },
            {
              wrong: 'Ссылаться на выдуманные отчёты («According to Forbes 2022...»)',
              right: 'Использовать реалистичные примеры мер (залог за бутылки, плата за пакеты)',
              why: 'Фейковая статистика запрещена правилами памятки репетитора.',
            },
          ],
        },
      ],
    },
    keyTakeaway:
      'В Cause, Problem и Double Question держи правило «Вопрос 1 в Body 1, Вопрос 2 в Body 2». Не путай причину с проблемой, а в решениях всегда давай связку Actor + Measure + Mechanism + Outcome начиная с «To address this issue,».',
    exercises: [
      {
        id: 'm2-l6-e1',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        contextSentence:
          'Prompt: Smartphones have caused several problems in schools. What are these problems, and what solutions can you suggest?',
        prompt: 'Какой тезис для Body 1 подходит именно под слово PROBLEMS (а не Causes)?',
        options: [
          { id: 'a', text: 'One major problem associated with constant smartphone use is reduced student concentration during lessons.' },
          { id: 'b', text: 'One primary factor leading to smartphone ownership is that parents buy phones for safety.' },
          { id: 'c', text: 'To address this issue, schools should ban phones in classrooms.' },
        ],
        correctOptionId: 'a',
        explanation:
          'Вариант B объясняет причину покупки телефонов (Cause), вариант C сразу перепрыгивает к решению, и только вариант A называет саму проблему в школе.',
      },
      {
        id: 'm2-l6-e2',
        type: 'matching',
        stage: 1,
        source: 'tutor_pdf',
        prompt: 'Сопоставь 4 элемента сильного абзаца решений (Solution Frame) с их фразами',
        pairs: [
          { id: 'm1', left: '1. Actor (Кто действует)', right: 'Governments and municipal authorities' },
          { id: 'm2', left: '2. Measure (Конкретная мера)', right: 'should expand dedicated bike lanes and affordable buses' },
          { id: 'm3', left: '3. Mechanism (Как сработает)', right: 'thereby making public transit faster than private cars' },
          { id: 'm4', left: '4. Outcome (Результат)', right: 'which can significantly ease rush-hour traffic congestion' },
        ],
        explanation:
          'Эта 4-шаговая схема превращает любую общую идею в конкретное и убедительное решение.',
      },
      {
        id: 'm2-l6-e3',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Какое предложение решений выглядит как пустой лозунг уровня Band 5?',
        options: [
          { id: 'a', text: 'Everyone should simply love nature and stop creating any garbage immediately.' },
          { id: 'b', text: 'Municipalities can place convenient recycling bins near apartment blocks, thereby encouraging residents to sort waste.' },
          { id: 'c', text: 'Schools may teach practical environmental habits through weekly recycling projects.' },
        ],
        correctOptionId: 'a',
        explanation:
          '«Everyone should simply love nature» нереалистично и не содержит конкретного механизма.',
      },
      {
        id: 'm2-l6-e4',
        type: 'multiple_choice',
        stage: 1,
        source: 'sorokina_course',
        contextSentence:
          'Prompt: Nowadays many people choose to be self-employed rather than work for a company. Why might this be the case? What could be the disadvantages?',
        prompt: 'Ученик посвятил Body 1 свободе графика фрилансеров, а Body 2 налоговым льготам для самозанятых. Что он потерял?',
        options: [
          { id: 'a', text: 'Он забыл ответить на 2-й вопрос (disadvantages / минусы работы на себя)' },
          { id: 'b', text: 'Он не использовал фразу «Proponents of this view argue that»' },
          { id: 'c', text: 'Он не придумал исследование Forbes про фриланс' },
        ],
        correctOptionId: 'a',
        explanation:
          'В Double Question каждый вопрос требует отдельного Body. Здесь Body 2 должен разбирать минусы (например, нестабильный доход или изоляцию).',
      },
      {
        id: 'm2-l6-e5',
        type: 'error_spotter',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Найди 1 грамматическую ошибку в форме глагола после «To» в начале решения',
        segments: [
          'To',
          'addressing',
          'this',
          'issue,',
          'local',
          'councils',
          'should',
          'invest',
          'in',
          'safer',
          'cycling',
          'paths.',
        ],
        errorIndex: 1,
        correctedSegment: 'address',
        acceptedCorrections: ['address', 'tackle', 'solve'],
        explanation:
          'В целевом обороте «Чтобы решить...» после частицы To стоит начальная форма глагола (инфинитив): To address this issue.',
      },
      {
        id: 'm2-l6-e6',
        type: 'error_spotter',
        stage: 1,
        source: 'sorokina_course',
        prompt: 'Найди 1 слово с неверной формой причастия в открытии причины',
        segments: [
          'One',
          'primary',
          'factor',
          'lead',
          'to',
          'urban',
          'congestion',
          'is',
          'inadequate',
          'public',
          'transport.',
        ],
        errorIndex: 3,
        correctedSegment: 'leading',
        acceptedCorrections: ['leading', 'contributing'],
        explanation:
          '«Фактор, ведущий к чему-то» требует причастия с -ing: One primary factor leading to...',
      },
      {
        id: 'm2-l6-e7',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Выбери единственно логичный переход от причин проблемы к решениям в Body 2',
        sentenceWithGap:
          '___, authorities should subsidise reusable packaging for small shops.',
        inputMode: 'choice',
        options: [
          'To address this issue',
          'On the contrary',
          'On the other hand',
          'Despite these advantages',
        ],
        acceptedAnswers: ['To address this issue'],
        explanation:
          'После причин или проблем решения вводятся через «To address this issue,», а не через «On the contrary» или «On the other hand».',
      },
      {
        id: 'm2-l6-e8',
        type: 'gap_fill',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Выбери правильную форму глагола после «, thereby» (механизм решения)',
        sentenceWithGap:
          'Supermarkets can charge a small fee for plastic bags, thereby ___ shoppers to bring reusable ones.',
        inputMode: 'choice',
        options: ['encouraging', 'encourage', 'to encourage', 'encouraged'],
        acceptedAnswers: ['encouraging'],
        explanation:
          'Конструкция «, thereby + V-ing» показывает, как мера приводит к результату.',
      },
      {
        id: 'm2-l6-e9',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 3 слова для старта Body 1 в Cause & Solution (Ядро-26)',
        hint: 'f... l... t...',
        sentenceWithGap:
          'One primary ___ this problem is the low cost of disposable plastic.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['factor leading to', 'cause leading to'],
        explanation:
          'Точный Topic sentence для абзаца о причинах.',
      },
      {
        id: 'm2-l6-e10',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 3 слова для старта Body 1 в Problem & Solution (Ядро-26)',
        hint: 'p... a... w...',
        sentenceWithGap:
          'One major ___ heavy traffic is increased air pollution in city centres.',
        inputMode: 'type',
        placeholder: 'Впиши 3 слова...',
        acceptedAnswers: ['problem associated with', 'issue associated with'],
        explanation:
          'Открывает абзац последствий и проблем в формате Problem & Solution.',
      },
      {
        id: 'm2-l6-e11',
        type: 'gap_fill',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Впиши 4 слова старта абзаца решений (Ядро-26)',
        hint: 'T... a... t... i...',
        sentenceWithGap:
          '___, employers could introduce notification-free hours after 19:00.',
        inputMode: 'type',
        placeholder: 'Впиши 4 слова...',
        acceptedAnswers: ['To address this issue', 'To address this issue,'],
        explanation:
          'Надёжный универсальный мостик к Body 2 в обоих проблемных типах эссе.',
      },
      {
        id: 'm2-l6-e12',
        type: 'chip_builder',
        stage: 2,
        source: 'tutor_pdf',
        prompt: 'Собери 4 звена Solution Frame (Actor, Measure, Mechanism, Outcome)',
        cue: 'Чтобы решить эту проблему, компании должны ввести гибкие смены, тем самым снижая стресс.',
        chips: [
          'To address this issue,',
          'companies should introduce',
          'flexible working hours,',
          'thereby reducing',
          'chronic employee stress.',
          'on the contrary,',
        ],
        acceptedSentences: [
          'To address this issue, companies should introduce flexible working hours, thereby reducing chronic employee stress.',
        ],
        explanation:
          'Одно плотное предложение уже включает исполнителя, меру, механизм и результат.',
      },
      {
        id: 'm2-l6-e13',
        type: 'chip_builder',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Собери Double Question Intro, отвечающее сразу на ОБА вопроса (причина + минус фриланса)',
        cue: 'Многие выбирают работу на себя ради гибкости, хотя она может вызывать финансовую нестабильность.',
        chips: [
          'Many individuals choose self-employment',
          'mainly for greater schedule flexibility,',
          'although it can also lead to',
          'income instability and isolation.',
          'this essay will discuss',
        ],
        acceptedSentences: [
          'Many individuals choose self-employment mainly for greater schedule flexibility, although it can also lead to income instability and isolation.',
        ],
        explanation:
          'Сразу во вступлении даны контуры обоих будущих абзацев.',
      },
      {
        id: 'm2-l6-e14',
        type: 'matching',
        stage: 2,
        source: 'sorokina_course',
        prompt: 'Подбери к каждой проблеме реалистичного исполнителя (Actor) и меру (Measure)',
        pairs: [
          { id: 's1', left: 'Перегрузка автомобилями в городе', right: 'Municipalities: expand bus lanes and park-and-ride zones' },
          { id: 's2', left: 'Отвлекающие смартфоны на уроках', right: 'Schools: establish phone-free classroom rules' },
          { id: 's3', left: 'Избыточная пластиковая упаковка', right: 'Governments: offer tax breaks for recyclable materials' },
        ],
        explanation:
          'Чем конкретнее пара Actor + Measure, тем выше убедительность эссе.',
      },
      {
        id: 'm2-l6-e15',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Intro (40+ слов) для Double Question про самозанятость',
        taskInstruction:
          'Тема: «Nowadays many people choose to be self-employed rather than work for a company. Why might this be the case? What could be the disadvantages?» Перефразируй тему и коротко ответь на ОБА вопроса.',
        minWords: 40,
        modelAnswer:
          'In recent years, an increasing number of professionals have opted to work independently instead of joining traditional corporations. This shift is largely driven by a desire for flexible schedules and autonomy, although self-employment can also bring irregular income and social isolation.',
        checklist: [
          'Тема перефразирована своими словами',
          'Во 2-м предложении дан ответ на «Why?» (причина)',
          'Во 2-м предложении дан ответ на «Disadvantages?» (минус)',
        ],
        explanation:
          'Такое вступление сразу закрывает оба вопроса задания.',
      },
      {
        id: 'm2-l6-e16',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Body 2 решений (90+ слов) по схеме Actor-Measure-Mechanism-Outcome',
        taskInstruction:
          'Проблема: рост пластикового мусора от упаковки товаров. Начни с «To address this issue,». Назови 2 реальные меры (государства и производителей/магазинов), покажи механизм (For example / thereby) и итог.',
        minWords: 90,
        modelAnswer:
          'To address this issue, both governments and major manufacturers need to take practical steps. First, authorities should introduce financial incentives for businesses that replace single-use plastics with recyclable or biodegradable materials, thereby lowering the cost gap for eco-friendly packaging. For example, large beverage producers could shift toward refillable glass bottles or recycled containers across their main product lines. Moreover, supermarkets may encourage everyday shoppers to change habits by charging a modest fee for disposable plastic bags at checkouts. As a result, overall plastic waste entering landfills and oceans would decline steadily over time.',
        checklist: [
          'Абзац начинается с To address this issue, (без On the contrary)',
          'Названы конкретные исполнители (Actor) и реальные меры (Measure)',
          'Показаны механизм действия и результат (90+ слов)',
          'Нет выдуманной статистики',
        ],
        explanation:
          'Чистый, конкретный абзац решений без пустых призывов.',
      },
      {
        id: 'm2-l6-e17',
        type: 'open_write',
        stage: 3,
        source: 'sorokina_course',
        prompt: 'Напиши Conclusion (35+ слов) для Cause & Solution эссе',
        taskInstruction:
          'Подытожь причину (дешёвая одноразовая упаковка) и решение (стимулы государства + переход компаний на переработку) за 1-2 предложения.',
        minWords: 35,
        modelAnswer:
          'In conclusion, environmental damage from plastic waste stems primarily from heavy reliance on cheap single-use packaging. To tackle this challenge effectively, governments must combine clear regulations with incentives that encourage companies to adopt reusable and recyclable alternatives.',
        checklist: [
          'Начато с In conclusion,',
          'Связаны воедино и причина (Body 1), и решение (Body 2)',
          'Нет новых аргументов и примеров',
        ],
        explanation:
          'Логичное завершение эссе проблемно-решенческого типа.',
      },
    ],
  },
];
