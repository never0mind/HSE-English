import type { MultipleChoiceExercise } from '../../types/curriculum';

interface Props {
  exercise: MultipleChoiceExercise;
  selectedId: string | null;
  locked: boolean;
  onSelect: (optionId: string) => void;
}

export function MultipleChoice({
  exercise,
  selectedId,
  locked,
  onSelect,
}: Props) {
  return (
    <div className="space-y-3">
      {exercise.contextSentence && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 leading-relaxed">
          {exercise.contextSentence}
        </div>
      )}
      <div className="space-y-2.5">
        {exercise.options.map((option) => {
          const isSelected = selectedId === option.id;
          const isCorrect = option.id === exercise.correctOptionId;

          let cardClass =
            'bg-white border-slate-200 text-slate-800 hover:border-blue-300';
          if (locked) {
            if (isCorrect) {
              cardClass =
                'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
            } else if (isSelected && !isCorrect) {
              cardClass = 'bg-rose-50 border-rose-400 text-rose-900';
            } else {
              cardClass = 'bg-white border-slate-200 text-slate-400';
            }
          } else if (isSelected) {
            cardClass =
              'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600';
          }

          return (
            <button
              key={option.id}
              type="button"
              disabled={locked}
              onClick={() => onSelect(option.id)}
              className={`w-full text-left px-4 py-3.5 min-h-12 rounded-xl border text-[15px] leading-snug transition-all active:scale-[0.99] ${cardClass}`}
            >
              {option.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
