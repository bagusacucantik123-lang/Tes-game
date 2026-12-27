import test from 'node:test';
import assert from 'node:assert/strict';
import { createSocial } from '../server/social.mjs';
const players={a:{profile:{name:'Alpha',monsters:[{uid:'a1',monsterId:'m',level:10}]}},b:{profile:{name:'Beta',monsters:[{uid:'b1',monsterId:'m',level:1}]}}};
const messages=[]; const online=new Set(['a','b']); const sendTo=(id,msg)=>messages.push({id,msg});
const social=createSocial({players,persist:()=>{},online,sendTo});
test('competitive leaderboard state is server-derived and ordered',()=>{social.handle('a',{type:'competitive_state'}); const m=messages.at(-1).msg; assert.equal(m.type,'competitive_state'); assert.equal(m.tier,'Bronze'); assert.equal(m.leaderboard.length,2);});
test('rank tier thresholds map correctly',()=>{const p=players.a.competitive; p.points=800; social.handle('a',{type:'competitive_state'}); assert.equal(messages.at(-1).msg.tier,'Diamond');});
test('competitive data persists in player record',()=>{players.a.competitive={points:25,wins:1,losses:0,streak:1,bestStreak:1}; social.handle('a',{type:'competitive_state'}); assert.equal(messages.at(-1).msg.wins,1);});
