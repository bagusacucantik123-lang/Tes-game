import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('Tahap 61 adds three new town destinations to existing world activity hub',()=>{
  for(const id of ['clinic','harbor','lab']) assert.match(html,new RegExp(`id:'${id}'`));
  assert.match(html,/Klinik Monster/); assert.match(html,/Pelabuhan Kolektor/); assert.match(html,/Laboratorium Riset/);
});
test('new locations use existing daily completion, reward, reputation and save flow',()=>{
  assert.match(html,/function performWorldActivity\(id\)/);
  assert.match(html,/state\.worldActivities\.completed\.includes\(id\)/);
  assert.match(html,/state\.money\+=reward/);
  assert.match(html,/state\.worldActivities\.exploration\+\+/);
  assert.match(html,/saveGame\(false\)/);
});
test('Android WebView copy mirrors expanded world content',()=>{
  assert.equal(fs.readFileSync(new URL('../android-web/index.html',import.meta.url),'utf8'),html);
});
