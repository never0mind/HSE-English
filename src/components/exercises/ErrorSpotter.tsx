import type { ErrorSpotterExercise } from '../../types/curriculum';

interface Props {
  exercise: ErrorSpotterExercise;
  selectedIndex: number | null;
  locked: boolean;
  onSelect: (index: number) => void;
}

export function ErrorSpotter({
  exercise,
  selectedIndex,
  locked,
  onSelect,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap gap-2 leading-relaxed tactile-card">
        {exercise.segments.map((seg, idx) => {
          const isSelected = selectedIndex === idx;
          const isError = idx === exercise.errorIndex;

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
              key={idx}
              type="button"
              disabled={locked}
              onClick={() => onSelect(idx)}
              className={`tactile-btn px-3 py-2.5 min-h-11 rounded-xl border text-[15px] ${chipClass}`}
            >
              {seg}
            </button>
          );
        })}
      </div>

      {locked && (
        <div className="text-sm bg-emerald-50/80 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-emerald-950 animate-fadeIn">
          <span className="line-through text-rose-700 mr-1.5">
            {exercise.segments[exercise.errorIndex]}
          </span>
          → <span className="font-semibold">{exercise.correctedSegment}</span>
        </div>
      )}
    </div>
  );
}
