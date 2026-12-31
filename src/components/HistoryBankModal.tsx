import { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Copy,
  FileText,
  Play,
  Plus,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { inferModuleId } from '../engine/storage';
import type { SavedPhrase, WritingEntry } from '../engine/storage';
import {
  CORE_EXAM_PHRASES,
  CORE_TASK2_PHRASES,
} from '../engine/phraseDrill';
import {
  formatSavedPhrasesForChat,
  formatWritingHistoryForChat,
} from '../engine/checker';

interface Props {
  activeModuleId: string;
  writingHistory: WritingEntry[];
  savedPhrases: SavedPhrase[];
  onDeleteWriting: (entryId: string) => void;
  onAddPhrase: (
    phrase: string,
    meaning: string,
    note?: string,
    moduleId?: string,
  ) => void;
  onRemovePhrase: (phrase: SavedPhrase) => void;
  onUpdatePhraseNote: (phraseId: string, note: string) => void;
  onToggleStarPhrase?: (phraseId: string) => void;
  onStartCorePhraseDrill?: (moduleId: string) => void;
  onStartStarredPhraseDrill?: (moduleFilter?: string) => void;
  onStartPhraseDrill?: (moduleFilter?: string) => void;
  onClose: () => void;
}

export function HistoryBankModal({
  activeModuleId,
  writingHistory,
  savedPhrases,
  onDeleteWriting,
  onAddPhrase,
  onRemovePhrase,
  onUpdatePhraseNote,
  onToggleStarPhrase,
  onStartCorePhraseDrill,
  onStartStarredPhraseDrill,
  onStartPhraseDrill,
  onClose,
}: Props) {
  const [tab, setTab] = useState<'answers' | 'phrases'>('answers');
  const [moduleFilter, setModuleFilter] = useState<
    'all' | 'module-1-task1' | 'module-2-task2'
  >('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [newPhrase, setNewPhrase] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const copyText = async (key: string, text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      window.prompt('Скопируй текст для отправки в чат:', text);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filteredHistory = writingHistory.filter((e) =>
    moduleFilter === 'all'
      ? true
      : inferModuleId(e.lessonId, e.moduleId) === moduleFilter,
  );

  const filteredPhrases = savedPhrases.filter((p) =>
    moduleFilter === 'all'
      ? true
      : (p.moduleId ?? 'module-1-task1') === moduleFilter,
  );

  const starredCount = filteredPhrases.filter((p) => p.starred).length;

  const selectedEntries =
    selectedIds.length > 0
      ? filteredHistory.filter((e) => selectedIds.includes(e.id))
      : filteredHistory.slice(0, 5);

  const handleAddManualPhrase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhrase.trim()) return;
    const targetMod =
      moduleFilter === 'all' ? activeModuleId : moduleFilter;
    onAddPhrase(
      newPhrase.trim(),
      newMeaning.trim() || 'Фраза для повторения',
      undefined,
      targetMod,
    );
    setNewPhrase('');
    setNewMeaning('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Мои ответы и банк фраз"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-xl max-h-[88dvh] flex flex-col shadow-xl safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-4 pb-3 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <h2 className="text-base font-bold text-slate-900">
            Мои ответы и банк фраз
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-w-10 min-h-10 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center"
            aria-label="Закрыть"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTab('answers')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              tab === 'answers'
                ? 'bg-slate-900 dark:bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            История ответов ({writingHistory.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('phrases')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
              tab === 'phrases'
                ? 'bg-slate-900 dark:bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            Банк фраз ({savedPhrases.length})
          </button>
        </div>

        <div className="px-5 pt-2 flex items-center gap-1.5 shrink-0">
          {(
            [
              { id: 'all', label: 'Все' },
              { id: 'module-1-task1', label: 'Task 1' },
              { id: 'module-2-task2', label: 'Task 2' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setModuleFilter(f.id);
                setSelectedIds([]);
              }}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                moduleFilter === f.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {tab === 'answers' ? (
            filteredHistory.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center space-y-1.5">
                <p className="text-sm font-semibold text-slate-800">
                  Пока нет сохранённых письменных ответов
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Когда напишешь абзац в любом задании в конце урока и нажмёшь «Готово», ответ автоматически появится здесь.
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIds(
                        selectedIds.length === filteredHistory.length
                          ? []
                          : filteredHistory.map((e) => e.id),
                      )
                    }
                    className="text-xs font-semibold text-blue-700 hover:underline"
                  >
                    {selectedIds.length === filteredHistory.length
                      ? 'Снять выделение'
                      : 'Выбрать все'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        'all-answers',
                        formatWritingHistoryForChat(selectedEntries),
                      )
                    }
                    className="tactile-btn px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                  >
                    {copiedKey === 'all-answers' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Скопировано ({selectedEntries.length})
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {selectedIds.length > 0
                          ? `Скопировать выбранные (${selectedIds.length})`
                          : `Скопировать последние (${selectedEntries.length})`}
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {filteredHistory.map((entry) => {
                    const checked = selectedIds.includes(entry.id);
                    const isT2 =
                      inferModuleId(entry.lessonId, entry.moduleId) ===
                      'module-2-task2';
                    return (
                      <div
                        key={entry.id}
                        className={`rounded-2xl border p-3.5 space-y-2 transition-colors ${
                          checked
                            ? 'border-blue-400 bg-blue-50/40'
                            : 'border-slate-200 bg-slate-50/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <label className="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSelect(entry.id)}
                              className="mt-0.5 rounded border-slate-300"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
                                    isT2
                                      ? 'bg-indigo-100 text-indigo-800'
                                      : 'bg-blue-100 text-blue-800'
                                  }`}
                                >
                                  {isT2 ? 'Task 2' : 'Task 1'}
                                </span>
                                <span className="text-xs font-bold text-slate-900 truncate">
                                  {entry.lessonTitle}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-600 mt-0.5">
                                {entry.savedAt.slice(0, 10)}, {entry.prompt}
                              </div>
                            </div>
                          </label>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                copyText(
                                  entry.id,
                                  formatWritingHistoryForChat([entry]),
                                )
                              }
                              className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200/70"
                              title="Скопировать этот ответ в чат"
                              aria-label="Скопировать ответ"
                            >
                              {copiedKey === entry.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteWriting(entry.id)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                              title="Удалить из истории"
                              aria-label="Удалить ответ"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-[13px] text-slate-900 leading-relaxed bg-white rounded-xl border border-slate-200/80 p-2.5">
                          {entry.userText}
                        </p>

                        <details className="text-xs">
                          <summary className="cursor-pointer font-semibold text-emerald-800">
                            Показать эталон
                          </summary>
                          <p className="mt-1.5 text-slate-700 bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-2.5 leading-relaxed">
                            {entry.modelAnswer}
                          </p>
                        </details>
                      </div>
                    );
                  })}
                </div>
              </>
            )
          ) : (
            <>
              <form
                onSubmit={handleAddManualPhrase}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="text-xs font-bold text-slate-800">
                  Добавить фразу вручную
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newPhrase}
                    onChange={(e) => setNewPhrase(e.target.value)}
                    placeholder="Английская фраза..."
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                  />
                  <input
                    type="text"
                    value={newMeaning}
                    onChange={(e) => setNewMeaning(e.target.value)}
                    placeholder="Перевод или правило..."
                    className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!newPhrase.trim()}
                  className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Сохранить в банк фраз
                </button>
              </form>

              {onStartCorePhraseDrill && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3 space-y-2">
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      Золотой минимум (базовые фразы экзамена)
                    </div>
                    <p className="text-[11px] text-blue-900/80 leading-snug mt-0.5">
                      Хватает для всех графиков (Task 1) и всех 6 типов эссе (Task 2).
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onStartCorePhraseDrill('module-1-task1')}
                      className="tactile-btn px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Ядро Task 1 ({CORE_EXAM_PHRASES.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartCorePhraseDrill('module-2-task2')}
                      className="tactile-btn px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Ядро Task 2 ({CORE_TASK2_PHRASES.length})
                    </button>
                  </div>
                </div>
              )}

              {filteredPhrases.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center space-y-1.5">
                  <p className="text-sm font-semibold text-slate-800">
                    Банк фраз пока пуст
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Нажимай на иконку закладки рядом с любой строкой в таблицах учебника или добавь фразу вручную выше.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    {starredCount > 0 && onStartStarredPhraseDrill && (
                      <button
                        type="button"
                        onClick={() => onStartStarredPhraseDrill(moduleFilter)}
                        className="tactile-btn px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                        Избранное ({starredCount})
                      </button>
                    )}
                    {onStartPhraseDrill && (
                      <button
                        type="button"
                        onClick={() => onStartPhraseDrill(moduleFilter)}
                        className="tactile-btn px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Все ({filteredPhrases.length})
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          'all-phrases',
                          formatSavedPhrasesForChat(filteredPhrases),
                        )
                      }
                      className="tactile-btn px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      {copiedKey === 'all-phrases' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Список скопирован
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          В чат
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-2">
                    {filteredPhrases.map((item) => {
                      const isT2 =
                        (item.moduleId ?? 'module-1-task1') === 'module-2-task2';
                      return (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-slate-200 bg-white p-3 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-slate-900">
                              {item.phrase}
                            </div>
                            <div className="text-xs text-slate-700 leading-snug">
                              {item.meaning}
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                                  isT2
                                    ? 'bg-indigo-100 text-indigo-800'
                                    : 'bg-blue-100 text-blue-800'
                                }`}
                              >
                                {isT2 ? 'Task 2' : 'Task 1'}
                              </span>
                              <span className="text-[11px] text-slate-500 truncate">
                                {item.lessonTitle}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            {onToggleStarPhrase && (
                              <button
                                type="button"
                                onClick={() => onToggleStarPhrase(item.id)}
                                className={`p-1.5 rounded-lg transition-colors ${
                                  item.starred
                                    ? 'text-amber-500 bg-amber-50'
                                    : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                                }`}
                                title={
                                  item.starred
                                    ? 'Убрать из избранного'
                                    : 'Отметить как главное'
                                }
                                aria-label="Избранное"
                              >
                                <Star
                                  className={`w-3.5 h-3.5 ${item.starred ? 'fill-current' : ''}`}
                                />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onRemovePhrase(item)}
                              className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                              title="Убрать из банка"
                              aria-label="Убрать фразу"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {editingNoteId === item.id ? (
                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Личная подсказка..."
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-900"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                onUpdatePhraseNote(item.id, noteDraft);
                                setEditingNoteId(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold"
                            >
                              Ок
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setEditingNoteId(item.id);
                              setNoteDraft(item.note ?? '');
                            }}
                            className="text-[11px] font-medium text-blue-700 hover:underline"
                          >
                            {item.note ? `Заметка: ${item.note}` : '+ Добавить заметку'}
                          </button>
                        )}
                      </div>
                    );
                    })}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
