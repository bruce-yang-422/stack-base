/**
 * Stack Base Extension — Clean Popup Controller (4xN Icon Grid / 2xN Compact Cards)
 */

import { SITE_META, CATEGORIES } from '../shared/tools-data.js';
import { extractDomain, filterAndSortTools } from '../shared/search.js';
import { EXT_I18N } from '../shared/ext-i18n.js';
import {
  SYNC_KEY,
  VIEW_COLUMNS,
  buildAllTools,
  getOrderedTools,
  loadExtensionState,
  saveSettings,
  saveActivity,
  togglePin,
  recordActivity,
} from '../shared/ext-storage.js';
import {
  applyThemeMode,
  watchSystemTheme,
} from '../shared/theme.js';

let settings = null;
let activity = null;
let allTools = [];
let toolMap = new Map();
let activeQuery = '';
let activeCategory = 'all';
let activeIndex = 0;
let renderedTools = [];
let toastTimer = null;

const dom = {
  toggleViewBtn: document.getElementById('toggleViewBtn'),
  openHubBtn: document.getElementById('openHubBtn'),
  openOptionsBtn: document.getElementById('openOptionsBtn'),
  searchInput: document.getElementById('searchInput'),
  searchClearBtn: document.getElementById('searchClearBtn'),
  categoryBar: document.getElementById('categoryBar'),
  toolsList: document.getElementById('toolsList'),
  emptyBox: document.getElementById('emptyBox'),
  emptyTitle: document.getElementById('emptyTitle'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),
  recentSection: document.getElementById('recentSection'),
  recentTitle: document.getElementById('recentTitle'),
  recentStrip: document.getElementById('recentStrip'),
  footerHint: document.getElementById('footerHint'),
  toastPill: document.getElementById('toastPill'),
};

const VIEW_ORDER = Object.keys(VIEW_COLUMNS);

const ICONS = {
  icons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="4" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><rect x="10" y="10" width="5" height="5" rx="1"/><rect x="17" y="10" width="4" height="5" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/><rect x="10" y="17" width="5" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="4" width="8" height="6" rx="1.5"/><rect x="3" y="14" width="8" height="6" rx="1.5"/><rect x="13" y="14" width="8" height="6" rx="1.5"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>',
};

function t() {
  return EXT_I18N[settings.lang] || EXT_I18N.zh;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyTheme() {
  applyThemeMode(settings.theme);
}

function showToast(msg) {
  clearTimeout(toastTimer);
  dom.footerHint.hidden = true;
  dom.toastPill.textContent = msg;
  dom.toastPill.hidden = false;
  toastTimer = setTimeout(() => {
    dom.toastPill.hidden = true;
    dom.footerHint.hidden = false;
  }, 1900);
}

function renderIconHtml(tool, size, cls) {
  if (tool.icon) {
    return `<img class="${cls}" src="${escapeHtml(tool.icon)}" alt="" width="${size}" height="${size}" />`;
  }
  const initial = (tool.name[settings.lang] || tool.name.zh || '?').trim().slice(0, 1).toUpperCase();
  const radius = Math.round(size * 0.27);
  return `<span class="custom-monogram" style="width:${size}px;height:${size}px;border-radius:${radius}px;font-size:${Math.round(size * 0.44)}px;background:${escapeHtml(tool.accent || '#2563EB')};">${escapeHtml(initial)}</span>`;
}

function getVisibleTools() {
  const hiddenSet = new Set(settings.hiddenIds);
  const ordered = getOrderedTools(allTools, settings.toolOrder);
  return ordered.filter((tool) => !hiddenSet.has(tool.id));
}

function getVisiblePinnedIds() {
  const hiddenSet = new Set(settings.hiddenIds);
  return settings.pins.filter((id) => !hiddenSet.has(id) && toolMap.has(id));
}

async function openUrl(url, toolId = null) {
  if (toolId) {
    activity = recordActivity(activity, toolId);
    await saveActivity(activity);
  }
  if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
    await chrome.tabs.create({ url, active: !settings.openInBackground });
    if (settings.closePopupOnLaunch) {
      window.close();
      return;
    }
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  renderRecent();
}

async function handleTogglePin(toolId) {
  const tool = toolMap.get(toolId);
  if (!tool) return;
  const res = togglePin(settings, toolId);
  settings = res.settings;
  await saveSettings(settings);
  const name = tool.name[settings.lang];
  showToast(res.pinned ? t().toastPinned(name) : t().toastUnpinned(name));
  renderTools();
}

function renderStaticCopy() {
  const copy = t();
  document.documentElement.lang = settings.lang === 'zh' ? 'zh-TW' : 'en';
  dom.searchInput.placeholder = copy.searchPlaceholder;
  dom.openHubBtn.title = copy.openWebHub;
  dom.openHubBtn.setAttribute('aria-label', copy.openWebHub);
  dom.openOptionsBtn.title = copy.openOptions;
  dom.recentTitle.textContent = copy.recentTitle;
  dom.emptyTitle.textContent = copy.emptyTitle;
  dom.emptyResetBtn.textContent = copy.emptyReset;
  dom.footerHint.textContent = copy.footerHint;

  const mode = VIEW_ORDER.includes(settings.view) ? settings.view : 'icons';
  const modeLabel = copy.viewModeName[mode];
  dom.toggleViewBtn.innerHTML = ICONS[mode] ?? ICONS.icons;
  dom.toggleViewBtn.title = copy.viewButtonTitle(modeLabel);
  dom.toggleViewBtn.setAttribute('aria-label', copy.viewButtonTitle(modeLabel));
}

function renderCategories() {
  if (!settings.showCategoryBar) {
    dom.categoryBar.hidden = true;
    return;
  }

  dom.categoryBar.hidden = false;
  const copy = t();
  const visible = getVisibleTools();
  const hasCustom = visible.some((tool) => tool.category === 'custom');
  const catIds = CATEGORIES.map((c) => c.id);
  if (hasCustom) catIds.push('custom');

  dom.categoryBar.innerHTML = catIds
    .map((id) => {
      const label = (copy.catShort && copy.catShort[id]) || id;
      return `
        <button type="button" class="cat-pill" data-category="${escapeHtml(id)}" aria-pressed="${activeCategory === id}">
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join('');
}

function renderTools() {
  const visible = getVisibleTools();
  const filtered = filterAndSortTools(visible, {
    query: activeQuery,
    category: settings.showCategoryBar ? activeCategory : 'all',
    sort: settings.sort,
    lang: settings.lang,
    usage: activity.usage,
    recent: activity.recent,
  });

  // Prioritize pinned tools at the top without duplicating them in a separate section
  const pinnedIds = getVisiblePinnedIds();
  const pinRank = new Map(pinnedIds.map((id, idx) => [id, idx]));

  if (settings.showPinnedSection && activeQuery.trim() === '' && settings.sort === 'default') {
    renderedTools = [...filtered].sort((a, b) => {
      const aPinned = pinRank.has(a.id);
      const bPinned = pinRank.has(b.id);
      if (aPinned && bPinned) return pinRank.get(a.id) - pinRank.get(b.id);
      if (aPinned) return -1;
      if (bPinned) return 1;
      return 0;
    });
  } else {
    renderedTools = filtered;
  }

  if (activeIndex >= renderedTools.length) {
    activeIndex = Math.max(0, renderedTools.length - 1);
  }

  dom.searchClearBtn.hidden = activeQuery.trim() === '';
  dom.toolsList.dataset.view = settings.view;
  dom.toolsList.style.setProperty('--view-columns', VIEW_COLUMNS[settings.view]);

  if (renderedTools.length === 0) {
    dom.toolsList.innerHTML = '';
    dom.emptyBox.hidden = false;
    return;
  }

  dom.emptyBox.hidden = true;

  if (settings.view === 'list') {
    dom.toolsList.innerHTML = renderedTools
      .map((tool, idx) => {
        const name = tool.name[settings.lang];
        const sub = tool.subtitle[settings.lang];
        const tooltip = `${name} — ${sub}\n${extractDomain(tool.url)}`;
        const isActive = idx === activeIndex;
        const pIdx = pinRank.get(tool.id);
        const badge =
          settings.showPinnedSection && pIdx !== undefined && pIdx < 9
            ? `<span class="card-tile-kbd">${pIdx + 1}</span>`
            : '';
        return `
          <button type="button" class="list-tile ${isActive ? 'is-active' : ''}" data-action="launch" data-id="${escapeHtml(tool.id)}" data-index="${idx}" role="option" aria-selected="${isActive}" title="${escapeHtml(tooltip)}">
            ${renderIconHtml(tool, 32, 'list-tile-icon')}
            <div class="list-tile-text">
              <div class="list-tile-name">${escapeHtml(name)}</div>
              <div class="list-tile-sub">${escapeHtml(sub)}</div>
            </div>
            ${badge}
          </button>
        `;
      })
      .join('');
    return;
  }

  if (settings.view === 'cards') {
    dom.toolsList.innerHTML = renderedTools
      .map((tool, idx) => {
        const name = tool.name[settings.lang];
        const tooltip = `${name} — ${tool.subtitle[settings.lang]}\n${extractDomain(tool.url)}`;
        const isActive = idx === activeIndex;
        const pIdx = pinRank.get(tool.id);
        const badge =
          settings.showPinnedSection && pIdx !== undefined && pIdx < 9
            ? `<span class="card-tile-kbd">${pIdx + 1}</span>`
            : '';
        return `
          <button type="button" class="card-tile ${isActive ? 'is-active' : ''}" data-action="launch" data-id="${escapeHtml(tool.id)}" data-index="${idx}" role="option" aria-selected="${isActive}" title="${escapeHtml(tooltip)}">
            ${renderIconHtml(tool, 26, 'card-tile-icon')}
            <span class="card-tile-name">${escapeHtml(name)}</span>
            ${badge}
          </button>
        `;
      })
      .join('');
    return;
  }

  // Default 4xN Icon Tiles
  dom.toolsList.innerHTML = renderedTools
    .map((tool, idx) => {
      const name = tool.name[settings.lang];
      const tooltip = `${name} — ${tool.subtitle[settings.lang]}\n${extractDomain(tool.url)}`;
      const isActive = idx === activeIndex;
      const pIdx = pinRank.get(tool.id);
      const badge =
        settings.showPinnedSection && pIdx !== undefined && pIdx < 9
          ? `<span class="tile-badge">${pIdx + 1}</span>`
          : '';
      return `
        <button type="button" class="icon-tile ${isActive ? 'is-active' : ''}" data-action="launch" data-id="${escapeHtml(tool.id)}" data-index="${idx}" role="option" aria-selected="${isActive}" title="${escapeHtml(tooltip)}">
          ${badge}
          ${renderIconHtml(tool, 40, 'tile-icon')}
          <span class="tile-name">${escapeHtml(name)}</span>
        </button>
      `;
    })
    .join('');
}

function renderRecent() {
  const hiddenSet = new Set(settings.hiddenIds);
  const recentTools = activity.recent
    .map((entry) => toolMap.get(entry.id))
    .filter((tool) => tool && !hiddenSet.has(tool.id))
    .slice(0, 5);

  if (!settings.showRecentSection || recentTools.length === 0) {
    dom.recentSection.hidden = true;
    return;
  }

  dom.recentSection.hidden = false;
  dom.recentStrip.innerHTML = recentTools
    .map((tool) => {
      const name = tool.name[settings.lang];
      return `
        <button type="button" class="recent-pill" data-action="launch" data-id="${escapeHtml(tool.id)}">
          ${renderIconHtml(tool, 14, '')}
          <span>${escapeHtml(name)}</span>
        </button>
      `;
    })
    .join('');
}

function renderAll() {
  allTools = buildAllTools(settings.customTools, '../');
  toolMap = new Map(allTools.map((t) => [t.id, t]));
  applyTheme();
  renderStaticCopy();
  renderCategories();
  renderTools();
  renderRecent();
}

function moveActiveSelection(delta) {
  if (renderedTools.length === 0) return;
  activeIndex = (activeIndex + delta + renderedTools.length) % renderedTools.length;
  renderTools();
  const el = dom.toolsList.querySelector('.is-active');
  if (el) el.scrollIntoView({ block: 'nearest' });
}

function bindEvents() {
  dom.searchInput.addEventListener('input', (e) => {
    activeQuery = e.target.value;
    activeIndex = 0;
    renderTools();
  });

  dom.searchClearBtn.addEventListener('click', () => {
    activeQuery = '';
    dom.searchInput.value = '';
    activeIndex = 0;
    renderTools();
    dom.searchInput.focus();
  });

  dom.emptyResetBtn.addEventListener('click', () => {
    activeQuery = '';
    activeCategory = 'all';
    dom.searchInput.value = '';
    activeIndex = 0;
    renderCategories();
    renderTools();
    dom.searchInput.focus();
  });

  dom.toggleViewBtn.addEventListener('click', async () => {
    const idx = VIEW_ORDER.indexOf(settings.view);
    const next = VIEW_ORDER[(idx + 1) % VIEW_ORDER.length];
    settings = { ...settings, view: next };
    await saveSettings(settings);
    renderStaticCopy();
    renderTools();
    showToast(t().toastViewChanged(t().viewModeName[next]));
  });

  dom.openHubBtn.addEventListener('click', () => openUrl(SITE_META.url));

  dom.openOptionsBtn.addEventListener('click', () => {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open('../options/options.html', '_blank', 'noopener,noreferrer');
    }
  });

  dom.categoryBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    activeIndex = 0;
    renderCategories();
    renderTools();
  });

  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action="launch"]');
    if (!actionEl) return;
    const { id } = actionEl.dataset;
    const tool = toolMap.get(id);
    if (tool) openUrl(tool.url, tool.id);
  });

  document.addEventListener('keydown', (e) => {
    const cols = VIEW_COLUMNS[settings.view];
    if (e.key === 'ArrowRight') {
      if (document.activeElement !== dom.searchInput || activeQuery === '') {
        e.preventDefault();
        moveActiveSelection(1);
      }
      return;
    }
    if (e.key === 'ArrowLeft') {
      if (document.activeElement !== dom.searchInput || activeQuery === '') {
        e.preventDefault();
        moveActiveSelection(-1);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveActiveSelection(cols);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveActiveSelection(-cols);
      return;
    }

    if (e.key === 'Enter') {
      const target = renderedTools[activeIndex];
      if (target) {
        e.preventDefault();
        openUrl(target.url, target.id);
      }
      return;
    }

    if (e.altKey && e.key.toLowerCase() === 'p') {
      const target = renderedTools[activeIndex];
      if (target) {
        e.preventDefault();
        handleTogglePin(target.id);
      }
      return;
    }

    if (/^[1-9]$/.test(e.key) && activeQuery === '' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const pinnedIds = getVisiblePinnedIds();
      const toolId = pinnedIds[Number(e.key) - 1];
      if (toolId) {
        e.preventDefault();
        const tool = toolMap.get(toolId);
        if (tool) openUrl(tool.url, tool.id);
      }
    }
  });
  // Live sync with OS color scheme & Options page changes
  watchSystemTheme(() => (settings ? settings.theme : 'system'));
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener(async (changes, area) => {
      if (area === 'sync' && changes[SYNC_KEY]) {
        const reloaded = await loadExtensionState();
        settings = reloaded.settings;
        activity = reloaded.activity;
        renderAll();
      }
    });
  }
}

async function boot() {
  const loaded = await loadExtensionState();
  settings = loaded.settings;
  activity = loaded.activity;
  renderAll();
  bindEvents();
  dom.searchInput.focus();
}

boot();
