import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const android = fs.readFileSync(new URL('../android-web/index.html', import.meta.url), 'utf8');
test('versioned core event helper dispatches through document CustomEvent', () => {
  assert.match(html, /function emitCoreGameEvent\(type, detail = \{\}\)/);
  assert.match(html, /warnet-core-event/);
  assert.match(html, /schemaVersion: 1/);
});
test('successful save and load emit integration events only after state persistence/apply', () => {
  const save = html.slice(html.indexOf('function saveGame('), html.indexOf('function applySavePayload('));
  const load = html.slice(html.indexOf('function loadGame('), html.indexOf('function clearSavedGame('));
  assert.match(save, /localStorage\.setItem\(SAVE_KEY, payload\)[\s\S]*?emitCoreGameEvent\('save:success'/);
  assert.match(load, /applySavePayload\(parsed\)[\s\S]*?emitCoreGameEvent\('load:success'/);
});
test('Android WebView copy remains byte-for-byte synchronized', () => assert.equal(android, html));
