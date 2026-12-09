import { useEffect, useMemo, useState } from 'react';
import { ALL_MODULES } from './data';
import type { Exercise, Lesson } from './types/curriculum';
import {
  clearMistake,
  completeLesson,
  createEmptyState,
  loadState,
  recordMistake,
  saveState,
} from './engine/storage';
import type { TrainerState } from './engine/storage';
import { ModuleMap } from './components/ModuleMap';
import { LessonRunner } from './components/LessonRunner';
import { BackupModal } from './components/BackupModal';

export function App() {
  const [state, setState] = useState<TrainerState>(() => loadState());
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [isMistakeMode, setIsMistakeMode] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const allLessons = useMemo(
    () => ALL_MODULES.flatMap((m) => m.lessons),
    [],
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
      .map((m) => exerciseById.get(m.exerciseId))
      .filter((e): e is Exercise => Boolean(e));
  }, [state.mistakes, exerciseById]);

  const nextLessonAfterActive = useMemo(() => {
    if (!activeLesson || isMistakeMode) return null;
    const idx = allLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx < 0 || idx + 1 >= allLessons.length) return null;
    return allLessons[idx + 1];
  }, [activeLesson, isMistakeMode, allLessons]);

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

  if (activeLesson) {
    return (
      <LessonRunner
        key={activeLesson.id}
        lesson={activeLesson}
        isMistakeMode={isMistakeMode}
        hasNextLesson={Boolean(nextLessonAfterActive)}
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

  return (
    <>
      <ModuleMap
        modules={ALL_MODULES}
        state={state}
        validMistakeCount={validMistakeExercises.length}
        onStartLesson={(lesson) => {
          setIsMistakeMode(false);
          setActiveLesson(lesson);
          window.scrollTo({ top: 0 });
        }}
        onStartMistakes={handleStartMistakes}
        onOpenBackup={() => setBackupOpen(true)}
      />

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
