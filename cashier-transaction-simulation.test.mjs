import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('../', import.meta.url).pathname;
const html = readFileSync(join(root, 'index.html'), 'utf8');
const android = readFileSync(join(root, 'android-web/index.html'), 'utf8');
test('POS presents visitor intent, mood, patience and queue size', () => {
  assert.match(html, /customerIntent \|\| 'Pelanggan sedang menunggu pelayanan\.'/);
  assert.match(html, /customerMood \|\| 'menunggu'/);
  assert.match(html, /Kesabaran:/);
  assert.match(html, /Antrean: \$\{state\.cashierQueue\.length\}/);
});
test('checkout refuses empty or unscanned baskets', () => {
  assert.match(html, /Array\.isArray\(cust\.items\)/);
  assert.match(html, /cust\.items\.length === 0/);
  assert.match(html, /cust\.items\.every\(i => i && i\.scanned\)/);
  assert.match(html, /Scan semua barang sebelum menyelesaikan transaksi/);
});
test('checkout validates monetary values before changing balance', () => {
  assert.match(html, /Number\.isFinite\(cust\.total\)/);
  assert.match(html, /cust\.total < 0/);
  assert.match(html, /Number\.isFinite\(state\.money\)/);
});
test('Android WebView game stays synchronized with main HTML', () => { assert.equal(android, html); });
