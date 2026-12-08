import type { GapFillExercise } from '../../types/curriculum';
import { normalizeAnswer } from '../../engine/checker';

interface Props {
  exercise: GapFillExercise;
  value: string;
  locked: boolean;
  isCorrect?: boolean;
  onChange: (val: string) => void;
  onSubmit?: () => void;
}

export function GapFill({
  exercise,
  value,
  locked,
  isCorrect,
  onChange,
  onSubmit,
}: Props) {
  const parts = exercise.sentenceWithGap.split('___');
  const before = parts[0] ?? '';
  const after = parts.slice(1).join('___');

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 text-[16px] leading-relaxed text-slate-800">
        <span>{before}</span>
        <span
          className={`inline-block mx-1 px-2.5 py-0.5 rounded-lg border font-semibold min-w-20 text-center ${
            locked
              ? isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                : 'bg-rose-50 border-rose-400 text-rose-900'
              : value
                ? 'bg-blue-50 border-blue-500 text-blue-900'
                : 'bg-slate-100 border-slate-300 text-slate-400'
          }`}
        >
          {value || '___'}
        </span>
        <span>{after}</span>
      </div>

      {exercise.inputMode === 'choice' && exercise.options ? (
        <div className="grid grid-cols-2 gap-2.5">
          {exercise.options.map((opt) => {
            const isSelected = value === opt;
            const isRightOpt = exercise.acceptedAnswers.some(
              (a) => normalizeAnswer(a) === normalizeAnswer(opt),
            );
            let cls =
              'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
            if (locked) {
              if (isRightOpt) {
                cls =
                  'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              } else if (isSelected && !isRightOpt) {
                cls = 'bg-rose-50 border-rose-400 text-rose-900';
              } else {
                cls = 'bg-white border-slate-200 text-slate-400';
              }
            } else if (isSelected) {
              cls =
                'bg-blue-50 border-blue-600 text-blue-950 ring-1 ring-blue-600 font-medium';
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={locked}
                onClick={() => onChange(opt)}
                className={`px-3.5 py-3 min-h-12 rounded-xl border text-sm transition-all active:scale-[0.98] ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5">
          <label className="block text-xs text-slate-500">
            Введи слово/фразу (тренируем правописание):
          </label>
          <input
            type="text"
            disabled={locked}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === 'Enter' &&
                !locked &&
                value.trim().length > 0 &&
                onSubmit
              ) {
                e.preventDefault();
                onSubmit();
              }
            }}
            enterKeyHint="done"
            placeholder={exercise.placeholder ?? 'Введи ответ на английском...'}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
          />
        </div>
      )}
    </div>
  );
}
