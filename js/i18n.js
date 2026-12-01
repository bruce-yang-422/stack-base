/**
 * Stack Base — UI & Catalog Internationalization
 * Supported languages: zh (繁體中文), en (English), ja (日本語), zh-CN (简体中文),
 * ko (한국어), vi (Tiếng Việt), th (ภาษาไทย), id (Bahasa Indonesia)
 */

import { LOCALE_ZH_CN } from './locales/zh-cn.js';
import { LOCALE_JA } from './locales/ja.js';
import { LOCALE_KO } from './locales/ko.js';
import { LOCALE_VI } from './locales/vi.js';
import { LOCALE_TH } from './locales/th.js';
import { LOCALE_ID } from './locales/id.js';

export const LANG_OPTIONS = [
  { code: 'zh', label: '繁體中文', htmlLang: 'zh-Hant-TW', bcp47: 'zh-Hant' },
  { code: 'en', label: 'English', htmlLang: 'en', bcp47: 'en' },
  { code: 'ja', label: '日本語', htmlLang: 'ja', bcp47: 'ja' },
  { code: 'zh-CN', label: '简体中文', htmlLang: 'zh-CN', bcp47: 'zh-Hans' },
  { code: 'ko', label: '한국어', htmlLang: 'ko', bcp47: 'ko' },
  { code: 'vi', label: 'Tiếng Việt', htmlLang: 'vi', bcp47: 'vi' },
  { code: 'th', label: 'ภาษาไทย', htmlLang: 'th', bcp47: 'th' },
  { code: 'id', label: 'Bahasa Indonesia', htmlLang: 'id', bcp47: 'id' },
];

export const SUPPORTED_LANGS = LANG_OPTIONS.map((opt) => opt.code);

const LOCALE_PACKS = {
  'zh-CN': LOCALE_ZH_CN,
  ja: LOCALE_JA,
  ko: LOCALE_KO,
  vi: LOCALE_VI,
  th: LOCALE_TH,
  id: LOCALE_ID,
};

export function normalizeLang(raw, fallback = 'zh') {
  if (!raw || typeof raw !== 'string') return fallback;
  const cleaned = raw.trim().replace(/_/g, '-');
  const lower = cleaned.toLowerCase();

  if (lower === 'zh-cn' || lower === 'zh-hans' || lower === 'zh-sg' || lower.startsWith('zh-hans-') || lower.startsWith('zh-cn-')) {
    return 'zh-CN';
  }
  if (lower === 'zh' || lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' || lower === 'zh-hant' || lower.startsWith('zh-hant-') || lower.startsWith('zh-tw-')) {
    return 'zh';
  }
  if (lower === 'en' || lower.startsWith('en-')) return 'en';
  if (lower === 'ja' || lower.startsWith('ja-')) return 'ja';
  if (lower === 'ko' || lower.startsWith('ko-')) return 'ko';
  if (lower === 'vi' || lower.startsWith('vi-')) return 'vi';
  if (lower === 'th' || lower.startsWith('th-')) return 'th';
  if (lower === 'id' || lower.startsWith('id-') || lower === 'in' || lower.startsWith('in-')) return 'id';

  return fallback;
}

export function getLangMeta(lang) {
  const code = normalizeLang(lang, 'zh');
  return LANG_OPTIONS.find((opt) => opt.code === code) || LANG_OPTIONS[0];
}

export function detectBrowserLang(nav = globalThis.navigator) {
  if (!nav) return 'zh';
  const candidates = [];
  if (Array.isArray(nav.languages)) candidates.push(...nav.languages);
  if (typeof nav.language === 'string') candidates.push(nav.language);
  for (const cand of candidates) {
    const matched = normalizeLang(cand, null);
    if (matched) return matched;
  }
  return 'zh';
}

export const I18N = {
  zh: {
    siteTitle: 'Stack Base｜本機優先網頁工具與瀏覽器擴充功能',
    siteTagline: '本機優先網頁工具與擴充功能',
    searchPlaceholder: (total) => `搜尋 ${total} 款工具、用途、網址或關鍵字…`,
    searchTriggerShort: '搜尋工具…',
    heroBadge: '本機優先工具合輯',
    heroTitle: '日常順手的小工具，',
    heroTitleAccent: '集中在同一個入口。',
    heroDesc: '收錄由 Bruce Yang 開發的本機優先網頁工具、PWA 與瀏覽器擴充功能，涵蓋文字閱讀、圖片處理、文件表單、條碼與生活財務等日常情境。免註冊、資料皆在瀏覽器本機處理，打開就能用。',
    statTools: '收錄工具',
    statStackBase: 'stack-base.com',
    statExternal: 'GitHub Pages',
    statWeb: '網頁即開',
    statPwa: '離線 PWA',
    statExt: '瀏覽器擴充',
    statPrivacy: '本機優先',
    pinnedTitle: '常用釘選',
    pinnedHint: '按數字鍵 1–9 快速開啟，或點選卡片右上角星號自訂',
    pinnedEmpty: '尚未釘選常用工具。點選任意卡片右上角的星號，即可將常用工具固定在這裡。',
    pinnedViewCard: '卡片式',
    pinnedViewApp: 'App 圖示',
    recentTitle: '最近開啟',
    recentClear: '清除紀錄',
    allToolsTitle: '全部工具目錄',
    filterPlatformLabel: '平台',
    filterDomainLabel: '網域',
    domainAll: '全部網域',
    domainStackBase: 'stack-base.com',
    domainExternal: 'GitHub Pages',
    badgeStackBase: 'stack-base.com',
    badgeExternal: 'GitHub Pages',
    drawerHostLabel: '部署網域',
    drawerHostStackBase: 'stack-base.com 自訂網域',
    drawerHostExternal: 'GitHub Pages',
    filterClear: '重設篩選',
    sortLabel: '排序',
    sortDefault: '預設順序',
    sortFrequent: '最常使用',
    sortRecent: '最近開啟',
    sortAlpha: '名稱 A–Z',
    viewShowcase: '卡片檢視',
    viewCompact: '精簡清單',
    ctaLaunch: '開啟工具',
    ctaSite: '產品網站',
    ctaDetails: '詳細說明',
    ctaCopy: '複製網址',
    ctaPin: '釘選到上方',
    ctaUnpin: '取消釘選',
    resultsCount: (shown, total) => `顯示 ${shown} / ${total} 款工具`,
    emptyTitle: '找不到符合條件的工具',
    emptyDesc: '試試換個關鍵字（例如 PDF、圖片、匯率、QR、筆記），或重設分類與平台篩選。',
    emptyReset: '顯示全部工具',
    drawerAbout: '功能簡介',
    drawerHighlights: '主要特色',
    drawerPrivacy: '隱私與運作方式',
    drawerTech: '使用技術',
    drawerOpenWeb: '前往網站',
    drawerOpenStore: 'Chrome 線上應用程式商店',
    drawerOpenRepo: 'GitHub 原始碼',
    palettePlaceholder: '輸入工具名稱、功能關鍵字（如 pdf、匯率、空行、吃）或指令…',
    paletteSectionTools: '快速開啟工具',
    paletteSectionActions: '快捷操作',
    paletteHintNav: '↑↓ 移動',
    paletteHintOpen: 'Enter 開啟',
    paletteHintDetail: 'Shift+Enter 說明',
    paletteHintPin: 'Alt+P 釘選',
    paletteHintClose: 'Esc 關閉',
    actionToggleTheme: '切換淺色／深色模式',
    actionToggleLang: '切換介面語言',
    actionToggleView: '切換卡片檢視／精簡清單',
    actionTogglePinnedView: '切換常用釘選樣式（卡片式／App 圖示）',
    actionExportPrefs: '匯出釘選與偏好設定（JSON）',
    actionImportPrefs: '匯入偏好設定備份（JSON）',
    actionResetPrefs: '重設釘選與使用紀錄',
    footerTitle: 'Stack Base',
    footerDesc: '所有工具皆以「免登入、本機運算、重視隱私」為原則打造。本站僅將你的釘選清單與偏好設定儲存在瀏覽器 localStorage，不含任何第三方追蹤。',
    footerCatalogNote: '目錄更新日期',
    footerShortcuts: '鍵盤快捷鍵',
    footerBackup: '匯出設定',
    footerRestore: '匯入設定',
    footerExt: '瀏覽器擴充功能',
    footerGithub: 'GitHub',
    extPromoBadge: 'Chrome / Edge 擴充功能',
    extPromoTitle: '從瀏覽器工具列，快速開啟全部工具',
    extPromoDesc: '提供正方形圖示、雙欄小卡與單欄清單三種顯示方式，支援獨立工具開關、拖曳排序、常用釘選 1–9 編號、自訂網址與網頁右鍵選單快速開啟。',
    extPromoFeatures: ['Alt+Shift+S 快捷開啟', '顯示開關與拖曳排序', '亮色／暗色／系統同步', '自訂網址與備份還原'],
    extDownloadBtn: '下載擴充功能 (ZIP)',
    extGuideLink: '安裝與使用說明',
    shortcutsTitle: '鍵盤快捷鍵',
    shortcutsList: [
      { keys: ['⌘K', 'Ctrl+K'], desc: '開啟快速指令面板' },
      { keys: ['/'], desc: '跳至搜尋列快速篩選' },
      { keys: ['1', '–', '9'], desc: '直接開啟上方第 1–9 個釘選工具' },
      { keys: ['V'], desc: '切換「卡片檢視」與「精簡清單」' },
      { keys: ['Esc'], desc: '關閉視窗或清除搜尋條件' },
    ],
    toastCopied: (name) => `已複製「${name}」的網址`,
    toastPinned: (name) => `已將「${name}」釘選到常用區`,
    toastUnpinned: (name) => `已從常用區移除「${name}」`,
    toastExported: '已匯出 Stack Base 設定備份檔',
    toastImported: '已還原釘選與偏好設定',
    toastImportError: '備份檔格式不正確，請選擇有效的 JSON 檔案',
    toastReset: '已重設為預設釘選與紀錄',
    toastClearedRecent: '已清除最近開啟紀錄',
    pwaInstallBtn: '安裝 App',
    pwaInstallAction: '安裝 Stack Base 到桌面／主畫面（PWA）',
    pwaOfflineBadge: '離線模式',
    pwaUpdateAvailable: 'Stack Base 有新版本可用',
    pwaUpdateNow: '立即更新',
    pwaUpdateLater: '稍後再說',
    toastInstalled: '已安裝 Stack Base，可從桌面或主畫面直接開啟',
    toastIosInstallHint: 'iOS 安裝方式：點選 Safari 底部「分享」→「加入主畫面」',
    toastOffline: '目前離線，已切換為本機快取模式',
    toastOnline: '已恢復網路連線',
    themeLabel: { system: '依系統設定', light: '淺色模式', dark: '深色模式' },
    usageCount: (n) => `已開啟 ${n} 次`,
    localOnlyBadge: '本機處理',
  },
  en: {
    siteTitle: 'Stack Base — Local-First Web Tools & Browser Extensions',
    siteTagline: 'Local-First Web Tools & Extensions',
    searchPlaceholder: (total) => `Search ${total} tools by name, use case, domain, or keyword…`,
    searchTriggerShort: 'Search tools…',
    heroBadge: 'Local-First Tool Collection',
    heroTitle: 'Handcrafted daily tools, ',
    heroTitleAccent: 'one instant hub.',
    heroDesc: 'A curated collection of local-first web apps, PWAs, and browser extensions by Bruce Yang—spanning writing, image utilities, office forms, PDFs, QR codes, and everyday finance. No accounts, no uploads, ready in your browser.',
    statTools: 'Total Tools',
    statStackBase: 'stack-base.com',
    statExternal: 'GitHub Pages',
    statWeb: 'Web Ready',
    statPwa: 'Offline PWA',
    statExt: 'Extensions',
    statPrivacy: 'Local-First',
    pinnedTitle: 'Pinned Launcher',
    pinnedHint: 'Press 1–9 to launch instantly, or star any card to customize',
    pinnedEmpty: 'No pinned tools yet. Click the star icon on any tool card to pin your daily drivers here.',
    pinnedViewCard: 'Cards',
    pinnedViewApp: 'App Icons',
    recentTitle: 'Recently Used',
    recentClear: 'Clear',
    allToolsTitle: 'All Tools Directory',
    filterPlatformLabel: 'Platform',
    filterDomainLabel: 'Domain',
    domainAll: 'All Domains',
    domainStackBase: 'stack-base.com',
    domainExternal: 'GitHub Pages',
    badgeStackBase: 'stack-base.com',
    badgeExternal: 'GitHub Pages',
    drawerHostLabel: 'Hosting Domain',
    drawerHostStackBase: 'Custom stack-base.com domain',
    drawerHostExternal: 'GitHub Pages',
    filterClear: 'Reset',
    sortLabel: 'Sort',
    sortDefault: 'Featured Order',
    sortFrequent: 'Most Used',
    sortRecent: 'Recently Opened',
    sortAlpha: 'Name A–Z',
    viewShowcase: 'Showcase Cards',
    viewCompact: 'Compact Launcher',
    ctaLaunch: 'Launch',
    ctaSite: 'Product Site',
    ctaDetails: 'Details',
    ctaCopy: 'Copy URL',
    ctaPin: 'Pin to top',
    ctaUnpin: 'Unpin',
    resultsCount: (shown, total) => `Showing ${shown} of ${total} tools`,
    emptyTitle: 'No matching tools found',
    emptyDesc: 'Try another keyword (like pdf, image, fx, qr, markdown) or clear the active filters.',
    emptyReset: 'Show all tools',
    drawerAbout: 'Overview',
    drawerHighlights: 'Key Highlights',
    drawerPrivacy: 'Privacy & Architecture',
    drawerTech: 'Tech Stack',
    drawerOpenWeb: 'Open Website',
    drawerOpenStore: 'Chrome Web Store',
    drawerOpenRepo: 'GitHub Repository',
    palettePlaceholder: 'Type a tool name, keyword (pdf, qr, fx, markdown), or hub action…',
    paletteSectionTools: 'Quick Launch Tools',
    paletteSectionActions: 'Hub Commands',
    paletteHintNav: '↑↓ Navigate',
    paletteHintOpen: 'Enter Launch',
    paletteHintDetail: 'Shift+Enter Details',
    paletteHintPin: 'Alt+P Pin',
    paletteHintClose: 'Esc Close',
    actionToggleTheme: 'Cycle Theme (System / Light / Dark)',
    actionToggleLang: 'Switch Interface Language',
    actionToggleView: 'Toggle Showcase / Compact View',
    actionTogglePinnedView: 'Toggle Pinned Layout (Cards / App Icons)',
    actionExportPrefs: 'Export Pinned & Usage Preferences (JSON)',
    actionImportPrefs: 'Import Preferences Backup (JSON)',
    actionResetPrefs: 'Reset Pins & Usage History',
    footerTitle: 'Stack Base',
    footerDesc: 'Every tool is built around zero-login, local-first privacy. This hub stores your pins and usage counts solely in browser localStorage with zero third-party analytics.',
    footerCatalogNote: 'Catalog updated',
    footerShortcuts: 'Shortcuts',
    footerBackup: 'Export Prefs',
    footerRestore: 'Import Prefs',
    footerExt: 'Browser Extension',
    footerGithub: 'GitHub Profile',
    extPromoBadge: 'Chrome / Edge Extension',
    extPromoTitle: 'Launch every tool straight from your browser toolbar',
    extPromoDesc: 'Switch between Square Icons (4×N), 2-Column Cards, and 1-Column List layouts, with per-tool visibility toggles, drag-and-drop ordering, custom links, and right-click context menus.',
    extPromoFeatures: ['Alt+Shift+S Shortcut', 'Per-Tool Switches & Order', 'Synced Light/Dark/System', 'Custom Links & Backup'],
    extDownloadBtn: 'Download Extension (ZIP)',
    extGuideLink: 'Install Guide',
    shortcutsTitle: 'Keyboard Shortcuts',
    shortcutsList: [
      { keys: ['⌘K', 'Ctrl+K'], desc: 'Open global command palette' },
      { keys: ['/'], desc: 'Focus inline search input' },
      { keys: ['1', '–', '9'], desc: 'Launch pinned tool #1–#9 immediately' },
      { keys: ['V'], desc: 'Toggle Showcase vs. Compact Launcher view' },
      { keys: ['Esc'], desc: 'Close modal/drawer or clear search' },
    ],
    toastCopied: (name) => `Copied URL for ${name}`,
    toastPinned: (name) => `Pinned ${name} to quick launcher`,
    toastUnpinned: (name) => `Removed ${name} from pinned launcher`,
    toastExported: 'Exported Stack Base preferences JSON',
    toastImported: 'Restored pinned tools and preferences',
    toastImportError: 'Invalid backup file. Please choose a valid JSON export.',
    toastReset: 'Reset pins and history to defaults',
    toastClearedRecent: 'Cleared recent launch history',
    pwaInstallBtn: 'Install App',
    pwaInstallAction: 'Install Stack Base as Desktop / Mobile App (PWA)',
    pwaOfflineBadge: 'Offline',
    pwaUpdateAvailable: 'A new version of Stack Base is ready',
    pwaUpdateNow: 'Update now',
    pwaUpdateLater: 'Later',
    toastInstalled: 'Stack Base installed—launch anytime from your dock or home screen',
    toastIosInstallHint: 'On iOS Safari: tap Share → Add to Home Screen',
    toastOffline: 'You are offline—running from local PWA cache',
    toastOnline: 'Back online',
    themeLabel: { system: 'System', light: 'Light', dark: 'Dark' },
    usageCount: (n) => `Opened ${n}×`,
    localOnlyBadge: 'Local-First',
  },
  ja: LOCALE_JA.ui,
  'zh-CN': LOCALE_ZH_CN.ui,
  ko: LOCALE_KO.ui,
  vi: LOCALE_VI.ui,
  th: LOCALE_TH.ui,
  id: LOCALE_ID.ui,
};

export function getCategoryLabel(category, lang = 'zh') {
  const code = normalizeLang(lang, 'zh');
  const id = typeof category === 'string' ? category : category.id;
  const pack = LOCALE_PACKS[code];
  if (pack && pack.categories && pack.categories[id]) {
    return pack.categories[id];
  }
  if (typeof category === 'object' && category) {
    return category[code] || category.zh || id;
  }
  return id;
}

export function getPlatformLabelForLang(platform, lang = 'zh') {
  const code = normalizeLang(lang, 'zh');
  const id = typeof platform === 'string' ? platform : platform.id;
  const pack = LOCALE_PACKS[code];
  if (pack && pack.platforms && pack.platforms[id]) {
    return pack.platforms[id];
  }
  if (typeof platform === 'object' && platform) {
    return platform[code] || platform.zh || id;
  }
  return id;
}

export function getToolCopy(tool, lang = 'zh') {
  const code = normalizeLang(lang, 'zh');
  if (code === 'zh' || code === 'en') {
    return {
      name: tool.name[code] || tool.name.zh,
      subtitle: tool.subtitle[code] || tool.subtitle.zh,
      summary: tool.summary[code] || tool.summary.zh,
      description: tool.description[code] || tool.description.zh,
      highlights: tool.highlights[code] || tool.highlights.zh || [],
      privacy: tool.privacy[code] || tool.privacy.zh,
    };
  }

  const pack = LOCALE_PACKS[code];
  const localized = pack && pack.tools ? pack.tools[tool.id] : null;
  return {
    name: (localized && localized.name) || tool.name.en || tool.name.zh,
    subtitle: (localized && localized.subtitle) || tool.subtitle.en || tool.subtitle.zh,
    summary: (localized && localized.summary) || tool.summary.en || tool.summary.zh,
    description: (localized && localized.description) || tool.description.en || tool.description.zh,
    highlights: (localized && localized.highlights) || tool.highlights.en || tool.highlights.zh || [],
    privacy: (localized && localized.privacy) || tool.privacy.en || tool.privacy.zh,
  };
}
