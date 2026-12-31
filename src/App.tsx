import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';
import { ALL_MODULES } from './data';
import type { Exercise, Lesson } from './types/curriculum';
import {
  clearMistake,
  completeLesson,
  createEmptyState,
  deleteWritingEntry,
  getEffectiveCompletedExerciseIds,
  loadState,
  recordExercisePass,
  recordMistake,
  saveState,
  saveWritingEntry,
  togglePhraseStar,
  toggleSavedPhrase,
  updateSavedPhraseNote,
} from './engine/storage';
import {
  buildCorePhrasesLesson,
  buildPhraseBankLesson,
} from './engine/phraseDrill';
import type { TrainerState } from './engine/storage';
import {
  loadGistConfig,
  saveGistConfig,
  syncWithGitHubGist,
} from './engine/sync';
import { ModuleMap } from './components/ModuleMap';
import { LessonRunner } from './components/LessonRunner';
import { BackupModal } from './components/BackupModal';
import { HistoryBankModal } from './components/HistoryBankModal';
import { Task1SourcesModal } from './components/Task1SourcesModal';
import { TheoryView } from './components/TheoryView';

const ACTIVE_MODULE_KEY = 'hse_english_active_module';

export function App() {
  const [state, setState] = useState<TrainerState>(() => loadState());
  const [activeModuleId, setActiveModuleId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(ACTIVE_MODULE_KEY);
      if (saved && ALL_MODULES.some((m) => m.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage read errors
    }
    return ALL_MODULES[0]?.id ?? 'module-1-task1';
  });
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [initialLessonPhase, setInitialLessonPhase] = useState<
    'theory' | 'practice'
  >('theory');
  const [theoryOnlyLesson, setTheoryOnlyLesson] = useState<Lesson | null>(null);
  const [isMistakeMode, setIsMistakeMode] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [task1SourcesOpen, setTask1SourcesOpen] = useState(false);

  const stateRef = useRef(state);
  stateRef.current = state;
  const lastSyncedUpdatedAtRef = useRef<string | undefined>(state.updatedAt);

  useEffect(() => {
    saveState(state);
  }, [state]);

  // Silent background sync on startup if Gist token is configured
  useEffect(() => {
    const cfg = loadGistConfig();
    if (!cfg) return;
    let cancelled = false;
    syncWithGitHubGist(stateRef.current, cfg)
      .then((res) => {
        if (cancelled) return;
        saveGistConfig({
          ...cfg,
          gistId: res.gistId,
          lastSyncedAt: res.syncedAt,
        });
        lastSyncedUpdatedAtRef.current = res.mergedState.updatedAt;
        setState(res.mergedState);
      })
      .catch(() => {
        // Offline or network error: ignore silently, local state remains intact
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Debounced background push when state changes
  useEffect(() => {
    if (!state.updatedAt || state.updatedAt === lastSyncedUpdatedAtRef.current) {
      return;
    }
    const cfg = loadGistConfig();
    if (!cfg) return;

    const timer = window.setTimeout(() => {
      syncWithGitHubGist(stateRef.current, cfg)
        .then((res) => {
          saveGistConfig({
            ...cfg,
            gistId: res.gistId,
            lastSyncedAt: res.syncedAt,
          });
          lastSyncedUpdatedAtRef.current = res.mergedState.updatedAt;
        })
        .catch(() => {
          // Ignore offline errors silently
        });
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [state.updatedAt]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACTIVE_MODULE_KEY, activeModuleId);
    } catch {
      // Ignore storage write errors
    }
  }, [activeModuleId]);

  const allLessons = useMemo(
    () => ALL_MODULES.flatMap((m) => m.lessons),
    [],
  );

  const activeModuleLessons = useMemo(
    () =>
      ALL_MODULES.find((m) => m.id === activeModuleId)?.lessons ??
      ALL_MODULES[0]?.lessons ??
      [],
    [activeModuleId],
  );

  const activeExerciseIds = useMemo(
    () => new Set(activeModuleLessons.flatMap((l) => l.exercises.map((e) => e.id))),
    [activeModuleLessons],
  );

  const exerciseById = useMemo(() => {
    const map = new Map<string, Exercise>();
    for (const lesson of allLessons) {
      for (const ex of lesson.exercises) {
        map.set(ex.id, ex);
      }
    }
    return map;
  }, [allLessons]);

  const validMistakeExercises = useMemo(() => {
    return Object.values(state.mistakes)
      .filter((m) => activeExerciseIds.has(m.exerciseId))
      .map((m) => exerciseById.get(m.exerciseId))
      .filter((e): e is Exercise => Boolean(e));
  }, [state.mistakes, activeExerciseIds, exerciseById]);

  const savedPhraseKeys = useMemo(
    () =>
      new Set(
        state.savedPhrases.map((p) => p.phrase.trim().toLowerCase()),
      ),
    [state.savedPhrases],
  );

  const nextLessonAfterActive = useMemo(() => {
    if (!activeLesson || isMistakeMode) return null;
    const modLessons =
      ALL_MODULES.find((m) => m.id === activeLesson.moduleId)?.lessons ?? [];
    const idx = modLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx < 0 || idx + 1 >= modLessons.length) return null;
    return modLessons[idx + 1];
  }, [activeLesson, isMistakeMode]);

  const handleTogglePhrase = (
    phrase: string,
    meaning: string,
    lessonTitle: string,
    moduleId?: string,
  ) => {
    setState((prev) =>
      toggleSavedPhrase(prev, {
        phrase,
        meaning,
        lessonTitle,
        moduleId: moduleId ?? activeModuleId,
      }),
    );
  };

  const handleStartMistakes = () => {
    if (validMistakeExercises.length === 0) return;

    const virtualLesson: Lesson = {
      id: '__mistakes__',
      moduleId: 'mistakes',
      order: 0,
      title: 'Банк ошибок',
      subtitle: 'Повторение сложных заданий',
      estimatedMinutes: Math.max(
        2,
        Math.ceil(validMistakeExercises.length * 0.7),
      ),
      source: 'tutor_pdf',
      keyTakeaway:
        'Задание исчезает из Банка ошибок сразу после верного ответа с первого раза.',
      exercises: validMistakeExercises,
    };

    setIsMistakeMode(true);
    setActiveLesson(virtualLesson);
    window.scrollTo({ top: 0 });
  };

  const handleStartCorePhraseDrill = (moduleId: string = activeModuleId) => {
    setHistoryOpen(false);
    setIsMistakeMode(true);
    setActiveLesson(buildCorePhrasesLesson(moduleId));
    window.scrollTo({ top: 0 });
  };

  const handleStartStarredPhraseDrill = (moduleFilter?: string) => {
    const starred = state.savedPhrases.filter((p) => {
      if (!p.starred) return false;
      if (!moduleFilter || moduleFilter === 'all') return true;
      return (p.moduleId ?? 'module-1-task1') === moduleFilter;
    });
    const drillLesson = buildPhraseBankLesson(
      starred,
      'Тренировка избранных фраз',
    );
    if (!drillLesson) return;
    setHistoryOpen(false);
    setIsMistakeMode(true);
    setActiveLesson(drillLesson);
    window.scrollTo({ top: 0 });
  };

  const handleStartPhraseDrill = (moduleFilter?: string) => {
    const filtered = state.savedPhrases.filter((p) => {
      if (!moduleFilter || moduleFilter === 'all') return true;
      return (p.moduleId ?? 'module-1-task1') === moduleFilter;
    });
    const drillLesson = buildPhraseBankLesson(filtered);
    if (!drillLesson) return;
    setHistoryOpen(false);
    setIsMistakeMode(true);
    setActiveLesson(drillLesson);
    window.scrollTo({ top: 0 });
  };

  if (activeLesson) {
    const completedIds = getEffectiveCompletedExerciseIds(state, activeLesson);
    return (
      <LessonRunner
        key={`${activeLesson.id}-${initialLessonPhase}`}
        lesson={activeLesson}
        initialPhase={initialLessonPhase}
        isMistakeMode={isMistakeMode}
        hasNextLesson={Boolean(nextLessonAfterActive)}
        completedExerciseIds={completedIds}
        savedPhraseKeys={savedPhraseKeys}
        onPassExercise={(exerciseId) => {
          setState((prev) => recordExercisePass(prev, exerciseId));
        }}
        onTogglePhrase={(phrase, meaning, lessonTitle) =>
          handleTogglePhrase(phrase, meaning, lessonTitle, activeLesson.moduleId)
        }
        onSaveWriting={(entry) => {
          setState((prev) =>
            saveWritingEntry(prev, {
              ...entry,
              moduleId: activeLesson.moduleId,
            }),
          );
        }}
        onRecordMistake={(lessonId, exerciseId) => {
          setState((prev) => recordMistake(prev, lessonId, exerciseId));
        }}
        onClearMistake={(exerciseId) => {
          setState((prev) => clearMistake(prev, exerciseId));
        }}
        onComplete={(accuracy) => {
          if (!isMistakeMode) {
            setState((prev) => completeLesson(prev, activeLesson.id, accuracy));
          }
        }}
        onNextLesson={
          nextLessonAfterActive
            ? () => {
                setIsMistakeMode(false);
                setInitialLessonPhase('theory');
                setActiveLesson(nextLessonAfterActive);
                window.scrollTo({ top: 0 });
              }
            : undefined
        }
        onExit={() => {
          setActiveLesson(null);
          setIsMistakeMode(false);
        }}
      />
    );
  }

  // Standalone Theory Reader opened from the home screen
  if (theoryOnlyLesson && theoryOnlyLesson.theory) {
    return (
      <div className="min-h-dvh max-w-2xl mx-auto flex flex-col">
        <header className="sticky top-0 z-20 bg-paper-glass backdrop-blur-xs px-4 pt-3 pb-2 safe-top flex items-center justify-between">
          <button
            type="button"
            onClick={() => setTheoryOnlyLesson(null)}
            className="min-w-11 min-h-11 -ml-2 rounded-xl text-slate-700 hover:bg-slate-200/60 flex items-center justify-center"
            aria-label="Назад"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            Теория урока {theoryOnlyLesson.order}
          </span>
          <div className="w-11" />
        </header>

        <main className="flex-1 px-4 pt-2 pb-28 space-y-4 animate-fadeIn">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            {theoryOnlyLesson.title}
          </h1>
          <TheoryView
            theory={theoryOnlyLesson.theory}
            lessonTitle={theoryOnlyLesson.title}
            savedPhraseKeys={savedPhraseKeys}
            onTogglePhrase={(phrase, meaning, lessonTitle) =>
              handleTogglePhrase(
                phrase,
                meaning,
                lessonTitle,
                theoryOnlyLesson.moduleId,
              )
            }
          />
        </main>

        <footer className="fixed bottom-0 inset-x-0 z-30 bg-paper-glass backdrop-blur-xs border-t border-slate-200">
          <div className="max-w-2xl mx-auto px-4 pt-3 safe-bottom">
            <button
              type="button"
              onClick={() => {
                const target = theoryOnlyLesson;
                setTheoryOnlyLesson(null);
                setIsMistakeMode(false);
                setInitialLessonPhase('practice');
                setActiveLesson(target);
                window.scrollTo({ top: 0 });
              }}
              className="tactile-btn w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              Перейти к практике
            </button>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <>
      <ModuleMap
        modules={ALL_MODULES}
        activeModuleId={activeModuleId}
        onSelectModule={setActiveModuleId}
        state={state}
        validMistakeCount={validMistakeExercises.length}
        historyBadgeCount={
          state.writingHistory.length + state.savedPhrases.length
        }
        onStartLesson={(lesson) => {
          setIsMistakeMode(false);
          setInitialLessonPhase('theory');
          setActiveLesson(lesson);
          window.scrollTo({ top: 0 });
        }}
        onOpenTheory={(lesson) => {
          setTheoryOnlyLesson(lesson);
          window.scrollTo({ top: 0 });
        }}
        onStartMistakes={handleStartMistakes}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenTask1Sources={() => setTask1SourcesOpen(true)}
        onOpenBackup={() => setBackupOpen(true)}
      />

      {historyOpen && (
        <HistoryBankModal
          activeModuleId={activeModuleId}
          writingHistory={state.writingHistory}
          savedPhrases={state.savedPhrases}
          onDeleteWriting={(entryId) =>
            setState((prev) => deleteWritingEntry(prev, entryId))
          }
          onAddPhrase={(phrase, meaning, note, moduleId) =>
            setState((prev) =>
              toggleSavedPhrase(prev, {
                phrase,
                meaning,
                lessonTitle: 'Личная заметка',
                note,
                moduleId: moduleId ?? activeModuleId,
              }),
            )
          }
          onRemovePhrase={(item) =>
            setState((prev) =>
              toggleSavedPhrase(prev, {
                phrase: item.phrase,
                meaning: item.meaning,
                lessonTitle: item.lessonTitle,
              }),
            )
          }
          onUpdatePhraseNote={(phraseId, note) =>
            setState((prev) => updateSavedPhraseNote(prev, phraseId, note))
          }
          onToggleStarPhrase={(phraseId) =>
            setState((prev) => togglePhraseStar(prev, phraseId))
          }
          onStartCorePhraseDrill={handleStartCorePhraseDrill}
          onStartStarredPhraseDrill={handleStartStarredPhraseDrill}
          onStartPhraseDrill={
            state.savedPhrases.length > 0 ? handleStartPhraseDrill : undefined
          }
          onClose={() => setHistoryOpen(false)}
        />
      )}

      {task1SourcesOpen && (
        <Task1SourcesModal onClose={() => setTask1SourcesOpen(false)} />
      )}

      {backupOpen && (
        <BackupModal
          state={state}
          onImport={(next) => setState(next)}
          onReset={() => setState(createEmptyState())}
          onClose={() => setBackupOpen(false)}
        />
      )}
    </>
  );
}

export default App;
