import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('mobile performance detector includes low-memory, core, save-data and high-DPR hints', () => {
  for (const token of ['navigator.deviceMemory <= 4','navigator.hardwareConcurrency <= 4','navigator.connection && navigator.connection.saveData','highDpr']) assert.ok(html.includes(token), `missing ${token}`);
});

test('graphics profiles are tiered and constrained high profile caps pixel ratio', () => {
  assert.match(html, /low:\s*\{ pixel: 0\.72, shadows: false, shadowSize: 256, fps: 30 \}/);
  assert.match(html, /medium:\s*\{ pixel: 0\.90, shadows: !isConstrainedDevice/);
  assert.match(html, /high:\s*\{ pixel: isConstrainedDevice \? 1\.00 : 1\.20/);
});

test('adaptive render scale is gradual and bounded at 0.58', () => {
  assert.match(html, /adaptiveRenderScale > 0\.58/);
  assert.match(html, /Math\.max\(0\.58, adaptiveRenderScale - 0\.08\)/);
  assert.match(html, /Math\.min\(1, adaptiveRenderScale \+ 0\.04\)/);
});

test('reduced-motion preference suppresses companion idle motion', () => {
  assert.ok(html.includes('prefers-reduced-motion: reduce'));
  assert.ok(html.includes('prefersReducedMotion ? 0'));
});
