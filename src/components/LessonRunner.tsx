import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { SOURCE_LABELS } from '../types/curriculum';
import type { Exercise, Lesson } from '../types/curriculum';
import {
  checkChipBuilder,
  checkErrorSpotter,
  checkGapFill,
  checkMatching,
  checkMultipleChoice,
} from '../engine/checker';
import type { CheckResult } from '../engine/checker';
import { ChartCard } from './ChartCard';
import { MultipleChoice } from './exercises/MultipleChoice';
import { ErrorSpotter } from './exercises/ErrorSpotter';
import { ChipBuilder } from './exercises/ChipBuilder';
import { GapFill } from './exercises/GapFill';
import { Matching } from './exercises/Matching';
import { OpenWrite } from './exercises/OpenWrite';

interface Props {
  lesson: Lesson;
  isMistakeMode?: boolean;
  onRecordMistake: (lessonId: string, exerciseId: string) => void;
  onClearMistake: (exerciseId: string) => void;
  onComplete: (accuracy: number) => void;
  onExit: () => void;
}

export function LessonRunner({
  lesson,
  isMistakeMode = false,
  onRecordMistake,
  onClearMistake,
  onComplete,
  onExit,
}: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [gradedTotal, setGradedTotal] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Per-step state
  const [showHint, setShowHint] = useState(false);
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [isSelfCheckResult, setIsSelfCheckResult] = useState(false);
  const [mcSelected, setMcSelected] = useState<string | null>(null);
  const [errSelected, setErrSelected] = useState<number | null>(null);
  const [chipIndices, setChipIndices] = useState<number[]>([]);
  const [gapValue, setGapValue] = useState('');
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchingMistakeCount, setMatchingMistakeCount] = useState(0);
  const [openText, setOpenText] = useState('');
  const [openRevealed, setOpenRevealed] = useState(false);
  const [openChecklist, setOpenChecklist] = useState<boolean[]>([]);
  const [openMarkedForRetry, setOpenMarkedForRetry] = useState(false);

  const exercise: Exercise | undefined = lesson.exercises[stepIndex];
  const total = lesson.exercises.length;

  const resetStepState = () => {
    setShowHint(false);
    setCheckResult(null);
    setIsSelfCheckResult(false);
    setMcSelected(null);
    setErrSelected(null);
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
        return errSelected !== null;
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
          ? 'Задание добавлено в Банк ошибок, чтобы вернуться и переписать его позже.'
          : 'Самопроверка завершена. Если хочешь детальный разбор — скопируй ответ мне в чат.',
      };
      setCheckResult(result);
      if (openMarkedForRetry) {
        onRecordMistake(lesson.id, exercise.id);
      } else {
        onClearMistake(exercise.id);
      }
      return;
    }

    setIsSelfCheckResult(false);
    switch (exercise.type) {
      case 'multiple_choice':
        result = checkMultipleChoice(exercise, mcSelected ?? '');
        break;
      case 'error_spotter':
        result = checkErrorSpotter(exercise, errSelected ?? -1);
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
    setGradedTotal((t) => t + 1);

    if (result.isCorrect) {
      setCorrectCount((c) => c + 1);
      onClearMistake(exercise.id);
    } else {
      onRecordMistake(lesson.id, exercise.id);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 >= total) {
      const accuracy =
        gradedTotal > 0 ? Math.round((correctCount / gradedTotal) * 100) : 100;
      setFinished(true);
      onComplete(accuracy);
    } else {
      setStepIndex((i) => i + 1);
      resetStepState();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExitRequest = () => {
    if (stepIndex > 0 && !finished) {
      if (
        !window.confirm(
          'Выйти из урока? Прогресс текущего прохождения не сохранится.',
        )
      ) {
        return;
      }
    }
    onExit();
  };

  if (finished) {
    const accuracy =
      gradedTotal > 0 ? Math.round((correctCount / gradedTotal) * 100) : 100;
    return (
      <div className="min-h-dvh max-w-lg mx-auto px-4 flex flex-col justify-center safe-top safe-bottom">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center space-y-5 shadow-xs">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">
              {isMistakeMode ? 'Ошибки отработаны!' : 'Урок пройден!'}
            </h2>
            <p className="text-sm text-slate-500">{lesson.title}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-2xl p-3.5">
              <div className="text-2xl font-bold text-blue-700">{accuracy}%</div>
              <div className="text-xs text-slate-500 mt-0.5">
                Точность (автопроверка)
              </div>
            </div>
            <div className="bg-slate-50 rounded-2xl p-3.5">
              <div className="text-2xl font-bold text-slate-900">
                {correctCount}/{gradedTotal}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Верно с 1 раза</div>
            </div>
          </div>

          {lesson.keyTakeaway && (
            <div className="text-left bg-blue-50/70 border border-blue-100 rounded-2xl p-4 space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-blue-800">
                Главное из урока
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {lesson.keyTakeaway}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={onExit}
            className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 active:scale-[0.99] transition-all"
          >
            Вернуться к карте
          </button>
        </div>
      </div>
    );
  }

  if (!exercise) return null;

  const srcMeta = SOURCE_LABELS[exercise.source];
  const progressPct = Math.round(
    ((stepIndex + (checkResult ? 1 : 0)) / Math.max(total, 1)) * 100,
  );

  return (
    <div className="min-h-dvh max-w-lg mx-auto flex flex-col">
      {/* Sticky Top Progress Bar */}
      <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-xs px-4 pt-3 pb-2.5 safe-top border-b border-slate-200/70">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExitRequest}
            className="p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-200/60"
            aria-label="Выйти из урока"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {stepIndex + 1}/{total}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 px-4 pt-4 space-y-4 transition-all ${
          checkResult ? 'pb-72' : 'pb-28'
        }`}
      >
        {/* Meta & Hint */}
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${srcMeta.badgeClass}`}
          >
            {srcMeta.short}
            {exercise.sourceRef ? ` · ${exercise.sourceRef}` : ''}
          </span>
          {exercise.hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700 py-1.5 px-2 -mr-2 rounded-lg"
            >
              <HelpCircle className="w-4 h-4" />
              Подсказка
            </button>
          )}
        </div>

        <h2 className="text-[17px] font-semibold text-slate-900 leading-snug">
          {exercise.prompt}
        </h2>

        {showHint && exercise.hint && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
            {exercise.hint}
          </div>
        )}

        {exercise.chart && (
          <ChartCard key={`chart-${exercise.id}`} chart={exercise.chart} />
        )}

        {/* Active Exercise */}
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
            selectedIndex={errSelected}
            locked={checkResult !== null}
            onSelect={setErrSelected}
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
            lessonTitle={lesson.title}
            text={openText}
            revealed={openRevealed}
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

      {/* Sticky Bottom Action & Feedback Sheet */}
      <footer
        className={`fixed bottom-0 inset-x-0 z-30 border-t transition-colors ${
          checkResult
            ? isSelfCheckResult
              ? 'bg-blue-50 border-blue-200'
              : checkResult.isCorrect
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-rose-50 border-rose-200'
            : 'bg-[#FAF9F6]/95 backdrop-blur-xs border-slate-200'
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
                    Самопроверка завершена
                  </>
                ) : checkResult.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    Верно!
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 shrink-0" />
                    Есть ошибка — добавлено в Банк ошибок
                  </>
                )}
              </div>
              {checkResult.feedback && (
                <p className="text-xs font-medium text-slate-800 leading-relaxed">
                  {checkResult.feedback}
                </p>
              )}
              {!checkResult.isCorrect && checkResult.correctDisplay && (
                <div className="text-xs text-rose-900 bg-white/75 rounded-lg px-2.5 py-1.5 border border-rose-200">
                  <span className="font-semibold">Правильный вариант: </span>
                  {checkResult.correctDisplay}
                </div>
              )}
              <p className="text-xs text-slate-700 leading-relaxed">
                {exercise.explanation}
              </p>
            </div>
          )}

          {checkResult === null ? (
            <button
              type="button"
              disabled={!canCheck()}
              onClick={handleCheck}
              className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-semibold text-[15px] hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 active:scale-[0.99] transition-all"
            >
              {exercise.type === 'open_write'
                ? 'Завершить задание'
                : 'Проверить'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className={`w-full py-3.5 rounded-xl text-white font-semibold text-[15px] active:scale-[0.99] transition-all ${
                isSelfCheckResult
                  ? 'bg-blue-600 hover:bg-blue-700'
                  : checkResult.isCorrect
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-rose-600 hover:bg-rose-700'
              }`}
            >
              {stepIndex + 1 >= total ? 'Завершить урок' : 'Дальше'}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
