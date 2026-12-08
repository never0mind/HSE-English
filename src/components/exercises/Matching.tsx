import { useMemo, useState } from 'react';
import type { MatchingExercise } from '../../types/curriculum';

interface Props {
  exercise: MatchingExercise;
  matchedIds: string[];
  locked: boolean;
  onMatch: (pairId: string) => void;
  onWrongAttempt: () => void;
}

export function Matching({
  exercise,
  matchedIds,
  locked,
  onMatch,
  onWrongAttempt,
}: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{
    left: string;
    right: string;
  } | null>(null);

  // Stable deterministic shuffle for the right column based on pair ids
  const shuffledRight = useMemo(() => {
    const arr = [...exercise.pairs];
    arr.sort((a, b) => {
      const ha = a.right.length * 17 + a.right.charCodeAt(0);
      const hb = b.right.length * 17 + b.right.charCodeAt(0);
      return ha - hb;
    });
    return arr;
  }, [exercise.pairs]);

  const handleRightTap = (rightId: string) => {
    if (locked || !selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      onMatch(rightId);
      setSelectedLeft(null);
      setWrongFlash(null);
    } else {
      onWrongAttempt();
      setWrongFlash({ left: selectedLeft, right: rightId });
      setTimeout(() => {
        setWrongFlash(null);
        setSelectedLeft(null);
      }, 550);
    }
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-500 px-1">
        <div>{exercise.leftHeader}</div>
        <div>{exercise.rightHeader}</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Left column */}
        <div className="space-y-2.5">
          {exercise.pairs.map((p) => {
            const matched = matchedIds.includes(p.id);
            const selected = selectedLeft === p.id;
            const isWrong = wrongFlash?.left === p.id;

            let cls =
              'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
            if (matched) {
              cls =
                'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75';
            } else if (isWrong) {
              cls = 'bg-rose-50 border-rose-400 text-rose-900';
            } else if (selected) {
              cls =
                'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600 font-medium';
            }

            return (
              <button
                key={p.id}
                type="button"
                disabled={locked || matched}
                onClick={() => setSelectedLeft(p.id)}
                className={`w-full text-left px-3 py-3 min-h-14 rounded-xl border text-xs sm:text-sm leading-snug transition-all ${cls}`}
              >
                {p.left}
              </button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2.5">
          {shuffledRight.map((p) => {
            const matched = matchedIds.includes(p.id);
            const isWrong = wrongFlash?.right === p.id;

            let cls =
              'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
            if (matched) {
              cls =
                'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75';
            } else if (isWrong) {
              cls = 'bg-rose-50 border-rose-400 text-rose-900';
            }

            return (
              <button
                key={p.id}
                type="button"
                disabled={locked || matched || !selectedLeft}
                onClick={() => handleRightTap(p.id)}
                className={`w-full text-left px-3 py-3 min-h-14 rounded-xl border text-xs sm:text-sm leading-snug transition-all disabled:cursor-default ${cls}`}
              >
                {p.right}
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-xs text-slate-500 text-center">
        Соединено пар: {matchedIds.length} из {exercise.pairs.length}
      </div>
    </div>
  );
}
