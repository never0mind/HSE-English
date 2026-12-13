import { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import type { ChipBuilderExercise } from '../../types/curriculum';

interface Props {
  exercise: ChipBuilderExercise;
  selectedIndices: number[];
  locked: boolean;
  onChange: (indices: number[]) => void;
}

function hashChipOrder(seed: string, text: string, idx: number): number {
  const full = `${seed}:${idx}:${text}`;
  let h = 2166136261;
  for (let i = 0; i < full.length; i++) {
    h ^= full.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function ChipBuilder({
  exercise,
  selectedIndices,
  locked,
  onChange,
}: Props) {
  const shuffledBank = useMemo(() => {
    const items = exercise.chips.map((chip, origIdx) => ({
      chip,
      origIdx,
      sortKey: hashChipOrder(exercise.id, chip, origIdx),
    }));
    items.sort((a, b) => a.sortKey - b.sortKey);
    const sameOrder = items.every((it, idx) => it.origIdx === idx);
    if (sameOrder && items.length > 1) {
      const first = items.shift();
      if (first) items.push(first);
    }
    return items;
  }, [exercise.id, exercise.chips]);

  const handleAdd = (origIdx: number) => {
    if (locked || selectedIndices.includes(origIdx)) return;
    onChange([...selectedIndices, origIdx]);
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
        <p className="text-[15px] text-slate-700 leading-snug">{exercise.cue}</p>
      )}

      {/* Clean Answer Area — no gray placeholder text */}
      <div className="space-y-1.5">
        <div className="min-h-20 bg-white border border-slate-300 rounded-2xl p-3 flex flex-wrap content-start gap-2 tactile-card">
          {selectedIndices.map((chipIdx, pos) => (
            <button
              key={`${chipIdx}-${pos}`}
              type="button"
              disabled={locked}
              onClick={() => handleRemove(pos)}
              className="tactile-btn px-3 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium disabled:opacity-90"
            >
              {exercise.chips[chipIdx]}
            </button>
          ))}
        </div>

        {selectedIndices.length > 0 && !locked && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => onChange([])}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 py-1 px-2 rounded-lg"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Очистить
            </button>
          </div>
        )}
      </div>

      {/* Shuffled Word Bank */}
      <div className="flex flex-wrap gap-2">
        {shuffledBank.map(({ chip, origIdx }) => {
          const used = selectedIndices.includes(origIdx);
          return (
            <button
              key={`${chip}-${origIdx}`}
              type="button"
              disabled={locked || used}
              onClick={() => handleAdd(origIdx)}
              className={`px-3.5 py-2.5 min-h-11 rounded-xl border text-sm font-medium transition-all ${
                used
                  ? 'bg-slate-100 border-slate-200 text-transparent select-none'
                  : 'tactile-btn bg-white border-slate-300 text-slate-900 hover:border-blue-500'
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
