import { useEffect, useMemo, useRef, useState } from 'react';
import type { MatchingExercise } from '../../types/curriculum';

interface Props {
  exercise: MatchingExercise;
  matchedIds: string[];
  mistakeCount: number;
  locked: boolean;
  onMatch: (pairId: string) => void;
  onWrongAttempt: () => void;
}

export function Matching({
  exercise,
  matchedIds,
  mistakeCount,
  locked,
  onMatch,
  onWrongAttempt,
}: Props) {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{
    left: string;
    right: string;
  } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Deterministic non-identity shuffle for the right column
  const shuffledRight = useMemo(() => {
    const arr = [...exercise.pairs];
    if (arr.length <= 1) return arr;
    arr.sort((a, b) => {
      let ha = 0;
      let hb = 0;
      for (let i = 0; i < a.id.length; i++) ha = (ha * 31 + a.id.charCodeAt(i)) % 997;
      for (let i = 0; i < b.id.length; i++) hb = (hb * 31 + b.id.charCodeAt(i)) % 997;
      return ha - hb;
    });
    const isSameOrder = arr.every((p, idx) => p.id === exercise.pairs[idx].id);
    if (isSameOrder) {
      const first = arr.shift();
      if (first) arr.push(first);
    }
    return arr;
  }, [exercise.pairs]);

  const tryResolve = (leftId: string, rightId: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (leftId === rightId) {
      onMatch(rightId);
      setSelectedLeft(null);
      setSelectedRight(null);
      setWrongFlash(null);
    } else {
      onWrongAttempt();
      setWrongFlash({ left: leftId, right: rightId });
      timerRef.current = window.setTimeout(() => {
        setWrongFlash(null);
        setSelectedLeft(null);
        setSelectedRight(null);
        timerRef.current = null;
      }, 500);
    }
  };

  const handleLeftTap = (leftId: string) => {
    if (locked || matchedIds.includes(leftId)) return;
    if (selectedRight) {
      tryResolve(leftId, selectedRight);
    } else {
      setSelectedLeft(leftId === selectedLeft ? null : leftId);
    }
  };

  const handleRightTap = (rightId: string) => {
    if (locked || matchedIds.includes(rightId)) return;
    if (selectedLeft) {
      tryResolve(selectedLeft, rightId);
    } else {
      setSelectedRight(rightId === selectedRight ? null : rightId);
    }
  };

  return (
    <div className="space-y-3">
      <div className="text-xs text-slate-500">
        Выбери карточку в одной колонке и нажми на её пару в другой:
      </div>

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
                onClick={() => handleLeftTap(p.id)}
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
            const selected = selectedRight === p.id;
            const isWrong = wrongFlash?.right === p.id;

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
                onClick={() => handleRightTap(p.id)}
                className={`w-full text-left px-3 py-3 min-h-14 rounded-xl border text-xs sm:text-sm leading-snug transition-all ${cls}`}
              >
                {p.right}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Соединено пар: {matchedIds.length} из {exercise.pairs.length}
        </span>
        {mistakeCount > 0 && (
          <span className="text-rose-600 font-medium">
            Промахов: {mistakeCount}
          </span>
        )}
      </div>
    </div>
  );
}
