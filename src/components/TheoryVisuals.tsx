import type { TheoryVisualKind } from '../types/curriculum';

export function TheoryVisual({ kind }: { kind: TheoryVisualKind }) {
  switch (kind) {
    case 'essay_skeleton':
      return <EssaySkeletonVisual />;
    case 'tense_decision':
      return <TenseDecisionVisual />;
    case 'intro_formula':
      return <IntroFormulaVisual />;
    case 'overview_filter':
      return <OverviewFilterVisual />;
    case 'figure_anatomy':
      return <FigureAnatomyVisual />;
    case 'shares_pie_scale':
      return <SharesPieScaleVisual />;
    case 'static_ranking':
      return <StaticRankingVisual />;
    case 'trend_curve':
      return <TrendCurveVisual />;
    case 'preposition_scale':
      return <PrepositionScaleVisual />;
    case 'intensity_scale':
      return <IntensityScaleVisual />;
    case 'timeline_map':
      return <TimelineMapVisual />;
    case 'comparison_bridge':
      return <ComparisonBridgeVisual />;
    case 'checklist_pillars':
      return <ChecklistPillarsVisual />;
    case 't2_essay_skeleton':
      return <T2EssaySkeletonVisual />;
    case 't2_six_types_map':
      return <T2SixTypesMapVisual />;
    case 't2_intro_formula':
      return <T2IntroFormulaVisual />;
    case 't2_peel_vs_solution':
      return <T2PeelVsSolutionVisual />;
    case 't2_linkers_bridge':
      return <T2LinkersBridgeVisual />;
    case 't2_hedging_scale':
      return <T2HedgingScaleVisual />;
    case 't2_checklist_pillars':
      return <T2ChecklistPillarsVisual />;
  }
}

function EssaySkeletonVisual() {
  const parts = [
    {
      num: '1',
      name: 'Introduction',
      words: '25-35 слов',
      width: 'w-[20%]',
      color: 'bg-blue-600',
      bg: 'bg-blue-50 border-blue-200 text-blue-950',
      desc: 'Перефраз задания своими словами: что, где и за какие годы показано. Без цифр из графика.',
    },
    {
      num: '2',
      name: 'Overview',
      words: '35-45 слов',
      width: 'w-[24%]',
      color: 'bg-indigo-600',
      bg: 'bg-indigo-50 border-indigo-200 text-indigo-950',
      desc: 'Главный вывод с высоты птичьего полёта: 2-3 самые заметные особенности. Тоже без точных цифр.',
    },
    {
      num: '3',
      name: 'Body Paragraph 1',
      words: '55-65 слов',
      width: 'w-[28%]',
      color: 'bg-emerald-600',
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      desc: 'Первая логическая группа данных: точные цифры, даты, тренды и сравнения между собой.',
    },
    {
      num: '4',
      name: 'Body Paragraph 2',
      words: '55-65 слов',
      width: 'w-[28%]',
      color: 'bg-amber-500',
      bg: 'bg-amber-50 border-amber-200 text-amber-950',
      desc: 'Вторая логическая группа: оставшиеся категории, контрасты и финальные точки.',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex h-3 rounded-full overflow-hidden gap-0.5 bg-slate-100">
        {parts.map((p) => (
          <div key={p.num} className={`${p.width} ${p.color}`} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {parts.map((p) => (
          <div
            key={p.num}
            className={`rounded-xl border p-3 space-y-1 ${p.bg}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-xs">
                {p.num}. {p.name}
              </span>
              <span className="text-[11px] font-semibold opacity-80">
                {p.words}
              </span>
            </div>
            <p className="text-xs leading-snug opacity-90">{p.desc}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-900 font-medium">
        Итого: 170-200 слов за 20 минут. Отдельного абзаца Conclusion (вывода с личным мнением) в Task 1 нет.
      </div>
    </div>
  );
}

function TenseDecisionVisual() {
  const rows = [
    {
      badge: 'Нет лет',
      tense: 'Present Simple',
      example: 'Coffee accounts for 40% of sales.',
      color: 'bg-blue-50 border-blue-200 text-blue-950',
      pill: 'bg-blue-600 text-white',
    },
    {
      badge: 'Прошлые годы (1990-2015)',
      tense: 'Past Simple (+ Past Perfect с by)',
      example: 'Sales rose sharply, and by 2015 had reached 80%.',
      color: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      pill: 'bg-emerald-600 text-white',
    },
    {
      badge: 'Будущие годы (2030-2050)',
      tense: 'is projected to / is expected to / will have',
      example: 'The figure is projected to reach 75% by 2040.',
      color: 'bg-indigo-50 border-indigo-200 text-indigo-950',
      pill: 'bg-indigo-600 text-white',
    },
    {
      badge: 'Прошлое + будущее (2000-2040)',
      tense: 'Past Simple для прошлого + прогнозы для будущего',
      example: 'Usage grew until 2020 and is forecast to climb further.',
      color: 'bg-amber-50 border-amber-200 text-amber-950',
      pill: 'bg-amber-600 text-white',
    },
  ];

  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div
          key={r.badge}
          className={`rounded-xl border p-3 flex flex-col sm:flex-row sm:items-center gap-2 ${r.color}`}
        >
          <span
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg self-start shrink-0 ${r.pill}`}
          >
            {r.badge}
          </span>
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="text-xs font-bold">{r.tense}</div>
            <div className="text-xs opacity-90">{r.example}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function IntroFormulaVisual() {
  const slots = [
    {
      label: '1. Тип графика',
      en: 'The line graph',
      ru: 'Линейный график',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
    },
    {
      label: '2. Глагол',
      en: 'illustrates',
      ru: 'показывает',
      cls: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    },
    {
      label: '3. Что измерено',
      en: 'the proportion of city residents',
      ru: 'долю горожан',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    },
    {
      label: '4. Где',
      en: 'in four Asian countries',
      ru: 'в четырёх странах Азии',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
    },
    {
      label: '5. Когда',
      en: 'between 1970 and 2020.',
      ru: 'между 1970 и 2020 годами.',
      cls: 'bg-rose-50 border-rose-200 text-rose-950',
    },
  ];

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
        {slots.map((s) => (
          <div
            key={s.label}
            className={`rounded-xl border p-2.5 space-y-1 ${s.cls}`}
          >
            <div className="text-[11px] font-bold opacity-75">{s.label}</div>
            <div className="text-xs font-bold leading-snug">{s.en}</div>
            <div className="text-[11px] opacity-85 leading-snug">{s.ru}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-800">
        Дополнительное 2-е предложение (по желанию): <span className="font-semibold">The data is presented in percentages.</span> (Единицы измерения, если они не очевидны из 1-го предложения.)
      </div>
    </div>
  );
}

function OverviewFilterVisual() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-emerald-900">
          Идёт в Overview (вид сверху)
        </div>
        <ul className="space-y-1.5 text-xs text-emerald-950">
          <li>1. Общий вектор: кто вырос, кто упал, кто остался стабильным</li>
          <li>2. Безусловный лидер и аутсайдер периода</li>
          <li>3. Смена лидера или резкое исключение из правила</li>
          <li>4. Всегда вводная фраза: Overall, / In general,</li>
        </ul>
      </div>
      <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-rose-900">
          Оставляем для Body (убираем из Overview)
        </div>
        <ul className="space-y-1.5 text-xs text-rose-950">
          <li>1. Точные числа, проценты, миллионы и доллары</li>
          <li>2. Мелкие промежуточные годы и колебания</li>
          <li>3. Пересказ каждой линии по очереди</li>
          <li>4. Причины и догадки (почему так случилось)</li>
        </ul>
      </div>
    </div>
  );
}

function FigureAnatomyVisual() {
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 space-y-1.5">
          <div className="text-xs font-bold text-rose-900">
            Сам объект (не умеет расти на графике)
          </div>
          <div className="text-xs text-rose-950 font-semibold">
            Ozon / cinema / milk / students
          </div>
          <p className="text-xs text-rose-900/90 leading-snug">
            Нельзя сказать «Ozon increased to 40%» или «Milk decreased by 10%». Компания и молоко сами по себе не становятся процентами.
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-1.5">
          <div className="text-xs font-bold text-emerald-900">
            Число на табло (вот оно и меняется)
          </div>
          <div className="text-xs text-emerald-950 font-semibold">
            the figure for Ozon / the share of Ozon / milk consumption
          </div>
          <p className="text-xs text-emerald-900/90 leading-snug">
            Всегда ставь «оболочку» показателя перед названием категории: figure for, proportion of, number of, amount of, rate of.
          </p>
        </div>
      </div>
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-xs text-blue-950">
        <span className="font-bold">Правило артикля и предлога:</span> всегда <span className="font-semibold">the figure for + категория</span> (единственное число, если речь об одном значении) или <span className="font-semibold">the figures for + несколько категорий</span>.
      </div>
    </div>
  );
}

function SharesPieScaleVisual() {
  const bands = [
    { pct: '2-4%', w: '8%', en: 'a tiny fraction / an insignificant minority', ru: 'крошечная доля', cls: 'bg-slate-400' },
    { pct: '10%', w: '14%', en: 'one in ten / a tenth', ru: 'каждый десятый', cls: 'bg-sky-500' },
    { pct: '20%', w: '22%', en: 'a fifth / one in five', ru: 'пятая часть', cls: 'bg-blue-500' },
    { pct: '25%', w: '27%', en: 'a quarter (24% = just under a quarter)', ru: 'четверть', cls: 'bg-indigo-500' },
    { pct: '33%', w: '35%', en: 'a third (35% = just over a third)', ru: 'треть', cls: 'bg-violet-500' },
    { pct: '50%', w: '50%', en: 'half (48% = just under half)', ru: 'половина', cls: 'bg-emerald-500' },
    { pct: '66-75%', w: '72%', en: 'two-thirds / three-quarters', ru: 'две трети / три четверти', cls: 'bg-amber-500' },
    { pct: '85-95%', w: '90%', en: 'the vast majority / the overwhelming majority', ru: 'подавляющее большинство', cls: 'bg-rose-500' },
  ];

  return (
    <div className="space-y-2">
      {bands.map((b) => (
        <div key={b.pct} className="space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-1 text-xs">
            <span className="font-bold text-slate-900">{b.pct}: {b.en}</span>
            <span className="text-slate-600">{b.ru}</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${b.cls}`} style={{ width: b.w }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function StaticRankingVisual() {
  const steps = [
    { rank: '1 место', val: '52%', w: '95%', label: 'by far the highest / ranked first / topped the list', cls: 'bg-blue-600' },
    { rank: '2 место', val: '31%', w: '62%', label: 'followed closely by / the second largest', cls: 'bg-indigo-500' },
    { rank: '3-4 места', val: '20% и 20%', w: '42%', label: 'equal proportions / tied at 20% / joint third', cls: 'bg-emerald-500' },
    { rank: 'Последнее', val: '6%', w: '16%', label: 'by far the lowest / lagged behind at just 6%', cls: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-2.5">
      {steps.map((s) => (
        <div key={s.rank} className="bg-white rounded-xl border border-slate-200 p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">{s.rank}</span>
            <span className="font-bold text-slate-700 tabular-nums">{s.val}</span>
          </div>
          <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${s.cls}`} style={{ width: s.w }} />
          </div>
          <div className="text-xs text-slate-700 font-medium">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function TrendCurveVisual() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3">
      <svg
        viewBox="0 0 560 215"
        className="w-full h-auto"
        role="img"
        aria-label="Кривая трендов с подписями ключевых точек"
      >
        {/* Grid lines */}
        <line x1="35" y1="35" x2="540" y2="35" className="stroke-slate-200" strokeDasharray="4 4" />
        <line x1="35" y1="85" x2="540" y2="85" className="stroke-slate-200" strokeDasharray="4 4" />
        <line x1="35" y1="135" x2="540" y2="135" className="stroke-slate-200" strokeDasharray="4 4" />
        <line x1="35" y1="180" x2="540" y2="180" className="stroke-slate-400" strokeWidth="1.5" />

        {/* Curve */}
        <path
          d="M 45 155 L 115 110 L 180 42 L 245 42 L 295 152 L 335 128 L 370 155 L 410 120 L 465 92 L 525 78"
          fill="none"
          className="stroke-blue-600"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Points */}
        <circle cx="45" cy="155" r="5" className="fill-blue-600" />
        <circle cx="180" cy="42" r="6" className="fill-emerald-600" />
        <circle cx="245" cy="42" r="5" className="fill-indigo-600" />
        <circle cx="295" cy="152" r="6" className="fill-rose-600" />
        <circle cx="370" cy="155" r="5" className="fill-amber-600" />
        <circle cx="525" cy="78" r="5" className="fill-sky-600" />

        {/* Labels */}
        <text x="45" y="173" fontSize="11" fontWeight="700" className="fill-slate-800">start at</text>
        <text x="82" y="96" fontSize="11" fontWeight="700" className="fill-emerald-600">surge / soar</text>
        <text x="152" y="25" fontSize="11" fontWeight="700" className="fill-emerald-600">peak at</text>
        <text x="215" y="64" fontSize="11" fontWeight="700" className="fill-indigo-600">plateau /</text>
        <text x="215" y="77" fontSize="11" fontWeight="600" className="fill-indigo-600">level off</text>
        <text x="275" y="102" fontSize="11" fontWeight="700" className="fill-rose-600">plunge /</text>
        <text x="275" y="115" fontSize="11" fontWeight="600" className="fill-rose-600">plummet</text>
        <text x="276" y="173" fontSize="11" fontWeight="700" className="fill-rose-600">hit a low</text>
        <text x="342" y="173" fontSize="11" fontWeight="700" className="fill-amber-600">fluctuate</text>
        <text x="442" y="70" fontSize="11" fontWeight="700" className="fill-sky-600">recover /</text>
        <text x="442" y="83" fontSize="11" fontWeight="600" className="fill-sky-600">climb steadily</text>
      </svg>
    </div>
  );
}

function PrepositionScaleVisual() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-3">
      <div className="relative pt-2 pb-1">
        <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
          <span>20% (было)</span>
          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
            разница: by 30% / a rise of 30%
          </span>
          <span>50% (стало)</span>
        </div>
        <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex">
          <div className="w-[40%] bg-slate-400" />
          <div className="w-[60%] bg-emerald-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-blue-50 border border-blue-200 p-2.5">
          <div className="font-bold text-blue-900">from 20% to 50%</div>
          <div className="text-blue-950/90">Показывает старт и финиш: выросло с 20% до 50%.</div>
        </div>
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
          <div className="font-bold text-emerald-900">rose by 30% (глагол + by)</div>
          <div className="text-emerald-950/90">Показывает именно шаг изменения: выросло на 30%.</div>
        </div>
        <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-2.5">
          <div className="font-bold text-indigo-900">a rise of 30% (сущ. + of)</div>
          <div className="text-indigo-950/90">То же значение разницы, но после существительного (rise, drop, increase).</div>
        </div>
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-2.5">
          <div className="font-bold text-amber-900">stood at / peaked at 50%</div>
          <div className="text-amber-950/90">Фиксирует конкретную точку без движения (на уровне 50%).</div>
        </div>
      </div>
    </div>
  );
}

function IntensityScaleVisual() {
  const levels = [
    {
      level: 'Едва заметно',
      adjAdv: 'marginal / marginally, slight / slightly, minimal / minimally',
      cls: 'bg-sky-50 border-sky-200 text-sky-950',
      bar: 'w-[22%] bg-sky-500',
    },
    {
      level: 'Спокойно и ровно',
      adjAdv: 'gradual / gradually, steady / steadily, moderate / moderately, modest / modestly',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      bar: 'w-[55%] bg-emerald-500',
    },
    {
      level: 'Заметно и сильно',
      adjAdv: 'significant / significantly, considerable / considerably, marked / markedly',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
      bar: 'w-[78%] bg-amber-500',
    },
    {
      level: 'Очень резко',
      adjAdv: 'sharp / sharply, rapid / rapidly, dramatic / dramatically, steep / steeply',
      cls: 'bg-rose-50 border-rose-200 text-rose-950',
      bar: 'w-[100%] bg-rose-500',
    },
  ];

  return (
    <div className="space-y-2">
      {levels.map((l) => (
        <div key={l.level} className={`rounded-xl border p-2.5 space-y-1.5 ${l.cls}`}>
          <div className="text-xs font-bold">{l.level}</div>
          <div className="h-1.5 bg-white/80 dark:bg-black/30 rounded-full overflow-hidden">
            <div className={`h-full rounded-full ${l.bar}`} />
          </div>
          <div className="text-xs leading-snug">{l.adjAdv}</div>
        </div>
      ))}
    </div>
  );
}

function TimelineMapVisual() {
  const points = [
    {
      tag: 'Старт (2000)',
      phrases: 'In 2000 / At the beginning of the period / Initially',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
    },
    {
      tag: 'Отрезок (2000-2005)',
      phrases: 'From 2000 to 2005 / Between 2000 and 2005 / Over the first five years',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    },
    {
      tag: 'К рубежу (к 2010)',
      phrases: 'By 2010 (+ Past Perfect: had reached) / Five years later',
      cls: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    },
    {
      tag: 'Остаток и финиш (2010-2020)',
      phrases: 'Thereafter / For the rest of the period / Throughout the decade / By the end of the period',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
    },
  ];

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {points.map((p) => (
          <div key={p.tag} className={`rounded-xl border p-3 space-y-1 ${p.cls}`}>
            <div className="text-xs font-bold">{p.tag}</div>
            <div className="text-xs leading-snug">{p.phrases}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ComparisonBridgeVisual() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5 space-y-1.5">
        <div className="text-xs font-bold text-blue-900">
          Внутри ОДНОГО предложения (союзы)
        </div>
        <div className="text-xs font-semibold text-blue-950">
          while / whereas / although / compared to
        </div>
        <p className="text-xs text-blue-900/90 leading-snug">
          Asia grew to 45%, <span className="font-bold">whereas</span> Europe declined to 28%.
        </p>
        <p className="text-[11px] text-blue-800">
          Нужны две части внутри одного предложения, разделённые запятой.
        </p>
      </div>
      <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3.5 space-y-1.5">
        <div className="text-xs font-bold text-indigo-900">
          Между ДВУМЯ предложениями (вводные связки)
        </div>
        <div className="text-xs font-semibold text-indigo-950">
          However, / In contrast, / By contrast, / On the other hand,
        </div>
        <p className="text-xs text-indigo-900/90 leading-snug">
          Asia grew to 45%. <span className="font-bold">In contrast,</span> Europe declined to 28%.
        </p>
        <p className="text-[11px] text-indigo-800">
          Ставь точку (или точку с запятой) перед связкой и запятую сразу после неё.
        </p>
      </div>
    </div>
  );
}

function ChecklistPillarsVisual() {
  const pillars = [
    {
      title: 'Task Achievement (25%)',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
      items: ['Минимум 150 слов (цель 170-190)', 'Есть чёткий Overview без цифр', 'Нет личного мнения и догадок', 'Все ключевые тренды подкреплены данными'],
    },
    {
      title: 'Coherence & Cohesion (25%)',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      items: ['4 абзаца: Intro, Overview, Body 1, Body 2', 'Логичная группировка (не вразнобой)', 'Связки перехода: Regarding, Turning to, Meanwhile', 'Местоимения вместо повторов: this trend, the former, the latter'],
    },
    {
      title: 'Lexical Resource (25%)',
      cls: 'bg-indigo-50 border-indigo-200 text-indigo-950',
      items: ['Перефраз темы в Introduction', 'Разные глаголы и доли (accounted for, surged, a third)', 'Точные и примерные маркеры (just under, roughly, exactly)', 'Чередование «глагол + наречие» и «прил. + сущ.»'],
    },
    {
      title: 'Grammatical Range & Accuracy (25%)',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
      items: ['Верное время (Past Simple + Past Perfect с by)', 'Сложные предложения (while, whereas, причастный оборот reaching...)', 'Правильные предлоги (by vs to, of vs in, between...and)', 'Артикли и пунктуация (the + of-phrase, запятые)'],
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {pillars.map((p) => (
        <div key={p.title} className={`rounded-xl border p-3 space-y-1.5 ${p.cls}`}>
          <div className="text-xs font-bold">{p.title}</div>
          <ul className="space-y-1 text-xs leading-snug opacity-95">
            {p.items.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function T2EssaySkeletonVisual() {
  const parts = [
    {
      num: '1',
      name: 'Introduction',
      words: '35-50 слов',
      width: 'w-[18%]',
      color: 'bg-blue-600',
      bg: 'bg-blue-50 border-blue-200 text-blue-950',
      desc: 'Перефраз темы своими словами + чёткий Thesis (позиция или ответ на оба вопроса).',
    },
    {
      num: '2',
      name: 'Body Paragraph 1',
      words: '90-110 слов',
      width: 'w-[34%]',
      color: 'bg-emerald-600',
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      desc: '1-2 сильные идеи (PEEL: тезис, объяснение, реальный пример, итог). Без списка на 5 пунктов.',
    },
    {
      num: '3',
      name: 'Body Paragraph 2',
      words: '90-110 слов',
      width: 'w-[34%]',
      color: 'bg-indigo-600',
      bg: 'bg-indigo-50 border-indigo-200 text-indigo-950',
      desc: 'Вторая сторона, минусы или решения (для Solution: кто действует, мера, механизм, эффект).',
    },
    {
      num: '4',
      name: 'Conclusion',
      words: '30-40 слов',
      width: 'w-[14%]',
      color: 'bg-amber-500',
      bg: 'bg-amber-50 border-amber-200 text-amber-950',
      desc: 'Краткий итог обоих Body + подтверждение позиции. Новые аргументы и примеры запрещены.',
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex h-3 rounded-full overflow-hidden gap-0.5 bg-slate-100">
        {parts.map((p) => (
          <div key={p.num} className={`${p.width} ${p.color}`} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {parts.map((p) => (
          <div
            key={p.num}
            className={`rounded-xl border p-3 space-y-1 ${p.bg}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-xs">
                {p.num}. {p.name}
              </span>
              <span className="text-[11px] font-semibold opacity-80">
                {p.words}
              </span>
            </div>
            <p className="text-xs leading-snug opacity-90">{p.desc}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-blue-50 border border-blue-200 px-3 py-2 text-xs text-blue-950 font-medium">
        Итого: 270-310 слов (минимум 250) за 40 минут. Вес Task 2 в 2 раза выше Task 1.
      </div>
    </div>
  );
}

function T2SixTypesMapVisual() {
  const types = [
    {
      name: '1. Opinion (Agree / Disagree)',
      body1: 'Body 1: Главная причина твоей позиции',
      body2: 'Body 2: Вторая причина (или уступка + опровержение)',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
    },
    {
      name: '2. Discussion (Both views + opinion)',
      body1: 'Body 1: Сторона А (Proponents argue...)',
      body2: 'Body 2: Сторона Б + твоя оценка',
      cls: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    },
    {
      name: '3. Adv / Disadv (Outweigh / Neutral)',
      body1: 'Body 1: Плюсы (1-2 идеи по PEEL)',
      body2: 'Body 2: Минусы + перевес, если есть «outweigh»',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    },
    {
      name: '4. Cause & Solution',
      body1: 'Body 1: 1-2 главные причины проблемы',
      body2: 'Body 2: 1-2 конкретных решения (Actor + Measure)',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
    },
    {
      name: '5. Problem & Solution',
      body1: 'Body 1: 1-2 последствия / проблемы',
      body2: 'Body 2: Реальные шаги по исправлению',
      cls: 'bg-rose-50 border-rose-200 text-rose-950',
    },
    {
      name: '6. Double / Mixed Question',
      body1: 'Body 1: Прямой ответ на Вопрос 1',
      body2: 'Body 2: Прямой ответ на Вопрос 2',
      cls: 'bg-slate-100 border-slate-200 text-slate-900',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {types.map((t) => (
        <div key={t.name} className={`rounded-xl border p-3 space-y-1 ${t.cls}`}>
          <div className="text-xs font-bold">{t.name}</div>
          <div className="text-xs leading-snug opacity-90">{t.body1}</div>
          <div className="text-xs leading-snug opacity-90">{t.body2}</div>
        </div>
      ))}
    </div>
  );
}

function T2IntroFormulaVisual() {
  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5 space-y-1">
          <div className="text-[11px] font-bold text-blue-800">
            Предложение 1: Перефраз темы и охвата
          </div>
          <div className="text-xs font-bold text-blue-950">
            It is widely believed that an atmosphere with a high level of competition benefits both academic and professional life.
          </div>
          <p className="text-[11px] text-blue-900/90 leading-snug">
            Меняем слова темы (studying и working на academic and professional life), но не теряем ни одну часть вопроса.
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-1">
          <div className="text-[11px] font-bold text-emerald-800">
            Предложение 2: Чёткий Thesis (позиция)
          </div>
          <div className="text-xs font-bold text-emerald-950">
            While I acknowledge that excessive pressure causes stress, I believe that the benefits outweigh the drawbacks.
          </div>
          <p className="text-[11px] text-emerald-900/90 leading-snug">
            Сразу даём прямой ответ на вопрос задания. Механическая фраза «This essay will discuss...» без позиции снижает оценку.
          </p>
        </div>
      </div>
      <div className="rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-800">
        Цель для Introduction: <span className="font-semibold">35-50 слов, 2 точных предложения.</span> Если тип эссе нейтральный (без вопроса о мнении), во 2-м предложении коротко назови обе стороны плана.
      </div>
    </div>
  );
}

function T2PeelVsSolutionVisual() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-blue-950">
          Модель PEEL (плюсы, минусы, причины, проблемы)
        </div>
        <ul className="space-y-1.5 text-xs text-blue-950/90 leading-snug">
          <li><span className="font-bold">1. Point (What?):</span> Главная мысль абзаца в одном предложении.</li>
          <li><span className="font-bold">2. Explanation (Why?):</span> Механизм: почему это происходит (This is because...).</li>
          <li><span className="font-bold">3. Example (For example?):</span> Правдоподобный жизненный пример без выдуманных %.</li>
          <li><span className="font-bold">4. Link / Result:</span> Итоговый эффект для темы (As a result, ...).</li>
        </ul>
      </div>
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-emerald-950">
          Схема решений (для Body 2 в Cause/Problem-Solution)
        </div>
        <ul className="space-y-1.5 text-xs text-emerald-950/90 leading-snug">
          <li><span className="font-bold">1. Actor (Кто):</span> Правительство, компании или университеты (To address this issue, employers should...).</li>
          <li><span className="font-bold">2. Measure (Мера):</span> Конкретное действие, а не пустое «повышать осознанность».</li>
          <li><span className="font-bold">3. Mechanism (Как):</span> За счёт чего это поможет (For example, ...).</li>
          <li><span className="font-bold">4. Outcome (Эффект):</span> Какой результат даст (which can reduce...).</li>
        </ul>
      </div>
    </div>
  );
}

function T2LinkersBridgeVisual() {
  const buckets = [
    {
      title: '1. Союз + полная основа (S + V)',
      phrases: 'because, since, although, whereas, while, provided that, unless',
      example: 'Although competition boosts effort, it can also raise anxiety.',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
    },
    {
      title: '2. Предлог + сущ. / V-ing',
      phrases: 'because of, due to, despite, in spite of, such as',
      example: 'Despite these advantages, excessive rivalry may cause burnout.',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    },
    {
      title: '3. Вводное слово (новое предложение!)',
      phrases: 'However, / Therefore, / As a result, / Furthermore, / For example,',
      example: 'Competition motivates staff. However, it can damage teamwork.',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
    },
  ];

  return (
    <div className="space-y-2">
      {buckets.map((b) => (
        <div key={b.title} className={`rounded-xl border p-3 space-y-1 ${b.cls}`}>
          <div className="text-xs font-bold">{b.title}</div>
          <div className="text-xs font-semibold opacity-90">{b.phrases}</div>
          <div className="text-xs opacity-85">{b.example}</div>
        </div>
      ))}
    </div>
  );
}

function T2HedgingScaleVisual() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-rose-900">
          Категорично (риск потери балла)
        </div>
        <ul className="space-y-1.5 text-xs text-rose-950 leading-snug">
          <li>Competition <span className="font-bold">causes</span> burnout.</li>
          <li>People <span className="font-bold">always lose</span> motivation.</li>
          <li><span className="font-bold">Everyone agrees</span> that grades improve.</li>
          <li>This <span className="font-bold">will definitely ruin</span> teamwork.</li>
        </ul>
      </div>
      <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-2">
        <div className="text-xs font-bold text-emerald-900">
          Академичный Hedging (Band 7+)
        </div>
        <ul className="space-y-1.5 text-xs text-emerald-950 leading-snug">
          <li>Excessive competition <span className="font-bold">can cause</span> burnout.</li>
          <li>Employees <span className="font-bold">tend to lose</span> motivation.</li>
          <li>Students <span className="font-bold">are more likely to</span> improve grades.</li>
          <li>This <span className="font-bold">may negatively affect</span> teamwork.</li>
        </ul>
      </div>
    </div>
  );
}

function T2ChecklistPillarsVisual() {
  const pillars = [
    {
      title: 'Task Response (25%)',
      cls: 'bg-blue-50 border-blue-200 text-blue-950',
      items: [
        '270-310 слов (строго не меньше 250)',
        'Затронуты все части вопроса (Scope check)',
        'Чёткая позиция во вступлении и выводе',
        '1-2 идеи на абзац, раскрыты по PEEL / Solution',
      ],
    },
    {
      title: 'Coherence & Cohesion (25%)',
      cls: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      items: [
        '4 чётких абзаца: Intro, Body 1, Body 2, Conclusion',
        'Логичные связки без перегруза и шаблонных списков',
        'Нет comma splice перед However / Therefore',
        'Связность через this issue, such measures, those who',
      ],
    },
    {
      title: 'Lexical Resource (25%)',
      cls: 'bg-indigo-50 border-indigo-200 text-indigo-950',
      items: [
        'Перефраз темы без искажения смысла',
        'Устойчивые коллокации (have an impact on, address an issue)',
        'Нейтрально-академический тон без I reckon / nowadays',
        'Нет повторов одного и того же слова в соседних фразах',
      ],
    },
    {
      title: 'Grammatical Range & Accuracy (25%)',
      cls: 'bg-amber-50 border-amber-200 text-amber-950',
      items: [
        'Точные модели глаголов (encourage to, prevent from V-ing)',
        'Предлог to + V-ing после lead to / contribute to',
        'Придаточные с , which (никогда , that после запятой)',
        'Осторожность (can, may, tend to, are likely to)',
      ],
    },
  ];

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {pillars.map((p) => (
          <div key={p.title} className={`rounded-xl border p-3 space-y-1.5 ${p.cls}`}>
            <div className="text-xs font-bold">{p.title}</div>
            <ul className="space-y-1 text-xs leading-snug opacity-95">
              {p.items.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-800 font-medium">
        Тайминг 40 минут: 5 мин план (тип + 2+2 идеи) / 30 мин письмо (4 абзаца) / 5 мин вычитка (артикли, предлоги, орфография, запятые, повторы).
      </div>
    </div>
  );
}
