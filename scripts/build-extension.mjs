/**
 * Builds browser-extension/dist/ (clean unpacked folder for Chrome/Edge Developer Mode)
 * and packages browser-extension/releases/stack-base-extension-v<version>.zip.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXT_ROOT = path.join(ROOT, 'browser-extension');
const DIST_DIR = path.join(EXT_ROOT, 'dist');
const RELEASES_DIR = path.join(EXT_ROOT, 'releases');

// Step 1: Ensure shared modules and tool icons are synced from web hub
execFileSync(process.execPath, [path.join(__dirname, 'sync-extension.mjs')], { stdio: 'inherit' });

// Step 2: Read version from manifest.json
const manifest = JSON.parse(fs.readFileSync(path.join(EXT_ROOT, 'manifest.json'), 'utf8'));
const version = manifest.version;
if (!version) {
  throw new Error('Missing version in browser-extension/manifest.json');
}

// Step 3: Clean and populate browser-extension/dist/
fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(DIST_DIR, { recursive: true });

const RUNTIME_ENTRIES = [
  'manifest.json',
  'background.js',
  '_locales',
  'icons',
  'assets',
  'shared',
  'popup',
  'options',
];

function copyRecursive(src, dst) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dst, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
}

for (const entry of RUNTIME_ENTRIES) {
  const src = path.join(EXT_ROOT, entry);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required runtime entry: browser-extension/${entry}`);
  }
  copyRecursive(src, path.join(DIST_DIR, entry));
}

// Step 4: Package browser-extension/releases/stack-base-extension-v<version>.zip
fs.mkdirSync(RELEASES_DIR, { recursive: true });
const zipName = `stack-base-extension-v${version}.zip`;
const zipPath = path.join(RELEASES_DIR, zipName);
if (fs.existsSync(zipPath)) {
  fs.unlinkSync(zipPath);
}

const pyZipScript = [
  'import os, sys, zipfile',
  'src, out = sys.argv[1], sys.argv[2]',
  'with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:',
  '    for root, dirs, files in os.walk(src):',
  '        dirs.sort()',
  '        for f in sorted(files):',
  '            full = os.path.join(root, f)',
  '            rel = os.path.relpath(full, src).replace(os.sep, "/")',
  '            zf.write(full, rel)',
].join('\n');

execFileSync('python', ['-c', pyZipScript, DIST_DIR, zipPath], { stdio: 'inherit' });

const zipSizeKb = (fs.statSync(zipPath).size / 1024).toFixed(1);
console.log(`Built unpacked extension: browser-extension/dist/`);
console.log(`Packaged release archive: browser-extension/releases/${zipName} (${zipSizeKb} KB)`);
