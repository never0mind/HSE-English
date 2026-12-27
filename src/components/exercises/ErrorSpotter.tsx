import { useMemo } from 'react';
import type { ErrorSpotterExercise } from '../../types/curriculum';
import {
  needsErrorSpotterTypedCorrection,
  splitErrorSpotterToWords,
} from '../../engine/checker';

interface Props {
  exercise: ErrorSpotterExercise;
  selectedWordIndex: number | null;
  correctionValue: string;
  locked: boolean;
  onSelectWord: (wordIndex: number, segmentIndex: number) => void;
  onChangeCorrection: (val: string) => void;
  onGiveUpCorrection?: () => void;
  onSubmit?: () => void;
}

export function ErrorSpotter({
  exercise,
  selectedWordIndex,
  correctionValue,
  locked,
  onSelectWord,
  onChangeCorrection,
  onGiveUpCorrection,
  onSubmit,
}: Props) {
  const tokens = useMemo(
    () => splitErrorSpotterToWords(exercise.segments, exercise.errorIndex),
    [exercise.segments, exercise.errorIndex],
  );
  const selectedSegmentText =
    selectedWordIndex !== null && tokens[selectedWordIndex]
      ? exercise.segments[tokens[selectedWordIndex].segmentIndex]
      : '';

  const needsTyped = needsErrorSpotterTypedCorrection(exercise);

  return (
    <div className="space-y-3">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-1.5 leading-relaxed tactile-card">
        {tokens.map((tok, wIdx) => {
          const isSelected = selectedWordIndex === wIdx;
          const isError = tok.isErrorWord;

          let chipClass =
            'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-400';
          if (locked) {
            if (isError) {
              chipClass =
                'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
            } else if (isSelected && !isError) {
              chipClass = 'bg-rose-50 border-rose-400 text-rose-900 line-through';
            } else {
              chipClass = 'bg-slate-50 border-slate-200/70 text-slate-400';
            }
          } else if (isSelected) {
            chipClass =
              'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600 font-medium';
          }

          return (
            <button
              key={wIdx}
              type="button"
              disabled={locked}
              onClick={() => onSelectWord(wIdx, tok.segmentIndex)}
              className={`tactile-btn px-2.5 py-2 min-h-10 rounded-xl border text-[15px] ${chipClass}`}
            >
              {tok.text}
            </button>
          );
        })}
      </div>

      {!locked && selectedWordIndex !== null && needsTyped && (
        <div className="bg-blue-50/60 border border-blue-200 rounded-2xl p-3.5 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-blue-900">
              {selectedSegmentText
                ? `Замени «${selectedSegmentText}» на:`
                : 'Впиши правильный вариант:'}
            </label>
            {onGiveUpCorrection && (
              <button
                type="button"
                onClick={onGiveUpCorrection}
                className="text-[11px] font-semibold text-slate-600 hover:text-slate-900 underline"
              >
                Не знаю, показать ответ
              </button>
            )}
          </div>
          <input
            type="text"
            value={correctionValue}
            onChange={(e) => onChangeCorrection(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && correctionValue.trim() && onSubmit) {
                e.preventDefault();
                onSubmit();
              }
            }}
            enterKeyHint="done"
            placeholder="Исправленное слово или фраза..."
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/25"
          />
        </div>
      )}

      {locked && (
        <div className="text-sm bg-emerald-50/80 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-emerald-950 animate-fadeIn">
          <span className="line-through text-rose-700 mr-2">
            {exercise.segments[exercise.errorIndex]}
          </span>
          <span className="font-semibold">{exercise.correctedSegment}</span>
        </div>
      )}
    </div>
  );
}
