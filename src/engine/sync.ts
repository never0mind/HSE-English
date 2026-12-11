import type { TrainerState } from './storage';
import {
  exportStateJson,
  mergeTrainerStates,
  parseImportedState,
} from './storage';

const GIST_SYNC_KEY = 'hse_english_gist_sync_v1';
const GIST_FILENAME = 'hse-english-trainer-state.json';

export interface GistSyncConfig {
  token: string;
  gistId: string;
  lastSyncedAt?: string;
}

export function loadGistConfig(): GistSyncConfig | null {
  try {
    const raw = window.localStorage.getItem(GIST_SYNC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GistSyncConfig>;
    if (typeof parsed.token !== 'string' || !parsed.token.trim()) return null;
    return {
      token: parsed.token.trim(),
      gistId: typeof parsed.gistId === 'string' ? parsed.gistId.trim() : '',
      lastSyncedAt:
        typeof parsed.lastSyncedAt === 'string'
          ? parsed.lastSyncedAt
          : undefined,
    };
  } catch {
    return null;
  }
}

export function saveGistConfig(config: GistSyncConfig | null): void {
  try {
    if (!config) {
      window.localStorage.removeItem(GIST_SYNC_KEY);
    } else {
      window.localStorage.setItem(GIST_SYNC_KEY, JSON.stringify(config));
    }
  } catch {
    // ignore storage errors
  }
}

interface GitHubGistFile {
  content?: string;
}

interface GitHubGistResponse {
  id: string;
  files?: Record<string, GitHubGistFile>;
}

function githubHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
  };
}

function friendlyHttpError(status: number): string {
  if (status === 401) {
    return 'GitHub отклонил токен (401). Проверь, что токен скопирован полностью и не истёк.';
  }
  if (status === 403) {
    return 'Недостаточно прав у токена (403). В настройках токена нужно право Gists (Read and write).';
  }
  if (status === 404) {
    return 'Gist не найден (404). Очисти ID Gist и нажми «Синхронизировать», чтобы создать или найти его заново.';
  }
  return `Ошибка GitHub API (${status}). Попробуй чуть позже.`;
}

async function findExistingTrainerGist(
  token: string,
): Promise<GitHubGistResponse | null> {
  const res = await fetch('https://api.github.com/gists?per_page=30', {
    headers: githubHeaders(token),
  });
  if (!res.ok) {
    throw new Error(friendlyHttpError(res.status));
  }
  const list = (await res.json()) as GitHubGistResponse[];
  return (
    list.find((g) => Boolean(g.files && g.files[GIST_FILENAME])) ?? null
  );
}

export async function syncWithGitHubGist(
  localState: TrainerState,
  config: GistSyncConfig,
): Promise<{
  mergedState: TrainerState;
  gistId: string;
  syncedAt: string;
}> {
  const token = config.token.trim();
  if (!token) {
    throw new Error('Введи GitHub-токен с правом на Gists.');
  }

  let targetGistId = config.gistId.trim();
  let remoteState: TrainerState | null = null;

  if (targetGistId) {
    const getRes = await fetch(
      `https://api.github.com/gists/${encodeURIComponent(targetGistId)}`,
      { headers: githubHeaders(token) },
    );
    if (!getRes.ok) {
      throw new Error(friendlyHttpError(getRes.status));
    }
    const gist = (await getRes.json()) as GitHubGistResponse;
    const rawContent = gist.files?.[GIST_FILENAME]?.content;
    if (rawContent) {
      remoteState = parseImportedState(rawContent);
    }
  } else {
    const existing = await findExistingTrainerGist(token);
    if (existing) {
      targetGistId = existing.id;
      const detailRes = await fetch(
        `https://api.github.com/gists/${encodeURIComponent(targetGistId)}`,
        { headers: githubHeaders(token) },
      );
      if (detailRes.ok) {
        const fullGist = (await detailRes.json()) as GitHubGistResponse;
        const rawContent = fullGist.files?.[GIST_FILENAME]?.content;
        if (rawContent) {
          remoteState = parseImportedState(rawContent);
        }
      }
    }
  }

  const mergedState = remoteState
    ? mergeTrainerStates(localState, remoteState)
    : localState;
  const payload = {
    description: 'HSE English Trainer Sync (private)',
    files: {
      [GIST_FILENAME]: {
        content: exportStateJson(mergedState),
      },
    },
  };

  if (targetGistId) {
    const patchRes = await fetch(
      `https://api.github.com/gists/${encodeURIComponent(targetGistId)}`,
      {
        method: 'PATCH',
        headers: githubHeaders(token),
        body: JSON.stringify(payload),
      },
    );
    if (!patchRes.ok) {
      throw new Error(friendlyHttpError(patchRes.status));
    }
  } else {
    const createRes = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: githubHeaders(token),
      body: JSON.stringify({ ...payload, public: false }),
    });
    if (!createRes.ok) {
      throw new Error(friendlyHttpError(createRes.status));
    }
    const created = (await createRes.json()) as GitHubGistResponse;
    targetGistId = created.id;
  }

  const syncedAt = new Date().toISOString();
  return { mergedState, gistId: targetGistId, syncedAt };
}
