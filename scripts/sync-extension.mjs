/**
 * Syncs shared tool catalog data, search engine, and tool icons from the main
 * Stack Base web hub into browser-extension/ so the extension stays self-contained.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXT_ROOT = path.join(ROOT, 'browser-extension');

const sharedFiles = [
  ['js/tools-data.js', 'browser-extension/shared/tools-data.js'],
  ['js/search.js', 'browser-extension/shared/search.js'],
];

for (const [srcRel, dstRel] of sharedFiles) {
  const dst = path.join(ROOT, dstRel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, srcRel), dst);
}

const srcToolsDir = path.join(ROOT, 'assets', 'tools');
const dstToolsDir = path.join(EXT_ROOT, 'assets', 'tools');
fs.mkdirSync(dstToolsDir, { recursive: true });

// Remove stale icons not present in web hub
const currentIcons = new Set(fs.readdirSync(srcToolsDir));
for (const existing of fs.readdirSync(dstToolsDir)) {
  if (!currentIcons.has(existing)) {
    fs.unlinkSync(path.join(dstToolsDir, existing));
  }
}

for (const file of currentIcons) {
  fs.copyFileSync(path.join(srcToolsDir, file), path.join(dstToolsDir, file));
}

console.log(`Synced ${sharedFiles.length} shared modules and ${currentIcons.size} tool icons to browser-extension/.`);
