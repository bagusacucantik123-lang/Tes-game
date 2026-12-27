from pathlib import Path
import shutil, re
root=Path('/mnt/data/Warnet-Gacha-Monster-3D-FINAL')
src=root/'Warnet-Gacha-Monster-3D-Checkpoint-23-3D-World-Polish.html'
backup=root/'CHECKPOINT-23-BACKUP-before-24.html'
shutil.copy2(src, backup)
s=src.read_text()
old="""        model.userData.duelMonsterId = member.monsterId || 'm1';
        model.userData.duelBaseScale = model.scale.clone();
        model.traverse(node => {
          if (!node.isMesh || !node.material) return;
          node.material = node.material.clone();
          node.userData.duelBaseColor = node.material.color ? node.material.color.clone() : null;
          node.userData.duelBaseRotation = node.rotation.clone();
          node.userData.duelMotionPart = /head|neck|wing|tail|ear|horn|jaw/i.test(node.name||'') ? (node.name||'').toLowerCase() : '';
          if (node.material.emissive) {
            node.userData.duelBaseEmissive = node.material.emissive.clone();
            node.userData.duelBaseEmissiveIntensity = node.material.emissiveIntensity || 0;
          }
        });
"""
new="""        model.userData.duelMonsterId = member.monsterId || 'm1';
        model.userData.duelBaseScale = model.scale.clone();
        // CHECKPOINT 24: species identity is expressed through the existing
        // monster element/rarity data. This is a material treatment, not a claim
        // that a unique authored GLB exists for every catalog entry.
        const monsterProfile = MONSTERS.find(entry => entry.id === model.userData.duelMonsterId) || MONSTERS[0];
        const elementPalette = {
          Earth:0xb58a62, Nature:0x58c77a, Volt:0xf4d34f, Water:0x48b9e8,
          Fire:0xf07845, Wind:0x9be7d2, Crystal:0x70dce8, Shadow:0x9572c8,
          Steel:0x9aa9bb, Light:0xffe69a, Cosmic:0x9b8cf5, Frost:0xb9e8ff,
          Ice:0xb9e8ff, Neutral:0xb9c5d4
        };
        const elementTint = new THREE.Color(elementPalette[monsterProfile.elem] || elementPalette.Neutral);
        const rarityBoost = { Common:0.025, Rare:0.045, Epic:0.075, Legendary:0.11, Mythic:0.14 }[monsterProfile.rarity] || 0.025;
        model.userData.duelElement = monsterProfile.elem || 'Neutral';
        model.userData.duelRarity = monsterProfile.rarity || 'Common';
        model.userData.duelMotionNodes = [];
        model.userData.duelColorMaterials = [];
        model.traverse(node => {
          if (!node.isMesh || !node.material) return;
          node.material = Array.isArray(node.material) ? node.material.map(mat => mat.clone()) : node.material.clone();
          node.userData.duelBaseRotation = node.rotation.clone();
          node.userData.duelMotionPart = /head|neck|wing|tail|ear|horn|jaw|fin|claw/i.test(node.name||'') ? (node.name||'').toLowerCase() : '';
          if (node.userData.duelMotionPart) model.userData.duelMotionNodes.push(node);
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach(mat => {
            if (mat.color) {
              const baseColor = mat.color.clone();
              const partAccent = /eye|horn|claw|fin|wing/i.test(node.name||'') ? 0.20 : rarityBoost;
              mat.color.copy(baseColor).lerp(elementTint, partAccent);
              model.userData.duelColorMaterials.push({ material:mat, baseColor:mat.color.clone() });
            }
            if (mat.emissive) {
              const baseEmissive = mat.emissive.clone();
              const baseIntensity = mat.emissiveIntensity || 0;
              const accentPart = /eye|horn|claw|fin|wing/i.test(node.name||'');
              if (accentPart) {
                mat.emissive.copy(baseEmissive).lerp(elementTint, 0.32);
                mat.emissiveIntensity = Math.max(baseIntensity, 0.12 + rarityBoost);
              }
            }
          });
        });
"""
if old not in s: raise SystemExit('target block not found')
s=s.replace(old,new,1)
old2="""        // Artikulasi opsional untuk GLB yang memiliki node bernama; model tanpa rig tetap hidup lewat procedural body motion.
        model.traverse(node=>{
          if(!node.isMesh || !node.userData.duelMotionPart || !node.userData.duelBaseRotation) return;
          const part=node.userData.duelMotionPart, base=node.userData.duelBaseRotation;
          const amp=part.includes('wing')?0.13:part.includes('tail')?0.10:part.includes('ear')?0.07:0.045;
          const wave=Math.sin(phase*(part.includes('wing')?1.8:0.8)+(part.includes('tail')?0.9:0));
          node.rotation.x=base.x+(part.includes('wing')?Math.sin(phase*1.8)*amp:0);
          node.rotation.y=base.y+(part.includes('tail')||part.includes('head')||part.includes('neck')?wave*amp:0);
          node.rotation.z=base.z+(part.includes('ear')||part.includes('jaw')?wave*amp:0);
        });
        const flash=stateName===DUEL_ANIM.HIT ? Math.max(0,1-(ud.duelAnimTime/(duration||0.48))) : 0;
        if(flash>0) model.traverse(node=>{ if(node.isMesh && node.material && node.userData.duelBaseColor && node.material.color) node.material.color.copy(node.userData.duelBaseColor).lerp(new THREE.Color(0xffffff),flash*0.72); });
        else model.traverse(node=>{ if(node.isMesh && node.material && node.userData.duelBaseColor && node.material.color) node.material.color.copy(node.userData.duelBaseColor); });
"""
new2="""        // Cached articulated parts/materials avoid a full scene-graph traversal
        // on every frame; models without named rig parts retain body motion.
        (ud.duelMotionNodes || []).forEach(node=>{
          const part=node.userData.duelMotionPart, base=node.userData.duelBaseRotation;
          const amp=part.includes('wing')?0.13:part.includes('tail')?0.10:part.includes('ear')?0.07:part.includes('fin')?0.085:part.includes('claw')?0.035:0.045;
          const wave=Math.sin(phase*(part.includes('wing')?1.8:0.8)+(part.includes('tail')?0.9:part.includes('fin')?1.2:0));
          node.rotation.x=base.x+(part.includes('wing')||part.includes('fin')?Math.sin(phase*1.8)*amp:0);
          node.rotation.y=base.y+(part.includes('tail')||part.includes('head')||part.includes('neck')?wave*amp:0);
          node.rotation.z=base.z+(part.includes('ear')||part.includes('jaw')||part.includes('claw')?wave*amp:0);
        });
        const flash=stateName===DUEL_ANIM.HIT ? Math.max(0,1-(ud.duelAnimTime/(duration||0.48))) : 0;
        (ud.duelColorMaterials || []).forEach(entry=>{
          if(!entry.material.color) return;
          if(flash>0) entry.material.color.copy(entry.baseColor).lerp(new THREE.Color(0xffffff),flash*0.72);
          else entry.material.color.copy(entry.baseColor);
        });
"""
if old2 not in s: raise SystemExit('animation block not found')
s=s.replace(old2,new2,1)
# update comment in code
s=s.replace('// CHECKPOINT 21 — animation state machine, procedural monster motion and arena life.','// CHECKPOINT 21–24 — procedural monster state machine, element identity and cached articulation.')
# add metadata comment in HTML title marker if available
s=s.replace('<title>WARNET GACHA MONSTER 3D</title>','<title>WARNET GACHA MONSTER 3D — Checkpoint 24</title>',1)
cp=root/'Warnet-Gacha-Monster-3D-Checkpoint-24-Monster-Model-Evolution.html'
cp.write_text(s)
(root/'index.html').write_text(s)
src.write_text(s)
print('updated', cp, 'bytes', len(s))
