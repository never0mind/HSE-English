import { RotateCcw } from 'lucide-react';
import type { ChipBuilderExercise } from '../../types/curriculum';

interface Props {
  exercise: ChipBuilderExercise;
  selectedIndices: number[];
  locked: boolean;
  onChange: (indices: number[]) => void;
}

export function ChipBuilder({
  exercise,
  selectedIndices,
  locked,
  onChange,
}: Props) {
  const handleAdd = (idx: number) => {
    if (locked || selectedIndices.includes(idx)) return;
    onChange([...selectedIndices, idx]);
  };

  const handleRemove = (pos: number) => {
    if (locked) return;
    const next = [...selectedIndices];
    next.splice(pos, 1);
    onChange(next);
  };

  return (
    <div className="space-y-3.5">
      {exercise.cue && (
        <p className="text-sm text-slate-600 leading-relaxed">{exercise.cue}</p>
      )}

      {/* Answer Area */}
      <div className="space-y-1.5">
        <div className="min-h-24 bg-white border border-slate-300 rounded-2xl p-3 flex flex-wrap content-start gap-2 tactile-card">
          {selectedIndices.length === 0 ? (
            <span className="text-sm text-slate-400 self-center mx-auto">
              Нажимай на блоки ниже
            </span>
          ) : (
            selectedIndices.map((chipIdx, pos) => (
              <button
                key={`${chipIdx}-${pos}`}
                type="button"
                disabled={locked}
                onClick={() => handleRemove(pos)}
                className="tactile-btn px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium disabled:opacity-90"
              >
                {exercise.chips[chipIdx]}
              </button>
            ))
          )}
        </div>

        {selectedIndices.length > 0 && !locked && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onChange([])}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 py-1 px-2 rounded-lg"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Сбросить
            </button>
          </div>
        )}
      </div>

      {/* Word Bank */}
      <div className="flex flex-wrap gap-2 pt-0.5">
        {exercise.chips.map((chip, idx) => {
          const used = selectedIndices.includes(idx);
          return (
            <button
              key={`${chip}-${idx}`}
              type="button"
              disabled={locked || used}
              onClick={() => handleAdd(idx)}
              className={`px-3.5 py-2.5 min-h-11 rounded-xl border text-sm font-medium transition-all ${
                used
                  ? 'bg-slate-100 border-slate-200 text-transparent select-none'
                  : 'tactile-btn bg-white border-slate-300 text-slate-800 hover:border-blue-500'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>
    </div>
  );
}
