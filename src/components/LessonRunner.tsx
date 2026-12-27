import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import type { Exercise, Lesson } from '../types/curriculum';
import {
  checkChipBuilder,
  checkErrorSpotter,
  checkGapFill,
  checkMatching,
  checkMultipleChoice,
  needsErrorSpotterTypedCorrection,
} from '../engine/checker';
import type { CheckResult } from '../engine/checker';
import { ChartCard } from './ChartCard';
import { TheoryView } from './TheoryView';
import { MultipleChoice } from './exercises/MultipleChoice';
import { ErrorSpotter } from './exercises/ErrorSpotter';
import { ChipBuilder } from './exercises/ChipBuilder';
import { GapFill } from './exercises/GapFill';
import { Matching } from './exercises/Matching';
import { OpenWrite } from './exercises/OpenWrite';

interface QueueItem {
  exercise: Exercise;
  isRetry: boolean;
}

interface Props {
  lesson: Lesson;
  initialPhase?: 'theory' | 'practice';
  isMistakeMode?: boolean;
  hasNextLesson?: boolean;
  completedExerciseIds?: Set<string>;
  savedPhraseKeys?: Set<string>;
  onPassExercise?: (exerciseId: string) => void;
  onTogglePhrase?: (phrase: string, meaning: string, lessonTitle: string) => void;
  onSaveWriting?: (entry: {
    lessonId: string;
    lessonTitle: string;
    exerciseId: string;
    prompt: string;
    taskInstruction: string;
    userText: string;
    modelAnswer: string;
    markedForRetry: boolean;
  }) => void;
  onRecordMistake: (lessonId: string, exerciseId: string) => void;
  onClearMistake: (exerciseId: string) => void;
  onComplete: (accuracy: number) => void;
  onNextLesson?: () => void;
  onExit: () => void;
}

function StageProgressBar({
  queue,
  stepIndex,
  stepCompleted,
  isMistakeMode,
}: {
  queue: QueueItem[];
  stepIndex: number;
  stepCompleted: boolean;
  isMistakeMode: boolean;
}) {
  const hasStages =
    !isMistakeMode && queue.some((q) => q.exercise.stage !== undefined);

  if (!hasStages) {
    const pct = Math.round(
      ((stepIndex + (stepCompleted ? 1 : 0)) / Math.max(queue.length, 1)) * 100,
    );
    return (
      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    );
  }

  const retryIndices = queue
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => item.isRetry)
    .map(({ idx }) => idx);
  const hasRetries = retryIndices.length > 0;
  const stages: (1 | 2 | 3)[] = [1, 2, 3];

  return (
    <div
      className={`flex-1 grid gap-1.5 ${hasRetries ? 'grid-cols-4' : 'grid-cols-3'}`}
    >
      {stages.map((st) => {
        const indices = queue
          .map((item, idx) => ({ item, idx }))
          .filter(
            ({ item }) => !item.isRetry && (item.exercise.stage ?? 1) === st,
          )
          .map(({ idx }) => idx);

        if (indices.length === 0) {
          return (
            <div
              key={st}
              className="h-2 bg-slate-200 rounded-full overflow-hidden"
            />
          );
        }

        const completedInStage = indices.filter(
          (idx) => idx < stepIndex || (idx === stepIndex && stepCompleted),
        ).length;
        const pct = Math.round((completedInStage / indices.length) * 100);

        return (
          <div
            key={st}
            className="h-2 bg-slate-200 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        );
      })}

      {hasRetries && (
        <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-500 rounded-full transition-all duration-300"
            style={{
              width: `${Math.round(
                (retryIndices.filter(
                  (idx) => idx < stepIndex || (idx === stepIndex && stepCompleted),
                ).length /
                  retryIndices.length) *
                  100,
              )}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}

export function LessonRunner({
  lesson,
  initialPhase = 'theory',
  isMistakeMode = false,
  hasNextLesson = false,
  completedExerciseIds,
  savedPhraseKeys,
  onPassExercise,
  onTogglePhrase,
  onSaveWriting,
  onRecordMistake,
  onClearMistake,
  onComplete,
  onNextLesson,
  onExit,
}: Props) {
  const newExercises = lesson.exercises.filter(
    (ex) => !completedExerciseIds?.has(ex.id),
  );
  const hasPartialProgress =
    !isMistakeMode &&
    Boolean(completedExerciseIds && completedExerciseIds.size > 0) &&
    newExercises.length > 0 &&
    newExercises.length < lesson.exercises.length;

  const [practiceFilter, setPracticeFilter] = useState<'all' | 'new_only'>(() =>
    hasPartialProgress ? 'new_only' : 'all',
  );
  const [phase, setPhase] = useState<'theory' | 'practice' | 'done'>(() =>
    initialPhase === 'theory' && lesson.theory && !isMistakeMode
      ? 'theory'
      : 'practice',
  );
  const [queue, setQueue] = useState<QueueItem[]>(() => {
    const base =
      hasPartialProgress ? newExercises : lesson.exercises;
    return base.map((exercise) => ({ exercise, isRetry: false }));
  });
  const [stepIndex, setStepIndex] = useState(0);
  const [gradedFirstPass, setGradedFirstPass] = useState(0);
  const [correctFirstPass, setCorrectFirstPass] = useState(0);
  const [sessionWrongIds, setSessionWrongIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [sessionPassedIds, setSessionPassedIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [theorySheetOpen, setTheorySheetOpen] = useState(false);

  // Per-step state
  const [showHint, setShowHint] = useState(false);
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [isSelfCheckResult, setIsSelfCheckResult] = useState(false);
  const [mcSelected, setMcSelected] = useState<string | null>(null);
  const [errSelected, setErrSelected] = useState<number | null>(null);
  const [errWordSelected, setErrWordSelected] = useState<number | null>(null);
  const [errCorrection, setErrCorrection] = useState('');
  const [chipIndices, setChipIndices] = useState<number[]>([]);
  const [gapValue, setGapValue] = useState('');
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchingMistakeCount, setMatchingMistakeCount] = useState(0);
  const [openText, setOpenText] = useState('');
  const [openRevealed, setOpenRevealed] = useState(false);
  const [openChecklist, setOpenChecklist] = useState<boolean[]>([]);
  const [openMarkedForRetry, setOpenMarkedForRetry] = useState(false);

  useEffect(() => {
    if (!theorySheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheorySheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [theorySheetOpen]);

  const currentItem: QueueItem | undefined = queue[stepIndex];
  const exercise = currentItem?.exercise;
  const isRetryStep = Boolean(currentItem?.isRetry);
  const total = queue.length;

  const resetStepState = () => {
    setShowHint(false);
    setCheckResult(null);
    setIsSelfCheckResult(false);
    setMcSelected(null);
    setErrSelected(null);
    setErrWordSelected(null);
    setErrCorrection('');
    setChipIndices([]);
    setGapValue('');
    setMatchedIds([]);
    setMatchingMistakeCount(0);
    setOpenText('');
    setOpenRevealed(false);
    setOpenChecklist([]);
    setOpenMarkedForRetry(false);
  };

  const canCheck = (): boolean => {
    if (!exercise) return false;
    switch (exercise.type) {
      case 'multiple_choice':
        return mcSelected !== null;
      case 'error_spotter':
        if (errSelected === null) return false;
        if (needsErrorSpotterTypedCorrection(exercise)) {
          return errCorrection.trim().length > 0;
        }
        return true;
      case 'chip_builder':
        return chipIndices.length > 0;
      case 'gap_fill':
        return gapValue.trim().length > 0;
      case 'matching':
        return matchedIds.length === exercise.pairs.length;
      case 'open_write':
        return openRevealed;
    }
  };

  const handleCheck = () => {
    if (!exercise || checkResult !== null) return;
    let result: CheckResult;

    if (exercise.type === 'open_write') {
      setIsSelfCheckResult(true);
      result = {
        isCorrect: !openMarkedForRetry,
        correctDisplay: '',
        feedback: openMarkedForRetry
          ? 'Сохранено в Банк ошибок.'
          : undefined,
      };
      setCheckResult(result);
      if (onSaveWriting && openText.trim().length > 0) {
        onSaveWriting({
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          exerciseId: exercise.id,
          prompt: exercise.prompt,
          taskInstruction: exercise.taskInstruction,
          userText: openText,
          modelAnswer: exercise.modelAnswer,
          markedForRetry: openMarkedForRetry,
        });
      }
      if (openMarkedForRetry) {
        onRecordMistake(lesson.id, exercise.id);
      } else {
        onClearMistake(exercise.id);
        onPassExercise?.(exercise.id);
        setSessionPassedIds((prev) => new Set(prev).add(exercise.id));
      }
      return;
    }

    setIsSelfCheckResult(false);
    switch (exercise.type) {
      case 'multiple_choice':
        result = checkMultipleChoice(exercise, mcSelected ?? '');
        break;
      case 'error_spotter':
        result = checkErrorSpotter(exercise, errSelected ?? -1, errCorrection);
        break;
      case 'chip_builder':
        result = checkChipBuilder(
          exercise,
          chipIndices.map((idx) => exercise.chips[idx]),
        );
        break;
      case 'gap_fill':
        result = checkGapFill(exercise, gapValue);
        break;
      case 'matching':
        result = checkMatching(exercise, matchedIds, matchingMistakeCount > 0);
        break;
    }

    setCheckResult(result);

    if (!isRetryStep) {
      setGradedFirstPass((t) => t + 1);
      if (result.isCorrect) {
        setCorrectFirstPass((c) => c + 1);
      }
    }

    if (result.isCorrect) {
      onPassExercise?.(exercise.id);
      setSessionPassedIds((prev) => new Set(prev).add(exercise.id));
      if (!isRetryStep) {
        onClearMistake(exercise.id);
      }
    } else {
      setSessionWrongIds((prev) => new Set(prev).add(exercise.id));
      onRecordMistake(lesson.id, exercise.id);
      if (!isRetryStep) {
        setQueue((prev) => [...prev, { exercise, isRetry: true }]);
      }
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= total) {
      const accuracy =
        gradedFirstPass > 0
          ? Math.round((correctFirstPass / gradedFirstPass) * 100)
          : 100;
      setPhase('done');
      window.scrollTo({ top: 0 });
      onComplete(accuracy);
    } else {
      setStepIndex((i) => i + 1);
      resetStepState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExitRequest = () => {
    if (phase === 'practice' && stepIndex > 0) {
      if (
        !window.confirm(
          'Выйти из урока? Текущее прохождение не сохранится.',
        )
      ) {
        return;
      }
    }
    onExit();
  };

  // Phase 0: Rich Textbook Theory View
  if (phase === 'theory' && lesson.theory) {
    return (
      <div className="min-h-dvh max-w-2xl mx-auto flex flex-col">
        <header className="sticky top-0 z-20 bg-paper-glass backdrop-blur-xs px-4 pt-3 pb-2 safe-top flex items-center justify-between">
          <button
            type="button"
            onClick={onExit}
            className="min-w-11 min-h-11 -ml-2 rounded-xl text-slate-700 hover:bg-slate-200/60 flex items-center justify-center"
            aria-label="Назад"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            Теория урока {lesson.order}
          </span>
          <div className="w-11" />
        </header>

        <main className="flex-1 px-4 pt-2 pb-28 space-y-4 animate-fadeIn">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            {lesson.title}
          </h1>

          <TheoryView
            theory={lesson.theory}
            lessonTitle={lesson.title}
            savedPhraseKeys={savedPhraseKeys}
            onTogglePhrase={onTogglePhrase}
          />
        </main>

        <footer className="fixed bottom-0 inset-x-0 z-30 bg-paper-glass backdrop-blur-xs border-t border-slate-200">
          <div className="max-w-2xl mx-auto px-4 pt-3 safe-bottom">
            <button
              type="button"
              onClick={() => {
                setPhase('practice');
                window.scrollTo({ top: 0 });
              }}
              className="tactile-btn w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              Перейти к практике
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // Phase 2: Completion Screen
  if (phase === 'done') {
    const accuracy =
      gradedFirstPass > 0
        ? Math.round((correctFirstPass / gradedFirstPass) * 100)
        : 100;
    return (
      <div className="min-h-dvh max-w-lg mx-auto px-4 flex flex-col justify-center safe-top safe-bottom animate-fadeIn">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-5 tactile-card">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            {isMistakeMode ? 'Ошибки отработаны' : lesson.title}
          </h2>

          {gradedFirstPass > 0 && (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50/70 rounded-2xl p-3.5">
                <div className="text-2xl font-bold text-blue-700 tabular-nums">
                  {accuracy}%
                </div>
                <div className="text-xs font-semibold text-blue-900 mt-0.5">
                  С первого раза
                </div>
              </div>
              <div className="bg-emerald-50/70 rounded-2xl p-3.5">
                <div className="text-2xl font-bold text-emerald-800 tabular-nums">
                  {correctFirstPass}/{gradedFirstPass}
                </div>
                <div className="text-xs font-semibold text-emerald-900 mt-0.5">
                  Без ошибок
                </div>
              </div>
            </div>
          )}

          {lesson.keyTakeaway && (
            <p className="text-left text-[13px] text-slate-800 bg-blue-50/50 border border-blue-100 rounded-2xl p-3.5 leading-relaxed">
              {lesson.keyTakeaway}
            </p>
          )}

          <div className="space-y-2.5 pt-1">
            {hasNextLesson && onNextLesson && !isMistakeMode && (
              <button
                type="button"
                onClick={onNextLesson}
                className="tactile-btn w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
              >
                Следующий урок
              </button>
            )}
            <button
              type="button"
              onClick={onExit}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                hasNextLesson && onNextLesson && !isMistakeMode
                  ? 'text-slate-700 hover:bg-slate-100'
                  : 'tactile-btn bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              К урокам
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  return (
    <div className="min-h-dvh max-w-lg mx-auto flex flex-col">
      <header className="sticky top-0 z-20 bg-paper-glass backdrop-blur-xs px-4 pt-3 pb-2.5 safe-top">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExitRequest}
            className="min-w-11 min-h-11 -ml-2 rounded-xl text-slate-700 hover:bg-slate-200/60 flex items-center justify-center"
            aria-label="Выйти из урока"
          >
            <X className="w-5 h-5" />
          </button>

          <StageProgressBar
            queue={queue}
            stepIndex={stepIndex}
            stepCompleted={checkResult !== null}
            isMistakeMode={isMistakeMode}
          />

          {lesson.theory ? (
            <button
              type="button"
              onClick={() => setTheorySheetOpen(true)}
              className="min-w-11 min-h-11 -mr-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors flex items-center justify-center"
              aria-label="Открыть теорию урока"
              title="Теория"
            >
              <BookOpen className="w-4 h-4" />
            </button>
          ) : (
            <div className="w-11 -mr-2" />
          )}
        </div>

        {/* Filter & Step Navigator Strip */}
        <div className="mt-2 space-y-1.5">
          {hasPartialProgress && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setPracticeFilter('new_only');
                  setQueue(
                    newExercises.map((ex) => ({ exercise: ex, isRetry: false })),
                  );
                  setStepIndex(0);
                  resetStepState();
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  practiceFilter === 'new_only'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Только новые ({newExercises.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setPracticeFilter('all');
                  setQueue(
                    lesson.exercises.map((ex) => ({
                      exercise: ex,
                      isRetry: false,
                    })),
                  );
                  setStepIndex(0);
                  resetStepState();
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  practiceFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Все задания ({lesson.exercises.length})
              </button>
            </div>
          )}

          {queue.length > 1 && (
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {queue.map((item, idx) => {
                const isCurrent = idx === stepIndex;
                const isPassed =
                  sessionPassedIds.has(item.exercise.id) ||
                  Boolean(completedExerciseIds?.has(item.exercise.id));
                const isWrong = sessionWrongIds.has(item.exercise.id);

                let pillCls =
                  'bg-white border-slate-200 text-slate-600 hover:border-blue-400';
                if (isCurrent) {
                  pillCls = 'bg-blue-600 border-blue-600 text-white';
                } else if (isPassed) {
                  pillCls = 'bg-emerald-50 border-emerald-300 text-emerald-800';
                } else if (isWrong) {
                  pillCls = 'bg-amber-50 border-amber-300 text-amber-800';
                }

                return (
                  <button
                    key={`${item.exercise.id}-${item.isRetry ? 'r' : idx}`}
                    type="button"
                    onClick={() => {
                      if (idx === stepIndex) return;
                      setStepIndex(idx);
                      resetStepState();
                    }}
                    className={`min-w-7 h-7 px-1.5 rounded-lg border text-[11px] font-bold tabular-nums shrink-0 transition-colors ${pillCls}`}
                    aria-label={`Перейти к заданию ${idx + 1}`}
                  >
                    {item.isRetry ? `${idx + 1}*` : idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main
        key={`${exercise.id}-${isRetryStep ? 'retry' : 'first'}`}
        className={`flex-1 px-4 pt-3 space-y-4 animate-fadeIn ${
          checkResult ? 'pb-72' : 'pb-28'
        }`}
      >
        {isRetryStep && (
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
            <RotateCcw className="w-3.5 h-3.5" />
            Повтор
          </div>
        )}

        <div className="flex items-start justify-between gap-2">
          <h2 className="text-[17px] font-semibold text-slate-900 leading-snug">
            {exercise.prompt}
          </h2>
          {exercise.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className={`shrink-0 min-w-11 min-h-11 -mr-2 -mt-2 rounded-xl transition-colors flex items-center justify-center ${
                showHint
                  ? 'text-amber-700 bg-amber-50'
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
              aria-label="Подсказка"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          )}
        </div>

        {showHint && exercise.hint && (
          <div className="bg-amber-50 border border-amber-200/80 rounded-xl px-3.5 py-2.5 text-[13px] text-amber-950 leading-snug animate-fadeIn">
            {exercise.hint}
          </div>
        )}

        {exercise.chart && (
          <ChartCard key={`chart-${exercise.id}`} chart={exercise.chart} />
        )}

        {exercise.type === 'multiple_choice' && (
          <MultipleChoice
            key={exercise.id}
            exercise={exercise}
            selectedId={mcSelected}
            locked={checkResult !== null}
            onSelect={setMcSelected}
          />
        )}

        {exercise.type === 'error_spotter' && (
          <ErrorSpotter
            key={exercise.id}
            exercise={exercise}
            selectedWordIndex={errWordSelected}
            correctionValue={errCorrection}
            locked={checkResult !== null}
            onSelectWord={(wordIdx, segIdx) => {
              if (wordIdx !== errWordSelected) {
                setErrCorrection('');
              }
              setErrWordSelected(wordIdx);
              setErrSelected(segIdx);
            }}
            onChangeCorrection={setErrCorrection}
            onGiveUpCorrection={handleCheck}
            onSubmit={handleCheck}
          />
        )}

        {exercise.type === 'chip_builder' && (
          <ChipBuilder
            key={exercise.id}
            exercise={exercise}
            selectedIndices={chipIndices}
            locked={checkResult !== null}
            onChange={setChipIndices}
          />
        )}

        {exercise.type === 'gap_fill' && (
          <GapFill
            key={exercise.id}
            exercise={exercise}
            value={gapValue}
            locked={checkResult !== null}
            isCorrect={checkResult?.isCorrect}
            onChange={setGapValue}
            onSubmit={handleCheck}
          />
        )}

        {exercise.type === 'matching' && (
          <Matching
            key={exercise.id}
            exercise={exercise}
            matchedIds={matchedIds}
            mistakeCount={matchingMistakeCount}
            locked={checkResult !== null}
            onMatch={(id) => setMatchedIds((prev) => [...prev, id])}
            onWrongAttempt={() => setMatchingMistakeCount((c) => c + 1)}
          />
        )}

        {exercise.type === 'open_write' && (
          <OpenWrite
            key={exercise.id}
            exercise={exercise}
            moduleId={lesson.moduleId}
            lessonTitle={lesson.title}
            text={openText}
            revealed={openRevealed}
            locked={checkResult !== null}
            checkedItems={openChecklist}
            markedForRetry={openMarkedForRetry}
            onChangeText={setOpenText}
            onReveal={() => setOpenRevealed(true)}
            onToggleChecklist={(idx) =>
              setOpenChecklist((prev) => {
                const next = [...prev];
                next[idx] = !next[idx];
                return next;
              })
            }
            onToggleRetry={() => setOpenMarkedForRetry((v) => !v)}
          />
        )}
      </main>

      <footer
        className={`fixed bottom-0 inset-x-0 z-30 border-t transition-colors ${
          checkResult
            ? isSelfCheckResult
              ? 'bg-blue-50 border-blue-200'
              : checkResult.isCorrect
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-rose-50 border-rose-200'
            : 'bg-paper-glass backdrop-blur-xs border-slate-200/80'
        }`}
      >
        <div className="max-w-lg mx-auto px-4 pt-3 safe-bottom space-y-3">
          {checkResult && (
            <div className="space-y-1.5 max-h-[38dvh] overflow-y-auto pr-1">
              <div
                className={`flex items-center gap-2 text-sm font-bold ${
                  isSelfCheckResult
                    ? 'text-blue-900'
                    : checkResult.isCorrect
                      ? 'text-emerald-800'
                      : 'text-rose-800'
                }`}
              >
                {isSelfCheckResult ? (
                  <>
                    <ClipboardCheck className="w-5 h-5 shrink-0" />
                    Готово
                  </>
                ) : checkResult.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    Верно
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 shrink-0" />
                    {isRetryStep ? 'Есть ошибка' : 'Повторим в конце урока'}
                  </>
                )}
              </div>

              {checkResult.feedback && (
                <p className="text-[13px] font-medium text-slate-800 leading-snug">
                  {checkResult.feedback}
                </p>
              )}

              {!checkResult.isCorrect &&
                checkResult.correctDisplay &&
                exercise.type !== 'error_spotter' && (
                  <div className="text-[13px] text-rose-900 bg-white/80 dark:bg-black/25 rounded-lg px-2.5 py-1.5 border border-rose-200">
                    <span className="font-semibold">Ответ: </span>
                    {checkResult.correctDisplay}
                  </div>
                )}

              <p className="text-[13px] text-slate-800 leading-snug">
                {exercise.explanation}
              </p>
            </div>
          )}

          {checkResult === null ? (
            <button
              type="button"
              disabled={!canCheck()}
              onClick={handleCheck}
              className="tactile-btn w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-[15px] hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              {exercise.type === 'open_write' ? 'Готово' : 'Проверить'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`tactile-btn w-full py-3.5 rounded-xl text-white font-semibold text-[15px] ${
                isSelfCheckResult
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : checkResult.isCorrect
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              {stepIndex + 1 >= total ? 'Завершить' : 'Дальше'}
            </button>
          )}
        </div>
      </footer>

      {theorySheetOpen && lesson.theory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Теория урока"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setTheorySheetOpen(false)}
        >
          <div
            className="bg-paper rounded-t-3xl sm:rounded-2xl w-full max-w-2xl max-h-[88dvh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 pt-4 pb-3 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
              <h3 className="text-base font-bold text-slate-900 min-w-0 truncate">
                {lesson.title}
              </h3>
              <button
                type="button"
                onClick={() => setTheorySheetOpen(false)}
                className="min-w-11 min-h-11 rounded-xl bg-slate-200/70 text-slate-700 flex items-center justify-center shrink-0"
                aria-label="Закрыть"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-5 py-4 overflow-y-auto flex-1 min-h-0 overscroll-contain safe-bottom">
              <TheoryView
                theory={lesson.theory}
                lessonTitle={lesson.title}
                savedPhraseKeys={savedPhraseKeys}
                onTogglePhrase={onTogglePhrase}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
