import { useEffect, useState } from 'react';
import { Moon, Smartphone, Sun } from 'lucide-react';
import {
  applyTheme,
  loadThemePreference,
  saveThemePreference,
} from '../engine/theme';
import type { ThemePreference } from '../engine/theme';

const ORDER: ThemePreference[] = ['system', 'light', 'dark'];

const LABELS: Record<ThemePreference, string> = {
  system: 'Тема: как на телефоне',
  light: 'Тема: светлая',
  dark: 'Тема: тёмная',
};

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePreference>(() =>
    loadThemePreference(),
  );

  useEffect(() => {
    applyTheme(pref);
    saveThemePreference(pref);
    if (pref !== 'system' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [pref]);

  const next = ORDER[(ORDER.indexOf(pref) + 1) % ORDER.length];
  const Icon = pref === 'dark' ? Moon : pref === 'light' ? Sun : Smartphone;

  return (
    <button
      type="button"
      onClick={() => setPref(next)}
      className="min-w-11 min-h-11 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors flex items-center justify-center"
      aria-label={`${LABELS[pref]}. Нажми, чтобы переключить`}
      title={LABELS[pref]}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
