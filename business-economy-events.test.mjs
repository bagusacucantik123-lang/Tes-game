import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('daily business event system exists with four event types',()=>{
  assert.match(html,/resolveDailyBusinessEvent\(day\)/);
  for(const id of ['local_tournament','supplier_discount','quiet_day','social_media']) assert.ok(html.includes(id),`missing ${id}`);
});
test('daily business event affects bounded reputation and report revenue',()=>{
  assert.match(html,/Math\.min\(100, Math\.max\(0, state\.reputation \|\| 0\) \+ businessEvent\.rep\)/);
  assert.match(html,/report\.shopRev = Math\.round\(report\.shopRev \* \(1 \+ businessEvent\.shopBonus\)\)/);
  assert.match(html,/report\.warnetRev = Math\.round\(report\.warnetRev \* \(1 - businessEvent\.warnetPenalty\)\)/);
});
test('event history is capped and displayed in end-of-day report',()=>{
  assert.match(html,/businessEventHistory\.length > 30/);
  assert.match(html,/Event Bisnis:/);
});
