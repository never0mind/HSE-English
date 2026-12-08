import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Settings,
} from 'lucide-react';
import { SOURCE_LABELS } from '../types/curriculum';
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
  const mistakeCount = validMistakeCount;
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedLessons = modules.reduce(
    (acc, m) =>
      acc + m.lessons.filter((l) => state.lessons[l.id]?.completed).length,
    0,
  );

  return (
    <div className="min-h-dvh flex flex-col max-w-lg mx-auto px-4 safe-top safe-bottom">
      {/* Header */}
      <header className="flex items-center justify-between py-3 mb-3">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
            НЭ ВШЭ · Личный тренажёр
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            English Writing
          </h1>
        </div>
        <button
          type="button"
          onClick={onOpenBackup}
          className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-blue-700 hover:border-blue-300 transition-colors shadow-2xs"
          aria-label="Настройки и бэкап"
        >
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* Progress Summary Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 mb-4 shadow-2xs">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-medium text-slate-700">Прогресс по карте</span>
          <span className="font-semibold text-blue-700">
            {completedLessons} / {totalLessons} уроков
          </span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{
              width: `${
                totalLessons > 0
                  ? Math.round((completedLessons / totalLessons) * 100)
                  : 0
              }%`,
            }}
          />
        </div>
      </section>

      {/* Mistake Bank Callout */}
      {mistakeCount > 0 && (
        <button
          type="button"
          onClick={onStartMistakes}
          className="w-full mb-5 bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between text-left hover:bg-rose-100/70 transition-colors active:scale-[0.99]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-rose-950">
                Банк ошибок ({mistakeCount})
              </div>
              <div className="text-xs text-rose-700 mt-0.5">
                Отработай сложные моменты до автоматизма
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-rose-400 shrink-0" />
        </button>
      )}

      {/* Modules & Visible Path */}
      <main className="space-y-6 pb-8 flex-1">
        {modules.map((mod) => {
          const srcMeta = SOURCE_LABELS[mod.source];
          return (
            <section key={mod.id} className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${srcMeta.badgeClass}`}
                  >
                    <BookOpen className="w-3 h-3" />
                    {srcMeta.short}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">{mod.title}</h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {mod.description}
                </p>
              </div>

              {/* Vertical Lesson Path */}
              <div className="relative pl-5 space-y-3">
                <div
                  className="absolute left-[11px] top-5 bottom-5 w-0.5 bg-slate-200"
                  aria-hidden="true"
                />
                {mod.lessons.map((lesson) => {
                  const prog = state.lessons[lesson.id];
                  const isDone = Boolean(prog?.completed);

                  return (
                    <div key={lesson.id} className="relative">
                      {/* Node dot */}
                      <span
                        className={`absolute -left-5 top-5 w-6 h-6 rounded-full border-2 flex items-center justify-center text-[11px] font-bold ${
                          isDone
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'bg-white border-blue-600 text-blue-700'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          lesson.order
                        )}
                      </span>

                      <button
                        type="button"
                        onClick={() => onStartLesson(lesson)}
                        className="w-full text-left bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-4 shadow-2xs transition-all active:scale-[0.99]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="text-[15px] font-semibold text-slate-900 leading-snug">
                              {lesson.title}
                            </div>
                            <div className="text-xs text-slate-500 leading-relaxed">
                              {lesson.subtitle}
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                        </div>

                        <div className="flex items-center flex-wrap gap-2 mt-3 text-[11px] text-slate-500">
                          <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-md">
                            <Clock className="w-3 h-3" />~{lesson.estimatedMinutes} мин
                          </span>
                          <span>{lesson.exercises.length} заданий</span>
                          {lesson.sourcePages && (
                            <span className="text-slate-400">
                              · {lesson.sourcePages}
                            </span>
                          )}
                          {isDone && prog && (
                            <span className="ml-auto font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                              Точность {prog.bestAccuracy}%
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        {/* Roadmap preview card */}
        <section className="bg-slate-100/80 border border-dashed border-slate-300 rounded-2xl p-4 text-xs text-slate-600 space-y-1">
          <div className="font-semibold text-slate-700">
            Дальше по плану (добавим через чат)
          </div>
          <p className="leading-relaxed">
            Модуль 1 полностью охватывает 26 страниц памятки репетитора. Дальше —
            8 типов графиков из курса Е. Сорокиной, Модуль 2 (Writing Task 2) и
            16 сетов Quizlet в формате контекстных заданий.
          </p>
        </section>
      </main>
    </div>
  );
}
