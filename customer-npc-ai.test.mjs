import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = new URL('../', import.meta.url).pathname;
const html = readFileSync(join(root, 'index.html'), 'utf8');
const android = readFileSync(join(root, 'android-web/index.html'), 'utf8');
test('customer archetypes provide varied roles and visitor intent', () => {
  assert.match(html, /getCustomerArchetype\(\)/);
  for (const type of ['collector','gacha_fan','casual','community','premium','young_gamer']) assert.ok(html.includes(`type: '${type}'`));
  assert.match(html, /priceTolerance/);
  assert.match(html, /packBias/);
  assert.match(html, /customerIntent: customer\.line/);
});
test('cashier customer metadata is attached without removing existing queue fields', () => {
  assert.match(html, /customerType: customer\.type/);
  assert.match(html, /customerMood: 'menunggu'/);
  assert.match(html, /patience: customer\.patience/);
  assert.match(html, /payMethod: isQris \? 'qris' : 'cash'/);
  assert.match(html, /items: basket/);
});
test('Android WebView HTML matches main game entry', () => { assert.equal(android, html); });
