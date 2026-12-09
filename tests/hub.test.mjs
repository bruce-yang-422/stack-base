import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE_META, CATEGORIES, PLATFORM_TAGS, TOOLS_CATALOG } from '../js/tools-data.js';
import {
  isWebTool,
  isStackBaseDomain,
  extractDomain,
  scoreToolMatch,
  filterAndSortTools,
  computeCatalogStats,
} from '../js/search.js';
import {
  createDefaultState,
  sanitizeState,
  togglePinInState,
  recordLaunchInState,
  exportPreferencesPayload,
  parsePreferencesPayload,
} from '../js/storage.js';
import {
  I18N,
  LANG_OPTIONS,
  getCategoryLabel,
  getPlatformLabelForLang,
  getToolCopy,
  detectBrowserLang,
} from '../js/i18n.js';
import { LOCALE_ID } from '../js/locales/id.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

test('Catalog contains all 23 tools with unique IDs, valid URLs, and existing icons', () => {
  assert.equal(TOOLS_CATALOG.length, 23);

  const ids = new Set();
  const validCategories = new Set(CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id));
  const validPlatforms = new Set(PLATFORM_TAGS.map((p) => p.id));

  for (const tool of TOOLS_CATALOG) {
    assert.ok(tool.id && !ids.has(tool.id), `Duplicate or missing id: ${tool.id}`);
    ids.add(tool.id);

    assert.ok(tool.name.zh && tool.name.en, `Missing bilingual name for ${tool.id}`);
    assert.ok(tool.summary.zh && tool.summary.en, `Missing bilingual summary for ${tool.id}`);
    assert.ok(validCategories.has(tool.category), `Invalid category ${tool.category} for ${tool.id}`);
    assert.ok(Array.isArray(tool.platforms) && tool.platforms.length > 0, `Missing platforms for ${tool.id}`);
    for (const p of tool.platforms) {
      assert.ok(validPlatforms.has(p), `Invalid platform ${p} for ${tool.id}`);
    }

    assert.doesNotThrow(() => new URL(tool.url), `Invalid URL for ${tool.id}: ${tool.url}`);
    assert.doesNotThrow(() => new URL(tool.repo), `Invalid repo URL for ${tool.id}: ${tool.repo}`);

    const iconAbs = path.join(ROOT, tool.icon);
    assert.ok(fs.existsSync(iconAbs), `Missing icon file on disk: ${tool.icon}`);
  }

  for (const pinId of SITE_META.defaultPins) {
    assert.ok(ids.has(pinId), `Default pin ${pinId} not found in catalog`);
  }

  // Verify catalog places web tools before non-web tools, grouped by category and sorted A-Z within each group
  const catRank = new Map(CATEGORIES.filter((c) => c.id !== 'all').map((c, i) => [c.id, i]));
  for (let i = 1; i < TOOLS_CATALOG.length; i++) {
    const prev = TOOLS_CATALOG[i - 1];
    const curr = TOOLS_CATALOG[i];
    const prevWeb = isWebTool(prev);
    const currWeb = isWebTool(curr);
    assert.ok(
      Number(currWeb) <= Number(prevWeb),
      `Non-web tool appeared before web tool: ${prev.id} before ${curr.id}`
    );
    if (prevWeb === currWeb) {
      const prevRank = catRank.get(prev.category);
      const currRank = catRank.get(curr.category);
      assert.ok(
        currRank >= prevRank,
        `Catalog category out of order: ${prev.id} (${prev.category}) before ${curr.id} (${curr.category})`
      );
      if (currRank === prevRank) {
        assert.ok(
          prev.name.en.localeCompare(curr.name.en, 'en', { sensitivity: 'base' }) <= 0,
          `Catalog alphabetical order violated within ${curr.category}: ${prev.name.en} before ${curr.name.en}`
        );
      }
    }
  }
});

test('All eight locales provide complete UI and localized catalog copy', () => {
  assert.deepEqual(
    LANG_OPTIONS.map(({ code }) => code),
    ['zh', 'en', 'ja', 'zh-CN', 'ko', 'vi', 'th', 'id']
  );

  const requiredUiKeys = Object.keys(I18N.zh);
  for (const { code } of LANG_OPTIONS) {
    for (const key of requiredUiKeys) {
      assert.ok(key in I18N[code], `Missing UI translation ${code}.${key}`);
    }
    for (const category of CATEGORIES) {
      assert.ok(getCategoryLabel(category, code), `Missing category translation ${code}.${category.id}`);
    }
    for (const platform of PLATFORM_TAGS) {
      assert.ok(getPlatformLabelForLang(platform, code), `Missing platform translation ${code}.${platform.id}`);
    }
    for (const tool of TOOLS_CATALOG) {
      const localized = getToolCopy(tool, code);
      for (const field of ['name', 'subtitle', 'summary', 'description', 'privacy']) {
        assert.ok(localized[field], `Missing tool translation ${code}.${tool.id}.${field}`);
      }
      assert.ok(localized.highlights.length > 0, `Missing tool highlights ${code}.${tool.id}`);
    }
  }
});

test('Indonesian copy is available without fallback and can be found in search', () => {
  assert.equal(detectBrowserLang({ languages: ['id-ID', 'en'] }), 'id');
  assert.equal(sanitizeState({ lang: 'id-ID' }).lang, 'id');
  for (const tool of TOOLS_CATALOG) {
    assert.deepEqual(getToolCopy(tool, 'id'), LOCALE_ID.tools[tool.id]);
  }
  const results = filterAndSortTools(TOOLS_CATALOG, { query: 'meter tagihan sewa', lang: 'id', getToolCopy });
  assert.equal(results[0]?.id, 'landlord-billing-manager');
  const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(sw.includes("'./js/locales/id.js'"));
});

test('Changing the language select updates the rendered hub in all eight locales', async () => {
  class Element extends EventTarget {
    dataset = {};
    setAttribute() {}
  }

  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const elements = new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => [id, new Element()]));
  const document = Object.assign(new EventTarget(), {
    documentElement: new Element(),
    getElementById: (id) => elements.get(id) ?? null,
    querySelector: () => null,
  });
  const window = Object.assign(new EventTarget(), { navigator: globalThis.navigator, location: { search: '' } });

  Object.assign(globalThis, { document, window });
  try {
    await import('../js/app.js');
    const select = elements.get('langSelect');
    for (const { code, htmlLang } of [...LANG_OPTIONS.slice(1), LANG_OPTIONS[0]]) {
      assert.ok(html.includes(`<option value="${code}"`));
      select.value = code;
      select.dispatchEvent(new Event('change'));
      assert.equal(document.documentElement.lang, htmlLang);
      assert.equal(document.title, I18N[code].siteTitle);
      assert.equal(elements.get('heroDescText').textContent, I18N[code].heroDesc);
    }
  } finally {
    delete globalThis.document;
    delete globalThis.window;
  }
});

test('Catalog statistics match the current tool catalog', () => {
  const stats = computeCatalogStats(TOOLS_CATALOG);
  assert.equal(stats.total, 23);
  assert.equal(stats.stackBase, 23);
  assert.equal(stats.external, 0);
  assert.equal(stats.web, 19);
  assert.equal(stats.pwa, 13);
  assert.equal(stats.extension, 7);
  assert.equal(stats.android, 1);

  assert.equal(isStackBaseDomain('https://parchment.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://office-forms.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://textview.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://palette.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://rentbill.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://bubble.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://date-calculator.stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://stack-base.com/'), true);
  assert.equal(isStackBaseDomain('https://example.github.io/demo/'), false);

  const stackBaseOnly = filterAndSortTools(TOOLS_CATALOG, { domainScope: 'stack-base' });
  const externalOnly = filterAndSortTools(TOOLS_CATALOG, { domainScope: 'external' });
  assert.equal(stackBaseOnly.length, 23);
  assert.deepEqual(externalOnly, []);
});

test('Search matches Chinese keywords, English names, domains, and multi-token queries', () => {
  const formResults = filterAndSortTools(TOOLS_CATALOG, { query: '請款單' });
  assert.equal(formResults[0].id, 'accounting_hr_forms');

  const pdfResults = filterAndSortTools(TOOLS_CATALOG, { query: 'pdf 解鎖' });
  assert.equal(pdfResults.length, 1);
  assert.equal(pdfResults[0].id, 'pdf-batch-unlocker');

  const fxResults = filterAndSortTools(TOOLS_CATALOG, { query: '匯率' });
  assert.equal(fxResults[0].id, 'TWD-RatePulse');

  const eatResults = filterAndSortTools(TOOLS_CATALOG, { query: 'eat.stack-base.com' });
  assert.equal(eatResults[0].id, 'what-to-eat');

  const bubbleResults = filterAndSortTools(TOOLS_CATALOG, { query: 'bubble.stack-base.com' });
  assert.equal(bubbleResults[0].id, 'line-msg-width-sim');

  const dateCalcResults = filterAndSortTools(TOOLS_CATALOG, { query: 'date-calculator.stack-base.com' });
  assert.equal(dateCalcResults[0].id, 'date-calculator');

  const androidResults = filterAndSortTools(TOOLS_CATALOG, { platforms: ['android'] });
  assert.equal(androidResults.length, 1);
  assert.equal(androidResults[0].id, 'parchment');

  assert.equal(extractDomain('https://parchment.stack-base.com/'), 'parchment.stack-base.com');
  assert.equal(
    extractDomain('https://bruce-yang-422.github.io/image-palette-studio/'),
    'bruce-yang-422.github.io/image-palette-studio'
  );
  const blankflow = TOOLS_CATALOG.find((t) => t.id === 'blankflow');
  assert.ok(scoreToolMatch(blankflow, 'blankflow') > scoreToolMatch(blankflow, '社群'));
});

test('Sorting by frequent and recent reflects usage state', () => {
  const usage = { qrforge: 10, Tarot: 3 };
  const sortedFreq = filterAndSortTools(TOOLS_CATALOG, { sort: 'frequent', usage });
  assert.equal(sortedFreq[0].id, 'qrforge');
  assert.equal(sortedFreq[1].id, 'Tarot');

  const recent = [{ id: 'what-to-eat', ts: 200 }, { id: 'blankflow', ts: 100 }];
  const sortedRecent = filterAndSortTools(TOOLS_CATALOG, { sort: 'recent', recent });
  assert.equal(sortedRecent[0].id, 'what-to-eat');
  assert.equal(sortedRecent[1].id, 'blankflow');

  const sortedAlpha = filterAndSortTools(TOOLS_CATALOG, { sort: 'alpha', lang: 'en' });
  const firstNonWebIdx = sortedAlpha.findIndex((t) => !isWebTool(t));
  assert.equal(firstNonWebIdx, 19);
  assert.ok(sortedAlpha.slice(0, firstNonWebIdx).every((t) => isWebTool(t)));
  assert.ok(sortedAlpha.slice(firstNonWebIdx).every((t) => !isWebTool(t)));
});

test('Storage pin toggle, launch recording, and JSON export/import roundtrip', () => {
  const validIds = new Set(TOOLS_CATALOG.map((t) => t.id));
  let state = createDefaultState();

  // Toggle pin off then on
  const off = togglePinInState(state, 'parchment');
  assert.equal(off.pinned, false);
  assert.ok(!off.state.pins.includes('parchment'));

  const on = togglePinInState(off.state, 'Tarot');
  assert.equal(on.pinned, true);
  assert.ok(on.state.pins.includes('Tarot'));

  // Record launch twice
  state = recordLaunchInState(on.state, 'Tarot', 1000);
  state = recordLaunchInState(state, 'qrforge', 2000);
  state = recordLaunchInState(state, 'Tarot', 3000);
  assert.equal(state.usage.Tarot, 2);
  assert.equal(state.usage.qrforge, 1);
  assert.equal(state.recent[0].id, 'Tarot');
  assert.equal(state.recent[1].id, 'qrforge');

  // Export & import roundtrip + invalid ID filtering
  const payload = exportPreferencesPayload(state);
  const restored = parsePreferencesPayload(payload, validIds);
  assert.deepEqual(restored.pins, state.pins);
  assert.deepEqual(restored.usage, state.usage);

  const sanitized = sanitizeState({ pins: ['Tarot', 'nonexistent', 'Tarot'], theme: 'dark', view: 'compact', pinnedView: 'app' }, validIds);
  assert.deepEqual(sanitized.pins, ['Tarot']);
  assert.equal(sanitized.theme, 'dark');
  assert.equal(sanitized.view, 'compact');
  assert.equal(sanitized.pinnedView, 'app');
  assert.equal(sanitizeState({ pinnedView: 'invalid' }, validIds).pinnedView, 'card');
});

test('HTML DOM IDs, Service Worker precache assets, and PWA manifest are consistent', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const appJs = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
  const swJs = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));

  const idMatches = [...appJs.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]);
  assert.ok(idMatches.length > 20);
  for (const id of idMatches) {
    assert.ok(html.includes(`id="${id}"`), `Missing DOM element id="${id}" in index.html`);
  }

  const precachePaths = [...swJs.matchAll(/'(\.\/[^']+)'/g)].map((m) => m[1]).filter((p) => p !== './');
  assert.ok(precachePaths.length >= 25);
  for (const rel of precachePaths) {
    assert.ok(fs.existsSync(path.join(ROOT, rel.slice(2))), `Missing SW precache asset: ${rel}`);
  }

  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(ROOT, icon.src)), `Missing manifest icon: ${icon.src}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'assets', 'og-image.jpg')), 'Missing SEO OG image: assets/og-image.jpg');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.id, 'Manifest should declare stable id');
  assert.ok(manifest.icons.some((i) => i.purpose === 'any'), 'Manifest should include purpose=any icon');
  assert.ok(manifest.icons.some((i) => i.purpose === 'maskable'), 'Manifest should include purpose=maskable icon');
  assert.ok(Array.isArray(manifest.shortcuts) && manifest.shortcuts.length >= 2, 'Manifest should include PWA shortcuts');
  assert.ok(swJs.includes('SKIP_WAITING'), 'Service Worker should support controlled SKIP_WAITING update protocol');
  assert.ok(precachePaths.includes('./offline.html'), 'Service Worker should precache offline.html');
  assert.ok(precachePaths.includes('./js/pwa.js'), 'Service Worker should precache js/pwa.js');

  for (const tool of TOOLS_CATALOG) {
    assert.equal('folder' in tool, false, `Public tool data should not expose local folder field: ${tool.id}`);
  }
  assert.ok(!appJs.includes('drawerWorkspace'), 'UI should not render local project folder paths');

  // SEO metadata & structured data (@graph) consistency checks
  assert.ok(html.includes('rel="canonical" href="https://stack-base.com/"'), 'Missing canonical link');
  assert.ok(html.includes('property="og:image" content="https://stack-base.com/assets/og-image.jpg"'), 'Missing og:image');
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), 'Missing twitter summary_large_image');

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'Missing JSON-LD structured data script');
  const ldJson = JSON.parse(ldMatch[1]);
  assert.ok(Array.isArray(ldJson['@graph']), 'JSON-LD should use @graph');
  const itemList = ldJson['@graph'].find((n) => n['@type'] === 'ItemList');
  assert.ok(itemList, 'JSON-LD @graph should contain ItemList');
  assert.equal(itemList.numberOfItems, TOOLS_CATALOG.length);
  assert.equal(itemList.itemListElement.length, TOOLS_CATALOG.length);
  const ldUrls = new Set(itemList.itemListElement.map((el) => el.item.url));
  const staticCatalog = html.match(/<div id="staticToolCatalog"[^>]*>([\s\S]*?)<\/div>/);
  assert.ok(staticCatalog, 'Missing static tool catalog');
  assert.ok(!html.match(/<noscript\b[^>]*>[\s\S]*?id="staticToolCatalog"[\s\S]*?<\/noscript>/i), 'The static catalog should be available in the initial HTML');
  for (const tool of TOOLS_CATALOG) {
    assert.ok(ldUrls.has(tool.url), `JSON-LD ItemList missing tool URL: ${tool.url}`);
    assert.ok(staticCatalog[1].includes(`href="${tool.url}"`), `Static catalog missing tool link: ${tool.url}`);
  }
});
