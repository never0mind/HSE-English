import {
  AlertCircle,
  BookOpen,
  Check,
  FileText,
  Library,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import type { Lesson, LessonStageGroup, Module } from '../types/curriculum';
import { getEffectiveCompletedExerciseIds } from '../engine/storage';
import type { TrainerState } from '../engine/storage';
import { ThemeToggle } from './ThemeToggle';

interface Props {
  modules: Module[];
  activeModuleId: string;
  onSelectModule: (moduleId: string) => void;
  state: TrainerState;
  validMistakeCount: number;
  historyBadgeCount: number;
  onStartLesson: (lesson: Lesson) => void;
  onOpenTheory: (lesson: Lesson) => void;
  onStartMistakes: () => void;
  onOpenHistory: () => void;
  onOpenTask1Sources?: () => void;
  onOpenBackup: () => void;
}

interface GroupedLessons {
  stage?: LessonStageGroup;
  lessons: Lesson[];
}

function groupByStage(lessons: Lesson[]): GroupedLessons[] {
  const groups: GroupedLessons[] = [];
  for (const lesson of lessons) {
    const last = groups[groups.length - 1];
    if (
      last &&
      last.stage?.number === lesson.stageGroup?.number
    ) {
      last.lessons.push(lesson);
    } else {
      groups.push({ stage: lesson.stageGroup, lessons: [lesson] });
    }
  }
  return groups;
}

export function ModuleMap({
  modules,
  activeModuleId,
  onSelectModule,
  state,
  validMistakeCount,
  historyBadgeCount,
  onStartLesson,
  onOpenTheory,
  onStartMistakes,
  onOpenHistory,
  onOpenTask1Sources,
  onOpenBackup,
}: Props) {
  const activeModule =
    modules.find((m) => m.id === activeModuleId) ?? modules[0];
  const allLessons = activeModule ? activeModule.lessons : [];
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter(
    (l) => state.lessons[l.id]?.completed,
  ).length;
  const nextLesson =
    allLessons.find((l) => !state.lessons[l.id]?.completed) ?? allLessons[0];
  const progressPct =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const grouped = groupByStage(allLessons);

  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 safe-top safe-bottom">
      <header className="pt-2 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              {activeModule?.title ?? 'Writing'}
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              {activeModule?.description ??
                'Пошаговый маршрут подготовки к экзамену'}
            </p>
          </div>
          <div className="flex items-center -mr-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenBackup}
            className="min-w-11 min-h-11 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors flex items-center justify-center"
            aria-label="Резервная копия и сброс"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
          </div>
        </div>

        {modules.length > 1 && (
          <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl mt-3">
            {modules.map((m) => {
              const isSelected = m.id === activeModule?.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectModule(m.id)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.shortTitle ?? m.title}
                </button>
              );
            })}
          </div>
        )}

        <div className="h-1.5 bg-slate-200/80 rounded-full overflow-hidden mt-2.5">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      {nextLesson && (
        <button
          type="button"
          onClick={() => onStartLesson(nextLesson)}
          className="tactile-btn w-full mt-2 mb-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl p-4 text-left flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white/80">
              {completedLessons === 0
                ? 'Начать первый урок'
                : completedLessons === totalLessons
                  ? 'Повторить курс'
                  : 'Продолжить обучение'}
            </div>
            <div className="text-[17px] font-bold leading-snug mt-0.5 truncate">
              {nextLesson.order}. {nextLesson.title}
            </div>
          </div>
          <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Play className="w-4 h-4 fill-current" />
          </span>
        </button>
      )}

      {validMistakeCount > 0 && (
        <button
          type="button"
          onClick={onStartMistakes}
          className="tactile-btn w-full mb-3 bg-rose-50 border border-rose-200 hover:bg-rose-100/70 rounded-2xl px-4 py-3.5 flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span className="text-[15px] font-semibold text-rose-950">
              Отработать ошибки
            </span>
          </div>
          <span className="text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full tabular-nums">
            {validMistakeCount}
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={onOpenHistory}
        className="tactile-btn w-full mb-3 bg-white border border-slate-200 hover:border-blue-300 rounded-2xl px-4 py-3 flex items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-indigo-600 shrink-0" />
          <span className="text-[14px] font-semibold text-slate-900">
            Мои ответы и банк фраз
          </span>
        </div>
        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full tabular-nums">
          {historyBadgeCount}
        </span>
      </button>

      {activeModule?.id === 'module-1-task1' && onOpenTask1Sources && (
        <button
          type="button"
          onClick={onOpenTask1Sources}
          className="tactile-btn w-full mb-4 bg-white border border-slate-200 hover:border-emerald-300 rounded-2xl px-4 py-3 flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Library className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="min-w-0">
              <div className="text-[14px] font-semibold text-slate-900">
                Банк графиков и источники
              </div>
              <div className="text-[11px] text-slate-600 truncate">
                Ссылки ВШЭ, базы графиков IELTS и навигация по PDF
              </div>
            </div>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full shrink-0">
            Ссылки
          </span>
        </button>
      )}

      <main className="space-y-6 pb-8 flex-1">
        {grouped.map((group, gIdx) => (
          <section key={group.stage?.number ?? gIdx} className="space-y-2.5">
            {group.stage && (
              <div className="px-1 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-md">
                    Этап {group.stage.number}
                  </span>
                  <h2 className="text-sm font-bold text-slate-900">
                    {group.stage.title}
                  </h2>
                </div>
                <p className="text-xs text-slate-600 leading-snug">
                  {group.stage.description}
                </p>
              </div>
            )}

            <div className="space-y-2">
              {group.lessons.map((lesson) => {
                const prog = state.lessons[lesson.id];
                const isDone = Boolean(prog?.completed);
                const effectiveDone = getEffectiveCompletedExerciseIds(state, lesson);
                const newLeftCount = isDone
                  ? lesson.exercises.filter(
                      (ex) => ex.isNew && !effectiveDone.has(ex.id),
                    ).length
                  : 0;
                const isNext =
                  (nextLesson?.id === lesson.id && !isDone) || newLeftCount > 0;

                return (
                  <div
                    key={lesson.id}
                    className={`tactile-card bg-white rounded-2xl border flex items-center gap-2 p-2 transition-colors ${
                      isNext ? 'border-blue-300' : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onStartLesson(lesson)}
                      className="flex-1 min-w-0 text-left flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : isNext
                              ? 'bg-blue-600 text-white'
                              : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          lesson.order
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-semibold text-slate-900 leading-snug">
                          {lesson.title}
                        </div>
                        <div className="text-xs text-slate-600 leading-snug mt-0.5 line-clamp-1">
                          {lesson.subtitle}
                        </div>
                      </div>

                      {newLeftCount > 0 ? (
                        <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded-lg tabular-nums shrink-0">
                          +{newLeftCount} новых
                        </span>
                      ) : (
                        isDone &&
                        prog && (
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-lg tabular-nums shrink-0">
                            {prog.bestAccuracy}%
                          </span>
                        )
                      )}
                    </button>

                    {lesson.theory && (
                      <button
                        type="button"
                        onClick={() => onOpenTheory(lesson)}
                        className="px-3 min-h-11 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5 shrink-0 text-xs font-bold"
                        aria-label={`Теория: ${lesson.title}`}
                        title="Открыть учебник урока"
                      >
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span className="hidden sm:inline">Учебник</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
