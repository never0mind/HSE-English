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

export interface WritingEntry {
  id: string;
  moduleId?: string;
  lessonId: string;
  lessonTitle: string;
  exerciseId: string;
  prompt: string;
  taskInstruction: string;
  userText: string;
  modelAnswer: string;
  savedAt: string;
  markedForRetry: boolean;
}

export interface SavedPhrase {
  id: string;
  moduleId?: string;
  phrase: string;
  meaning: string;
  lessonTitle: string;
  note?: string;
  starred?: boolean;
  savedAt: string;
}

export function inferModuleId(
  lessonId?: string,
  explicitModuleId?: string,
): 'module-1-task1' | 'module-2-task2' {
  if (explicitModuleId === 'module-2-task2' || lessonId?.startsWith('m2-')) {
    return 'module-2-task2';
  }
  return 'module-1-task1';
}

export interface ExerciseProgress {
  lastPassedAt: string;
  attempts: number;
}

export interface TrainerState {
  version: 1;
  updatedAt?: string;
  lessons: Record<string, LessonProgress>;
  mistakes: Record<string, MistakeItem>;
  completedExercises: Record<string, ExerciseProgress>;
  writingHistory: WritingEntry[];
  savedPhrases: SavedPhrase[];
  totalSessions: number;
}

const STORAGE_KEY = 'hse_english_trainer_v1';
const MAX_WRITING_HISTORY = 200;

export function createEmptyState(): TrainerState {
  return {
    version: 1,
    lessons: {},
    mistakes: {},
    completedExercises: {},
    writingHistory: [],
    savedPhrases: [],
    totalSessions: 0,
  };
}

function sanitizeWritingHistory(raw: unknown): WritingEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is WritingEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as WritingEntry).id === 'string' &&
        typeof (item as WritingEntry).userText === 'string' &&
        typeof (item as WritingEntry).savedAt === 'string',
    )
    .slice(0, MAX_WRITING_HISTORY);
}

function sanitizeSavedPhrases(raw: unknown): SavedPhrase[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is SavedPhrase =>
      typeof item === 'object' &&
      item !== null &&
      typeof (item as SavedPhrase).id === 'string' &&
      typeof (item as SavedPhrase).phrase === 'string' &&
      typeof (item as SavedPhrase).savedAt === 'string',
  );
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
      updatedAt:
        typeof parsed.updatedAt === 'string' ? parsed.updatedAt : undefined,
      lessons: parsed.lessons,
      mistakes: parsed.mistakes,
      completedExercises:
        typeof parsed.completedExercises === 'object' &&
        parsed.completedExercises !== null &&
        !Array.isArray(parsed.completedExercises)
          ? parsed.completedExercises
          : {},
      writingHistory: sanitizeWritingHistory(parsed.writingHistory),
      savedPhrases: sanitizeSavedPhrases(parsed.savedPhrases),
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
  const now = new Date().toISOString();
  return {
    ...state,
    updatedAt: now,
    mistakes: {
      ...state.mistakes,
      [exerciseId]: {
        exerciseId,
        lessonId: resolvedLessonId,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        lastWrongAt: now,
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
    updatedAt: new Date().toISOString(),
    mistakes: nextMistakes,
  };
}

export function recordExercisePass(
  state: TrainerState,
  exerciseId: string,
): TrainerState {
  const prev = state.completedExercises[exerciseId];
  const now = new Date().toISOString();
  return {
    ...state,
    updatedAt: now,
    completedExercises: {
      ...state.completedExercises,
      [exerciseId]: {
        lastPassedAt: now,
        attempts: (prev?.attempts ?? 0) + 1,
      },
    },
  };
}

export function getEffectiveCompletedExerciseIds(
  state: TrainerState,
  lesson: { id: string; exercises: { id: string; isNew?: boolean }[] },
): Set<string> {
  const done = new Set<string>();
  const lessonCompleted = Boolean(state.lessons[lesson.id]?.completed);
  for (const ex of lesson.exercises) {
    if (state.completedExercises[ex.id] || (lessonCompleted && !ex.isNew)) {
      done.add(ex.id);
    }
  }
  return done;
}

export function completeLesson(
  state: TrainerState,
  lessonId: string,
  accuracy: number,
): TrainerState {
  const clamped = Math.max(0, Math.min(100, Math.round(accuracy)));
  const prev = state.lessons[lessonId];
  const now = new Date().toISOString();
  return {
    ...state,
    updatedAt: now,
    totalSessions: state.totalSessions + 1,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        completed: true,
        bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, clamped),
        attempts: (prev?.attempts ?? 0) + 1,
        lastCompletedAt: now,
      },
    },
  };
}

export function saveWritingEntry(
  state: TrainerState,
  entryData: Omit<WritingEntry, 'id' | 'savedAt'>,
): TrainerState {
  const trimmedText = entryData.userText.trim();
  if (!trimmedText) return state;

  const now = new Date().toISOString();
  const nowMs = Date.now();
  const existingIdx = state.writingHistory.findIndex(
    (e) =>
      e.exerciseId === entryData.exerciseId &&
      e.userText.trim() === trimmedText &&
      nowMs - new Date(e.savedAt).getTime() < 60_000,
  );

  if (existingIdx >= 0) {
    const next = [...state.writingHistory];
    next[existingIdx] = {
      ...next[existingIdx],
      markedForRetry: entryData.markedForRetry,
      savedAt: now,
    };
    return {
      ...state,
      updatedAt: now,
      writingHistory: next,
    };
  }

  const entry: WritingEntry = {
    ...entryData,
    userText: trimmedText,
    id: `w-${nowMs}-${Math.random().toString(36).slice(2, 7)}`,
    savedAt: now,
  };

  return {
    ...state,
    updatedAt: now,
    writingHistory: [entry, ...state.writingHistory].slice(
      0,
      MAX_WRITING_HISTORY,
    ),
  };
}

export function deleteWritingEntry(
  state: TrainerState,
  entryId: string,
): TrainerState {
  const next = state.writingHistory.filter((e) => e.id !== entryId);
  if (next.length === state.writingHistory.length) return state;
  return {
    ...state,
    updatedAt: new Date().toISOString(),
    writingHistory: next,
  };
}

export function toggleSavedPhrase(
  state: TrainerState,
  input: {
    phrase: string;
    meaning: string;
    lessonTitle: string;
    note?: string;
    moduleId?: string;
  },
): TrainerState {
  const cleanPhrase = input.phrase.trim();
  if (!cleanPhrase) return state;
  const key = cleanPhrase.toLowerCase();
  const existing = state.savedPhrases.find(
    (p) => p.phrase.trim().toLowerCase() === key,
  );
  const now = new Date().toISOString();

  if (existing) {
    return {
      ...state,
      updatedAt: now,
      savedPhrases: state.savedPhrases.filter((p) => p.id !== existing.id),
    };
  }

  const created: SavedPhrase = {
    id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    moduleId: input.moduleId,
    phrase: cleanPhrase,
    meaning: input.meaning.trim(),
    lessonTitle: input.lessonTitle.trim() || 'Личная заметка',
    note: input.note?.trim() || undefined,
    savedAt: now,
  };

  return {
    ...state,
    updatedAt: now,
    savedPhrases: [created, ...state.savedPhrases],
  };
}

export function togglePhraseStar(
  state: TrainerState,
  phraseId: string,
): TrainerState {
  let changed = false;
  const next = state.savedPhrases.map((p) => {
    if (p.id !== phraseId) return p;
    changed = true;
    return {
      ...p,
      starred: !p.starred,
    };
  });
  if (!changed) return state;
  return {
    ...state,
    updatedAt: new Date().toISOString(),
    savedPhrases: next,
  };
}

export function updateSavedPhraseNote(
  state: TrainerState,
  phraseId: string,
  note: string,
): TrainerState {
  const trimmed = note.trim();
  let changed = false;
  const next = state.savedPhrases.map((p) => {
    if (p.id !== phraseId) return p;
    changed = true;
    return {
      ...p,
      note: trimmed || undefined,
    };
  });
  if (!changed) return state;
  return {
    ...state,
    updatedAt: new Date().toISOString(),
    savedPhrases: next,
  };
}

function latestIso(a?: string, b?: string): string | undefined {
  if (!a) return b;
  if (!b) return a;
  return a >= b ? a : b;
}

export function mergeTrainerStates(
  local: TrainerState,
  remote: TrainerState,
): TrainerState {
  const lessons: Record<string, LessonProgress> = { ...remote.lessons };
  for (const [id, lProg] of Object.entries(local.lessons)) {
    const rProg = lessons[id];
    if (!rProg) {
      lessons[id] = lProg;
    } else {
      lessons[id] = {
        completed: lProg.completed || rProg.completed,
        bestAccuracy: Math.max(lProg.bestAccuracy, rProg.bestAccuracy),
        attempts: Math.max(lProg.attempts, rProg.attempts),
        lastCompletedAt: latestIso(lProg.lastCompletedAt, rProg.lastCompletedAt),
      };
    }
  }

  const mistakes: Record<string, MistakeItem> = { ...remote.mistakes };
  for (const [id, lMis] of Object.entries(local.mistakes)) {
    const rMis = mistakes[id];
    if (!rMis) {
      mistakes[id] = lMis;
    } else {
      mistakes[id] = {
        exerciseId: id,
        lessonId: lMis.lessonId || rMis.lessonId,
        wrongCount: Math.max(lMis.wrongCount, rMis.wrongCount),
        lastWrongAt: latestIso(lMis.lastWrongAt, rMis.lastWrongAt) ?? lMis.lastWrongAt,
      };
    }
  }

  const writingMap = new Map<string, WritingEntry>();
  for (const entry of [...remote.writingHistory, ...local.writingHistory]) {
    const key = entry.id || `${entry.exerciseId}::${entry.savedAt}`;
    const prev = writingMap.get(key);
    if (!prev || entry.savedAt >= prev.savedAt) {
      writingMap.set(key, entry);
    }
  }
  const writingHistory = Array.from(writingMap.values())
    .sort((a, b) => (a.savedAt < b.savedAt ? 1 : -1))
    .slice(0, MAX_WRITING_HISTORY);

  const phraseMap = new Map<string, SavedPhrase>();
  for (const item of [...remote.savedPhrases, ...local.savedPhrases]) {
    const key = item.phrase.trim().toLowerCase();
    const prev = phraseMap.get(key);
    if (!prev) {
      phraseMap.set(key, item);
    } else {
      const newer = item.savedAt >= prev.savedAt ? item : prev;
      phraseMap.set(key, {
        ...newer,
        moduleId: newer.moduleId || prev.moduleId || item.moduleId,
        note: newer.note || prev.note || item.note,
        starred: Boolean(newer.starred || prev.starred || item.starred),
      });
    }
  }
  const savedPhrases = Array.from(phraseMap.values()).sort((a, b) =>
    a.savedAt < b.savedAt ? 1 : -1,
  );

  const completedExercises: Record<string, ExerciseProgress> = {
    ...remote.completedExercises,
  };
  for (const [id, lEx] of Object.entries(local.completedExercises)) {
    const rEx = completedExercises[id];
    if (!rEx) {
      completedExercises[id] = lEx;
    } else {
      completedExercises[id] = {
        lastPassedAt: latestIso(lEx.lastPassedAt, rEx.lastPassedAt) ?? lEx.lastPassedAt,
        attempts: Math.max(lEx.attempts, rEx.attempts),
      };
    }
  }

  return {
    version: 1,
    updatedAt: latestIso(local.updatedAt, remote.updatedAt),
    lessons,
    mistakes,
    completedExercises,
    writingHistory,
    savedPhrases,
    totalSessions: Math.max(local.totalSessions, remote.totalSessions),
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
      updatedAt:
        typeof parsed.updatedAt === 'string' ? parsed.updatedAt : undefined,
      lessons: parsed.lessons,
      mistakes: parsed.mistakes,
      completedExercises:
        typeof parsed.completedExercises === 'object' &&
        parsed.completedExercises !== null &&
        !Array.isArray(parsed.completedExercises)
          ? parsed.completedExercises
          : {},
      writingHistory: sanitizeWritingHistory(parsed.writingHistory),
      savedPhrases: sanitizeSavedPhrases(parsed.savedPhrases),
      totalSessions:
        typeof parsed.totalSessions === 'number' ? parsed.totalSessions : 0,
    };
  } catch {
    return null;
  }
}
