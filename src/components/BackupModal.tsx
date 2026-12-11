import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Cloud,
  Copy,
  Download,
  FileUp,
  RefreshCw,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import type { TrainerState } from '../engine/storage';
import {
  exportStateJson,
  mergeTrainerStates,
  parseImportedState,
} from '../engine/storage';
import {
  loadGistConfig,
  saveGistConfig,
  syncWithGitHubGist,
} from '../engine/sync';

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
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const initialGist = loadGistConfig();
  const [gistToken, setGistToken] = useState(initialGist?.token ?? '');
  const [gistId, setGistId] = useState(initialGist?.gistId ?? '');
  const [lastSyncedAt, setLastSyncedAt] = useState(
    initialGist?.lastSyncedAt ?? '',
  );
  const [syncing, setSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleGistSync = async () => {
    const cleanToken = gistToken.trim();
    if (!cleanToken) {
      setSyncStatus('Вставь GitHub-токен с правом Gists (Read and write).');
      return;
    }
    setSyncing(true);
    setSyncStatus(null);
    try {
      const res = await syncWithGitHubGist(state, {
        token: cleanToken,
        gistId: gistId.trim(),
      });
      saveGistConfig({
        token: cleanToken,
        gistId: res.gistId,
        lastSyncedAt: res.syncedAt,
      });
      setGistId(res.gistId);
      setLastSyncedAt(res.syncedAt);
      onImport(res.mergedState);
      setSyncStatus('Синхронизация прошла успешно.');
    } catch (err) {
      setSyncStatus(
        err instanceof Error ? err.message : 'Не удалось синхронизироваться.',
      );
    } finally {
      setSyncing(false);
    }
  };

  const handleDisconnectGist = () => {
    saveGistConfig(null);
    setGistToken('');
    setGistId('');
    setLastSyncedAt('');
    setSyncStatus('Облачная синхронизация отключена.');
  };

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

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedState(text);
      if (!parsed) {
        setStatus('Ошибка: файл не похож на резервную копию тренажёра.');
        return;
      }
      onImport(mergeTrainerStates(state, parsed));
      setStatus('Файл загружен и объединён с текущим прогрессом!');
    } catch {
      setStatus('Не удалось прочитать файл.');
    } finally {
      e.target.value = '';
    }
  };

  const handleImportText = () => {
    const parsed = parseImportedState(importText);
    if (!parsed) {
      setStatus('Ошибка: вставь корректный JSON бэкапа.');
      return;
    }
    onImport(mergeTrainerStates(state, parsed));
    setStatus('Прогресс объединён и восстановлен!');
    setImportText('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Синхронизация и резервная копия"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90dvh] overflow-y-auto p-5 space-y-4 shadow-xl safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Синхронизация и резервная копия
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

        {/* GitHub Gist Sync */}
        <section className="rounded-2xl border border-blue-200/80 bg-blue-50/50 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-900">
              <Cloud className="w-4 h-4 text-blue-600 shrink-0" />
              Синхронизация Mac и iPhone (GitHub Gist)
            </div>
            {lastSyncedAt && (
              <span className="text-[11px] font-medium text-blue-800">
                {lastSyncedAt.slice(0, 16).replace('T', ' ')}
              </span>
            )}
          </div>

          <p className="text-[11px] text-slate-700 leading-snug">
            Вставь личный GitHub-токен с правом только на Gists (Read and write). На втором устройстве вставь тот же токен - твой приватный Gist найдётся сам.
          </p>

          <input
            type="password"
            value={gistToken}
            onChange={(e) => setGistToken(e.target.value)}
            placeholder="github_pat_... или ghp_..."
            autoComplete="off"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />

          {gistId && (
            <div className="text-[11px] text-slate-600 font-mono truncate">
              Gist ID: {gistId}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={syncing}
              onClick={handleGistSync}
              className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`}
              />
              {gistId ? 'Синхронизировать сейчас' : 'Подключить и синхронизировать'}
            </button>
            {gistId && (
              <button
                type="button"
                onClick={handleDisconnectGist}
                className="py-2.5 px-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-medium hover:bg-slate-50"
              >
                Отключить
              </button>
            )}
          </div>

          {syncStatus && (
            <div className="text-xs text-blue-900 font-medium leading-snug">
              {syncStatus}
            </div>
          )}
        </section>

        {/* Local File / iCloud Drive */}
        <div className="space-y-2.5 pt-1 border-t border-slate-100">
          <p className="text-xs text-slate-600 leading-relaxed">
            Локальная копия (например, для iCloud Drive): при загрузке файла прогресс и ответы объединяются, не затирая уже пройденное.
          </p>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleCopyJson}
              className="py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11px] font-medium inline-flex items-center justify-center gap-1"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  Ок
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 shrink-0" />
                  Копировать
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11px] font-medium inline-flex items-center justify-center gap-1"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              Скачать
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-[11px] font-medium inline-flex items-center justify-center gap-1"
            >
              <FileUp className="w-3.5 h-3.5 shrink-0" />
              Загрузить
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        <div className="space-y-2 pt-1 border-t border-slate-100">
          <label className="block text-xs font-medium text-slate-700">
            Или вставь JSON текстом:
          </label>
          <textarea
            rows={2}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Вставь сюда скопированный JSON..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-sm font-mono text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImportText}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            <Upload className="w-4 h-4" />
            Объединить из JSON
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
              if (window.confirm('Сбросить весь прогресс, историю ответов и банк фраз?')) {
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
