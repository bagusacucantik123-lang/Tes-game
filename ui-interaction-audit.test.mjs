import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
test('every top-level modal button points to a renderModalBody tab', () => {
  const tabs = new Set([...html.matchAll(/ui\.openModal\(['"]([^'"]+)['"]\)/g)].map(m => m[1]));
  const rendered = new Set([...html.matchAll(/this\.currentTab\s*===?\s*['"]([^'"]+)['"]/g)].map(m => m[1]));
  assert.ok(tabs.size >= 10, `expected substantial menu coverage, found ${tabs.size}`);
  assert.deepEqual([...tabs].filter(tab => !rendered.has(tab)), []);
});
test('main interaction controls have click handlers and modal dismissal is wired', () => {
  for (const id of ['modal-close','modal-backdrop','camera-dock','landscape-start']) assert.match(html, new RegExp(`id=["']${id}["']`));
  assert.match(html, /modal-close[^>]*onclick="ui\.closeModal\(\)"/);
  assert.match(html, /modal-backdrop[^\n]*addEventListener\('click'/);
  assert.match(html, /document\.addEventListener\('pointerdown', enterLandscapeMode/);
});
test('HTML element IDs are unique in the main document', () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  assert.deepEqual([...new Set(duplicates)], []);
});
test('Android web copy matches the main HTML after UI QA changes', () => {
  assert.equal(fs.readFileSync(new URL('../android-web/index.html', import.meta.url), 'utf8'), html);
});
