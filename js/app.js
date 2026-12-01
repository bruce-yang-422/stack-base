/**
 * Stack Base — Main Hub Application Controller
 */

import { SITE_META, CATEGORIES, PLATFORM_TAGS, TOOLS_CATALOG } from './tools-data.js';
import {
  I18N,
  LANG_OPTIONS,
  normalizeLang,
  getLangMeta,
  detectBrowserLang,
  getCategoryLabel,
  getPlatformLabelForLang,
  getToolCopy,
} from './i18n.js';
import {
  createDefaultState,
  loadState,
  saveState,
  hasSavedState,
  togglePinInState,
  recordLaunchInState,
  exportPreferencesPayload,
  parsePreferencesPayload,
} from './storage.js';
import {
  isWebTool,
  isStackBaseDomain,
  extractDomain,
  filterAndSortTools,
  computeCatalogStats,
} from './search.js';
import { createPwaController } from './pwa.js';

const TOOL_MAP = new Map(TOOLS_CATALOG.map((tool) => [tool.id, tool]));
const VALID_IDS = new Set(TOOLS_CATALOG.map((tool) => tool.id));
const STATS = computeCatalogStats(TOOLS_CATALOG);

// Runtime UI state
let state = loadState(VALID_IDS);
let activeQuery = '';
let activeCategory = 'all';
let activeDomainScope = 'all'; // 'all' | 'stack-base' | 'external'
let activePlatforms = [];
let openDrawerToolId = null;
let isPaletteOpen = false;
let isShortcutsOpen = false;
let paletteQuery = '';
let paletteSelectedIndex = 0;
let paletteFlatItems = [];

// Cached DOM nodes
const dom = {
  inlineSearch: document.getElementById('inlineSearch'),
  searchClearBtn: document.getElementById('searchClearBtn'),
  openPaletteBtn: document.getElementById('openPaletteBtn'),
  paletteKbdLabel: document.getElementById('paletteKbdLabel'),
  offlineBadge: document.getElementById('offlineBadge'),
  installPwaBtn: document.getElementById('installPwaBtn'),
  langMenuWrap: document.getElementById('langMenuWrap'),
  langMenuBtn: document.getElementById('langMenuBtn'),
  langMenu: document.getElementById('langMenu'),
  langSelect: document.getElementById('langSelect'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  metaThemeColor: document.getElementById('metaThemeColor'),

  heroBadgeText: document.getElementById('heroBadgeText'),
  heroTitleMain: document.getElementById('heroTitleMain'),
  heroTitleAccent: document.getElementById('heroTitleAccent'),
  heroDescText: document.getElementById('heroDescText'),
  heroStats: document.getElementById('heroStats'),

  pinnedTitleText: document.getElementById('pinnedTitleText'),
  pinnedHintText: document.getElementById('pinnedHintText'),
  pinnedViewCardBtn: document.getElementById('pinnedViewCardBtn'),
  pinnedViewAppBtn: document.getElementById('pinnedViewAppBtn'),
  pinnedContainer: document.getElementById('pinnedContainer'),
  recentBar: document.getElementById('recentBar'),
  recentTitleText: document.getElementById('recentTitleText'),
  recentPills: document.getElementById('recentPills'),
  clearRecentBtn: document.getElementById('clearRecentBtn'),

  categoryTabs: document.getElementById('categoryTabs'),
  domainFilterGroup: document.getElementById('domainFilterGroup'),
  domainFilterLabel: document.getElementById('domainFilterLabel'),
  domainChips: document.getElementById('domainChips'),
  platformFilterLabel: document.getElementById('platformFilterLabel'),
  platformChips: document.getElementById('platformChips'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  resultsMeta: document.getElementById('resultsMeta'),
  sortSelect: document.getElementById('sortSelect'),
  sortSelectLabel: document.getElementById('sortSelectLabel'),
  viewShowcaseBtn: document.getElementById('viewShowcaseBtn'),
  viewCompactBtn: document.getElementById('viewCompactBtn'),
  toolsGrid: document.getElementById('toolsGrid'),
  emptyState: document.getElementById('emptyState'),
  emptyTitle: document.getElementById('emptyTitle'),
  emptyDesc: document.getElementById('emptyDesc'),
  emptyResetBtn: document.getElementById('emptyResetBtn'),

  extPromoBadge: document.getElementById('extPromoBadge'),
  extPromoTitle: document.getElementById('extPromoTitle'),
  extPromoDesc: document.getElementById('extPromoDesc'),
  extPromoFeatures: document.getElementById('extPromoFeatures'),
  extDownloadBtn: document.getElementById('extDownloadBtn'),
  extGuideLink: document.getElementById('extGuideLink'),

  footerTitleText: document.getElementById('footerTitleText'),
  footerDescText: document.getElementById('footerDescText'),
  footerMetaText: document.getElementById('footerMetaText'),
  openShortcutsBtn: document.getElementById('openShortcutsBtn'),
  exportPrefsBtn: document.getElementById('exportPrefsBtn'),
  importPrefsBtn: document.getElementById('importPrefsBtn'),
  footerExtLink: document.getElementById('footerExtLink'),
  footerGithubLink: document.getElementById('footerGithubLink'),
  importFileInput: document.getElementById('importFileInput'),

  backdrop: document.getElementById('backdrop'),
  detailDrawer: document.getElementById('detailDrawer'),
  drawerIcon: document.getElementById('drawerIcon'),
  drawerTitle: document.getElementById('drawerTitle'),
  drawerSubtitle: document.getElementById('drawerSubtitle'),
  drawerBody: document.getElementById('drawerBody'),
  drawerFooter: document.getElementById('drawerFooter'),
  closeDrawerBtn: document.getElementById('closeDrawerBtn'),

  paletteModal: document.getElementById('paletteModal'),
  paletteInput: document.getElementById('paletteInput'),
  paletteResults: document.getElementById('paletteResults'),
  paletteFooter: document.getElementById('paletteFooter'),

  shortcutsModal: document.getElementById('shortcutsModal'),
  shortcutsModalTitle: document.getElementById('shortcutsModalTitle'),
  shortcutsList: document.getElementById('shortcutsList'),
  closeShortcutsBtn: document.getElementById('closeShortcutsBtn'),

  pwaUpdateBanner: document.getElementById('pwaUpdateBanner'),
  pwaUpdateText: document.getElementById('pwaUpdateText'),
  pwaUpdateApplyBtn: document.getElementById('pwaUpdateApplyBtn'),
  pwaUpdateDismissBtn: document.getElementById('pwaUpdateDismissBtn'),

  toastRegion: document.getElementById('toastRegion'),
};

// SVG Icons
const ICONS = {
  starOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  starFilled: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
  compact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  cardTile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6.5" rx="2"/><rect x="3" y="13.5" width="18" height="6.5" rx="2"/></svg>',
  appGrid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="4" height="4" rx="1"/><rect x="10" y="3" width="4" height="4" rx="1"/><rect x="17" y="3" width="4" height="4" rx="1"/><rect x="3" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="17" y="10" width="4" height="4" rx="1"/><rect x="3" y="17" width="4" height="4" rx="1"/><rect x="10" y="17" width="4" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  check: '<svg class="lang-menu-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  command: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
};

function t() {
  return I18N[state.lang] || I18N.zh;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getPlatformLabel(platformId) {
  const found = PLATFORM_TAGS.find((p) => p.id === platformId);
  return getPlatformLabelForLang(found || platformId, state.lang);
}

function showToast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  dom.toastRegion.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(6px)';
    el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2400);
}

// Theme management
function resolveTheme(mode) {
  if (mode === 'dark' || mode === 'light') return mode;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme() {
  const resolved = resolveTheme(state.theme);
  document.documentElement.setAttribute('data-theme', resolved);
  if (dom.metaThemeColor) {
    dom.metaThemeColor.setAttribute('content', resolved === 'dark' ? '#0d1017' : '#f7f6f2');
  }
  const icon = state.theme === 'dark' ? ICONS.moon : state.theme === 'light' ? ICONS.sun : ICONS.monitor;
  const label = t().themeLabel[state.theme];
  dom.themeToggleBtn.innerHTML = icon;
  dom.themeToggleBtn.title = label;
  dom.themeToggleBtn.setAttribute('aria-label', label);
}

function cycleTheme() {
  const order = ['system', 'light', 'dark'];
  const next = order[(order.indexOf(state.theme) + 1) % order.length];
  state = { ...state, theme: next };
  saveState(state);
  applyTheme();
}

function setLangMenuOpen(open) {
  if (!dom.langMenu || !dom.langMenuBtn) return;
  dom.langMenu.hidden = !open;
  dom.langMenuBtn.setAttribute('aria-expanded', String(Boolean(open)));
}

function renderLangMenu() {
  if (!dom.langMenu) return;
  dom.langMenu.innerHTML = LANG_OPTIONS.map((opt) => {
    const isCurrent = opt.code === state.lang;
    return `
      <button type="button" class="lang-menu-item" role="menuitemradio" data-lang="${escapeHtml(opt.code)}" aria-checked="${isCurrent}" lang="${escapeHtml(opt.htmlLang)}">
        <span>${escapeHtml(opt.label)}</span>
        ${ICONS.check}
      </button>
    `;
  }).join('');
}

function setLang(nextLang) {
  const normalized = normalizeLang(nextLang, null);
  setLangMenuOpen(false);
  if (!normalized || normalized === state.lang) return;
  state = { ...state, lang: normalized };
  saveState(state);
  renderAll();
}

function cycleLang() {
  const idx = LANG_OPTIONS.findIndex((opt) => opt.code === state.lang);
  const next = LANG_OPTIONS[(idx + 1) % LANG_OPTIONS.length];
  setLang(next.code);
}

function setViewMode(view) {
  if (view !== 'showcase' && view !== 'compact') return;
  state = { ...state, view };
  saveState(state);
  renderViewButtons();
  renderToolsGrid();
}

function setPinnedViewMode(pinnedView) {
  if (pinnedView !== 'card' && pinnedView !== 'app') return;
  state = { ...state, pinnedView };
  saveState(state);
  renderViewButtons();
  renderPinned();
}

function handlePinToggle(toolId) {
  const tool = TOOL_MAP.get(toolId);
  if (!tool) return;
  const result = togglePinInState(state, toolId);
  state = result.state;
  saveState(state);
  const name = getToolCopy(tool, state.lang).name;
  showToast(result.pinned ? t().toastPinned(name) : t().toastUnpinned(name));
  renderPinned();
  renderToolsGrid();
  if (openDrawerToolId === toolId) renderDrawerContent(tool);
  if (isPaletteOpen) renderPaletteResults();
}

function handleLaunchTool(toolId, openNewWindow = false) {
  const tool = TOOL_MAP.get(toolId);
  if (!tool) return;
  state = recordLaunchInState(state, toolId);
  saveState(state);
  renderRecent();
  if (state.sort === 'frequent' || state.sort === 'recent') {
    renderToolsGrid();
  }
  if (openNewWindow) {
    window.open(tool.url, '_blank', 'noopener,noreferrer');
  }
}

async function copyToolUrl(toolId) {
  const tool = TOOL_MAP.get(toolId);
  if (!tool) return;
  try {
    await navigator.clipboard.writeText(tool.url);
  } catch {
    const tmp = document.createElement('textarea');
    tmp.value = tool.url;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
  }
  showToast(t().toastCopied(getToolCopy(tool, state.lang).name));
}

// ============================================================================
// Rendering Functions
// ============================================================================

function renderStaticCopy() {
  const copy = t();
  const langMeta = getLangMeta(state.lang);
  document.documentElement.lang = langMeta.htmlLang;
  document.title = copy.siteTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', copy.heroDesc);

  dom.inlineSearch.placeholder = copy.searchPlaceholder(STATS.total);
  dom.inlineSearch.setAttribute('aria-label', copy.searchTriggerShort);
  dom.langSelect.value = state.lang;
  const langLabel = `${copy.actionToggleLang} (${langMeta.label})`;
  dom.langSelect.title = langLabel;
  dom.langSelect.setAttribute('aria-label', langLabel);
  if (dom.langMenuBtn) {
    dom.langMenuBtn.title = langLabel;
    dom.langMenuBtn.setAttribute('aria-label', langLabel);
  }
  renderLangMenu();
  dom.offlineBadge.textContent = copy.pwaOfflineBadge;
  dom.installPwaBtn.innerHTML = `${ICONS.download}<span>${escapeHtml(copy.pwaInstallBtn)}</span>`;
  dom.installPwaBtn.title = copy.pwaInstallAction;
  dom.installPwaBtn.setAttribute('aria-label', copy.pwaInstallBtn);
  dom.pwaUpdateText.textContent = copy.pwaUpdateAvailable;
  dom.pwaUpdateApplyBtn.textContent = copy.pwaUpdateNow;
  dom.pwaUpdateDismissBtn.textContent = copy.pwaUpdateLater;

  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  dom.paletteKbdLabel.textContent = isMac ? '⌘K' : 'Ctrl K';

  dom.heroBadgeText.textContent = copy.heroBadge;
  dom.heroTitleMain.textContent = copy.heroTitle;
  dom.heroTitleAccent.textContent = copy.heroTitleAccent;
  dom.heroDescText.textContent = copy.heroDesc;

  dom.heroStats.innerHTML =
    STATS.external > 0
      ? `
    <button type="button" class="stat-box" data-stat-filter="all">
      <span class="stat-value">${STATS.total}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--all" aria-hidden="true"></span>${escapeHtml(copy.statTools)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="stack-base">
      <span class="stat-value">${STATS.stackBase}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--stackbase" aria-hidden="true"></span>${escapeHtml(copy.statStackBase)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="external">
      <span class="stat-value">${STATS.external}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--external" aria-hidden="true"></span>${escapeHtml(copy.statExternal)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="pwa">
      <span class="stat-value">${STATS.pwa}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--pwa" aria-hidden="true"></span>${escapeHtml(copy.statPwa)}</span>
    </button>
  `
      : `
    <button type="button" class="stat-box" data-stat-filter="all">
      <span class="stat-value">${STATS.total}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--all" aria-hidden="true"></span>${escapeHtml(copy.statTools)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="web">
      <span class="stat-value">${STATS.web}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--stackbase" aria-hidden="true"></span>${escapeHtml(copy.statWeb)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="pwa">
      <span class="stat-value">${STATS.pwa}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--pwa" aria-hidden="true"></span>${escapeHtml(copy.statPwa)}</span>
    </button>
    <button type="button" class="stat-box" data-stat-filter="extension">
      <span class="stat-value">${STATS.extension}</span>
      <span class="stat-label"><span class="stat-dot stat-dot--external" aria-hidden="true"></span>${escapeHtml(copy.statExt)}</span>
    </button>
  `;

  dom.pinnedTitleText.textContent = copy.pinnedTitle;
  dom.pinnedHintText.textContent = copy.pinnedHint;
  dom.recentTitleText.textContent = copy.recentTitle;
  dom.clearRecentBtn.textContent = copy.recentClear;

  dom.domainFilterLabel.textContent = copy.filterDomainLabel;
  dom.platformFilterLabel.textContent = copy.filterPlatformLabel;
  dom.resetFiltersBtn.textContent = copy.filterClear;
  dom.sortSelectLabel.textContent = copy.sortLabel;

  dom.sortSelect.innerHTML = `
    <option value="default">${escapeHtml(copy.sortDefault)}</option>
    <option value="frequent">${escapeHtml(copy.sortFrequent)}</option>
    <option value="recent">${escapeHtml(copy.sortRecent)}</option>
    <option value="alpha">${escapeHtml(copy.sortAlpha)}</option>
  `;
  dom.sortSelect.value = state.sort;

  dom.emptyTitle.textContent = copy.emptyTitle;
  dom.emptyDesc.textContent = copy.emptyDesc;
  dom.emptyResetBtn.textContent = copy.emptyReset;

  dom.extPromoBadge.textContent = copy.extPromoBadge;
  dom.extPromoTitle.textContent = copy.extPromoTitle;
  dom.extPromoDesc.textContent = copy.extPromoDesc;
  dom.extPromoFeatures.innerHTML = copy.extPromoFeatures
    .map((feat) => `<span class="ext-feature-chip">${escapeHtml(feat)}</span>`)
    .join('');
  dom.extDownloadBtn.innerHTML = `${ICONS.download}<span>${escapeHtml(copy.extDownloadBtn)}</span>`;
  dom.extGuideLink.innerHTML = `<span>${escapeHtml(copy.extGuideLink)}</span>${ICONS.external}`;

  dom.footerTitleText.textContent = copy.footerTitle;
  dom.footerDescText.textContent = copy.footerDesc;
  dom.footerMetaText.textContent = `© ${new Date().getFullYear()} ${SITE_META.author} · ${copy.footerCatalogNote} ${SITE_META.catalogUpdated}`;
  dom.openShortcutsBtn.textContent = copy.footerShortcuts;
  dom.exportPrefsBtn.textContent = copy.footerBackup;
  dom.importPrefsBtn.textContent = copy.footerRestore;
  dom.footerExtLink.textContent = copy.footerExt;
  dom.footerGithubLink.textContent = copy.footerGithub;

  dom.paletteInput.placeholder = copy.palettePlaceholder;
  dom.paletteFooter.innerHTML = `
    <span>${escapeHtml(copy.paletteHintNav)}</span>
    <span>${escapeHtml(copy.paletteHintOpen)}</span>
    <span>${escapeHtml(copy.paletteHintDetail)}</span>
    <span>${escapeHtml(copy.paletteHintPin)}</span>
    <span>${escapeHtml(copy.paletteHintClose)}</span>
  `;

  dom.shortcutsModalTitle.textContent = copy.shortcutsTitle;
  dom.shortcutsList.innerHTML = copy.shortcutsList
    .map(
      (item) => `
      <div class="shortcut-row">
        <span>${escapeHtml(item.desc)}</span>
        <span class="shortcut-keys">${item.keys.map((k) => `<kbd>${escapeHtml(k)}</kbd>`).join('')}</span>
      </div>
    `
    )
    .join('');

  renderViewButtons();
}

function renderViewButtons() {
  const copy = t();
  dom.viewShowcaseBtn.innerHTML = `${ICONS.grid}<span>${escapeHtml(copy.viewShowcase)}</span>`;
  dom.viewCompactBtn.innerHTML = `${ICONS.compact}<span>${escapeHtml(copy.viewCompact)}</span>`;
  dom.viewShowcaseBtn.setAttribute('aria-pressed', String(state.view === 'showcase'));
  dom.viewCompactBtn.setAttribute('aria-pressed', String(state.view === 'compact'));

  const pinnedMode = state.pinnedView === 'app' ? 'app' : 'card';
  dom.pinnedViewCardBtn.innerHTML = `${ICONS.cardTile}<span>${escapeHtml(copy.pinnedViewCard)}</span>`;
  dom.pinnedViewAppBtn.innerHTML = `${ICONS.appGrid}<span>${escapeHtml(copy.pinnedViewApp)}</span>`;
  dom.pinnedViewCardBtn.setAttribute('aria-pressed', String(pinnedMode === 'card'));
  dom.pinnedViewAppBtn.setAttribute('aria-pressed', String(pinnedMode === 'app'));
}

function renderPinned() {
  const copy = t();
  const pinnedTools = state.pins.map((id) => TOOL_MAP.get(id)).filter(Boolean);

  if (pinnedTools.length === 0) {
    dom.pinnedContainer.className = '';
    dom.pinnedContainer.innerHTML = `<div class="pinned-empty">${escapeHtml(copy.pinnedEmpty)}</div>`;
    return;
  }

  const isAppMode = state.pinnedView === 'app';
  dom.pinnedContainer.className = isAppMode ? 'pinned-grid pinned-grid--app' : 'pinned-grid';
  dom.pinnedContainer.innerHTML = pinnedTools
    .map((tool, idx) => {
      const { name } = getToolCopy(tool, state.lang);
      const domain = extractDomain(tool.url);
      const hotkey = idx < 9 ? `<kbd class="pinned-hotkey" title="Press ${idx + 1}">${idx + 1}</kbd>` : '';
      if (isAppMode) {
        return `
          <div class="pinned-tile pinned-tile--app" data-tool-id="${escapeHtml(tool.id)}">
            ${hotkey}
            <button type="button" class="pinned-unpin" data-action="pin" data-id="${escapeHtml(tool.id)}" title="${escapeHtml(copy.ctaUnpin)}" aria-label="${escapeHtml(copy.ctaUnpin)}">&times;</button>
            <a class="pinned-tile-main" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}" title="${escapeHtml(`${name} · ${domain}`)}">
              <img class="pinned-icon" src="${escapeHtml(tool.icon)}" alt="" width="52" height="52" loading="lazy" />
              <div class="pinned-meta">
                <div class="pinned-name">${escapeHtml(name)}</div>
              </div>
            </a>
          </div>
        `;
      }
      return `
        <div class="pinned-tile" data-tool-id="${escapeHtml(tool.id)}">
          <a class="pinned-tile-main" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">
            <img class="pinned-icon" src="${escapeHtml(tool.icon)}" alt="" width="36" height="36" loading="lazy" />
            <div class="pinned-meta">
              <div class="pinned-name">${escapeHtml(name)}</div>
              <div class="pinned-domain">${escapeHtml(domain)}</div>
            </div>
          </a>
          ${hotkey}
          <button type="button" class="pinned-unpin" data-action="pin" data-id="${escapeHtml(tool.id)}" title="${escapeHtml(copy.ctaUnpin)}" aria-label="${escapeHtml(copy.ctaUnpin)}">&times;</button>
        </div>
      `;
    })
    .join('');
}

function renderRecent() {
  const recentTools = state.recent
    .map((entry) => TOOL_MAP.get(entry.id))
    .filter(Boolean)
    .slice(0, 6);

  if (recentTools.length === 0) {
    dom.recentBar.hidden = true;
    return;
  }

  dom.recentBar.hidden = false;
  dom.recentPills.innerHTML = recentTools
    .map((tool) => {
      const { name } = getToolCopy(tool, state.lang);
      return `
        <a class="recent-pill" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">
          <img src="${escapeHtml(tool.icon)}" alt="" width="18" height="18" loading="lazy" />
          <span>${escapeHtml(name)}</span>
        </a>
      `;
    })
    .join('');
}

function renderFilters() {
  const copy = t();

  // Category Tabs with counts
  dom.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === 'all'
        ? TOOLS_CATALOG.length
        : TOOLS_CATALOG.filter((tool) => tool.category === cat.id).length;
    const isActive = activeCategory === cat.id;
    return `
      <button type="button" class="cat-tab" data-category="${escapeHtml(cat.id)}" aria-pressed="${isActive}">
        <span>${escapeHtml(getCategoryLabel(cat, state.lang))}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join('');

  // Domain Scope Chips (auto-hidden if all tools move under stack-base.com)
  if (STATS.external > 0) {
    dom.domainFilterGroup.hidden = false;
    const domainScopes = [
      { id: 'all', label: copy.domainAll, count: STATS.total },
      { id: 'stack-base', label: copy.domainStackBase, count: STATS.stackBase },
      { id: 'external', label: copy.domainExternal, count: STATS.external },
    ];
    dom.domainChips.innerHTML = domainScopes
      .map(
        (scope) => `
        <button type="button" class="platform-chip" data-domain-scope="${escapeHtml(scope.id)}" aria-pressed="${activeDomainScope === scope.id}">
          <span>${escapeHtml(scope.label)}</span>
          <span class="cat-count">${scope.count}</span>
        </button>
      `
      )
      .join('');
  } else {
    dom.domainFilterGroup.hidden = true;
  }

  // Platform Chips
  dom.platformChips.innerHTML = PLATFORM_TAGS.map((tag) => {
    const isActive = activePlatforms.includes(tag.id);
    return `
      <button type="button" class="platform-chip" data-platform="${escapeHtml(tag.id)}" aria-pressed="${isActive}">
        <span>${escapeHtml(getPlatformLabelForLang(tag, state.lang))}</span>
      </button>
    `;
  }).join('');

  const hasFilters =
    activeCategory !== 'all' ||
    activeDomainScope !== 'all' ||
    activePlatforms.length > 0 ||
    activeQuery.trim() !== '';
  dom.resetFiltersBtn.hidden = !hasFilters;
  dom.searchClearBtn.hidden = activeQuery.trim() === '';
}

function renderToolCardHtml(tool, copy) {
  const isPinned = state.pins.includes(tool.id);
  const isStackBase = isStackBaseDomain(tool.url);
  const localized = getToolCopy(tool, state.lang);
  const { name } = localized;
  const domain = extractDomain(tool.url);
  const hostClass = isStackBase ? '' : ' tool-card--external';

  if (state.view === 'compact') {
    return `
      <article class="tool-card tool-card--compact${hostClass}" style="--tool-accent: ${escapeHtml(tool.accent)}">
        <a class="compact-launch" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">
          <div class="tool-icon-wrap">
            <img src="${escapeHtml(tool.icon)}" alt="" width="38" height="38" loading="lazy" />
          </div>
          <div class="card-title-area">
            <h3 class="card-title">${escapeHtml(name)}</h3>
            <div class="domain-badge">
              <span class="host-dot ${isStackBase ? 'host-dot--stackbase' : 'host-dot--external'}" aria-hidden="true"></span>
              <span>${escapeHtml(isStackBase ? domain : copy.badgeExternal)}</span>
            </div>
          </div>
        </a>
        <div class="compact-actions">
          <button type="button" class="compact-action-btn" data-action="pin" data-id="${escapeHtml(tool.id)}" aria-pressed="${isPinned}" title="${escapeHtml(isPinned ? copy.ctaUnpin : copy.ctaPin)}">
            ${isPinned ? ICONS.starFilled : ICONS.starOutline}
          </button>
          <button type="button" class="compact-action-btn" data-action="detail" data-id="${escapeHtml(tool.id)}" title="${escapeHtml(copy.ctaDetails)}">
            ${ICONS.info}
          </button>
        </div>
      </article>
    `;
  }

  const { subtitle, summary } = localized;
  const count = state.usage[tool.id] || 0;
  const ctaText = tool.isWebApp ? copy.ctaLaunch : copy.ctaSite;
  const hostBadgeHtml = isStackBase
    ? ''
    : `<span class="host-badge host-badge--external">${escapeHtml(copy.badgeExternal)}</span>`;

  const pillsHtml = tool.platforms
    .map(
      (p) =>
        `<span class="platform-pill" data-platform="${escapeHtml(p)}">${escapeHtml(getPlatformLabel(p))}</span>`
    )
    .join('');

  return `
    <article class="tool-card${hostClass}" style="--tool-accent: ${escapeHtml(tool.accent)}">
      <div class="card-header">
        <a class="tool-icon-wrap" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}" tabindex="-1" aria-hidden="true">
          <img src="${escapeHtml(tool.icon)}" alt="" width="48" height="48" loading="lazy" />
        </a>
        <div class="card-title-area">
          <h3 class="card-title">
            <a href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">${escapeHtml(name)}</a>
          </h3>
          <p class="card-subtitle">${escapeHtml(subtitle)}</p>
        </div>
        <button type="button" class="pin-btn" data-action="pin" data-id="${escapeHtml(tool.id)}" aria-pressed="${isPinned}" title="${escapeHtml(isPinned ? copy.ctaUnpin : copy.ctaPin)}" aria-label="${escapeHtml(isPinned ? copy.ctaUnpin : copy.ctaPin)}">
          ${isPinned ? ICONS.starFilled : ICONS.starOutline}
        </button>
      </div>

      <p class="card-summary">${escapeHtml(summary)}</p>

      <div class="card-domain-row">
        <span class="domain-badge" title="${escapeHtml(tool.url)}">
          <span class="host-dot ${isStackBase ? 'host-dot--stackbase' : 'host-dot--external'}" aria-hidden="true"></span>
          <span>${escapeHtml(domain)}</span>
        </span>
        ${hostBadgeHtml || (count > 0 ? `<span class="usage-badge">${escapeHtml(copy.usageCount(count))}</span>` : '')}
      </div>

      <div class="card-tags">${pillsHtml}</div>

      <div class="card-footer">
        <a class="btn-primary" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">
          <span>${escapeHtml(ctaText)}</span>
          ${ICONS.external}
        </a>
        <button type="button" class="btn-secondary" data-action="detail" data-id="${escapeHtml(tool.id)}">
          ${escapeHtml(copy.ctaDetails)}
        </button>
        <button type="button" class="btn-secondary btn-icon-only" data-action="copy" data-id="${escapeHtml(tool.id)}" title="${escapeHtml(copy.ctaCopy)}" aria-label="${escapeHtml(copy.ctaCopy)}">
          ${ICONS.copy}
        </button>
      </div>
    </article>
  `;
}

function renderToolsGrid() {
  const copy = t();
  const filtered = filterAndSortTools(TOOLS_CATALOG, {
    query: activeQuery,
    category: activeCategory,
    domainScope: activeDomainScope,
    platforms: activePlatforms,
    sort: state.sort,
    lang: state.lang,
    usage: state.usage,
    recent: state.recent,
    getToolCopy,
  });

  dom.resultsMeta.textContent = copy.resultsCount(filtered.length, TOOLS_CATALOG.length);

  if (filtered.length === 0) {
    dom.toolsGrid.className = 'tools-grid';
    dom.toolsGrid.dataset.view = state.view;
    dom.toolsGrid.innerHTML = '';
    dom.emptyState.hidden = false;
    return;
  }

  dom.emptyState.hidden = true;

  const stackBaseTools = filtered.filter((tool) => isStackBaseDomain(tool.url));
  const externalTools = filtered.filter((tool) => !isStackBaseDomain(tool.url));
  const shouldGroupByDomain =
    activeDomainScope === 'all' &&
    state.sort === 'default' &&
    !activeQuery.trim() &&
    stackBaseTools.length > 0 &&
    externalTools.length > 0;

  if (shouldGroupByDomain) {
    dom.toolsGrid.className = 'tools-sections';
    delete dom.toolsGrid.dataset.view;
    dom.toolsGrid.innerHTML = `
      <div class="tools-grid" data-view="${escapeHtml(state.view)}">
        ${stackBaseTools.map((tool) => renderToolCardHtml(tool, copy)).join('')}
      </div>
      <hr class="tools-divider" aria-hidden="true" />
      <div class="tools-grid" data-view="${escapeHtml(state.view)}">
        ${externalTools.map((tool) => renderToolCardHtml(tool, copy)).join('')}
      </div>
    `;
    return;
  }

  const webTools = filtered.filter((tool) => isWebTool(tool));
  const nonWebTools = filtered.filter((tool) => !isWebTool(tool));
  const shouldGroupByWeb =
    (state.sort === 'default' || state.sort === 'alpha') &&
    !activeQuery.trim() &&
    webTools.length > 0 &&
    nonWebTools.length > 0;

  if (shouldGroupByWeb) {
    dom.toolsGrid.className = 'tools-sections';
    delete dom.toolsGrid.dataset.view;
    dom.toolsGrid.innerHTML = `
      <div class="tools-grid" data-view="${escapeHtml(state.view)}">
        ${webTools.map((tool) => renderToolCardHtml(tool, copy)).join('')}
      </div>
      <hr class="tools-divider" aria-hidden="true" />
      <div class="tools-grid" data-view="${escapeHtml(state.view)}">
        ${nonWebTools.map((tool) => renderToolCardHtml(tool, copy)).join('')}
      </div>
    `;
    return;
  }

  dom.toolsGrid.className = 'tools-grid';
  dom.toolsGrid.dataset.view = state.view;
  dom.toolsGrid.innerHTML = filtered.map((tool) => renderToolCardHtml(tool, copy)).join('');
}

// ============================================================================
// Detail Slide-Over Drawer
// ============================================================================

function renderDrawerContent(tool) {
  const copy = t();
  const localized = getToolCopy(tool, state.lang);
  const isPinned = state.pins.includes(tool.id);
  const isStackBase = isStackBaseDomain(tool.url);

  dom.drawerIcon.src = tool.icon;
  dom.drawerTitle.textContent = localized.name;
  dom.drawerSubtitle.textContent = localized.subtitle;

  const pillsHtml = tool.platforms
    .map(
      (p) => `<span class="platform-pill" data-platform="${escapeHtml(p)}">${escapeHtml(getPlatformLabel(p))}</span>`
    )
    .join('');

  const hostBadgeHtml = `<span class="host-badge ${isStackBase ? 'host-badge--stackbase' : 'host-badge--external'}">${escapeHtml(isStackBase ? copy.badgeStackBase : copy.badgeExternal)}</span>`;

  const highlightsHtml = localized.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join('');

  const techHtml = (tool.tech || [])
    .map((item) => `<span class="tech-pill">${escapeHtml(item)}</span>`)
    .join('');

  dom.drawerBody.innerHTML = `
    <div class="card-tags" style="margin-bottom:0">${hostBadgeHtml}${pillsHtml}</div>

    <div>
      <h3 class="drawer-block-title">${escapeHtml(copy.drawerHostLabel)}</h3>
      <div class="drawer-path">
        <span class="host-dot ${isStackBase ? 'host-dot--stackbase' : 'host-dot--external'}" aria-hidden="true"></span>
        <span>${escapeHtml(extractDomain(tool.url))} · ${escapeHtml(isStackBase ? copy.drawerHostStackBase : copy.drawerHostExternal)}</span>
      </div>
    </div>

    <div>
      <h3 class="drawer-block-title">${escapeHtml(copy.drawerAbout)}</h3>
      <p class="drawer-desc">${escapeHtml(localized.description)}</p>
    </div>

    <div>
      <h3 class="drawer-block-title">${escapeHtml(copy.drawerHighlights)}</h3>
      <ul class="drawer-highlights">${highlightsHtml}</ul>
    </div>

    <div>
      <h3 class="drawer-block-title">${escapeHtml(copy.drawerPrivacy)}</h3>
      <div class="drawer-privacy-box">
        ${ICONS.shield}
        <span>${escapeHtml(localized.privacy)}</span>
      </div>
    </div>

    <div>
      <h3 class="drawer-block-title">${escapeHtml(copy.drawerTech)}</h3>
      <div class="tech-pills">${techHtml}</div>
    </div>
  `;

  dom.drawerFooter.innerHTML = `
    <div class="drawer-links-row">
      <a class="btn-primary" href="${escapeHtml(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="launch" data-id="${escapeHtml(tool.id)}">
        <span>${escapeHtml(tool.isWebApp ? copy.ctaLaunch : copy.drawerOpenWeb)}</span>
        ${ICONS.external}
      </a>
      <button type="button" class="btn-secondary" data-action="pin" data-id="${escapeHtml(tool.id)}">
        ${isPinned ? ICONS.starFilled : ICONS.starOutline}
        <span>${escapeHtml(isPinned ? copy.ctaUnpin : copy.ctaPin)}</span>
      </button>
    </div>
    <div class="drawer-links-row">
      ${
        tool.storeUrl
          ? `<a class="btn-secondary" style="flex:1" href="${escapeHtml(tool.storeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.drawerOpenStore)} ${ICONS.external}</a>`
          : ''
      }
      <a class="btn-secondary" style="flex:1" href="${escapeHtml(tool.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.drawerOpenRepo)} ${ICONS.external}</a>
      <button type="button" class="btn-secondary" data-action="copy" data-id="${escapeHtml(tool.id)}">${ICONS.copy}<span>${escapeHtml(copy.ctaCopy)}</span></button>
    </div>
  `;
}

function openDrawer(toolId) {
  const tool = TOOL_MAP.get(toolId);
  if (!tool) return;
  closeAllOverlays();
  openDrawerToolId = toolId;
  renderDrawerContent(tool);
  dom.backdrop.classList.add('is-open');
  dom.backdrop.setAttribute('aria-hidden', 'false');
  dom.detailDrawer.classList.add('is-open');
  dom.detailDrawer.setAttribute('aria-hidden', 'false');
  dom.closeDrawerBtn.focus();
}

// ============================================================================
// Command Palette (Cmd+K / Ctrl+K)
// ============================================================================

function getHubCommands() {
  const copy = t();
  const commands = [];
  if (pwa && pwa.canOfferInstall()) {
    commands.push({
      type: 'action',
      id: 'cmd-install-pwa',
      label: copy.pwaInstallAction,
      sub: 'PWA',
      keywords: 'install pwa app 安裝 桌面 主畫面 離線',
      run: () => pwa.triggerInstall(),
    });
  }
  commands.push(
    {
      type: 'action',
      id: 'cmd-theme',
      label: copy.actionToggleTheme,
      sub: copy.themeLabel[state.theme],
      keywords: 'theme dark light system 主題 深色 淺色 外觀',
      run: () => cycleTheme(),
    },
    {
      type: 'action',
      id: 'cmd-lang',
      label: copy.actionToggleLang,
      sub: state.lang === 'zh' ? '繁體中文 → English' : 'English → 繁體中文',
      keywords: 'language lang zh en 語言 英文 中文',
      run: cycleLang,
    },
    {
      type: 'action',
      id: 'cmd-view',
      label: copy.actionToggleView,
      sub: state.view === 'showcase' ? copy.viewShowcase : copy.viewCompact,
      keywords: 'view compact showcase 檢視 精簡 卡片',
      run: () => setViewMode(state.view === 'showcase' ? 'compact' : 'showcase'),
    },
    {
      type: 'action',
      id: 'cmd-pinned-view',
      label: copy.actionTogglePinnedView,
      sub: state.pinnedView === 'app' ? copy.pinnedViewApp : copy.pinnedViewCard,
      keywords: 'pinned app icon card 釘選 圖示 卡片',
      run: () => setPinnedViewMode(state.pinnedView === 'app' ? 'card' : 'app'),
    },
    {
      type: 'action',
      id: 'cmd-export',
      label: copy.actionExportPrefs,
      sub: 'stack-base-hub-backup.json',
      keywords: 'export backup json 備份 匯出',
      run: () => triggerExportPreferences(),
    },
    {
      type: 'action',
      id: 'cmd-import',
      label: copy.actionImportPrefs,
      sub: 'JSON',
      keywords: 'import restore json 還原 匯入',
      run: () => dom.importFileInput.click(),
    },
    {
      type: 'action',
      id: 'cmd-reset',
      label: copy.actionResetPrefs,
      sub: 'localStorage',
      keywords: 'reset clear 重設 清除',
      run: () => {
        state = createDefaultState();
        saveState(state);
        renderAll();
        showToast(t().toastReset);
      },
    }
  );
  return commands;
}

function renderPaletteResults() {
  const copy = t();
  const q = paletteQuery.trim().toLowerCase();

  const matchedTools = filterAndSortTools(TOOLS_CATALOG, {
    query: paletteQuery,
    sort: state.sort === 'default' ? 'frequent' : state.sort,
    lang: state.lang,
    usage: state.usage,
    recent: state.recent,
    getToolCopy,
  });

  const matchedActions = getHubCommands().filter((cmd) => {
    if (!q) return true;
    return `${cmd.label} ${cmd.sub} ${cmd.keywords}`.toLowerCase().includes(q);
  });

  paletteFlatItems = [];
  let html = '';

  if (matchedTools.length > 0) {
    html += `<div class="palette-group-title">${escapeHtml(copy.paletteSectionTools)}</div>`;
    for (const tool of matchedTools) {
      const idx = paletteFlatItems.length;
      paletteFlatItems.push({ type: 'tool', tool });
      const isPinned = state.pins.includes(tool.id);
      const isStackBase = isStackBaseDomain(tool.url);
      const localized = getToolCopy(tool, state.lang);
      html += `
        <button type="button" class="palette-item ${idx === paletteSelectedIndex ? 'is-active' : ''}" data-palette-index="${idx}" role="option" aria-selected="${idx === paletteSelectedIndex}">
          <img class="palette-item-icon" src="${escapeHtml(tool.icon)}" alt="" width="32" height="32" />
          <div class="palette-item-text">
            <div class="palette-item-name">
              <span>${escapeHtml(localized.name)}</span>
              ${isPinned ? '<span style="color:var(--pin-gold);font-size:12px;">★</span>' : ''}
              ${isStackBase ? '' : `<span class="host-badge host-badge--external">${escapeHtml(copy.badgeExternal)}</span>`}
            </div>
            <div class="palette-item-sub">${escapeHtml(localized.subtitle)}</div>
          </div>
          <span class="palette-item-domain">${escapeHtml(extractDomain(tool.url))}</span>
        </button>
      `;
    }
  }

  if (matchedActions.length > 0) {
    html += `<div class="palette-group-title">${escapeHtml(copy.paletteSectionActions)}</div>`;
    for (const action of matchedActions) {
      const idx = paletteFlatItems.length;
      paletteFlatItems.push(action);
      html += `
        <button type="button" class="palette-item ${idx === paletteSelectedIndex ? 'is-active' : ''}" data-palette-index="${idx}" role="option" aria-selected="${idx === paletteSelectedIndex}">
          <span class="palette-action-glyph">${ICONS.command}</span>
          <div class="palette-item-text">
            <div class="palette-item-name">${escapeHtml(action.label)}</div>
            <div class="palette-item-sub">${escapeHtml(action.sub)}</div>
          </div>
        </button>
      `;
    }
  }

  if (paletteFlatItems.length === 0) {
    html = `<div style="padding:28px 16px;text-align:center;color:var(--ink-tertiary);font-size:14px;">${escapeHtml(copy.emptyTitle)}</div>`;
  }

  if (paletteSelectedIndex >= paletteFlatItems.length) {
    paletteSelectedIndex = Math.max(0, paletteFlatItems.length - 1);
  }

  dom.paletteResults.innerHTML = html;
}

function openPalette() {
  closeAllOverlays();
  isPaletteOpen = true;
  paletteQuery = '';
  paletteSelectedIndex = 0;
  dom.paletteInput.value = '';
  renderPaletteResults();
  dom.backdrop.classList.add('is-open');
  dom.backdrop.setAttribute('aria-hidden', 'false');
  dom.paletteModal.classList.add('is-open');
  dom.paletteModal.setAttribute('aria-hidden', 'false');
  dom.paletteInput.focus();
}

function executePaletteItem(index, options = {}) {
  const item = paletteFlatItems[index];
  if (!item) return;

  if (item.type === 'tool') {
    if (options.inspect) {
      openDrawer(item.tool.id);
      return;
    }
    if (options.pin) {
      handlePinToggle(item.tool.id);
      return;
    }
    closeAllOverlays();
    handleLaunchTool(item.tool.id, true);
  } else if (item.type === 'action') {
    closeAllOverlays();
    item.run();
  }
}

function openShortcutsModal() {
  closeAllOverlays();
  isShortcutsOpen = true;
  dom.backdrop.classList.add('is-open');
  dom.backdrop.setAttribute('aria-hidden', 'false');
  dom.shortcutsModal.classList.add('is-open');
  dom.shortcutsModal.setAttribute('aria-hidden', 'false');
  dom.closeShortcutsBtn.focus();
}

function closeAllOverlays() {
  setLangMenuOpen(false);
  openDrawerToolId = null;
  isPaletteOpen = false;
  isShortcutsOpen = false;
  dom.backdrop.classList.remove('is-open');
  dom.backdrop.setAttribute('aria-hidden', 'true');
  dom.detailDrawer.classList.remove('is-open');
  dom.detailDrawer.setAttribute('aria-hidden', 'true');
  dom.paletteModal.classList.remove('is-open');
  dom.paletteModal.setAttribute('aria-hidden', 'true');
  dom.shortcutsModal.classList.remove('is-open');
  dom.shortcutsModal.setAttribute('aria-hidden', 'true');
}

// ============================================================================
// Backup / Restore Preferences
// ============================================================================

function triggerExportPreferences() {
  const json = exportPreferencesPayload(state);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `stack-base-hub-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t().toastExported);
}

function handleImportFile(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const next = parsePreferencesPayload(String(reader.result || ''), VALID_IDS);
      state = next;
      saveState(state);
      renderAll();
      showToast(t().toastImported);
    } catch {
      showToast(t().toastImportError);
    }
  };
  reader.readAsText(file);
}

function resetFilters() {
  activeQuery = '';
  activeCategory = 'all';
  activeDomainScope = 'all';
  activePlatforms = [];
  dom.inlineSearch.value = '';
  renderFilters();
  renderToolsGrid();
}

function renderAll() {
  applyTheme();
  renderStaticCopy();
  renderPinned();
  renderRecent();
  renderFilters();
  renderToolsGrid();
  if (openDrawerToolId && TOOL_MAP.has(openDrawerToolId)) {
    renderDrawerContent(TOOL_MAP.get(openDrawerToolId));
  }
}

// ============================================================================
// Event Binding
// ============================================================================

function bindEvents() {
  // Inline search
  dom.inlineSearch.addEventListener('input', (e) => {
    activeQuery = e.target.value;
    renderFilters();
    renderToolsGrid();
  });

  dom.searchClearBtn.addEventListener('click', () => {
    activeQuery = '';
    dom.inlineSearch.value = '';
    renderFilters();
    renderToolsGrid();
    dom.inlineSearch.focus();
  });

  // Topbar controls
  dom.openPaletteBtn.addEventListener('click', openPalette);
  dom.langSelect.addEventListener('change', (event) => setLang(event.currentTarget.value));
  if (dom.langMenuBtn) {
    dom.langMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLangMenuOpen(dom.langMenu.hidden);
    });
  }
  if (dom.langMenu) {
    dom.langMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]');
      if (!btn) return;
      setLang(btn.dataset.lang);
    });
  }
  document.addEventListener('click', (e) => {
    if (
      dom.langMenu &&
      !dom.langMenu.hidden &&
      dom.langMenuWrap &&
      typeof dom.langMenuWrap.contains === 'function' &&
      !dom.langMenuWrap.contains(e.target)
    ) {
      setLangMenuOpen(false);
    }
  });
  dom.themeToggleBtn.addEventListener('click', cycleTheme);

  // Hero quick-filter stat tiles
  dom.heroStats.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-stat-filter]');
    if (!btn) return;
    const mode = btn.dataset.statFilter;
    activeCategory = 'all';
    if (mode === 'all') {
      activeDomainScope = 'all';
      activePlatforms = [];
    } else if (mode === 'stack-base' || mode === 'external') {
      activeDomainScope = mode;
      activePlatforms = [];
    } else {
      activeDomainScope = 'all';
      activePlatforms = [mode];
    }
    renderFilters();
    renderToolsGrid();
    dom.toolsGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Category, Domain & Platform Filters (event delegation)
  dom.categoryTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderToolsGrid();
  });

  dom.domainChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-domain-scope]');
    if (!btn) return;
    activeDomainScope = btn.dataset.domainScope;
    renderFilters();
    renderToolsGrid();
  });

  dom.platformChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-platform]');
    if (!btn) return;
    const tag = btn.dataset.platform;
    activePlatforms = activePlatforms.includes(tag)
      ? activePlatforms.filter((p) => p !== tag)
      : [...activePlatforms, tag];
    renderFilters();
    renderToolsGrid();
  });

  dom.resetFiltersBtn.addEventListener('click', resetFilters);
  dom.emptyResetBtn.addEventListener('click', resetFilters);

  dom.sortSelect.addEventListener('change', (e) => {
    state = { ...state, sort: e.target.value };
    saveState(state);
    renderToolsGrid();
  });

  dom.viewShowcaseBtn.addEventListener('click', () => setViewMode('showcase'));
  dom.viewCompactBtn.addEventListener('click', () => setViewMode('compact'));
  dom.pinnedViewCardBtn.addEventListener('click', () => setPinnedViewMode('card'));
  dom.pinnedViewAppBtn.addEventListener('click', () => setPinnedViewMode('app'));

  // Recent clear
  dom.clearRecentBtn.addEventListener('click', () => {
    state = { ...state, recent: [] };
    saveState(state);
    renderRecent();
    showToast(t().toastClearedRecent);
  });

  // Global delegated actions for pinned, recent, grid, drawer
  document.addEventListener('click', (e) => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const { action, id } = actionEl.dataset;
    if (!id) return;

    if (action === 'launch') {
      // Allow native anchor target="_blank" navigation while recording usage
      handleLaunchTool(id, false);
    } else if (action === 'pin') {
      e.preventDefault();
      handlePinToggle(id);
    } else if (action === 'detail') {
      e.preventDefault();
      openDrawer(id);
    } else if (action === 'copy') {
      e.preventDefault();
      copyToolUrl(id);
    }
  });

  // Backdrop & Close buttons
  dom.backdrop.addEventListener('click', closeAllOverlays);
  dom.closeDrawerBtn.addEventListener('click', closeAllOverlays);
  dom.closeShortcutsBtn.addEventListener('click', closeAllOverlays);
  dom.paletteModal.addEventListener('click', (e) => {
    if (e.target === dom.paletteModal) closeAllOverlays();
  });
  dom.shortcutsModal.addEventListener('click', (e) => {
    if (e.target === dom.shortcutsModal) closeAllOverlays();
  });

  // Footer utilities
  dom.openShortcutsBtn.addEventListener('click', openShortcutsModal);
  dom.exportPrefsBtn.addEventListener('click', triggerExportPreferences);
  dom.importPrefsBtn.addEventListener('click', () => dom.importFileInput.click());
  dom.importFileInput.addEventListener('change', handleImportFile);

  // Command Palette interactions
  dom.paletteInput.addEventListener('input', (e) => {
    paletteQuery = e.target.value;
    paletteSelectedIndex = 0;
    renderPaletteResults();
  });

  dom.paletteResults.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-palette-index]');
    if (!btn) return;
    executePaletteItem(Number(btn.dataset.paletteIndex));
  });

  dom.paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (paletteFlatItems.length > 0) {
        paletteSelectedIndex = (paletteSelectedIndex + 1) % paletteFlatItems.length;
        renderPaletteResults();
        const activeEl = dom.paletteResults.querySelector('.palette-item.is-active');
        if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (paletteFlatItems.length > 0) {
        paletteSelectedIndex = (paletteSelectedIndex - 1 + paletteFlatItems.length) % paletteFlatItems.length;
        renderPaletteResults();
        const activeEl = dom.paletteResults.querySelector('.palette-item.is-active');
        if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executePaletteItem(paletteSelectedIndex, { inspect: e.shiftKey });
    } else if (e.altKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      executePaletteItem(paletteSelectedIndex, { pin: true });
    }
  });

  // Global Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable);

    // Cmd+K or Ctrl+K
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isPaletteOpen) closeAllOverlays();
      else openPalette();
      return;
    }

    // Escape
    if (e.key === 'Escape') {
      if (dom.langMenu && !dom.langMenu.hidden) {
        e.preventDefault();
        setLangMenuOpen(false);
      } else if (isPaletteOpen || openDrawerToolId || isShortcutsOpen) {
        e.preventDefault();
        closeAllOverlays();
      } else if (activeQuery.trim() !== '') {
        e.preventDefault();
        activeQuery = '';
        dom.inlineSearch.value = '';
        renderFilters();
        renderToolsGrid();
      }
      return;
    }

    if (isTyping || isPaletteOpen || openDrawerToolId || isShortcutsOpen) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    // '/' focuses inline search
    if (e.key === '/') {
      e.preventDefault();
      dom.inlineSearch.focus();
      dom.inlineSearch.select();
      return;
    }

    // 'v' toggles Showcase / Compact view
    if (e.key.toLowerCase() === 'v') {
      e.preventDefault();
      setViewMode(state.view === 'showcase' ? 'compact' : 'showcase');
      return;
    }

    // '1'..'9' launches pinned tool #1..#9
    if (/^[1-9]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const pinnedId = state.pins[idx];
      if (pinnedId && TOOL_MAP.has(pinnedId)) {
        e.preventDefault();
        handleLaunchTool(pinnedId, true);
      }
    }
  });

  // React to OS color scheme changes when theme is 'system'
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (state.theme === 'system') applyTheme();
    });
  }
}

// PWA Lifecycle & URL Shortcut Handling
const pwa = createPwaController({
  installBtn: dom.installPwaBtn,
  offlineBadge: dom.offlineBadge,
  updateBanner: dom.pwaUpdateBanner,
  updateApplyBtn: dom.pwaUpdateApplyBtn,
  updateDismissBtn: dom.pwaUpdateDismissBtn,
  getCopy: t,
  showToast,
  onInstallStateChange: () => {
    if (isPaletteOpen) renderPaletteResults();
  },
});

function applyUrlShortcutParams() {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  if (viewParam === 'compact' || viewParam === 'showcase') {
    state = { ...state, view: viewParam };
  }
  const shouldSearch = params.get('search') === '1';
  if (viewParam || shouldSearch) {
    history.replaceState(null, '', window.location.pathname + window.location.hash);
  }
  return shouldSearch;
}

// Boot
const openSearchOnBoot = applyUrlShortcutParams();
renderAll();
bindEvents();
pwa.init();
if (openSearchOnBoot) {
  openPalette();
}
