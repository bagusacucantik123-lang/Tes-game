import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('accessibility settings dock exists and has accessible labels',()=>{assert.match(html,/dock.id=['"]accessibility-dock['"]/);assert.match(html,/aria-controls="access-panel"/);assert.match(html,/aria-label="Tampilan dan aksesibilitas"/);});
test('contrast, text size, motion and touch settings are persisted',()=>{for(const key of ['highContrast','largerText','reduceMotion','touchHints'])assert.match(html,new RegExp(key));assert.match(html,/warnetGachaMonster3D_access_v1/);assert.match(html,/localStorage\.setItem\(ACCESS_PREF_KEY/);});
test('settings can reset and apply root classes',()=>{assert.match(html,/access-reset/);assert.match(html,/wgm-high-contrast/);assert.match(html,/wgm-larger-text/);assert.match(html,/wgm-reduced-motion/);assert.match(html,/wgm-touch-hints/);});
test('Android web copy matches main game',()=>{assert.equal(readFileSync(new URL('../android-web/index.html',import.meta.url),'utf8'),html);});
