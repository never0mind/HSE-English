import { useState } from 'react';
import { BookmarkCheck, BookmarkPlus, Check, Copy, Eye } from 'lucide-react';
import type { OpenWriteExercise } from '../../types/curriculum';
import { formatOpenWriteForChat } from '../../engine/checker';

interface Props {
  exercise: OpenWriteExercise;
  moduleId?: string;
  lessonTitle: string;
  text: string;
  revealed: boolean;
  locked: boolean;
  checkedItems: boolean[];
  markedForRetry: boolean;
  onChangeText: (val: string) => void;
  onReveal: () => void;
  onToggleChecklist: (idx: number) => void;
  onToggleRetry: () => void;
}

export function OpenWrite({
  exercise,
  moduleId,
  lessonTitle,
  text,
  revealed,
  locked,
  checkedItems,
  markedForRetry,
  onChangeText,
  onReveal,
  onToggleChecklist,
  onToggleRetry,
}: Props) {
  const [copied, setCopied] = useState(false);

  const wordCount = text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const handleCopyForChat = async () => {
    const formatted = formatOpenWriteForChat({
      moduleId,
      lessonTitle,
      prompt: exercise.prompt,
      taskInstruction: exercise.taskInstruction,
      userText: text,
      modelAnswer: exercise.modelAnswer,
    });
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt('Скопируй текст для отправки в чат:', formatted);
    }
  };

  const rows =
    exercise.minWords && exercise.minWords >= 180
      ? 10
      : exercise.minWords && exercise.minWords >= 60
        ? 6
        : 4;

  return (
    <div className="space-y-3.5">
      <p className="text-[14px] text-slate-700 leading-snug">
        {exercise.taskInstruction}
      </p>

      <div className="space-y-1.5">
        <textarea
          rows={rows}
          disabled={locked}
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder="Напиши на английском..."
          className="w-full px-4 py-3 rounded-2xl border border-slate-300 bg-white text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/25 disabled:bg-slate-50 disabled:text-slate-600"
        />
        {wordCount > 0 && (
          <div className="flex justify-end px-1">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {wordCount} {exercise.minWords ? `/ ${exercise.minWords}+` : 'слов'}
            </span>
          </div>
        )}
      </div>

      {!revealed ? (
        <button
          type="button"
          disabled={wordCount < 3}
          onClick={onReveal}
          className="tactile-btn w-full py-3 px-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-blue-100 disabled:opacity-45"
        >
          <Eye className="w-4 h-4" />
          Сравнить с эталоном
        </button>
      ) : (
        <div className="space-y-3 animate-fadeIn">
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 space-y-2">
            <p className="text-sm text-slate-900 leading-relaxed font-medium">
              {exercise.modelAnswer}
            </p>
            {exercise.alternativeAnswer && (
              <p className="text-sm text-slate-700 leading-relaxed pt-2 border-t border-emerald-200/70">
                {exercise.alternativeAnswer}
              </p>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 tactile-card">
            {exercise.checklist.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleChecklist(idx)}
                  className="w-full text-left flex items-start gap-2.5 py-1 text-sm"
                >
                  <span
                    className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors ${
                      checked
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="text-slate-800">{item}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={handleCopyForChat}
              className="tactile-btn w-full py-3 px-4 rounded-xl border border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:text-blue-800 text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Скопировано, вставь в чат
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Отправить ответ в чат
                </>
              )}
            </button>

            <button
              type="button"
              disabled={locked}
              onClick={onToggleRetry}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 ${
                markedForRetry
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {markedForRetry ? (
                <>
                  <BookmarkCheck className="w-4 h-4" />
                  Добавлено в ошибки
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4" />
                  В Банк ошибок
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
