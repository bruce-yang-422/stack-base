/**
 * Stack Base — Local Preference & Usage Storage
 * Stores pinned tools, recent launches, usage counts, theme, view mode, and language
 * purely in browser localStorage. Zero telemetry.
 */

import { SITE_META } from './tools-data.js';
import { normalizeLang } from './i18n.js';

export const STORAGE_KEY = 'stack-base:hub:v1';
export const MAX_RECENT = 8;

export function createDefaultState() {
  return {
    version: 1,
    pins: [...SITE_META.defaultPins],
    recent: [], // [{ id, ts }]
    usage: {},  // { [id]: number }
    view: 'showcase', // 'showcase' | 'compact'
    pinnedView: 'card', // 'card' | 'app'
    theme: 'system',  // 'system' | 'light' | 'dark'
    lang: 'zh',       // Supported language code from i18n.js
    sort: 'default',  // 'default' | 'frequent' | 'recent' | 'alpha'
  };
}

export function sanitizeState(raw, validIds) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const idSet = validIds instanceof Set ? validIds : new Set(validIds || []);
  const hasValidation = idSet.size > 0;
  const isValidId = (id) => typeof id === 'string' && (!hasValidation || idSet.has(id));

  if (Array.isArray(raw.pins)) {
    const seen = new Set();
    base.pins = raw.pins.filter((id) => isValidId(id) && !seen.has(id) && seen.add(id));
  }

  if (Array.isArray(raw.recent)) {
    const seen = new Set();
    base.recent = raw.recent
      .filter((item) => item && isValidId(item.id) && typeof item.ts === 'number' && !seen.has(item.id) && seen.add(item.id))
      .slice(0, MAX_RECENT);
  }

  if (raw.usage && typeof raw.usage === 'object') {
    const cleanUsage = {};
    for (const [id, count] of Object.entries(raw.usage)) {
      if (isValidId(id) && Number.isFinite(count) && count > 0) {
        cleanUsage[id] = Math.floor(count);
      }
    }
    base.usage = cleanUsage;
  }

  if (raw.view === 'showcase' || raw.view === 'compact') base.view = raw.view;
  if (raw.pinnedView === 'card' || raw.pinnedView === 'app') base.pinnedView = raw.pinnedView;
  if (raw.theme === 'system' || raw.theme === 'light' || raw.theme === 'dark') base.theme = raw.theme;
  const normalizedLang = normalizeLang(raw.lang, null);
  if (normalizedLang) base.lang = normalizedLang;
  if (['default', 'frequent', 'recent', 'alpha'].includes(raw.sort)) base.sort = raw.sort;

  return base;
}

export function hasSavedState(storage = globalThis.localStorage) {
  try {
    return Boolean(storage && storage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

export function loadState(validIds, storage = globalThis.localStorage) {
  try {
    if (!storage) return createDefaultState();
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return sanitizeState(JSON.parse(raw), validIds);
  } catch {
    return createDefaultState();
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  try {
    if (!storage) return false;
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function togglePinInState(state, toolId) {
  const exists = state.pins.includes(toolId);
  const pins = exists
    ? state.pins.filter((id) => id !== toolId)
    : [...state.pins, toolId];
  return {
    state: { ...state, pins },
    pinned: !exists,
  };
}

export function recordLaunchInState(state, toolId, now = Date.now()) {
  const recent = [
    { id: toolId, ts: now },
    ...state.recent.filter((item) => item.id !== toolId),
  ].slice(0, MAX_RECENT);

  const usage = {
    ...state.usage,
    [toolId]: (state.usage[toolId] || 0) + 1,
  };

  return { ...state, recent, usage };
}

export function exportPreferencesPayload(state) {
  return JSON.stringify(
    {
      app: 'stack-base-hub',
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2
  );
}

export function parsePreferencesPayload(jsonText, validIds) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure');
  }
  const candidate = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  if (!Array.isArray(candidate.pins) && typeof candidate.usage !== 'object') {
    throw new Error('Missing expected Stack Base preference fields');
  }
  return sanitizeState(candidate, validIds);
}
