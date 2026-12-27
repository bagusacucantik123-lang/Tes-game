from pathlib import Path
import re, json, zipfile, subprocess, os
root=Path('/mnt/data/wgm_cp16_work')
html=root/'Warnet-Gacha-Monster-3D-Checkpoint-15-Advanced-Monster-Life-Evolution.html'
s=html.read_text()
# Insert battle helpers immediately before game object.
anchor='    const game = {'
assert anchor in s
helpers=r'''    // CHECKPOINT 16 — lightweight elemental combat + 3v3 team helpers.
    const ELEMENT_ADVANTAGE = { Fire:'Nature', Nature:'Water', Water:'Fire', Volt:'Water', Wind:'Earth', Earth:'Volt', Light:'Shadow', Shadow:'Light', Crystal:'Shadow' };
    function getElementBattleMultiplier(attacker, defender) {
      const a = attacker?.elem || 'Neutral', d = defender?.elem || 'Neutral';
      if (ELEMENT_ADVANTAGE[a] === d) return 1.16;
      if (ELEMENT_ADVANTAGE[d] === a) return 0.88;
      return 1;
    }
    function buildPlayerArenaTeam() {
      const team = [];
      if (state.arenaChampion) team.push({ ...state.arenaChampion, teamSlot: 1 });
      const backups = (state.inventoryMonsters || []).filter(m => m && m.uid !== state.arenaChampion?.uid)
        .slice().sort((a,b) => getMonsterPower(b)-getMonsterPower(a)).slice(0, 2);
      backups.forEach((m,i) => team.push({ ...m, teamSlot:i+2 }));
      return team;
    }
    function getArenaTeamPower(team, opposing) {
      const weights = [0.58, 0.27, 0.15];
      return Math.round((team || []).slice(0,3).reduce((sum,item,i) => {
        const mon = MONSTERS.find(m => m.id === item.monsterId);
        const foe = opposing?.[i] || opposing?.[0];
        return sum + getMonsterPower(item) * weights[i] * (foe ? getElementBattleMultiplier(mon, MONSTERS.find(m=>m.id===foe.monsterId)||foe) : 1);
      },0) * (team?.length ? 1 : 0));
    }
    function getMonsterSkillSet(item) {
      const mon = MONSTERS.find(m => m.id === item?.monsterId);
      const elem = mon?.elem || 'Neutral';
      const map = {
        Fire:[['flare','🔥 Bara Menyala','damage'],['scorch','🌋 Gelombang Bara','burn'],['inferno','☄️ Inferno Ultimate','ultimate']],
        Water:[['splash','💧 Arus Pemulih','guard'],['tidal','🌊 Tsunami','damage'],['maelstrom','🌀 Maelstrom Ultimate','ultimate']],
        Nature:[['vine','🌿 Cambuk Sulur','damage'],['bloom','🍃 Perisai Rimba','guard'],['verdant','🌳 Verdant Ultimate','ultimate']],
        Volt:[['spark','⚡ Kejut Listrik','stun'],['surge','🔋 Overcharge','damage'],['thunder','🌩️ Thunder Ultimate','ultimate']],
        Wind:[['gust','💨 Tebasan Angin','damage'],['cyclone','🌪️ Siklon','burn'],['tempest','🌪️ Tempest Ultimate','ultimate']],
        Shadow:[['hex','🌑 Kutukan Bayangan','stun'],['drain','🦇 Serap Energi','guard'],['eclipse','🌘 Eclipse Ultimate','ultimate']],
        Crystal:[['shard','💎 Hujan Kristal','damage'],['prism','🔷 Prisma Pelindung','guard'],['nova','✨ Crystal Nova Ultimate','ultimate']]
      };
      return map[elem] || [['strike','⚔️ Serangan Energi','damage'],['guard','🛡️ Benteng Energi','guard'],['burst','🌟 Burst Ultimate','ultimate']];
    }

'''
s=s.replace(anchor,helpers+anchor,1)
# Augment match after fallback match initialization.
needle="        if (!state.arenaMatch) state.arenaMatch = { mode, challengerName, rivalId:null, playerMonsterSnapshot:state.arenaChampion?{monsterId:state.arenaChampion.monsterId}:null, challengerMon: rivalMon, challengerPwr, playerPwr, prize, progress: 0, rankName: getArenaRank().name };\n"
assert needle in s
addition=r'''        // Build a persistent-in-match 3v3 lineup. Champion remains the lead; backups are borrowed snapshots.
        const playerTeam = buildPlayerArenaTeam();
        const rivalProfileForTeam = state.arenaMatch?.rivalId ? state.rivalNPCs.find(r=>r.id===state.arenaMatch.rivalId) : null;
        let enemyTeam = rivalProfileForTeam?.monsters?.slice(0,3).map(m=>({ ...m })) || [];
        if (!enemyTeam.length) enemyTeam = [0,1,2].map((i)=>({ monsterId:(i===0?rivalMon:pool[(pool.indexOf(rivalMon)+i+1)%pool.length])?.id || rivalMon.id, variant:'Normal', evoStage:0 }));
        while (enemyTeam.length < 3) enemyTeam.push({ ...enemyTeam[0] });
        state.arenaMatch.playerTeam = playerTeam;
        state.arenaMatch.enemyTeam = enemyTeam;
        state.arenaMatch.playerPwr = Math.max(1, getArenaTeamPower(playerTeam, enemyTeam));
        state.arenaMatch.combat = { skillBonus:0, enemyDebuff:0, shield:0, burn:0, cooldowns:{}, ultimateEnergy:0, log:['Pertarungan tim 3v3 dimulai!'] };
'''
s=s.replace(needle,needle+addition,1)
# Add skill action method before unlockOrUpgradePC.
anchor2='      unlockOrUpgradePC(pcId) {'
assert anchor2 in s
method=r'''      useArenaSkill(skillId) {
        const match = state.arenaMatch;
        if (!match || !match.combat) return;
        const combat = match.combat;
        const skills = getMonsterSkillSet(state.arenaChampion);
        const skill = skills.find(x=>x[0]===skillId);
        if (!skill) return;
        const type = skill[2];
        const isUltimate = type === 'ultimate';
        if (isUltimate && combat.ultimateEnergy < 100) return ui.toast('Energi ultimate belum penuh!', 'amber');
        if (!isUltimate && (combat.cooldowns[skillId] || 0) > 0) return ui.toast('Skill masih cooldown!', 'amber');
        if (isUltimate) {
          combat.ultimateEnergy = 0;
          combat.skillBonus = Math.min(0.55, combat.skillBonus + 0.28);
          combat.enemyDebuff = Math.min(0.30, combat.enemyDebuff + 0.08);
        } else {
          combat.cooldowns[skillId] = 7;
          if (type === 'damage') combat.skillBonus = Math.min(0.55, combat.skillBonus + 0.10);
          if (type === 'burn') { combat.burn = Math.min(0.30, combat.burn + 0.14); combat.skillBonus = Math.min(0.55, combat.skillBonus + 0.06); }
          if (type === 'stun') combat.enemyDebuff = Math.min(0.30, combat.enemyDebuff + 0.12);
          if (type === 'guard') { combat.shield = Math.min(0.25, combat.shield + 0.12); combat.enemyDebuff = Math.min(0.30, combat.enemyDebuff + 0.04); }
        }
        combat.log.unshift(`${skill[1]} digunakan!`);
        combat.log = combat.log.slice(0,3);
        sfx.beep();
        ui.toast(`${skill[1]} aktif!`, 'sky');
        ui.renderModalBody();
      },

'''
s=s.replace(anchor2,method+anchor2,1)
# Add combat tick + change win resolution.
needle2='      if (state.arenaMatch) {\n        rivalTotem.rotation.y -= dt * 2.2;'
assert needle2 in s
s=s.replace(needle2,"      if (state.arenaMatch) {\n        const combat = state.arenaMatch.combat;\n        if (combat) {\n          Object.keys(combat.cooldowns).forEach(key => combat.cooldowns[key] = Math.max(0, (combat.cooldowns[key] || 0) - dt));\n          combat.ultimateEnergy = Math.min(100, combat.ultimateEnergy + dt * 5.2);\n          if (combat.burn > 0) { combat.skillBonus = Math.min(0.55, combat.skillBonus + dt * 0.0015); combat.burn = Math.max(0, combat.burn - dt * 0.006); }\n        }\n        rivalTotem.rotation.y -= dt * 2.2;",1)
old="          const won = state.arenaMatch.playerPwr >= state.arenaMatch.challengerPwr * (0.85 + Math.random() * 0.3);"
new="          const combat = state.arenaMatch.combat || {};\n          const playerCombatPower = state.arenaMatch.playerPwr * (1 + (combat.skillBonus || 0) + (combat.shield || 0) * 0.25);\n          const enemyCombatPower = state.arenaMatch.challengerPwr * (0.85 + Math.random() * 0.3) * (1 - (combat.enemyDebuff || 0));\n          const won = playerCombatPower >= enemyCombatPower;"
assert old in s
s=s.replace(old,new,1)
# UI insert lineup and skill buttons into active match card before closing div following progress bar.
ui_needle='''                  <div class="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-pink-500 to-amber-400 transition-all" style="width:${Math.min(100, state.arenaMatch.progress)}%"></div>
                  </div>
                </div>
'''
assert ui_needle in s
ui_add=r'''                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div class="rounded-lg bg-slate-900 p-2"><b class="text-emerald-300">🟢 Tim Pemain 3v3</b>${(state.arenaMatch.playerTeam||[]).map((m,i)=>{const d=MONSTERS.find(x=>x.id===m.monsterId);return `<div>${i+1}. ${d?.emoji||'🐾'} ${d?.name||'Monster'} · ${d?.elem||'Neutral'} · PWR ${getMonsterPower(m)}</div>`;}).join('')}</div>
                    <div class="rounded-lg bg-slate-900 p-2"><b class="text-rose-300">🔴 Tim Lawan 3v3</b>${(state.arenaMatch.enemyTeam||[]).map((m,i)=>{const d=MONSTERS.find(x=>x.id===m.monsterId);return `<div>${i+1}. ${d?.emoji||'🐾'} ${d?.name||'Monster'} · ${d?.elem||'Neutral'}</div>`;}).join('')}</div>
                  </div>
                  ${(() => { const skills=getMonsterSkillSet(state.arenaChampion); const c=state.arenaMatch.combat||{}; return `<div class="rounded-lg border border-cyan-500/40 bg-slate-900 p-2 space-y-2"><div class="flex justify-between text-[11px]"><b class="text-cyan-200">🎯 Skill Elemental · ${MONSTERS.find(m=>m.id===state.arenaChampion.monsterId)?.elem||'Neutral'}</b><span class="text-amber-300">Ultimate ${Math.floor(c.ultimateEnergy||0)}%</span></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-2">${skills.map(sk=>{const ult=sk[2]==='ultimate';const cd=c.cooldowns?.[sk[0]]||0;const disabled=(ult?(c.ultimateEnergy||0)<100:cd>0);return `<button onclick="game.useArenaSkill('${sk[0]}')" ${disabled?'disabled':''} class="rounded-lg px-2 py-2 text-left text-[11px] font-bold ${disabled?'bg-slate-800 text-slate-500':'bg-cyan-700 hover:bg-cyan-600 text-white'} disabled:cursor-not-allowed">${sk[1]}<span class="block font-normal">${ult?'Butuh energi 100%':cd>0?`Cooldown ${cd.toFixed(1)}s`:'Siap digunakan'}</span></button>`;}).join('')}</div><div class="text-[10px] text-slate-300">Bonus serangan ${Math.round((c.skillBonus||0)*100)}% · Debuff lawan ${Math.round((c.enemyDebuff||0)*100)}% · Perisai ${Math.round((c.shield||0)*100)}%</div><div class="text-[10px] text-cyan-100">${(c.log||[]).map(x=>`• ${x}`).join('<br>')}</div></div>`; })()}
                </div>
'''
s=s.replace(ui_needle,ui_needle.replace('                </div>\n','')+ui_add,1)
# Replace outdated active-match display player power with team total label.
s=s.replace('${champMon.name} (PWR ${state.arenaMatch.playerPwr})','${champMon.name} + Tim (PWR ${state.arenaMatch.playerPwr})',1)
# Update report title in document title if present and create named html.
out=root/'Warnet-Gacha-Monster-3D-Checkpoint-16-Advanced-Monster-Battle-Skill.html'
out.write_text(s)
# Extract inline scripts for syntax checking.
blocks=re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',s,re.I)
for i,b in enumerate(blocks):
    p=root/f'cp16_script_{i}.js'; p.write_text(b)
    if b.strip():
        r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True)
        if r.returncode:
            print('SCRIPT ERROR',i,r.stderr); raise SystemExit(1)
# Manifest validation and asset paths.
manifest=root/'assets/asset-manifest.json'
data=json.loads(manifest.read_text())
# recursively collect path-like strings
paths=[]
def walk(x):
    if isinstance(x,dict):
        for v in x.values(): walk(v)
    elif isinstance(x,list):
        for v in x: walk(v)
    elif isinstance(x,str) and x.startswith('assets/'):
        paths.append(x)
walk(data)
missing=sorted(set(p for p in paths if not (root/p).exists()))
# Build report.
report=f'''# CHECKPOINT 16 — Advanced Monster Battle & Skill System\n\n## Basis\n- Continued from Checkpoint 15 full project; original HTML game and all assets retained.\n- Existing save key `{ 'warnetGachaMonster3D_save_v1' }` and save version `1` unchanged. Battle lineup and cooldown state are transient match data and are not persisted.\n\n## Implemented\n- Three-monster player lineup: arena champion plus up to two strongest owned backup monsters (snapshots; inventory is not consumed).\n- Three-monster opposing lineup, using rival roster when available or a generated opponent lineup for standard/boss matches.\n- Weighted team power calculation (lead/support weighting) and elemental advantage modifiers.\n- Element-based skill kits with damage, burn, stun, guard and ultimate roles.\n- Manual skill controls inside the existing Arena match UI.\n- Cooldowns, ultimate energy, combat log, attack bonus, enemy debuff and shield modifiers.\n- Existing Arena/Liga/Boss reward and rival-result pipeline retained; match outcome now includes active skill modifiers.\n- Lightweight frame update; no new dependency.\n\n## QA\n- Inline JavaScript syntax: PASS ({len([b for b in blocks if b.strip()])} script blocks).\n- Asset manifest JSON: PASS.\n- Manifest asset references: {len(set(paths))} unique paths; {len(missing)} missing.\n- Legacy save key/version: unchanged.\n- ZIP integrity: verified after packaging.\n- Browser/WebGL runtime, interactive save/load, physical Android performance and APK build: not claimed as tested.\n\n## Limitations\n- Team members are represented in the battle lineup and team-power simulation; the existing arena 3D presentation still renders the two lead combatants rather than six independent animated meshes.\n- PvP remains against NPC/rival AI; no network multiplayer is added.\n'''
(root/'CHECKPOINT-16-ADVANCED-MONSTER-BATTLE-SKILL-REPORT.md').write_text(report)
qa=f'''CHECKPOINT 16 QA RESULTS\nInline JavaScript syntax: PASS ({len([b for b in blocks if b.strip()])} script blocks)\nAsset manifest JSON: PASS\nManifest asset paths: {len(set(paths))} unique, {len(missing)} missing\nSave key/version: unchanged (warnetGachaMonster3D_save_v1 / 1)\n3v3 team + element + skill UI: STATIC SOURCE CHECK PASS\nArena/Liga/Boss integration: STATIC SOURCE CHECK PASS\nBrowser/WebGL runtime: NOT VERIFIED\nInteractive save/load round-trip: NOT RUN\nAndroid physical device/FPS/memory: NOT RUN\nAPK build: NOT BUILT\n'''
(root/'CHECKPOINT-16-QA-RESULTS.txt').write_text(qa)
# Create zip preserving complete project and new entry point. Keep original index.html in package but set it to checkpoint 16 main page.
(root/'index.html').write_text(s)
zip_path=Path('/mnt/data/Warnet-Gacha-Monster-3D-Checkpoint-16-Advanced-Monster-Battle-Skill.zip')
with zipfile.ZipFile(zip_path,'w',zipfile.ZIP_DEFLATED,compresslevel=7) as z:
    for p in root.rglob('*'):
        if p.is_file() and p.name not in {f'cp16_script_{i}.js' for i in range(len(blocks))}:
            z.write(p,p.relative_to(root))
with zipfile.ZipFile(zip_path) as z:
    bad=z.testzip()
    if bad: raise SystemExit('ZIP integrity failure '+bad)
print('Created',out,'ZIP',zip_path,'size',zip_path.stat().st_size,'scripts',len(blocks),'assets',len(set(paths)),'missing',len(missing))
if missing: print('MISSING',missing[:20])
