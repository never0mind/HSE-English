import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  Compass,
  FileText,
  GitBranch,
  Layers,
  Scale,
  Table2,
  X,
} from 'lucide-react';
import type {
  LessonTheory,
  TheoryAnnotatedExampleBlock,
  TheoryBlock,
  TheoryCompareGridBlock,
  TheoryDecisionBlock,
  TheoryRoadmapBlock,
  TheoryTableBlock,
  TheoryTrapsBlock,
  TheoryVisualBlock,
} from '../types/curriculum';
import { ChartCard } from './ChartCard';
import { TheoryVisual } from './TheoryVisuals';

type TabKey = 'all' | 'logic' | 'tables' | 'traps';

const SEGMENT_CHIP_STYLES: Record<
  TheoryAnnotatedExampleBlock['segments'][number]['color'],
  { inline: string; badge: string; border: string }
> = {
  blue: {
    inline: 'bg-blue-100/90 text-blue-950 border-b-2 border-blue-400',
    badge: 'bg-blue-600 text-white',
    border: 'border-blue-200 bg-blue-50/60',
  },
  emerald: {
    inline: 'bg-emerald-100/90 text-emerald-950 border-b-2 border-emerald-400',
    badge: 'bg-emerald-600 text-white',
    border: 'border-emerald-200 bg-emerald-50/60',
  },
  indigo: {
    inline: 'bg-indigo-100/90 text-indigo-950 border-b-2 border-indigo-400',
    badge: 'bg-indigo-600 text-white',
    border: 'border-indigo-200 bg-indigo-50/60',
  },
  amber: {
    inline: 'bg-amber-100/90 text-amber-950 border-b-2 border-amber-400',
    badge: 'bg-amber-600 text-white',
    border: 'border-amber-200 bg-amber-50/60',
  },
  rose: {
    inline: 'bg-rose-100/90 text-rose-950 border-b-2 border-rose-400',
    badge: 'bg-rose-600 text-white',
    border: 'border-rose-200 bg-rose-50/60',
  },
};

function matchesTab(block: TheoryBlock, tab: TabKey): boolean {
  if (tab === 'all') return true;
  if (tab === 'logic') {
    return (
      block.type === 'roadmap' ||
      block.type === 'decision' ||
      block.type === 'visual'
    );
  }
  if (tab === 'tables') {
    return (
      block.type === 'table' ||
      block.type === 'compare_grid' ||
      block.type === 'annotated_example'
    );
  }
  return block.type === 'traps';
}

export interface TheoryViewProps {
  theory: LessonTheory;
  lessonTitle?: string;
  savedPhraseKeys?: Set<string>;
  onTogglePhrase?: (phrase: string, meaning: string, lessonTitle: string) => void;
}

export function TheoryView({
  theory,
  lessonTitle = '',
  savedPhraseKeys,
  onTogglePhrase,
}: TheoryViewProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const trapCount = useMemo(
    () =>
      theory.blocks
        .filter((b): b is TheoryTrapsBlock => b.type === 'traps')
        .reduce((sum, b) => sum + b.items.length, 0),
    [theory.blocks],
  );

  const visibleBlocks = useMemo(
    () => theory.blocks.filter((b) => matchesTab(b, activeTab)),
    [theory.blocks, activeTab],
  );

  const tabs: { key: TabKey; label: string; count?: number }[] = [
    { key: 'all', label: 'Весь конспект' },
    { key: 'logic', label: 'Логика и схемы' },
    { key: 'tables', label: 'Таблицы и разбор' },
    { key: 'traps', label: 'Ошибки', count: trapCount },
  ];

  return (
    <div className="space-y-4">
      {/* Intro summary */}
      <section className="bg-blue-50 border border-blue-200/80 rounded-2xl p-4 space-y-1.5">
        <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
          <BookOpen className="w-4 h-4 shrink-0" />
          Зачем этот урок
        </div>
        <p className="text-[14px] text-slate-900 leading-relaxed">
          {theory.summary}
        </p>
      </section>

      {/* Section tabs for easy navigation */}
      <div
        role="tablist"
        aria-label="Разделы теории"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5 ${
                isActive
                  ? 'bg-slate-900 dark:bg-blue-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] tabular-nums ${
                    isActive
                      ? 'bg-rose-500 text-white'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Render blocks */}
      <div className="space-y-4">
        {visibleBlocks.map((block, idx) => {
          switch (block.type) {
            case 'roadmap':
              return <RoadmapCard key={idx} block={block} />;
            case 'decision':
              return <DecisionCard key={idx} block={block} />;
            case 'visual':
              return <VisualCard key={idx} block={block} />;
            case 'table':
              return (
                <TableCard
                  key={idx}
                  block={block}
                  lessonTitle={lessonTitle}
                  savedPhraseKeys={savedPhraseKeys}
                  onTogglePhrase={onTogglePhrase}
                />
              );
            case 'compare_grid':
              return <CompareGridCard key={idx} block={block} />;
            case 'annotated_example':
              return <AnnotatedExampleCard key={idx} block={block} />;
            case 'traps':
              return <TrapsCard key={idx} block={block} />;
          }
        })}
      </div>
    </div>
  );
}

function RoadmapCard({ block }: { block: TheoryRoadmapBlock }) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 tactile-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <Compass className="w-4 h-4 text-blue-600 shrink-0" />
          Где мы в тексте экзамена
        </div>
        <span className="text-[11px] font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
          {block.stageLabel}
        </span>
      </div>

      <p className="text-[13px] text-slate-800 leading-relaxed bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-200/80">
        {block.whereInEssay}
      </p>

      <div className="space-y-2 text-[13px]">
        {block.prevLink && (
          <div className="flex items-start gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md shrink-0 mt-0.5">
              До этого
            </span>
            <p className="text-slate-700 leading-snug">{block.prevLink}</p>
          </div>
        )}
        <div className="flex items-start gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wide text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md shrink-0 mt-0.5">
            Сейчас
          </span>
          <p className="text-slate-900 font-medium leading-snug">
            {block.currentGoal}
          </p>
        </div>
        {block.nextLink && (
          <div className="flex items-start gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md shrink-0 mt-0.5">
              Дальше
            </span>
            <p className="text-slate-700 leading-snug">{block.nextLink}</p>
          </div>
        )}
      </div>
    </section>
  );
}

function DecisionCard({ block }: { block: TheoryDecisionBlock }) {
  return (
    <section className="bg-emerald-50/60 border border-emerald-200/90 rounded-2xl p-4 space-y-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
          <GitBranch className="w-4 h-4 text-emerald-700 shrink-0" />
          {block.title}
        </div>
        {block.intro && (
          <p className="text-[13px] text-emerald-950/90 leading-snug">
            {block.intro}
          </p>
        )}
      </div>

      <div className="space-y-2.5">
        {block.cases.map((c, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-emerald-200/80 p-3.5 space-y-2"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-lg">
                {c.condition}
              </span>
              <span className="text-xs font-bold text-slate-900">
                {c.choice}
              </span>
            </div>
            <p className="text-[13px] text-slate-700 leading-snug">{c.why}</p>
            <div className="bg-emerald-50/70 border border-emerald-100 rounded-lg px-3 py-2 space-y-0.5">
              <p className="text-[13px] font-semibold text-slate-900 leading-snug">
                {c.exampleEn}
              </p>
              <p className="text-[12px] text-emerald-950/85 leading-snug">
                {c.exampleRu}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VisualCard({ block }: { block: TheoryVisualBlock }) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 tactile-card">
      <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
        <Layers className="w-4 h-4 text-indigo-600 shrink-0" />
        {block.title}
      </div>
      <TheoryVisual kind={block.kind} />
      <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
        {block.caption}
      </p>
    </section>
  );
}

function TableCard({
  block,
  lessonTitle,
  savedPhraseKeys,
  onTogglePhrase,
}: {
  block: TheoryTableBlock;
  lessonTitle: string;
  savedPhraseKeys?: Set<string>;
  onTogglePhrase?: (phrase: string, meaning: string, lessonTitle: string) => void;
}) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 tactile-card">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <Table2 className="w-4 h-4 text-blue-600 shrink-0" />
          {block.title}
        </div>
        {block.intro && (
          <p className="text-[13px] text-slate-700 leading-snug">
            {block.intro}
          </p>
        )}
      </div>

      <div className="overflow-x-auto -mx-1 px-1">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead>
            <tr className="bg-slate-100 text-slate-900">
              {block.headers.map((h, i) => (
                <th
                  key={i}
                  className="py-2 px-2.5 font-bold text-xs border-b border-slate-200 first:rounded-tl-lg last:rounded-tr-lg whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
              {onTogglePhrase && (
                <th
                  className="py-2 px-1.5 font-bold text-xs border-b border-slate-200 rounded-tr-lg w-8"
                  aria-label="Сохранить фразу"
                />
              )}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rIdx) => {
              const phrase = row[0] ?? '';
              const meaning = row.slice(1).join(' | ');
              const isSaved = Boolean(
                savedPhraseKeys?.has(phrase.trim().toLowerCase()),
              );

              return (
                <tr
                  key={rIdx}
                  className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50/80'}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2 px-2.5 border-b border-slate-100 align-top leading-snug ${
                        cIdx === 0
                          ? 'font-semibold text-slate-900'
                          : 'text-slate-800'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                  {onTogglePhrase && (
                    <td className="py-1.5 px-1 border-b border-slate-100 align-top text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onTogglePhrase(phrase, meaning, lessonTitle)
                        }
                        className={`p-1.5 rounded-lg transition-colors ${
                          isSaved
                            ? 'text-blue-600 bg-blue-50'
                            : 'text-slate-400 hover:text-blue-600 hover:bg-slate-100'
                        }`}
                        title={
                          isSaved
                            ? 'Убрать из банка фраз'
                            : 'Сохранить в банк фраз'
                        }
                        aria-label={
                          isSaved
                            ? `Убрать ${phrase} из банка фраз`
                            : `Сохранить ${phrase} в банк фраз`
                        }
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {block.footnote && (
        <p className="text-xs text-slate-700 bg-blue-50/70 border border-blue-100 rounded-xl px-3 py-2 leading-snug">
          {block.footnote}
        </p>
      )}
    </section>
  );
}

function CompareGridCard({ block }: { block: TheoryCompareGridBlock }) {
  return (
    <section className="bg-indigo-50/70 border border-indigo-200/90 rounded-2xl p-4 space-y-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-indigo-950 font-bold text-sm">
          <Scale className="w-4 h-4 text-indigo-700 shrink-0" />
          {block.title}
        </div>
        {block.intro && (
          <p className="text-[13px] text-indigo-950/85 leading-snug">
            {block.intro}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {block.pairs.map((pair, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-indigo-200/80 p-3.5 space-y-2.5"
          >
            <div className="text-xs font-bold text-indigo-900">
              {pair.heading}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-indigo-50/60 border border-indigo-100 p-3 space-y-1">
                <div className="text-xs font-bold text-indigo-800">
                  {pair.leftLabel}
                </div>
                <p className="text-xs text-slate-700 leading-snug">
                  {pair.leftRule}
                </p>
                <p className="text-[13px] font-semibold text-slate-900 leading-snug pt-1">
                  {pair.leftExampleEn}
                </p>
                <p className="text-xs text-slate-700 leading-snug">
                  {pair.leftExampleRu}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-3 space-y-1">
                <div className="text-xs font-bold text-emerald-800">
                  {pair.rightLabel}
                </div>
                <p className="text-xs text-slate-700 leading-snug">
                  {pair.rightRule}
                </p>
                <p className="text-[13px] font-semibold text-slate-900 leading-snug pt-1">
                  {pair.rightExampleEn}
                </p>
                <p className="text-xs text-slate-700 leading-snug">
                  {pair.rightExampleRu}
                </p>
              </div>
            </div>
            <p className="text-xs font-medium text-indigo-950 bg-indigo-50 rounded-lg px-3 py-2 leading-snug">
              {pair.takeaway}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AnnotatedExampleCard({
  block,
}: {
  block: TheoryAnnotatedExampleBlock;
}) {
  return (
    <section className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 tactile-card">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <FileText className="w-4 h-4 text-emerald-600 shrink-0" />
          {block.title}
        </div>
        {block.intro && (
          <p className="text-[13px] text-slate-700 leading-snug">
            {block.intro}
          </p>
        )}
      </div>

      {block.chart && <ChartCard chart={block.chart} />}

      {/* Highlighted full paragraph */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-[14px] leading-relaxed text-slate-900">
        {block.segments.map((seg, idx) => {
          const style = SEGMENT_CHIP_STYLES[seg.color];
          return (
            <span key={idx}>
              <span className={`px-1 py-0.5 rounded ${style.inline}`}>
                <sup className="font-bold mr-0.5 text-[10px]">{idx + 1}</sup>
                {seg.en}
              </span>{' '}
            </span>
          );
        })}
      </div>

      {/* Segment breakdown */}
      <div className="space-y-2">
        {block.segments.map((seg, idx) => {
          const style = SEGMENT_CHIP_STYLES[seg.color];
          return (
            <div
              key={idx}
              className={`rounded-xl border px-3 py-2 flex items-start gap-2.5 text-xs ${style.border}`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5 ${style.badge}`}
              >
                {idx + 1}
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="font-bold text-slate-900">{seg.tag}</div>
                <p className="text-slate-800 leading-snug">{seg.note}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Natural Russian translation */}
      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 px-3.5 py-2.5 space-y-1">
        <div className="text-[11px] font-bold text-emerald-900">
          Перевод абзаца на русский
        </div>
        <p className="text-[13px] text-emerald-950 leading-relaxed">
          {block.fullRu}
        </p>
      </div>
    </section>
  );
}

function TrapsCard({ block }: { block: TheoryTrapsBlock }) {
  return (
    <section className="bg-amber-50 border border-amber-200/90 rounded-2xl p-4 space-y-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-amber-950 font-bold text-sm">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          {block.title}
        </div>
        {block.intro && (
          <p className="text-[13px] text-amber-950/90 leading-snug">
            {block.intro}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {block.items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border border-amber-200/80 p-3.5 space-y-2"
          >
            <div className="text-[11px] font-bold text-amber-800">
              Ошибка {idx + 1}
            </div>
            <div className="space-y-1.5">
              <div className="bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 flex items-start gap-2 text-[13px] text-rose-950">
                <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span className="line-through decoration-rose-400">
                  {item.wrong}
                </span>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-start gap-2 text-[13px] text-emerald-950 font-medium">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item.right}</span>
              </div>
            </div>
            <p className="text-[13px] text-slate-800 leading-snug">
              {item.why}
            </p>
            {item.checkTip && (
              <p className="text-xs font-medium text-amber-950 bg-amber-50/90 border border-amber-100 rounded-lg px-3 py-1.5 leading-snug">
                Проверка на экзамене: {item.checkTip}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
