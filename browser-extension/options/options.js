/**
 * Stack Base Extension — Options Settings Page Controller
 */

import { CATEGORIES, WEB_TOOLS_CATALOG as TOOLS_CATALOG } from '../shared/tools-data.js';
import { extractDomain } from '../shared/search.js';
import { EXT_I18N } from '../shared/ext-i18n.js';
import {
  SYNC_KEY,
  CUSTOM_ACCENTS,
  createDefaultSettings,
  createDefaultActivity,
  buildAllTools,
  getOrderedTools,
  loadExtensionState,
  saveSettings,
  saveActivity,
  togglePin,
  movePin,
  reorderPinList,
  moveToolInOrder,
  reorderToolList,
  setToolVisible,
  upsertCustomTool,
  removeCustomTool,
  exportBackupJson,
  parseBackupJson,
} from '../shared/ext-storage.js';
import {
  THEME_MODES,
  THEME_ICONS,
  applyThemeMode,
  nextThemeMode,
  watchSystemTheme,
} from '../shared/theme.js';

let settings = null;
let activity = null;
let activeTab = 'general';
let toolsFilter = '';
let selectedAccent = CUSTOM_ACCENTS[0];
let toastTimer = null;
let dragState = { kind: null, id: null };

const dom = {
  optPageHeading: document.getElementById('optPageHeading'),
  optSubtitle: document.getElementById('optSubtitle'),
  optSummaryStat: document.getElementById('optSummaryStat'),
  headerThemeBtn: document.getElementById('headerThemeBtn'),
  optOpenHubBtn: document.getElementById('optOpenHubBtn'),

  tabGeneralBtn: document.getElementById('tabGeneralBtn'),
  tabToolsBtn: document.getElementById('tabToolsBtn'),
  tabCustomBtn: document.getElementById('tabCustomBtn'),
  tabBackupBtn: document.getElementById('tabBackupBtn'),

  secAppearanceTitle: document.getElementById('secAppearanceTitle'),
  themeLabel: document.getElementById('themeLabel'),
  themeDesc: document.getElementById('themeDesc'),
  themeSegmented: document.getElementById('themeSegmented'),
  langLabel: document.getElementById('langLabel'),
  langDesc: document.getElementById('langDesc'),
  langSelect: document.getElementById('langSelect'),
  viewLabel: document.getElementById('viewLabel'),
  viewDesc: document.getElementById('viewDesc'),
  viewSegmented: document.getElementById('viewSegmented'),
  sortLabel: document.getElementById('sortLabel'),
  sortDesc: document.getElementById('sortDesc'),
  sortSelect: document.getElementById('sortSelect'),

  secBehaviorTitle: document.getElementById('secBehaviorTitle'),
  bgTabLabel: document.getElementById('bgTabLabel'),
  bgTabDesc: document.getElementById('bgTabDesc'),
  bgTabToggle: document.getElementById('bgTabToggle'),
  autoCloseLabel: document.getElementById('autoCloseLabel'),
  autoCloseDesc: document.getElementById('autoCloseDesc'),
  autoCloseToggle: document.getElementById('autoCloseToggle'),
  showPinnedLabel: document.getElementById('showPinnedLabel'),
  showPinnedDesc: document.getElementById('showPinnedDesc'),
  showPinnedToggle: document.getElementById('showPinnedToggle'),
  showCategoryLabel: document.getElementById('showCategoryLabel'),
  showCategoryDesc: document.getElementById('showCategoryDesc'),
  showCategoryToggle: document.getElementById('showCategoryToggle'),
  showRecentLabel: document.getElementById('showRecentLabel'),
  showRecentDesc: document.getElementById('showRecentDesc'),
  showRecentToggle: document.getElementById('showRecentToggle'),
  contextMenuLabel: document.getElementById('contextMenuLabel'),
  contextMenuDesc: document.getElementById('contextMenuDesc'),
  contextMenuToggle: document.getElementById('contextMenuToggle'),
  shortcutTitle: document.getElementById('shortcutTitle'),
  shortcutDesc: document.getElementById('shortcutDesc'),

  pinnedOrderTitle: document.getElementById('pinnedOrderTitle'),
  pinnedOrderDesc: document.getElementById('pinnedOrderDesc'),
  pinnedOrderList: document.getElementById('pinnedOrderList'),
  builtInTitle: document.getElementById('builtInTitle'),
  builtInDesc: document.getElementById('builtInDesc'),
  visibleSummaryBadge: document.getElementById('visibleSummaryBadge'),
  showAllHiddenBtn: document.getElementById('showAllHiddenBtn'),
  keepPinnedOnlyBtn: document.getElementById('keepPinnedOnlyBtn'),
  resetOrderBtn: document.getElementById('resetOrderBtn'),
  toolsFilterInput: document.getElementById('toolsFilterInput'),
  builtInList: document.getElementById('builtInList'),

  customFormTitle: document.getElementById('customFormTitle'),
  customFormDesc: document.getElementById('customFormDesc'),
  customToolForm: document.getElementById('customToolForm'),
  customEditId: document.getElementById('customEditId'),
  fieldNameLabel: document.getElementById('fieldNameLabel'),
  customNameInput: document.getElementById('customNameInput'),
  fieldUrlLabel: document.getElementById('fieldUrlLabel'),
  customUrlInput: document.getElementById('customUrlInput'),
  fieldSubLabel: document.getElementById('fieldSubLabel'),
  customSubInput: document.getElementById('customSubInput'),
  fieldCatLabel: document.getElementById('fieldCatLabel'),
  customCatSelect: document.getElementById('customCatSelect'),
  fieldColorLabel: document.getElementById('fieldColorLabel'),
  colorSwatches: document.getElementById('colorSwatches'),
  customSubmitBtn: document.getElementById('customSubmitBtn'),
  customCancelBtn: document.getElementById('customCancelBtn'),
  customListTitle: document.getElementById('customListTitle'),
  customToolsList: document.getElementById('customToolsList'),

  syncInfoTitle: document.getElementById('syncInfoTitle'),
  syncInfoDesc: document.getElementById('syncInfoDesc'),
  backupTitle: document.getElementById('backupTitle'),
  backupDesc: document.getElementById('backupDesc'),
  exportBtn: document.getElementById('exportBtn'),
  importBtn: document.getElementById('importBtn'),
  importFileInput: document.getElementById('importFileInput'),
  dangerTitle: document.getElementById('dangerTitle'),
  clearActivityBtn: document.getElementById('clearActivityBtn'),
  resetAllBtn: document.getElementById('resetAllBtn'),

  toast: document.getElementById('toast'),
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
  const copy = t();
  const label = copy.themeModeName[settings.theme] || copy.themeModeName.system;
  dom.headerThemeBtn.innerHTML = `${THEME_ICONS[settings.theme] || THEME_ICONS.system}<span>${escapeHtml(label)}</span>`;
  dom.headerThemeBtn.title = copy.themeButtonTitle(label);
}

function showToast(msg) {
  clearTimeout(toastTimer);
  dom.toast.textContent = msg;
  dom.toast.hidden = false;
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 2300);
}

function renderToolGlyph(tool) {
  if (tool.icon) {
    return `<img class="manage-icon" src="${escapeHtml(tool.icon)}" alt="" width="32" height="32" />`;
  }
  const initial = (tool.name[settings.lang] || tool.name.zh || '?').trim().slice(0, 1).toUpperCase();
  return `<span class="custom-monogram" style="width:32px;height:32px;font-size:14px;background:${escapeHtml(tool.accent || '#2563EB')};">${escapeHtml(initial)}</span>`;
}

function renderCopyAndControls() {
  const copy = t();
  document.documentElement.lang = settings.lang === 'zh' ? 'zh-TW' : 'en';
  document.title = copy.optPageTitle;

  dom.optPageHeading.textContent = copy.optPageTitle;
  dom.optSubtitle.textContent = copy.optSubtitle;
  dom.optOpenHubBtn.textContent = copy.optOpenHubBtn;
  dom.optSummaryStat.textContent = copy.optStatTotal(
    TOOLS_CATALOG.length,
    settings.customTools.length,
    settings.hiddenIds.length
  );

  dom.tabGeneralBtn.textContent = copy.optTabGeneral;
  dom.tabToolsBtn.textContent = copy.optTabTools;
  dom.tabCustomBtn.textContent = copy.optTabCustom;
  dom.tabBackupBtn.textContent = copy.optTabBackup;

  dom.secAppearanceTitle.textContent = copy.optSectionAppearance;
  dom.themeLabel.textContent = copy.optThemeLabel;
  dom.themeDesc.textContent = copy.optThemeDesc;
  const themeLabels = {
    light: copy.optThemeLight,
    dark: copy.optThemeDark,
    system: copy.optThemeSystem,
  };
  dom.themeSegmented.innerHTML = THEME_MODES.map(
    (mode) => `
      <button type="button" class="seg-btn" data-theme-option="${mode}" aria-pressed="${settings.theme === mode}">
        ${THEME_ICONS[mode]}
        <span>${escapeHtml(themeLabels[mode])}</span>
      </button>
    `
  ).join('');

  dom.langLabel.textContent = copy.optLangLabel;
  dom.langDesc.textContent = copy.optLangDesc;
  dom.langSelect.value = settings.lang;

  dom.viewLabel.textContent = copy.optViewLabel;
  dom.viewDesc.textContent = copy.optViewDesc;
  const viewIcons = {
    icons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="10" y="3" width="5" height="5" rx="1"/><rect x="17" y="3" width="4" height="5" rx="1"/><rect x="3" y="10" width="5" height="5" rx="1"/><rect x="10" y="10" width="5" height="5" rx="1"/><rect x="17" y="10" width="4" height="5" rx="1"/><rect x="3" y="17" width="5" height="4" rx="1"/><rect x="10" y="17" width="5" height="4" rx="1"/><rect x="17" y="17" width="4" height="4" rx="1"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="8" height="6" rx="1.5"/><rect x="13" y="4" width="8" height="6" rx="1.5"/><rect x="3" y="14" width="8" height="6" rx="1.5"/><rect x="13" y="14" width="8" height="6" rx="1.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="4" rx="1"/><rect x="3" y="10" width="18" height="4" rx="1"/><rect x="3" y="16" width="18" height="4" rx="1"/></svg>',
  };
  const viewModes = [
    { id: 'icons', label: copy.viewModeName.icons },
    { id: 'icons-3', label: copy.viewModeName['icons-3'] },
    { id: 'icons-2', label: copy.viewModeName['icons-2'] },
    { id: 'cards', label: copy.optViewCards },
    { id: 'list', label: copy.optViewList },
  ];
  dom.viewSegmented.innerHTML = viewModes
    .map(
      (item) => `
      <button type="button" class="seg-btn" data-view-option="${item.id}" aria-pressed="${settings.view === item.id}">
        ${viewIcons[item.id] ?? viewIcons.icons}
        <span>${escapeHtml(item.label)}</span>
      </button>
    `
    )
    .join('');

  dom.sortLabel.textContent = copy.optSortLabel;
  dom.sortDesc.textContent = copy.optSortDesc;
  dom.sortSelect.innerHTML = `
    <option value="default">${escapeHtml(copy.optSortDefault)}</option>
    <option value="frequent">${escapeHtml(copy.optSortFrequent)}</option>
    <option value="recent">${escapeHtml(copy.optSortRecent)}</option>
    <option value="alpha">${escapeHtml(copy.optSortAlpha)}</option>
  `;
  dom.sortSelect.value = settings.sort;

  dom.secBehaviorTitle.textContent = copy.optSectionBehavior;
  dom.bgTabLabel.textContent = copy.optBgTabLabel;
  dom.bgTabDesc.textContent = copy.optBgTabDesc;
  dom.bgTabToggle.checked = settings.openInBackground;

  dom.autoCloseLabel.textContent = copy.optAutoCloseLabel;
  dom.autoCloseDesc.textContent = copy.optAutoCloseDesc;
  dom.autoCloseToggle.checked = settings.closePopupOnLaunch;

  dom.showPinnedLabel.textContent = copy.optShowPinnedLabel;
  dom.showPinnedDesc.textContent = copy.optShowPinnedDesc;
  dom.showPinnedToggle.checked = settings.showPinnedSection;

  dom.showCategoryLabel.textContent = copy.optShowCategoryLabel;
  dom.showCategoryDesc.textContent = copy.optShowCategoryDesc;
  dom.showCategoryToggle.checked = settings.showCategoryBar;

  dom.showRecentLabel.textContent = copy.optShowRecentLabel;
  dom.showRecentDesc.textContent = copy.optShowRecentDesc;
  dom.showRecentToggle.checked = settings.showRecentSection;

  dom.contextMenuLabel.textContent = copy.optContextMenuLabel;
  dom.contextMenuDesc.textContent = copy.optContextMenuDesc;
  dom.contextMenuToggle.checked = settings.enableContextMenu;

  dom.shortcutTitle.textContent = copy.optShortcutTitle;
  dom.shortcutDesc.textContent = copy.optShortcutDesc;

  dom.pinnedOrderTitle.textContent = copy.optPinnedOrderTitle;
  dom.pinnedOrderDesc.textContent = copy.optPinnedOrderDesc;
  dom.builtInTitle.textContent = copy.optBuiltInTitle;
  dom.builtInDesc.textContent = copy.optBuiltInDesc;
  const totalTools = TOOLS_CATALOG.length + settings.customTools.length;
  const visibleCount = totalTools - settings.hiddenIds.length;
  dom.visibleSummaryBadge.textContent = copy.optVisibleSummary(visibleCount, totalTools);
  dom.showAllHiddenBtn.textContent = copy.optShowAllHidden;
  dom.showAllHiddenBtn.disabled = settings.hiddenIds.length === 0;
  dom.keepPinnedOnlyBtn.textContent = copy.optKeepPinnedOnly;
  dom.keepPinnedOnlyBtn.disabled = settings.pins.length === 0;
  dom.resetOrderBtn.textContent = copy.optResetOrder;
  dom.resetOrderBtn.disabled = settings.toolOrder.length === 0;
  dom.toolsFilterInput.placeholder = copy.optFilterToolsPlaceholder;

  dom.customFormTitle.textContent = copy.optCustomFormTitle;
  dom.customFormDesc.textContent = copy.optCustomFormDesc;
  dom.fieldNameLabel.textContent = copy.optFieldName;
  dom.customNameInput.placeholder = copy.optFieldNamePlaceholder;
  dom.fieldUrlLabel.textContent = copy.optFieldUrl;
  dom.customUrlInput.placeholder = copy.optFieldUrlPlaceholder;
  dom.fieldSubLabel.textContent = copy.optFieldSub;
  dom.customSubInput.placeholder = copy.optFieldSubPlaceholder;
  dom.fieldCatLabel.textContent = copy.optFieldCat;
  dom.fieldColorLabel.textContent = copy.optFieldColor;
  dom.customListTitle.textContent = copy.optCustomListTitle;
  dom.customCancelBtn.textContent = copy.optBtnCancelEdit;

  const isEditing = Boolean(dom.customEditId.value);
  dom.customSubmitBtn.textContent = isEditing ? copy.optBtnUpdateCustom : copy.optBtnAddCustom;
  dom.customCancelBtn.hidden = !isEditing;

  const currentCatVal = dom.customCatSelect.value || 'custom';
  const catOptions = [
    { id: 'custom', label: copy.catCustom },
    ...CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({ id: c.id, label: c[settings.lang] })),
  ];
  dom.customCatSelect.innerHTML = catOptions
    .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.label)}</option>`)
    .join('');
  dom.customCatSelect.value = catOptions.some((c) => c.id === currentCatVal) ? currentCatVal : 'custom';

  dom.syncInfoTitle.textContent = copy.optSyncInfoTitle;
  dom.syncInfoDesc.textContent = copy.optSyncInfoDesc;
  dom.backupTitle.textContent = copy.optBackupTitle;
  dom.backupDesc.textContent = copy.optBackupDesc;
  dom.exportBtn.textContent = copy.optBtnExport;
  dom.importBtn.textContent = copy.optBtnImport;
  dom.dangerTitle.textContent = copy.optDangerTitle;
  dom.clearActivityBtn.textContent = copy.optBtnClearActivity;
  dom.resetAllBtn.textContent = copy.optBtnResetAll;
}

function renderColorSwatches() {
  dom.colorSwatches.innerHTML = CUSTOM_ACCENTS.map(
    (hex) => `
      <button type="button" class="swatch-btn" data-color="${hex}" aria-pressed="${selectedAccent === hex}" style="background:${hex};" aria-label="${hex}"></button>
    `
  ).join('');
}

function renderPinnedOrderList() {
  const copy = t();
  const allTools = buildAllTools(settings.customTools, '../');
  const toolMap = new Map(allTools.map((tool) => [tool.id, tool]));
  const pinnedTools = settings.pins.map((id) => toolMap.get(id)).filter(Boolean);

  if (pinnedTools.length === 0) {
    dom.pinnedOrderList.innerHTML = `<p class="empty-note">${escapeHtml(copy.optPinnedEmpty)}</p>`;
    return;
  }

  dom.pinnedOrderList.innerHTML = pinnedTools
    .map((tool, idx) => {
      const name = tool.name[settings.lang];
      return `
        <div class="manage-row" draggable="true" data-drag-kind="pin" data-drag-id="${escapeHtml(tool.id)}">
          <div class="manage-identity">
            <span class="drag-handle" title="${escapeHtml(copy.optDragHint)}" aria-hidden="true">⋮⋮</span>
            <span class="manage-index">${idx + 1}</span>
            ${renderToolGlyph(tool)}
            <div class="manage-text">
              <div class="manage-name">${escapeHtml(name)}</div>
              <div class="manage-sub">${escapeHtml(extractDomain(tool.url))}</div>
            </div>
          </div>
          <div class="manage-actions">
            <button type="button" class="small-btn" data-action="move-up" data-id="${escapeHtml(tool.id)}" ${idx === 0 ? 'disabled' : ''}>↑ ${escapeHtml(copy.optMoveUp)}</button>
            <button type="button" class="small-btn" data-action="move-down" data-id="${escapeHtml(tool.id)}" ${idx === pinnedTools.length - 1 ? 'disabled' : ''}>↓ ${escapeHtml(copy.optMoveDown)}</button>
            <button type="button" class="small-btn is-danger" data-action="unpin" data-id="${escapeHtml(tool.id)}">${escapeHtml(copy.optRemovePin)}</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderBuiltInList() {
  const copy = t();
  const q = toolsFilter.trim().toLowerCase();
  const isFiltering = q !== '';
  const orderedAll = getOrderedTools(buildAllTools(settings.customTools, '../'), settings.toolOrder);
  const shownList = orderedAll.filter((tool) => {
    if (!q) return true;
    const hay = `${tool.name.zh} ${tool.name.en} ${tool.subtitle.zh} ${tool.url}`.toLowerCase();
    return hay.includes(q);
  });

  dom.builtInList.innerHTML = shownList
    .map((tool, idx) => {
      const isPinned = settings.pins.includes(tool.id);
      const isVisible = !settings.hiddenIds.includes(tool.id);
      const name = tool.name[settings.lang];
      return `
        <div class="manage-row ${isVisible ? '' : 'is-hidden'}" draggable="${!isFiltering}" data-drag-kind="tool" data-drag-id="${escapeHtml(tool.id)}">
          <div class="manage-identity">
            <span class="drag-handle ${isFiltering ? 'is-disabled' : ''}" title="${escapeHtml(copy.optDragHint)}" aria-hidden="true">⋮⋮</span>
            <span class="manage-index">${idx + 1}</span>
            ${renderToolGlyph(tool)}
            <div class="manage-text">
              <div class="manage-name">${escapeHtml(name)}</div>
              <div class="manage-sub">${escapeHtml(extractDomain(tool.url))} · ${escapeHtml(isVisible ? copy.optStatusVisible : copy.optStatusHidden)}</div>
            </div>
          </div>
          <div class="manage-actions">
            <button type="button" class="small-btn" data-action="tool-up" data-id="${escapeHtml(tool.id)}" ${isFiltering || idx === 0 ? 'disabled' : ''} title="${escapeHtml(copy.optMoveUp)}">↑</button>
            <button type="button" class="small-btn" data-action="tool-down" data-id="${escapeHtml(tool.id)}" ${isFiltering || idx === shownList.length - 1 ? 'disabled' : ''} title="${escapeHtml(copy.optMoveDown)}">↓</button>
            <button type="button" class="small-btn ${isPinned ? 'is-pinned' : ''}" data-action="toggle-pin" data-id="${escapeHtml(tool.id)}" ${isVisible ? '' : 'disabled'} title="${escapeHtml(isPinned ? copy.unpinTool : copy.pinTool)}">
              ${isPinned ? '★' : '☆'}
            </button>
            <label class="manage-switch" title="${escapeHtml(copy.optSwitchVisibleAria(name))}">
              <input type="checkbox" class="toggle-input" data-action="toggle-visible" data-id="${escapeHtml(tool.id)}" ${isVisible ? 'checked' : ''} aria-label="${escapeHtml(copy.optSwitchVisibleAria(name))}" />
            </label>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderCustomToolsList() {
  const copy = t();
  if (settings.customTools.length === 0) {
    dom.customToolsList.innerHTML = `<p class="empty-note">${escapeHtml(copy.optCustomEmpty)}</p>`;
    return;
  }

  dom.customToolsList.innerHTML = settings.customTools
    .map((item) => {
      const isPinned = settings.pins.includes(item.id);
      const pseudoTool = { name: { zh: item.name, en: item.name }, icon: '', accent: item.accent };
      return `
        <div class="manage-row">
          <div class="manage-identity">
            ${renderToolGlyph(pseudoTool)}
            <div class="manage-text">
              <div class="manage-name">${escapeHtml(item.name)}</div>
              <div class="manage-sub">${escapeHtml(item.url)}</div>
            </div>
          </div>
          <div class="manage-actions">
            <button type="button" class="small-btn ${isPinned ? 'is-pinned' : ''}" data-action="toggle-pin" data-id="${escapeHtml(item.id)}">
              ${isPinned ? '★' : '☆'}
            </button>
            <button type="button" class="small-btn" data-action="edit-custom" data-id="${escapeHtml(item.id)}">${escapeHtml(copy.optBtnEdit)}</button>
            <button type="button" class="small-btn is-danger" data-action="delete-custom" data-id="${escapeHtml(item.id)}">${escapeHtml(copy.optBtnDelete)}</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === tabId));
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.hidden = panel.id !== `panel-${tabId}`;
  });
}

function resetCustomForm() {
  dom.customEditId.value = '';
  dom.customNameInput.value = '';
  dom.customUrlInput.value = '';
  dom.customSubInput.value = '';
  dom.customCatSelect.value = 'custom';
  selectedAccent = CUSTOM_ACCENTS[0];
  renderCopyAndControls();
  renderColorSwatches();
}

function renderAll() {
  applyTheme();
  renderCopyAndControls();
  renderColorSwatches();
  renderPinnedOrderList();
  renderBuiltInList();
  renderCustomToolsList();
}

async function persistSettings(toastMessage = null) {
  await saveSettings(settings);
  renderAll();
  showToast(toastMessage || t().toastSaved);
}

function bindEvents() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // General & Appearance bindings
  dom.headerThemeBtn.addEventListener('click', () => {
    const next = nextThemeMode(settings.theme);
    settings = { ...settings, theme: next };
    persistSettings(t().toastThemeChanged(t().themeModeName[next]));
  });

  dom.themeSegmented.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-option]');
    if (!btn) return;
    const mode = btn.dataset.themeOption;
    if (mode === settings.theme) return;
    settings = { ...settings, theme: mode };
    persistSettings(t().toastThemeChanged(t().themeModeName[mode]));
  });

  dom.langSelect.addEventListener('change', (e) => {
    settings = { ...settings, lang: e.target.value };
    persistSettings();
  });

  dom.viewSegmented.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view-option]');
    if (!btn) return;
    const mode = btn.dataset.viewOption;
    if (mode === settings.view) return;
    settings = { ...settings, view: mode };
    persistSettings(t().toastViewChanged(t().viewModeName[mode]));
  });

  dom.sortSelect.addEventListener('change', (e) => {
    settings = { ...settings, sort: e.target.value };
    persistSettings();
  });

  dom.bgTabToggle.addEventListener('change', (e) => {
    settings = { ...settings, openInBackground: e.target.checked };
    persistSettings();
  });

  dom.autoCloseToggle.addEventListener('change', (e) => {
    settings = { ...settings, closePopupOnLaunch: e.target.checked };
    persistSettings();
  });

  dom.showPinnedToggle.addEventListener('change', (e) => {
    settings = { ...settings, showPinnedSection: e.target.checked };
    persistSettings();
  });

  dom.showCategoryToggle.addEventListener('change', (e) => {
    settings = { ...settings, showCategoryBar: e.target.checked };
    persistSettings();
  });

  dom.showRecentToggle.addEventListener('change', (e) => {
    settings = { ...settings, showRecentSection: e.target.checked };
    persistSettings();
  });

  dom.contextMenuToggle.addEventListener('change', (e) => {
    settings = { ...settings, enableContextMenu: e.target.checked };
    persistSettings();
  });

  // Tools management filter & restore hidden
  dom.toolsFilterInput.addEventListener('input', (e) => {
    toolsFilter = e.target.value;
    renderBuiltInList();
  });

  dom.showAllHiddenBtn.addEventListener('click', () => {
    settings = { ...settings, hiddenIds: [] };
    persistSettings(t().optToastAllShown);
  });

  dom.keepPinnedOnlyBtn.addEventListener('click', () => {
    const pinSet = new Set(settings.pins);
    const allIds = buildAllTools(settings.customTools, '../').map((item) => item.id);
    settings = { ...settings, hiddenIds: allIds.filter((id) => !pinSet.has(id)) };
    persistSettings(t().optToastPinnedOnly);
  });

  dom.resetOrderBtn.addEventListener('click', () => {
    settings = { ...settings, toolOrder: [] };
    persistSettings(t().optToastOrderReset);
  });

  // Color swatches
  dom.colorSwatches.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-color]');
    if (!btn) return;
    selectedAccent = btn.dataset.color;
    renderColorSwatches();
  });

  // Custom links form
  dom.customToolForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editingId = dom.customEditId.value;
    try {
      const { settings: next, tool } = upsertCustomTool(settings, {
        id: editingId || undefined,
        name: dom.customNameInput.value,
        url: dom.customUrlInput.value,
        subtitle: dom.customSubInput.value,
        category: dom.customCatSelect.value,
        accent: selectedAccent,
      });
      settings = next;
      await saveSettings(settings);
      resetCustomForm();
      renderAll();
      showToast(editingId ? t().toastCustomUpdated(tool.name) : t().toastCustomAdded(tool.name));
    } catch {
      showToast(t().toastInvalidCustom);
    }
  });

  dom.customCancelBtn.addEventListener('click', resetCustomForm);

  // Delegated switch changes (per-tool visibility switch)
  document.addEventListener('change', async (e) => {
    const input = e.target.closest('input[data-action="toggle-visible"]');
    if (!input) return;
    const { id } = input.dataset;
    if (!id) return;
    settings = setToolVisible(settings, id, input.checked);
    await persistSettings();
  });

  // Drag-and-drop reordering for both Pinned list and All Tools list
  document.addEventListener('dragstart', (e) => {
    const row = e.target.closest('[data-drag-kind][data-drag-id]');
    if (!row || row.getAttribute('draggable') !== 'true') return;
    dragState = { kind: row.dataset.dragKind, id: row.dataset.dragId };
    row.classList.add('is-dragging');
    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', row.dataset.dragId);
    }
  });

  document.addEventListener('dragover', (e) => {
    const row = e.target.closest('[data-drag-kind][data-drag-id]');
    if (!row || !dragState.id || row.dataset.dragKind !== dragState.kind || row.dataset.dragId === dragState.id) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    row.classList.add('is-drag-over');
  });

  document.addEventListener('dragleave', (e) => {
    const row = e.target.closest('[data-drag-kind][data-drag-id]');
    if (row) row.classList.remove('is-drag-over');
  });

  document.addEventListener('drop', async (e) => {
    const row = e.target.closest('[data-drag-kind][data-drag-id]');
    if (!row || !dragState.id || row.dataset.dragKind !== dragState.kind) return;
    e.preventDefault();
    const targetId = row.dataset.dragId;
    const sourceId = dragState.id;
    const kind = dragState.kind;
    dragState = { kind: null, id: null };

    if (sourceId === targetId) return;
    if (kind === 'pin') {
      settings = reorderPinList(settings, sourceId, targetId);
      await persistSettings();
    } else if (kind === 'tool') {
      const allIds = buildAllTools(settings.customTools, '../').map((item) => item.id);
      settings = reorderToolList(settings, allIds, sourceId, targetId);
      await persistSettings();
    }
  });

  document.addEventListener('dragend', () => {
    dragState = { kind: null, id: null };
    document.querySelectorAll('.is-dragging, .is-drag-over').forEach((el) => {
      el.classList.remove('is-dragging', 'is-drag-over');
    });
  });

  // Delegated row button actions
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (!id) return;

    if (action === 'move-up') {
      settings = movePin(settings, id, 'up');
      await persistSettings();
    } else if (action === 'move-down') {
      settings = movePin(settings, id, 'down');
      await persistSettings();
    } else if (action === 'tool-up' || action === 'tool-down') {
      const allIds = buildAllTools(settings.customTools, '../').map((item) => item.id);
      settings = moveToolInOrder(settings, allIds, id, action === 'tool-up' ? 'up' : 'down');
      await persistSettings();
    } else if (action === 'unpin' || action === 'toggle-pin') {
      settings = togglePin(settings, id).settings;
      await persistSettings();
    } else if (action === 'edit-custom') {
      const target = settings.customTools.find((item) => item.id === id);
      if (!target) return;
      dom.customEditId.value = target.id;
      dom.customNameInput.value = target.name;
      dom.customUrlInput.value = target.url;
      dom.customSubInput.value = target.subtitle || '';
      dom.customCatSelect.value = target.category || 'custom';
      selectedAccent = target.accent || CUSTOM_ACCENTS[0];
      renderCopyAndControls();
      renderColorSwatches();
      dom.customNameInput.focus();
    } else if (action === 'delete-custom') {
      const target = settings.customTools.find((item) => item.id === id);
      settings = removeCustomTool(settings, id);
      if (dom.customEditId.value === id) resetCustomForm();
      await persistSettings(target ? t().toastCustomDeleted(target.name) : undefined);
    }
  });

  // Backup & Reset
  dom.exportBtn.addEventListener('click', () => {
    const json = exportBackupJson(settings, activity);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stack-base-extension-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t().toastExported);
  });

  dom.importBtn.addEventListener('click', () => dom.importFileInput.click());

  dom.importFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const restored = parseBackupJson(String(reader.result || ''));
        settings = restored.settings;
        activity = restored.activity;
        await Promise.all([saveSettings(settings), saveActivity(activity)]);
        renderAll();
        showToast(t().toastImported);
      } catch {
        showToast(t().toastImportError);
      }
    };
    reader.readAsText(file);
  });

  dom.clearActivityBtn.addEventListener('click', async () => {
    activity = createDefaultActivity();
    await saveActivity(activity);
    showToast(t().toastClearedActivity);
  });

  dom.resetAllBtn.addEventListener('click', async () => {
    if (!window.confirm(t().optConfirmReset)) return;
    settings = createDefaultSettings();
    activity = createDefaultActivity();
    await Promise.all([saveSettings(settings), saveActivity(activity)]);
    resetCustomForm();
    renderAll();
    showToast(t().toastResetAll);
  });

  // Live sync with OS theme & Popup changes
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
}

boot();
