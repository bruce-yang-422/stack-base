/**
 * Stack Base Extension — Manifest V3 Background Service Worker
 * Keeps the browser context menu synchronized with the user's pinned tools and language.
 */

import { SITE_META } from './shared/tools-data.js';
import { EXT_I18N } from './shared/ext-i18n.js';
import {
  SYNC_KEY,
  buildAllTools,
  loadExtensionState,
  recordActivity,
  saveActivity,
} from './shared/ext-storage.js';

const ROOT_MENU_ID = 'stack-base-root';
const OPEN_HUB_MENU_ID = 'stack-base-open-hub';
const OPEN_OPTIONS_MENU_ID = 'stack-base-open-options';
const TOOL_MENU_PREFIX = 'stack-base-tool:';

let rebuildPromise = Promise.resolve();

async function rebuildContextMenus() {
  const { settings } = await loadExtensionState();
  const copy = EXT_I18N[settings.lang] || EXT_I18N.zh;

  await new Promise((resolve) => chrome.contextMenus.removeAll(resolve));

  if (!settings.enableContextMenu) return;

  const allTools = buildAllTools(settings.customTools, '');
  const toolMap = new Map(allTools.map((t) => [t.id, t]));
  const hiddenSet = new Set(settings.hiddenIds);
  const pinnedTools = settings.pins
    .filter((id) => !hiddenSet.has(id))
    .map((id) => toolMap.get(id))
    .filter(Boolean);

  chrome.contextMenus.create({
    id: ROOT_MENU_ID,
    title: copy.ctxRoot,
    contexts: ['page', 'selection', 'link', 'action'],
  });

  chrome.contextMenus.create({
    id: OPEN_HUB_MENU_ID,
    parentId: ROOT_MENU_ID,
    title: copy.ctxOpenHub,
    contexts: ['page', 'selection', 'link', 'action'],
  });

  if (pinnedTools.length > 0) {
    chrome.contextMenus.create({
      id: 'stack-base-sep-1',
      parentId: ROOT_MENU_ID,
      type: 'separator',
      contexts: ['page', 'selection', 'link', 'action'],
    });

    for (const tool of pinnedTools.slice(0, 9)) {
      chrome.contextMenus.create({
        id: `${TOOL_MENU_PREFIX}${tool.id}`,
        parentId: ROOT_MENU_ID,
        title: tool.name[settings.lang] || tool.name.zh,
        contexts: ['page', 'selection', 'link', 'action'],
      });
    }
  }

  chrome.contextMenus.create({
    id: 'stack-base-sep-2',
    parentId: ROOT_MENU_ID,
    type: 'separator',
    contexts: ['page', 'selection', 'link', 'action'],
  });

  chrome.contextMenus.create({
    id: OPEN_OPTIONS_MENU_ID,
    parentId: ROOT_MENU_ID,
    title: copy.ctxOpenOptions,
    contexts: ['page', 'selection', 'link', 'action'],
  });
}

function scheduleMenuRebuild() {
  rebuildPromise = rebuildPromise
    .then(() => rebuildContextMenus())
    .catch(() => {});
}

chrome.runtime.onInstalled.addListener(() => {
  scheduleMenuRebuild();
});

chrome.runtime.onStartup.addListener(() => {
  scheduleMenuRebuild();
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && changes[SYNC_KEY]) {
    scheduleMenuRebuild();
  }
});

chrome.contextMenus.onClicked.addListener(async (info) => {
  const menuId = String(info.menuItemId || '');
  const { settings, activity } = await loadExtensionState();

  if (menuId === OPEN_HUB_MENU_ID) {
    chrome.tabs.create({ url: SITE_META.url, active: !settings.openInBackground });
    return;
  }

  if (menuId === OPEN_OPTIONS_MENU_ID) {
    chrome.runtime.openOptionsPage();
    return;
  }

  if (menuId.startsWith(TOOL_MENU_PREFIX)) {
    const toolId = menuId.slice(TOOL_MENU_PREFIX.length);
    const allTools = buildAllTools(settings.customTools, '');
    const tool = allTools.find((t) => t.id === toolId);
    if (!tool) return;
    chrome.tabs.create({ url: tool.url, active: !settings.openInBackground });
    const nextActivity = recordActivity(activity, tool.id);
    await saveActivity(nextActivity);
  }
});
