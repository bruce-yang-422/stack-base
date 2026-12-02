import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { TOOLS_CATALOG, WEB_TOOLS_CATALOG } from '../js/tools-data.js';
import {
  TOOLS_CATALOG as EXT_FULL_CATALOG,
  WEB_TOOLS_CATALOG as EXT_TOOLS_CATALOG,
} from '../browser-extension/shared/tools-data.js';
import {
  THEME_MODES,
  resolveThemeMode,
  nextThemeMode,
} from '../browser-extension/shared/theme.js';
import {
  createDefaultSettings,
  createDefaultActivity,
  buildAllTools,
  getOrderedTools,
  togglePin,
  movePin,
  reorderPinList,
  moveToolInOrder,
  reorderToolList,
  setToolVisible,
  toggleHidden,
  upsertCustomTool,
  removeCustomTool,
  recordActivity,
  exportBackupJson,
  parseBackupJson,
} from '../browser-extension/shared/ext-storage.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXT_ROOT = path.join(ROOT, 'browser-extension');

test('Manifest V3 structure, locales, icons, and referenced files are valid', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(EXT_ROOT, 'manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.default_locale, 'zh_TW');
  assert.ok(manifest.action && manifest.action.default_popup);
  assert.ok(manifest.options_ui && manifest.options_ui.page);
  assert.ok(manifest.background && manifest.background.service_worker);

  const filesToCheck = [
    manifest.action.default_popup,
    manifest.options_ui.page,
    manifest.background.service_worker,
    ...Object.values(manifest.icons),
    ...Object.values(manifest.action.default_icon),
  ];
  for (const rel of filesToCheck) {
    assert.ok(fs.existsSync(path.join(EXT_ROOT, rel)), `Missing extension file: ${rel}`);
  }

  // Verify every __MSG_*__ key exists in both zh_TW and en locales
  const rawManifest = fs.readFileSync(path.join(EXT_ROOT, 'manifest.json'), 'utf8');
  const msgKeys = [...rawManifest.matchAll(/__MSG_([A-Za-z0-9_]+)__/g)].map((m) => m[1]);
  assert.ok(msgKeys.length >= 4);

  for (const locale of ['zh_TW', 'en']) {
    const messages = JSON.parse(
      fs.readFileSync(path.join(EXT_ROOT, '_locales', locale, 'messages.json'), 'utf8')
    );
    for (const key of msgKeys) {
      assert.ok(messages[key] && messages[key].message, `Missing locale key ${key} in ${locale}`);
    }
  }
});

test('Extension catalog stays synced and only exposes launchable web tools', () => {
  assert.equal(EXT_FULL_CATALOG.length, TOOLS_CATALOG.length);
  assert.equal(EXT_TOOLS_CATALOG.length, WEB_TOOLS_CATALOG.length);
  assert.ok(EXT_TOOLS_CATALOG.length < EXT_FULL_CATALOG.length);
  for (let i = 0; i < WEB_TOOLS_CATALOG.length; i++) {
    assert.equal(EXT_TOOLS_CATALOG[i].id, WEB_TOOLS_CATALOG[i].id);
    assert.equal(EXT_TOOLS_CATALOG[i].url, WEB_TOOLS_CATALOG[i].url);
    assert.ok(EXT_TOOLS_CATALOG[i].isWebApp || EXT_TOOLS_CATALOG[i].platforms.includes('web'));
    assert.ok(
      fs.existsSync(path.join(EXT_ROOT, EXT_TOOLS_CATALOG[i].icon)),
      `Missing extension tool icon: ${EXT_TOOLS_CATALOG[i].icon}`
    );
  }

  for (const excludedId of ['textview', 'cookie-manager', 'twd-rate-pulse']) {
    assert.ok(!EXT_TOOLS_CATALOG.some((tool) => tool.id === excludedId));
  }
  for (const addedId of ['date-calculator', 'tw-id-photo-diy']) {
    assert.ok(EXT_TOOLS_CATALOG.some((tool) => tool.id === addedId));
  }
});

test('Popup and Options HTML DOM IDs match JS controllers', () => {
  const pairs = [
    ['popup/popup.html', 'popup/popup.js'],
    ['options/options.html', 'options/options.js'],
  ];

  for (const [htmlRel, jsRel] of pairs) {
    const html = fs.readFileSync(path.join(EXT_ROOT, htmlRel), 'utf8');
    const js = fs.readFileSync(path.join(EXT_ROOT, jsRel), 'utf8');
    const ids = [...js.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]);
    assert.ok(ids.length >= 10, `Expected DOM bindings in ${jsRel}`);
    for (const id of ids) {
      assert.ok(html.includes(`id="${id}"`), `Missing id="${id}" in ${htmlRel} (referenced by ${jsRel})`);
    }
    // Verify CSP compliance: no inline <script> blocks
    assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), `Inline script forbidden by MV3 CSP in ${htmlRel}`);
  }
});

test('Extension storage mutations: pin ordering, hide toggle, custom tools CRUD, and backup compatibility', () => {
  let settings = createDefaultSettings();
  let activity = createDefaultActivity();

  // Move pin order & drag-reorder pins
  const firstBefore = settings.pins[0];
  const secondBefore = settings.pins[1];
  const thirdBefore = settings.pins[2];
  settings = movePin(settings, secondBefore, 'up');
  assert.equal(settings.pins[0], secondBefore);
  assert.equal(settings.pins[1], firstBefore);

  settings = reorderPinList(settings, thirdBefore, secondBefore);
  assert.equal(settings.pins[0], thirdBefore);

  // Per-tool visibility switch & full tool custom ordering
  const builtInIds = TOOLS_CATALOG.map((t) => t.id);
  settings = moveToolInOrder(settings, builtInIds, builtInIds[1], 'up');
  assert.equal(getOrderedTools(buildAllTools([], '../'), settings.toolOrder)[0].id, builtInIds[1]);

  settings = reorderToolList(settings, builtInIds, builtInIds[4], builtInIds[1]);
  assert.equal(getOrderedTools(buildAllTools([], '../'), settings.toolOrder)[0].id, builtInIds[4]);

  settings = setToolVisible(settings, builtInIds[4], false);
  assert.ok(settings.hiddenIds.includes(builtInIds[4]));
  settings = setToolVisible(settings, builtInIds[4], true);
  assert.ok(!settings.hiddenIds.includes(builtInIds[4]));

  // Hiding a pinned tool removes it from pins
  const hideRes = toggleHidden(settings, secondBefore);
  assert.equal(hideRes.hidden, true);
  assert.ok(hideRes.settings.hiddenIds.includes(secondBefore));
  assert.ok(!hideRes.settings.pins.includes(secondBefore));
  settings = hideRes.settings;

  // Custom tool add, edit, pin, delete
  const added = upsertCustomTool(settings, {
    name: 'GitHub',
    url: 'github.com/bruce-yang-422',
    subtitle: 'My repos',
    category: 'custom',
    accent: '#2563EB',
  });
  settings = added.settings;
  assert.equal(added.tool.url, 'https://github.com/bruce-yang-422');
  assert.equal(settings.customTools.length, 1);

  const allTools = buildAllTools(settings.customTools, '../');
  assert.equal(allTools.length, WEB_TOOLS_CATALOG.length + 1);

  settings = togglePin(settings, added.tool.id).settings;
  assert.ok(settings.pins.includes(added.tool.id));

  activity = recordActivity(activity, added.tool.id, 12345);
  assert.equal(activity.usage[added.tool.id], 1);

  // Extension backup roundtrip
  const backupJson = exportBackupJson(settings, activity);
  const restored = parseBackupJson(backupJson);
  assert.deepEqual(restored.settings.customTools, settings.customTools);
  assert.deepEqual(restored.settings.pins, settings.pins);
  assert.equal(restored.activity.usage[added.tool.id], 1);

  // Web hub backup import compatibility
  const webHubBackup = JSON.stringify({
    app: 'stack-base-hub',
    data: {
      theme: 'dark',
      lang: 'en',
      view: 'compact',
      sort: 'frequent',
      pins: ['blankflow', 'qrforge'],
      usage: { blankflow: 7 },
      recent: [{ id: 'blankflow', ts: 999 }],
    },
  });
  const importedFromWeb = parseBackupJson(webHubBackup);
  assert.equal(importedFromWeb.settings.theme, 'dark');
  assert.equal(importedFromWeb.settings.lang, 'en');
  assert.equal(importedFromWeb.settings.view, 'cards');
  assert.deepEqual(importedFromWeb.settings.pins, ['blankflow', 'qrforge']);
  assert.equal(importedFromWeb.activity.usage.blankflow, 7);

  // Delete custom tool also clears it from pins
  settings = removeCustomTool(settings, added.tool.id);
  assert.equal(settings.customTools.length, 0);
  assert.ok(!settings.pins.includes(added.tool.id));

  // Theme cycling supports light / dark / system cleanly
  assert.deepEqual(THEME_MODES, ['light', 'dark', 'system']);
  assert.equal(nextThemeMode('light'), 'dark');
  assert.equal(nextThemeMode('dark'), 'system');
  assert.equal(nextThemeMode('system'), 'light');
  assert.equal(resolveThemeMode('light'), 'light');
  assert.equal(resolveThemeMode('dark'), 'dark');
});
