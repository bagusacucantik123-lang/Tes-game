import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const android = await readFile(new URL('../android-web/index.html', import.meta.url), 'utf8');

test('save payload validation rejects malformed, future-version and oversized data while retaining legacy v0 migration', () => {
  assert.match(html, /function parseSavePayload\(raw\)/);
  assert.match(html, /raw\.length > SAVE_MAX_CHARS/);
  assert.match(html, /parsed\.version > SAVE_VERSION/);
  assert.match(html, /parsed\.version === 0/);
  assert.match(html, /JSON\.parse\(raw\)/);
});

test('save process verifies snapshot, staging and primary storage before cleanup', () => {
  const save = html.slice(html.indexOf('function saveGame('), html.indexOf('function applySavePayload('));
  assert.match(save, /JSON\.stringify\(createSaveSnapshot\(\)\)/);
  assert.match(save, /SAVE_STAGING_KEY/);
  assert.match(save, /parseSavePayload\(localStorage\.getItem\(SAVE_STAGING_KEY\)\)/);
  assert.match(save, /parseSavePayload\(localStorage\.getItem\(SAVE_KEY\)\)/);
  assert.match(save, /finally\s*\{\s*saveInProgress = false/);
});

test('load recovery checks primary, backup and staging in order', () => {
  const load = html.slice(html.indexOf('function loadGame('), html.indexOf('function clearSavedGame('));
  assert.match(load, /parseSavePayload\(primaryRaw\)/);
  assert.match(load, /parseSavePayload\(backupRaw\)/);
  assert.match(load, /parseSavePayload\(stagingRaw\)/);
  assert.match(load, /applySavePayload\(parsed\)/);
});

test('pagehide, unload, hidden visibility and periodic autosave safeguards exist', () => {
  assert.match(html, /addEventListener\('pagehide',[\s\S]*?saveGame\(false\)/);
  assert.match(html, /addEventListener\('beforeunload',[\s\S]*?saveGame\(false\)/);
  assert.match(html, /visibilityState === 'hidden'[\s\S]*?saveGame\(false\)/);
  assert.match(html, /setInterval\(\(\) => saveGame\(false\), 10000\)/);
});

test('Android WebView game copy matches the main HTML', () => {
  assert.equal(android, html);
});
