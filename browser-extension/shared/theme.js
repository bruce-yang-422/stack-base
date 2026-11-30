/**
 * Stack Base Extension — Synchronized Theme Manager (Light / Dark / System)
 * Shared by Popup (front-end) and Options (back-end).
 */

export const THEME_MODES = ['light', 'dark', 'system'];
export const THEME_CACHE_KEY = 'stack-base-ext-theme';

export const THEME_ICONS = {
  light:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  dark:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  system:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
};

export function resolveThemeMode(mode) {
  if (mode === 'light' || mode === 'dark') return mode;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

export function applyThemeMode(mode) {
  const normalized = THEME_MODES.includes(mode) ? mode : 'system';
  const resolved = resolveThemeMode(normalized);
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-mode', normalized);
  }
  try {
    localStorage.setItem(THEME_CACHE_KEY, normalized);
  } catch {
    // ignore storage quota errors
  }
  return resolved;
}

export function nextThemeMode(current) {
  const idx = THEME_MODES.indexOf(current);
  return THEME_MODES[(idx + 1) % THEME_MODES.length];
}

export function watchSystemTheme(getMode, onChange) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const handler = () => {
    if (getMode() === 'system') {
      applyThemeMode('system');
      if (typeof onChange === 'function') onChange();
    }
  };
  media.addEventListener('change', handler);
  return () => media.removeEventListener('change', handler);
}
