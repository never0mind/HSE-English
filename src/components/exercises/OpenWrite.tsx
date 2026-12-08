import { useState } from 'react';
import { BookmarkPlus, Check, Copy, Eye } from 'lucide-react';
import type { OpenWriteExercise } from '../../types/curriculum';
import { formatOpenWriteForChat } from '../../engine/checker';

interface Props {
  exercise: OpenWriteExercise;
  lessonTitle: string;
  text: string;
  revealed: boolean;
  checkedItems: boolean[];
  markedForRetry: boolean;
  onChangeText: (val: string) => void;
  onReveal: () => void;
  onToggleChecklist: (idx: number) => void;
  onToggleRetry: () => void;
}

export function OpenWrite({
  exercise,
  lessonTitle,
  text,
  revealed,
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

  return (
    <div className="space-y-4">
      <div className="bg-blue-50/70 border border-blue-100 rounded-xl px-3.5 py-2.5 text-sm text-blue-950 leading-snug">
        {exercise.taskInstruction}
      </div>

      <div className="space-y-1.5">
        <textarea
          rows={4}
          value={text}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder={
            exercise.placeholder ??
            'Напиши 1–2 предложения на английском, опираясь на данные...'
          }
          className="w-full px-4 py-3 rounded-2xl border border-slate-300 bg-white text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
        />
        <div className="flex items-center justify-between text-xs text-slate-500 px-1">
          <span>Слов: {wordCount}</span>
          {exercise.minWords && (
            <span>Ориентир: от {exercise.minWords} слов</span>
          )}
        </div>
      </div>

      {!revealed ? (
        <button
          type="button"
          disabled={wordCount < 3}
          onClick={onReveal}
          className="w-full py-3 px-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-800 font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-blue-100 disabled:opacity-45 transition-colors"
        >
          <Eye className="w-4 h-4" />
          Сравнить с эталоном и чек-листом
        </button>
      ) : (
        <div className="space-y-3.5 animate-fadeIn">
          {/* Model Answer */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Эталон из памятки
            </div>
            <p className="text-sm text-slate-900 leading-relaxed font-medium">
              {exercise.modelAnswer}
            </p>
            {exercise.alternativeAnswer && (
              <div className="pt-2 border-t border-emerald-200/70">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 mb-0.5">
                  Альтернативная формулировка
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {exercise.alternativeAnswer}
                </p>
              </div>
            )}
          </div>

          {/* Interactive Self-Check Checklist */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Проверь себя по чек-листу:
            </div>
            {exercise.checklist.map((item, idx) => {
              const checked = Boolean(checkedItems[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onToggleChecklist(idx)}
                  className="w-full text-left flex items-start gap-2.5 py-1 text-sm text-slate-800"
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
                  <span className={checked ? 'text-slate-900' : 'text-slate-600'}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleCopyForChat}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-800 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Скопировано! Вставь мне в чат для разбора
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Скопировать ответ для проверки в чат
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleRetry}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                markedForRetry
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300'
              }`}
            >
              <BookmarkPlus className="w-4 h-4" />
              {markedForRetry
                ? 'Отмечено: добавится в Банк ошибок для переписывания'
                : 'Добавить в Банк ошибок, чтобы переписать позже'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
