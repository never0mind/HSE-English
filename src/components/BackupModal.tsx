import { useEffect, useState } from 'react';
import { Check, Copy, Download, RotateCcw, Upload, X } from 'lucide-react';
import type { TrainerState } from '../engine/storage';
import { exportStateJson, parseImportedState } from '../engine/storage';

interface Props {
  state: TrainerState;
  onImport: (next: TrainerState) => void;
  onReset: () => void;
  onClose: () => void;
}

export function BackupModal({ state, onImport, onReset, onClose }: Props) {
  const [importText, setImportText] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportStateJson(state));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus('Не удалось скопировать. Используй кнопку «Скачать JSON».');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([exportStateJson(state)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hse-trainer-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const parsed = parseImportedState(importText);
    if (!parsed) {
      setStatus('Ошибка: вставь корректный JSON бэкапа.');
      return;
    }
    onImport(parsed);
    setStatus('Прогресс восстановлен!');
    setImportText('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Прогресс и резервная копия"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md p-5 space-y-4 shadow-xl safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Прогресс и резервная копия
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 text-slate-600"
            aria-label="Закрыть"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          Весь прогресс и «Банк ошибок» хранятся локально в браузере без серверов
          и аккаунтов. Чтобы перенести их между Mac и iPhone, скопируй или скачай
          JSON.
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleCopyJson}
            className="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-medium inline-flex items-center justify-center gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                Скопировано
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Копировать JSON
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-xs font-medium inline-flex items-center justify-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Скачать JSON
          </button>
        </div>

        <div className="space-y-2 pt-1 border-t border-slate-100">
          <label className="block text-xs font-medium text-slate-700">
            Восстановить из JSON:
          </label>
          <textarea
            rows={3}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Вставь сюда скопированный JSON..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-base font-mono text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImport}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            <Upload className="w-4 h-4" />
            Импортировать прогресс
          </button>
          {status && (
            <div className="text-xs text-center text-blue-700 font-medium">
              {status}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Сбросить весь прогресс и банк ошибок?')) {
                onReset();
                onClose();
              }
            }}
            className="w-full py-2.5 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 inline-flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Сбросить прогресс
          </button>
        </div>
      </div>
    </div>
  );
}
