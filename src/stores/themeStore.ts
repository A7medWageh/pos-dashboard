import { create } from 'zustand';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const THEME_KEY = '7lpos-theme';
const MODES: ThemeMode[] = ['system', 'light', 'dark'];

const systemPrefersDark = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;

const resolve = (mode: ThemeMode): ResolvedTheme =>
  mode === 'system' ? (systemPrefersDark() ? 'dark' : 'light') : mode;

const apply = (resolved: ResolvedTheme) => {
  document.documentElement.classList.toggle('dark', resolved === 'dark');
};

const getInitialMode = (): ThemeMode => {
  const saved = localStorage.getItem(THEME_KEY);
  return MODES.includes(saved as ThemeMode) ? (saved as ThemeMode) : 'light';
};

interface ThemeState {
  mode: ThemeMode;
  /** Effective theme after resolving `system`. */
  theme: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
  cycleTheme: () => void;
  /** Kept for the existing sidebar/login toggles. */
  toggleTheme: () => void;
  setTheme: (theme: ResolvedTheme) => void;
}

const initialMode = getInitialMode();
const initialResolved = resolve(initialMode);
apply(initialResolved);

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: initialMode,
  theme: initialResolved,
  setMode: (mode) => {
    localStorage.setItem(THEME_KEY, mode);
    const resolved = resolve(mode);
    apply(resolved);
    set({ mode, theme: resolved });
  },
  cycleTheme: () => {
    const next = MODES[(MODES.indexOf(get().mode) + 1) % MODES.length] as ThemeMode;
    get().setMode(next);
  },
  toggleTheme: () => get().cycleTheme(),
  setTheme: (theme) => get().setMode(theme),
}));

// Repaint when the OS preference changes while in `system` mode.
if (typeof window !== 'undefined' && window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (useThemeStore.getState().mode === 'system') {
      const resolved = resolve('system');
      apply(resolved);
      useThemeStore.setState({ theme: resolved });
    }
  });
}
