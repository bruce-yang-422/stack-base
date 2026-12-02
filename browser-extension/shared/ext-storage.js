/**
 * Stack Base Extension — Settings, Custom Links & Usage Storage
 * Uses chrome.storage.sync for portable preferences (settings, pins, hidden, customTools)
 * and chrome.storage.local for high-frequency usage/recent logs.
 */

import { SITE_META, WEB_TOOLS_CATALOG as TOOLS_CATALOG } from './tools-data.js';

export const VIEW_COLUMNS = { icons: 4, 'icons-3': 3, 'icons-2': 2, cards: 2, list: 1 };

export const SYNC_KEY = 'stackBaseExtSettings';
export const LOCAL_KEY = 'stackBaseExtActivity';
export const MAX_RECENT = 8;
export const MAX_CUSTOM_TOOLS = 40;

export const CUSTOM_ACCENTS = [
  '#2563EB',
  '#059669',
  '#D97706',
  '#7C3AED',
  '#DC2626',
  '#0891B2',
  '#EA580C',
  '#475569',
];

export function createDefaultSettings() {
  return {
    version: 1,
    theme: 'system',          // 'system' | 'light' | 'dark'
    lang: 'zh',               // 'zh' | 'en'
    view: 'icons',
    sort: 'default',          // 'default' | 'frequent' | 'recent' | 'alpha'
    openInBackground: false,  // false = foreground new tab, true = background new tab
    closePopupOnLaunch: true, // close popup immediately after opening tool
    showPinnedSection: true,  // prioritize pinned tools first with 1-9 badges
    showCategoryBar: true,    // show compact category filter row
    showRecentSection: false, // optional recent pill strip at bottom
    enableContextMenu: true,
    pins: [...SITE_META.defaultPins],
    toolOrder: [],            // ordered list of tool IDs (empty = catalog default order)
    hiddenIds: [],
    customTools: [],          // [{ id, name, subtitle, url, category, accent }]
  };
}

export function createDefaultActivity() {
  return {
    recent: [], // [{ id, ts }]
    usage: {},  // { [id]: number }
  };
}

export function normalizeUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  const withScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
  const parsed = new URL(withScheme);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Only http and https URLs are supported');
  }
  return parsed.href;
}

export function sanitizeCustomTool(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').trim().slice(0, 60);
  if (!name) return null;

  let url = '';
  try {
    url = normalizeUrl(raw.url);
  } catch {
    return null;
  }
  if (!url) return null;

  const id =
    typeof raw.id === 'string' && raw.id.startsWith('custom-')
      ? raw.id.slice(0, 48)
      : `custom-${Date.now().toString(36)}-${index}`;

  const validCats = new Set(['custom', 'text', 'image', 'docs', 'browser', 'life']);
  const category = validCats.has(raw.category) ? raw.category : 'custom';
  const accent = /^#[0-9a-fA-F]{6}$/.test(raw.accent || '') ? raw.accent : CUSTOM_ACCENTS[index % CUSTOM_ACCENTS.length];
  const subtitle = String(raw.subtitle || '').trim().slice(0, 80);

  return { id, name, subtitle, url, category, accent };
}

export function buildAllTools(customTools = [], iconPrefix = '../') {
  const builtIn = TOOLS_CATALOG.map((tool) => ({
    ...tool,
    icon: `${iconPrefix}${tool.icon}`,
    isCustom: false,
  }));

  const custom = (customTools || []).map((item) => ({
    id: item.id,
    name: { zh: item.name, en: item.name },
    subtitle: { zh: item.subtitle || item.url, en: item.subtitle || item.url },
    category: item.category || 'custom',
    url: item.url,
    repo: '',
    icon: '',
    accent: item.accent || '#2563EB',
    platforms: ['web'],
    isWebApp: true,
    isCustom: true,
    summary: { zh: item.subtitle || item.url, en: item.subtitle || item.url },
    description: { zh: item.subtitle || item.url, en: item.subtitle || item.url },
    highlights: { zh: [], en: [] },
    privacy: { zh: '', en: '' },
    tech: [],
    keywords: [item.name, item.subtitle || '', item.url],
  }));

  return [...builtIn, ...custom];
}

export function sanitizeSettings(raw) {
  const base = createDefaultSettings();
  if (!raw || typeof raw !== 'object') return base;

  if (['system', 'light', 'dark'].includes(raw.theme)) base.theme = raw.theme;
  if (['zh', 'en'].includes(raw.lang)) base.lang = raw.lang;
  if (Object.keys(VIEW_COLUMNS).includes(raw.view)) {
    base.view = raw.view;
  } else if (raw.view === 'grid') {
    base.view = 'icons';
  }
  if (['default', 'frequent', 'recent', 'alpha'].includes(raw.sort)) base.sort = raw.sort;
  if (typeof raw.openInBackground === 'boolean') base.openInBackground = raw.openInBackground;
  if (typeof raw.closePopupOnLaunch === 'boolean') base.closePopupOnLaunch = raw.closePopupOnLaunch;
  if (typeof raw.showPinnedSection === 'boolean') base.showPinnedSection = raw.showPinnedSection;
  if (typeof raw.showCategoryBar === 'boolean') base.showCategoryBar = raw.showCategoryBar;
  if (typeof raw.showRecentSection === 'boolean') base.showRecentSection = raw.showRecentSection;
  if (typeof raw.enableContextMenu === 'boolean') base.enableContextMenu = raw.enableContextMenu;

  if (Array.isArray(raw.customTools)) {
    const seenCustom = new Set();
    base.customTools = raw.customTools
      .map((item, idx) => sanitizeCustomTool(item, idx))
      .filter((item) => item && !seenCustom.has(item.id) && seenCustom.add(item.id))
      .slice(0, MAX_CUSTOM_TOOLS);
  }

  const validIds = new Set([
    ...TOOLS_CATALOG.map((t) => t.id),
    ...base.customTools.map((t) => t.id),
  ]);

  if (Array.isArray(raw.pins)) {
    const seenPins = new Set();
    base.pins = raw.pins.filter((id) => typeof id === 'string' && validIds.has(id) && !seenPins.has(id) && seenPins.add(id));
  }

  if (Array.isArray(raw.toolOrder)) {
    const seenOrder = new Set();
    base.toolOrder = raw.toolOrder.filter(
      (id) => typeof id === 'string' && validIds.has(id) && !seenOrder.has(id) && seenOrder.add(id)
    );
  }

  if (Array.isArray(raw.hiddenIds)) {
    const seenHidden = new Set();
    base.hiddenIds = raw.hiddenIds.filter(
      (id) => typeof id === 'string' && validIds.has(id) && !seenHidden.has(id) && seenHidden.add(id)
    );
  }

  return base;
}

export function sanitizeActivity(raw, validIds) {
  const base = createDefaultActivity();
  if (!raw || typeof raw !== 'object') return base;
  const idSet = validIds instanceof Set ? validIds : new Set(validIds || []);
  const isValid = (id) => typeof id === 'string' && (idSet.size === 0 || idSet.has(id));

  if (Array.isArray(raw.recent)) {
    const seen = new Set();
    base.recent = raw.recent
      .filter((item) => item && isValid(item.id) && typeof item.ts === 'number' && !seen.has(item.id) && seen.add(item.id))
      .slice(0, MAX_RECENT);
  }

  if (raw.usage && typeof raw.usage === 'object') {
    for (const [id, count] of Object.entries(raw.usage)) {
      if (isValid(id) && Number.isFinite(count) && count > 0) {
        base.usage[id] = Math.floor(count);
      }
    }
  }

  return base;
}

// Pure state mutators (easy to unit test)
export function togglePin(settings, toolId) {
  const exists = settings.pins.includes(toolId);
  const pins = exists
    ? settings.pins.filter((id) => id !== toolId)
    : [...settings.pins, toolId];
  return { settings: { ...settings, pins }, pinned: !exists };
}

export function movePin(settings, toolId, direction) {
  const idx = settings.pins.indexOf(toolId);
  if (idx === -1) return settings;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= settings.pins.length) return settings;
  const pins = [...settings.pins];
  [pins[idx], pins[target]] = [pins[target], pins[idx]];
  return { ...settings, pins };
}

export function getOrderedTools(allTools, toolOrder = []) {
  if (!Array.isArray(toolOrder) || toolOrder.length === 0) {
    return [...allTools];
  }
  const map = new Map(allTools.map((tool) => [tool.id, tool]));
  const ordered = [];
  const seen = new Set();

  for (const id of toolOrder) {
    const tool = map.get(id);
    if (tool && !seen.has(id)) {
      ordered.push(tool);
      seen.add(id);
    }
  }
  for (const tool of allTools) {
    if (!seen.has(tool.id)) {
      ordered.push(tool);
    }
  }
  return ordered;
}

function buildEffectiveOrder(allToolIds, currentOrder) {
  const seen = new Set();
  const list = [];
  for (const id of currentOrder || []) {
    if (allToolIds.includes(id) && !seen.has(id)) {
      list.push(id);
      seen.add(id);
    }
  }
  for (const id of allToolIds) {
    if (!seen.has(id)) {
      list.push(id);
      seen.add(id);
    }
  }
  return list;
}

export function moveToolInOrder(settings, allToolIds, toolId, direction) {
  const order = buildEffectiveOrder(allToolIds, settings.toolOrder);
  const idx = order.indexOf(toolId);
  if (idx === -1) return settings;
  const target = direction === 'up' ? idx - 1 : idx + 1;
  if (target < 0 || target >= order.length) return settings;
  [order[idx], order[target]] = [order[target], order[idx]];
  return { ...settings, toolOrder: order };
}

export function reorderToolList(settings, allToolIds, sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return settings;
  const order = buildEffectiveOrder(allToolIds, settings.toolOrder);
  const from = order.indexOf(sourceId);
  const to = order.indexOf(targetId);
  if (from === -1 || to === -1) return settings;
  const [moved] = order.splice(from, 1);
  order.splice(to, 0, moved);
  return { ...settings, toolOrder: order };
}

export function reorderPinList(settings, sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return settings;
  const pins = [...settings.pins];
  const from = pins.indexOf(sourceId);
  const to = pins.indexOf(targetId);
  if (from === -1 || to === -1) return settings;
  const [moved] = pins.splice(from, 1);
  pins.splice(to, 0, moved);
  return { ...settings, pins };
}

export function setToolVisible(settings, toolId, visible) {
  const isCurrentlyHidden = settings.hiddenIds.includes(toolId);
  if (visible && !isCurrentlyHidden) return settings;
  if (!visible && isCurrentlyHidden) return settings;
  const hiddenIds = visible
    ? settings.hiddenIds.filter((id) => id !== toolId)
    : [...settings.hiddenIds, toolId];
  const pins = visible ? settings.pins : settings.pins.filter((id) => id !== toolId);
  return { ...settings, hiddenIds, pins };
}

export function toggleHidden(settings, toolId) {
  const exists = settings.hiddenIds.includes(toolId);
  const next = setToolVisible(settings, toolId, exists);
  return { settings: next, hidden: !exists };
}

export function upsertCustomTool(settings, draft) {
  const clean = sanitizeCustomTool(draft, settings.customTools.length);
  if (!clean) {
    throw new Error('Invalid custom tool name or URL');
  }
  const idx = settings.customTools.findIndex((t) => t.id === clean.id);
  const customTools =
    idx >= 0
      ? settings.customTools.map((t, i) => (i === idx ? clean : t))
      : [...settings.customTools, clean].slice(0, MAX_CUSTOM_TOOLS);
  return { settings: { ...settings, customTools }, tool: clean };
}

export function removeCustomTool(settings, toolId) {
  return {
    ...settings,
    customTools: settings.customTools.filter((t) => t.id !== toolId),
    pins: settings.pins.filter((id) => id !== toolId),
    hiddenIds: settings.hiddenIds.filter((id) => id !== toolId),
    toolOrder: settings.toolOrder.filter((id) => id !== toolId),
  };
}

export function recordActivity(activity, toolId, now = Date.now()) {
  const recent = [
    { id: toolId, ts: now },
    ...activity.recent.filter((item) => item.id !== toolId),
  ].slice(0, MAX_RECENT);

  const usage = {
    ...activity.usage,
    [toolId]: (activity.usage[toolId] || 0) + 1,
  };

  return { recent, usage };
}

export function exportBackupJson(settings, activity) {
  return JSON.stringify(
    {
      app: 'stack-base-extension',
      exportedAt: new Date().toISOString(),
      settings,
      activity,
    },
    null,
    2
  );
}

/**
 * Supports importing backups exported from either the browser extension
 * OR the stack-base.com web hub!
 */
export function parseBackupJson(jsonText) {
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure');
  }

  // Compatibility with stack-base.com web hub exports ({ app: 'stack-base-hub', data: { pins, recent, usage, theme, lang, sort } })
  if (parsed.app === 'stack-base-hub' && parsed.data && typeof parsed.data === 'object') {
    const webData = parsed.data;
    const settings = sanitizeSettings({
      theme: webData.theme,
      lang: webData.lang,
      sort: webData.sort,
      pins: webData.pins,
      view: webData.view === 'compact' ? 'cards' : 'icons',
    });
    const validIds = new Set(TOOLS_CATALOG.map((t) => t.id));
    const activity = sanitizeActivity({ recent: webData.recent, usage: webData.usage }, validIds);
    return { settings, activity };
  }

  const rawSettings = parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : parsed;
  if (!Array.isArray(rawSettings.pins) && !Array.isArray(rawSettings.customTools) && typeof rawSettings.theme !== 'string') {
    throw new Error('Unrecognized backup format');
  }

  const settings = sanitizeSettings(rawSettings);
  const validIds = new Set([
    ...TOOLS_CATALOG.map((t) => t.id),
    ...settings.customTools.map((t) => t.id),
  ]);
  const activity = sanitizeActivity(parsed.activity || {}, validIds);
  return { settings, activity };
}

// Chrome Storage Adapters (with localStorage fallback for non-extension previews)
function hasChromeStorage() {
  return typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync && chrome.storage.local;
}

export async function loadExtensionState() {
  if (hasChromeStorage()) {
    const [syncBag, localBag] = await Promise.all([
      chrome.storage.sync.get(SYNC_KEY),
      chrome.storage.local.get(LOCAL_KEY),
    ]);
    const settings = sanitizeSettings(syncBag[SYNC_KEY]);
    const validIds = new Set([
      ...TOOLS_CATALOG.map((t) => t.id),
      ...settings.customTools.map((t) => t.id),
    ]);
    const activity = sanitizeActivity(localBag[LOCAL_KEY], validIds);
    return { settings, activity };
  }

  try {
    const rawS = localStorage.getItem(SYNC_KEY);
    const rawA = localStorage.getItem(LOCAL_KEY);
    const settings = sanitizeSettings(rawS ? JSON.parse(rawS) : null);
    const validIds = new Set([
      ...TOOLS_CATALOG.map((t) => t.id),
      ...settings.customTools.map((t) => t.id),
    ]);
    const activity = sanitizeActivity(rawA ? JSON.parse(rawA) : null, validIds);
    return { settings, activity };
  } catch {
    return { settings: createDefaultSettings(), activity: createDefaultActivity() };
  }
}

export async function saveSettings(settings) {
  if (hasChromeStorage()) {
    await chrome.storage.sync.set({ [SYNC_KEY]: settings });
    return;
  }
  try {
    localStorage.setItem(SYNC_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage errors
  }
}

export async function saveActivity(activity) {
  if (hasChromeStorage()) {
    await chrome.storage.local.set({ [LOCAL_KEY]: activity });
    return;
  }
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(activity));
  } catch {
    // ignore storage errors
  }
}
