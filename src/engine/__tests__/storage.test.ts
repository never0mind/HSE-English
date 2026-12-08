import { describe, expect, it } from 'vitest';
import {
  clearMistake,
  completeLesson,
  createEmptyState,
  exportStateJson,
  parseImportedState,
  recordMistake,
} from '../storage';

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
});
