import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('Tahap 117 defines five customer event scenarios with meaningful effects',()=>{
 assert.match(html,/resolveCustomerEvent\(day\)/);
 for(const id of ['customer_special_request','customer_monster_meetup','customer_vip_visit','customer_feedback_drive','customer_rare_event']) assert.ok(html.includes(id),`missing ${id}`);
 assert.match(html,/warnetBonus:0\.06/); assert.match(html,/shopBonus:0\.15/); assert.match(html,/reward:35000/);
});
test('customer events affect end-of-day revenue, money and bounded reputation',()=>{
 assert.match(html,/report\.customerEvent = customerEvent/);
 assert.match(html,/state\.money = Math\.max\(0, state\.money \+ customerEvent\.reward\)/);
 assert.match(html,/state\.reputation = Math\.min\(100, Math\.max\(0, state\.reputation \|\| 0\) \+ customerEvent\.rep\)/);
});
test('customer event history persists on game state and is capped',()=>{
 assert.match(html,/state\.customerEventHistory\.push/); assert.match(html,/customerEventHistory\.length > 50/);
 assert.match(html,/Event Pelanggan:/);
});
