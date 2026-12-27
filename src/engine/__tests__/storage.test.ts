import { describe, expect, it } from 'vitest';
import {
  clearMistake,
  completeLesson,
  createEmptyState,
  deleteWritingEntry,
  exportStateJson,
  getEffectiveCompletedExerciseIds,
  mergeTrainerStates,
  parseImportedState,
  recordExercisePass,
  recordMistake,
  saveWritingEntry,
  togglePhraseStar,
  toggleSavedPhrase,
  updateSavedPhraseNote,
} from '../storage';
import { buildCorePhrasesLesson } from '../phraseDrill';
import { formatWritingHistoryForChat } from '../checker';

describe('storage engine', () => {
  it('records and clears mistakes cleanly', () => {
    let state = createEmptyState();
    state = recordMistake(state, 'l1', 'e1');
    expect(state.mistakes['e1']?.wrongCount).toBe(1);

    state = recordMistake(state, 'l1', 'e1');
    expect(state.mistakes['e1']?.wrongCount).toBe(2);

    state = recordMistake(state, '__mistakes__', 'e1');
    expect(state.mistakes['e1']?.wrongCount).toBe(3);
    expect(state.mistakes['e1']?.lessonId).toBe('l1');

    state = clearMistake(state, 'e1');
    expect(state.mistakes['e1']).toBeUndefined();
  });

  it('tracks best lesson accuracy across attempts', () => {
    let state = createEmptyState();
    state = completeLesson(state, 'l1', 70);
    expect(state.lessons['l1']?.bestAccuracy).toBe(70);
    expect(state.lessons['l1']?.attempts).toBe(1);

    state = completeLesson(state, 'l1', 90);
    expect(state.lessons['l1']?.bestAccuracy).toBe(90);
    expect(state.lessons['l1']?.attempts).toBe(2);

    state = completeLesson(state, 'l1', 60);
    expect(state.lessons['l1']?.bestAccuracy).toBe(90);
  });

  it('roundtrips JSON export and import safely', () => {
    let state = createEmptyState();
    state = completeLesson(state, 'l1', 85);
    state = recordMistake(state, 'l1', 'e2');

    const raw = exportStateJson(state);
    const parsed = parseImportedState(raw);
    expect(parsed).not.toBeNull();
    expect(parsed?.lessons['l1']?.bestAccuracy).toBe(85);
    expect(parsed?.mistakes['e2']?.wrongCount).toBe(1);
    expect(parseImportedState('not json')).toBeNull();
    expect(
      parseImportedState(JSON.stringify({ version: 1, lessons: [], mistakes: [] })),
    ).toBeNull();
  });

  it('saves writing history, toggles saved phrases, and merges devices cleanly', () => {
    let local = createEmptyState();
    local = completeLesson(local, 'l1', 75);
    local = saveWritingEntry(local, {
      lessonId: 'l1',
      lessonTitle: 'Урок 1',
      exerciseId: 'e12',
      prompt: 'Напиши 2 предложения',
      taskInstruction: 'Используй Past Simple',
      userText: 'In 2020, sales stood at 20 million.',
      modelAnswer: 'In 2020, sales stood at 20 million.',
      markedForRetry: false,
    });
    expect(local.writingHistory).toHaveLength(1);

    local = toggleSavedPhrase(local, {
      phrase: 'stood at',
      meaning: 'находился на уровне',
      lessonTitle: 'Урок 6',
    });
    expect(local.savedPhrases).toHaveLength(1);
    local = updateSavedPhraseNote(
      local,
      local.savedPhrases[0].id,
      'Только с предлогом at',
    );
    expect(local.savedPhrases[0].note).toBe('Только с предлогом at');

    let remote = createEmptyState();
    remote = completeLesson(remote, 'l1', 90);
    remote = completeLesson(remote, 'l2', 80);
    remote = toggleSavedPhrase(remote, {
      phrase: 'accounted for',
      meaning: 'приходилось на долю',
      lessonTitle: 'Урок 5',
    });

    const merged = mergeTrainerStates(local, remote);
    expect(merged.lessons['l1']?.bestAccuracy).toBe(90);
    expect(merged.lessons['l2']?.completed).toBe(true);
    expect(merged.writingHistory).toHaveLength(1);
    expect(merged.savedPhrases).toHaveLength(2);

    const afterDelete = deleteWritingEntry(merged, merged.writingHistory[0].id);
    expect(afterDelete.writingHistory).toHaveLength(0);

    // Backward compatibility with legacy backups missing writingHistory / savedPhrases / completedExercises
    const legacy = parseImportedState(
      JSON.stringify({ version: 1, lessons: { l1: { completed: true, bestAccuracy: 100, attempts: 1 } }, mistakes: {}, totalSessions: 2 }),
    );
    expect(legacy?.writingHistory).toEqual([]);
    expect(legacy?.savedPhrases).toEqual([]);
    expect(legacy?.completedExercises).toEqual({});

    if (legacy) {
      const doneIds = getEffectiveCompletedExerciseIds(legacy, {
        id: 'l1',
        exercises: [
          { id: 'old-1', isNew: false },
          { id: 'new-1', isNew: true },
        ],
      });
      expect(doneIds.has('old-1')).toBe(true);
      expect(doneIds.has('new-1')).toBe(false);

      const passed = recordExercisePass(legacy, 'new-1');
      const doneAfter = getEffectiveCompletedExerciseIds(passed, {
        id: 'l1',
        exercises: [
          { id: 'old-1', isNew: false },
          { id: 'new-1', isNew: true },
        ],
      });
      expect(doneAfter.has('new-1')).toBe(true);
    }

    const starredState = togglePhraseStar(local, local.savedPhrases[0].id);
    expect(starredState.savedPhrases[0].starred).toBe(true);

    const coreLesson = buildCorePhrasesLesson();
    expect(coreLesson.exercises).toHaveLength(20);

    const coreT2Lesson = buildCorePhrasesLesson('module-2-task2');
    expect(coreT2Lesson.exercises).toHaveLength(20);
    expect(
      new Set(coreT2Lesson.exercises.map((e) => e.id)).size,
    ).toBe(20);

    const t2Chat = formatWritingHistoryForChat([
      {
        id: 'w2',
        moduleId: 'module-2-task2',
        lessonId: 'm2-l7',
        lessonTitle: 'Боевой минимум Task 2',
        exerciseId: 'm2-l7-e18',
        prompt: 'Full essay',
        taskInstruction: 'Write 250+ words',
        userText: 'It is widely believed that...',
        modelAnswer: 'It is widely believed that...',
        savedAt: '2026-12-27T12:00:00Z',
        markedForRetry: false,
      },
    ]);
    expect(t2Chat).toContain('Task Response');
    expect(t2Chat).not.toContain('Task Achievement');
  });
});
