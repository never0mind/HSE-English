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
    <div className="space-y-2.5">
      {exercise.contextSentence && (
        <div className="bg-slate-100/80 rounded-xl px-4 py-3 text-sm text-slate-800 leading-relaxed mb-1">
          {exercise.contextSentence}
        </div>
      )}
      {exercise.options.map((option) => {
        const isSelected = selectedId === option.id;
        const isCorrect = option.id === exercise.correctOptionId;

        let cardClass =
          'bg-white border-slate-200 text-slate-800 hover:border-slate-300';
        if (locked) {
          if (isCorrect) {
            cardClass =
              'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
          } else if (isSelected && !isCorrect) {
            cardClass = 'bg-rose-50 border-rose-400 text-rose-900';
          } else {
            cardClass = 'bg-white border-slate-200/70 text-slate-400';
          }
        } else if (isSelected) {
          cardClass =
            'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600 font-medium';
        }

        return (
          <button
            key={option.id}
            type="button"
            disabled={locked}
            onClick={() => onSelect(option.id)}
            className={`tactile-btn w-full text-left px-4 py-3.5 min-h-12 rounded-2xl border text-[15px] leading-snug ${cardClass}`}
          >
            {option.text}
          </button>
        );
      })}
    </div>
  );
}
