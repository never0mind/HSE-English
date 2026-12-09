import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import type { Lesson, Module } from '../types/curriculum';
import type { TrainerState } from '../engine/storage';

interface Props {
  modules: Module[];
  state: TrainerState;
  validMistakeCount: number;
  onStartLesson: (lesson: Lesson) => void;
  onStartMistakes: () => void;
  onOpenBackup: () => void;
}

export function ModuleMap({
  modules,
  state,
  validMistakeCount,
  onStartLesson,
  onStartMistakes,
  onOpenBackup,
}: Props) {
  const allLessons = modules.flatMap((m) => m.lessons);
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter(
    (l) => state.lessons[l.id]?.completed,
  ).length;
  const nextLesson =
    allLessons.find((l) => !state.lessons[l.id]?.completed) ?? allLessons[0];
  const progressPct =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto px-4 safe-top safe-bottom">
      {/* Compact Header */}
      <header className="pt-2 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Writing Task 1
            </h1>
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              {completedLessons}/{totalLessons}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenBackup}
            className="min-w-11 min-h-11 -mr-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 transition-colors flex items-center justify-center"
            aria-label="Резервная копия и сброс"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Minimal hairline progress bar */}
        <div className="h-1 bg-slate-200/80 rounded-full overflow-hidden mt-3">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {/* Primary Action: Continue */}
      {nextLesson && (
        <button
          type="button"
          onClick={() => onStartLesson(nextLesson)}
          className="tactile-btn w-full mt-2 mb-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 text-left flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-100">
              {completedLessons === 0
                ? 'Начать'
                : completedLessons === totalLessons
                  ? 'Повторить курс'
                  : 'Продолжить'}
            </div>
            <div className="text-[16px] font-bold leading-snug mt-0.5 truncate">
              {nextLesson.order}. {nextLesson.title}
            </div>
          </div>
          <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <ArrowRight className="w-5 h-5" />
          </span>
        </button>
      )}

      {/* Mistake Bank (only when mistakes exist) */}
      {validMistakeCount > 0 && (
        <button
          type="button"
          onClick={onStartMistakes}
          className="tactile-btn w-full mb-5 bg-rose-50 border border-rose-200 hover:bg-rose-100/70 rounded-2xl px-4 py-3 flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span className="text-sm font-semibold text-rose-950">
              Отработать ошибки
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full tabular-nums">
            {validMistakeCount}
          </span>
        </button>
      )}

      {/* Clean Lesson List */}
      <main className="space-y-2.5 pb-8 flex-1">
        {allLessons.map((lesson) => {
          const prog = state.lessons[lesson.id];
          const isDone = Boolean(prog?.completed);
          const isNext = nextLesson?.id === lesson.id && !isDone;

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onStartLesson(lesson)}
              className={`tactile-card w-full text-left bg-white rounded-2xl px-3.5 py-3.5 border flex items-center gap-3.5 transition-colors active:translate-y-[1px] ${
                isNext
                  ? 'border-blue-300'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  isDone
                    ? 'bg-emerald-500 text-white'
                    : isNext
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {isDone ? <Check className="w-4 h-4 stroke-[2.5]" /> : lesson.order}
              </span>

              <div className="min-w-0 flex-1">
                <div className="text-[15px] font-semibold text-slate-900 leading-snug truncate">
                  {lesson.title}
                </div>
                <div className="text-xs text-slate-500 truncate mt-0.5">
                  {lesson.subtitle}
                </div>
              </div>

              {isDone && prog ? (
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg tabular-nums shrink-0">
                  {prog.bestAccuracy}%
                </span>
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
              )}
            </button>
          );
        })}
      </main>
    </div>
  );
}
