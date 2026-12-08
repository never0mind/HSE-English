import { RotateCcw } from 'lucide-react';
import type { ChipBuilderExercise } from '../../types/curriculum';
import { joinChips } from '../../engine/checker';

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
  const selectedChips = selectedIndices.map((idx) => exercise.chips[idx]);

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
        <div className="bg-blue-50/70 border border-blue-100 rounded-xl px-3.5 py-2.5 text-sm text-blue-950">
          {exercise.cue}
        </div>
      )}

      {/* Answer Drop Area */}
      <div className="min-h-24 bg-white border-2 border-dashed border-slate-300 rounded-2xl p-3 flex flex-wrap content-start gap-2 relative">
        {selectedIndices.length === 0 ? (
          <span className="text-sm text-slate-400 self-center mx-auto">
            Нажимай на слова ниже, чтобы собрать фразу
          </span>
        ) : (
          selectedIndices.map((chipIdx, pos) => (
            <button
              key={`${chipIdx}-${pos}`}
              type="button"
              disabled={locked}
              onClick={() => handleRemove(pos)}
              className="px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium shadow-xs active:scale-95 transition-transform disabled:opacity-85"
            >
              {exercise.chips[chipIdx]}
            </button>
          ))
        )}
      </div>

      {selectedIndices.length > 0 && !locked && (
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span className="truncate pr-2">
            Итого: <strong className="text-slate-700">{joinChips(selectedChips)}</strong>
          </span>
          <button
            type="button"
            onClick={() => onChange([])}
            className="shrink-0 inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 py-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Сбросить
          </button>
        </div>
      )}

      {/* Word Bank */}
      <div className="flex flex-wrap gap-2 pt-1">
        {exercise.chips.map((chip, idx) => {
          const used = selectedIndices.includes(idx);
          return (
            <button
              key={`${chip}-${idx}`}
              type="button"
              disabled={locked || used}
              onClick={() => handleAdd(idx)}
              className={`px-3.5 py-2.5 min-h-11 rounded-xl border text-sm font-medium transition-all active:scale-95 ${
                used
                  ? 'bg-slate-100 border-slate-200 text-transparent select-none'
                  : 'bg-white border-slate-300 text-slate-800 hover:border-blue-500 shadow-2xs'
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
