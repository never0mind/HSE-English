export interface LessonProgress {
  completed: boolean;
  bestAccuracy: number; // 0..100
  attempts: number;
  lastCompletedAt?: string;
}

export interface MistakeItem {
  exerciseId: string;
  lessonId: string;
  wrongCount: number;
  lastWrongAt: string;
}

export interface TrainerState {
  version: 1;
  lessons: Record<string, LessonProgress>;
  mistakes: Record<string, MistakeItem>;
  totalSessions: number;
}

const STORAGE_KEY = 'hse_english_trainer_v1';

export function createEmptyState(): TrainerState {
  return {
    version: 1,
    lessons: {},
    mistakes: {},
    totalSessions: 0,
  };
}

export function loadState(): TrainerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<TrainerState>;
    if (parsed.version !== 1 || !parsed.lessons || !parsed.mistakes) {
      return createEmptyState();
    }
    return {
      version: 1,
      lessons: parsed.lessons,
      mistakes: parsed.mistakes,
      totalSessions:
        typeof parsed.totalSessions === 'number' ? parsed.totalSessions : 0,
    };
  } catch {
    return createEmptyState();
  }
}

export function saveState(state: TrainerState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors on private browsing
  }
}

export function recordMistake(
  state: TrainerState,
  lessonId: string,
  exerciseId: string,
): TrainerState {
  const existing = state.mistakes[exerciseId];
  const resolvedLessonId =
    lessonId === '__mistakes__' && existing?.lessonId
      ? existing.lessonId
      : lessonId;
  return {
    ...state,
    mistakes: {
      ...state.mistakes,
      [exerciseId]: {
        exerciseId,
        lessonId: resolvedLessonId,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        lastWrongAt: new Date().toISOString(),
      },
    },
  };
}

export function clearMistake(
  state: TrainerState,
  exerciseId: string,
): TrainerState {
  if (!state.mistakes[exerciseId]) return state;
  const nextMistakes = { ...state.mistakes };
  delete nextMistakes[exerciseId];
  return {
    ...state,
    mistakes: nextMistakes,
  };
}

export function completeLesson(
  state: TrainerState,
  lessonId: string,
  accuracy: number,
): TrainerState {
  const clamped = Math.max(0, Math.min(100, Math.round(accuracy)));
  const prev = state.lessons[lessonId];
  return {
    ...state,
    totalSessions: state.totalSessions + 1,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        completed: true,
        bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, clamped),
        attempts: (prev?.attempts ?? 0) + 1,
        lastCompletedAt: new Date().toISOString(),
      },
    },
  };
}

export function exportStateJson(state: TrainerState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(jsonText: string): TrainerState | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<TrainerState>;
    if (
      parsed.version !== 1 ||
      typeof parsed.lessons !== 'object' ||
      parsed.lessons === null ||
      Array.isArray(parsed.lessons) ||
      typeof parsed.mistakes !== 'object' ||
      parsed.mistakes === null ||
      Array.isArray(parsed.mistakes)
    ) {
      return null;
    }
    return {
      version: 1,
      lessons: parsed.lessons,
      mistakes: parsed.mistakes,
      totalSessions:
        typeof parsed.totalSessions === 'number' ? parsed.totalSessions : 0,
    };
  } catch {
    return null;
  }
}
