import {CONFIG} from './config.js?v=07';
import {DECKS} from './upgrades.js?v=07';
const zero={x:0,y:0},dist=(a,b=zero)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(n,max)=>Math.min(max,Math.max(0,n));
const dist2=(a,b=zero)=>(a.x-b.x)**2+(a.y-b.y)**2;
const caps={crit:100,armor:75,regen:25,leech:5,slow:70,orbitCount:11,pulseCount:11,laserCount:11,chainCount:16,laserRepeat:100,teamwork:100,stunChance:100,fieldRepeat:100,supercrit:100,followup:6,singularity:8};
const lasers=['laser','satellite','photon'],orbs=['drone','satellite','blade','missileSat','tesla','support'],shots=['pulse','drone','missile','missileSat','void'],blastWeapons=['missile','missileSat'],areaWeapons=['shock','plasma','gravity','photon','reactor','missile','missileSat','blade','void'],gravWeapons=['void','gravity'];
export class Game {
 constructor(random=Math.random,config=CONFIG){this.rng=random;this.c=config;this.reset()}
 reset(){Object.assign(this,{state:'ready',mode:this.mode||'fixed',difficulty:this.difficulty||'normal',player:{x:0,y:0},input:{x:0,y:0},endingTime:0,stage:1,level:1,xp:0,kills:0,stageKills:0,elapsed:0,stageTime:0,spawnTimer:0,bossSpawned:false,enemyId:0,enemies:[],effects:[],projectiles:[],pending:[],deaths:[],fields:[],choices:[],stats:{...this.c.player},bonus:{},acquired:[],points:0,rerolls:0,weaponRerolls:0,weaponPicksRemaining:0,pickedWeapons:[],chests:0,chestOwnedOnly:false,chestHistory:[],lastChest:null,chestNoticeAt:-99,choiceVersion:0,hp:this.c.player.maxHP,shield:0,totalDamage:0,weapons:[{id:'pulse',level:1,timer:0}],reviveUsed:false,shieldBurstAt:-99,damageSamples:[],stones:[],secretVictory:false,lastUltimate:null,ultimateAt:-99,ultimateCycle:-1,activated:[],lastActivation:null,activationAt:-99})}
 selectStarter(id){if(this.state!=='ready'||!this.c.weapons.some(d=>d.id===id&&d.damage))return false;this.weapons=[{id,level:1,timer:0}];this.choiceVersion++;return true}
 randomStarter(){const pool=this.c.weapons.filter(d=>d.damage&&d.id!==this.weapons[0].id);return this.selectStarter(pool[Math.floor(this.rng()*pool.length)].id)}
 get difficultyDef(){return this.c.difficulties.find(d=>d.id===this.difficulty)||this.c.difficulties[0]}
 selectDifficulty(id){if(this.state!=='ready'||!this.c.difficulties.some(d=>d.id===id))return false;this.difficulty=id;this.choiceVersion++;return true}
 selectMode(id){if(this.state!=='ready'||!['fixed','move'].includes(id))return false;this.mode=id;this.choiceVersion++;return true}
 setInput(x=0,y=0){if(!Number.isFinite(x)||!Number.isFinite(y)){x=0;y=0}const len=Math.max(1,Math.hypot(x,y));this.input={x:x/len,y:y/len}}
 movePlayer(dt){if(this.mode!=='move')return;const bound=this.c.arena.size/2-this.c.movement.margin,v=this.c.movement.speed*dt;this.player.x=Math.max(-bound,Math.min(bound,this.player.x+this.input.x*v));this.player.y=Math.max(-bound,Math.min(bound,this.player.y+this.input.y*v))}
 start(){if(this.state==='ready'){this.setInput();this.state='playing'}}

 pause(){this.setInput();if(this.state==='playing')this.state='paused';else if(this.state==='paused')this.state='playing'}
 b(id){return this.bonus[id]||0}
 m(id){return 1+this.b(id)/100}
 has(ids){return this.weapons.some(w=>ids.includes(w.id))}
 def(w){return this.c.weapons.find(d=>d.id===w.id)}
 get xpNeeded(){return Math.min(this.c.xp.maxRequirement,Math.ceil(this.c.xp.base*this.c.xp.growth**(this.level-1)))}
 get remaining(){return Math.max(0,this.c.stage.seconds-this.stageTime)}
 get types(){const r={'直接攻撃':0,'衛星':0,'フィールド':0};for(const w of this.weapons)r[this.def(w).type]++;return r}
 groupCount(type){let n=0;for(const w of this.weapons)if(this.def(w).type===type)n++;return n}
 get elementCount(){return new Set(this.weapons.map(w=>this.def(w).element)).size}
 get mixed(){return Object.values(this.types).every(n=>n>=1)}
 get balanced(){return Object.values(this.types).every(n=>n===2)}
 get ultimate(){const row=this.c.synergy.find(x=>this.groupCount(x.type)===6);return row?.name||(this.balanced&&this.elementCount===6?'OMNI SYSTEM':null)}
 get overdriveActive(){return this.ultimate==='OVERDRIVE'&&this.stageTime>=5&&this.stageTime%5<3}
 stone(id){return this.stones.includes(id)}
 get effectiveRange(){return this.stats.range}
 get critRate(){return Math.min(100,this.b('crit')+(this.groupCount('直接攻撃')>=5?25:0))}
 get critDamage(){return 150+this.b('critDamage')+(this.groupCount('直接攻撃')>=5?100:0)}
 get xpMult(){return this.m('xp')}
 get leech(){return this.b('leech')}
 stoneDef(id){return this.c.stones.find(x=>x.id===id)}
 rollStone(chest=false,exclude=[]){const pool=this.c.stones.filter(d=>!this.stone(d.id)&&!exclude.includes(d.id));if(!pool.length)return null;const h=this.c.hidden,p=chest?(this.stones.length?h.nextChest:h.firstChest):(this.stones.length?h.nextWeapon:h.firstWeapon);if(this.rng()>=p)return null;return {...pool[Math.floor(this.rng()*pool.length)],stone:true,icon:'◆',type:'その他',tags:[]}}
 acquireStone(id){if(!this.stoneDef(id)||this.stone(id))return false;this.stones.push(id);if(this.stones.length===this.c.stones.length){this.state='infinityReady';this.choices=[];this.setInput()}return true}
 activateInfinity(){if(this.state!=='infinityReady'||this.stones.length!==this.c.stones.length)return false;this.endingTime=0;this.state='infinity';this.setInput();return true}
 finishInfinity(){this.secretVictory=true;this.kills+=this.enemies.filter(e=>e.hp>0).length;this.enemies=[];this.projectiles=[];this.pending=[];this.fields=[];this.effects=[];this.state='victory';this.choices=[]}
 checkActivation(){const u=this.ultimate;if(u&&!this.activated.includes(u)){this.activated.push(u);this.lastActivation=u;this.activationAt=this.elapsed}}
 get ultimateCharge(){return this.ultimate?this.stageTime%5/5:0}
 triggerUltimate(){const u=this.ultimate,cycle=Math.floor(this.stageTime/5);if(!u||cycle<1||cycle===this.ultimateCycle)return;this.ultimateCycle=cycle;this.lastUltimate=u;this.ultimateAt=this.elapsed;
  const power=this.effectivePower;
  if(u==='ARMADA'||u==='OMNI SYSTEM'){for(const w of this.weapons)if(this.def(w).damage)this.fire(w,true)}
  if(u==='ARMADA'||u==='DOMINION'||u==='OMNI SYSTEM'){const color=u==='ARMADA'?'#bda0ff':u==='DOMINION'?'#61e5cb':'#ffd36d';if(u==='DOMINION')this.gravity(this.player,260,1.5,color);this.area(this.player,520,35*power*(u==='DOMINION'?3:1),color,{crit:false});}
  if(u==='OVERDRIVE')for(let i=0;i<12;i++){const a=i*Math.PI/6;this.line(this.player,{x:this.player.x+Math.cos(a),y:this.player.y+Math.sin(a)},520,24*power,'#78caff',12,null)}
  this.effect({kind:'ultimate',x:this.player.x,y:this.player.y,r:475,life:1.1,maxLife:1.1,color:u==='ARMADA'?'#bda0ff':u==='DOMINION'?'#61e5cb':u==='OMNI SYSTEM'?'#ffd36d':'#78caff'})
 }
 get deckCounts(){const r=Object.fromEntries(DECKS.map(d=>[d,0]));for(const w of this.weapons)for(const tag of this.def(w).tags)if(tag in r)r[tag]++;for(const a of this.acquired){const u=this.c.upgrades.find(u=>u.id===a.id);for(const tag of u?.tags||[])if(tag in r)r[tag]++}return r}
 get satellites(){return this.weapons.filter(w=>this.def(w).type==='衛星').reduce((n,w)=>n+this.count(w),0)}
 get supportCount(){const w=this.weapons.find(w=>w.id==='support');return w?this.count(w):0}
 get lowHP(){return clamp((1-this.hp/this.stats.maxHP)/.8,1)}
 get reduction(){return clamp(this.b('armor')+this.b('lastArmor')*this.lowHP,75)}
 get shieldMax(){return this.weapons.reduce((sum,w)=>{const d=this.def(w);return sum+(d.capacity||0)*(1+.45*(w.level-1))*(w.id==='support'?this.count(w):1)},0)*this.m('shieldCapacity')*(this.groupCount('フィールド')>=2?1.3:1)}
 get shieldRegen(){return this.weapons.reduce((sum,w)=>{const d=this.def(w);return sum+(d.regen||0)*(1+.45*(w.level-1))*(w.id==='support'?this.count(w):1)},0)*this.m('shieldRegen')*(this.groupCount('フィールド')>=3?1.4:1)}
 get effectivePower(){return this.stats.power*this.m('overdrive')*(1+this.b('lastStand')/100*this.lowHP)*(1+Math.min(12,this.satellites)*this.b('fleet')/100)*(1+this.supportCount*.08)*(1+Math.floor(this.stageKills/10)*this.b('battleLearn')/100)*(1+Math.floor(this.stageTime/5)*this.b('timePower')/100)*(1+this.weapons.length*this.b('weaponResonance')/100)*(this.mixed?1.2:1)*(this.elementCount===6?1.75:1)*(this.ultimate==='OMNI SYSTEM'?2:1)}
 get effectiveRate(){return this.stats.rate*(this.stageTime<=5?this.m('overclock'):1)*(1+this.b('berserk')/100*this.lowHP)*(this.balanced?1.4:1)*(this.ultimate==='OMNI SYSTEM'?2:1)}
 get dps(){return this.damageSamples.reduce((n,s)=>n+s.damage,0)/Math.max(.25,Math.min(2,this.elapsed))}
 shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 eligible(u){if(u.targets&&!this.has(u.targets))return false;
  if(u.id==='speed'&&this.stats.rate>=this.c.limits.rate||u.id==='range'&&this.stats.range>=this.c.limits.range)return false;
  if(caps[u.id]!==undefined&&this.b(u.id)>=caps[u.id])return false;
  if(u.id==='emergency'&&this.acquired.some(a=>a.id===u.id))return false;
  if(['blastPower','blastRange','induction'].includes(u.id)&&!this.has(blastWeapons)&&!this.b('deathBlast'))return false;
  if(u.id==='induction'&&!this.b('deathBlast'))return false;
  if(['fieldRange','densityBonus'].includes(u.id)&&!this.has(areaWeapons)&&!this.b('deathBlast'))return false;
  if(u.id==='fieldRepeat'&&!this.has(areaWeapons))return false;
  if(['supercrit','critChain'].includes(u.id)&&!this.b('crit')&&!this.has(['rail']))return false;
  if(u.id==='gravityPower'&&!this.has(gravWeapons)&&!this.b('singularity'))return false;
  if(u.id==='overcurrent'&&!this.has(['chain','tesla'])&&!this.b('stunChance'))return false;
  if(u.id==='fleet'&&!this.has(orbs))return false;
  if(u.id==='orbitCount'&&this.weapons.filter(w=>orbs.includes(w.id)).every(w=>this.count(w)>=this.c.limits.maxCount))return false;
  if(u.id==='pulseCount'&&this.weapons.filter(w=>shots.includes(w.id)).every(w=>this.shotCount(w)>=this.c.limits.maxCount))return false;
  if(u.id==='laserCount'&&this.weapons.filter(w=>lasers.includes(w.id)).every(w=>this.laserCount(w)>=this.c.limits.maxCount))return false;
  return true}
 rollUpgrades(exclude=[]){const pool=this.c.upgrades.filter(u=>this.eligible(u)),fresh=pool.filter(u=>!exclude.includes(u.id)),out=[],dc=this.deckCounts;
  const pick=(list,slot)=>{let a=list.filter(u=>!out.some(x=>x.id===u.id));if(!a.length)return;const u=a[Math.floor(this.rng()*a.length)];out.push({...u,slot})};
  pick(fresh.filter(u=>u.category==='共通'),'共通枠');
  const matching=fresh.filter(u=>u.category!=='共通'&&u.category!=='その他・特殊'&&u.tags.some(t=>dc[t]>0)&&!out.some(x=>x.id===u.id));
  if(matching.length){const weighted=matching.flatMap(u=>Array(Math.min(12,1+u.tags.reduce((n,t)=>n+(dc[t]||0),0))).fill(u));pick(weighted,'相性枠')}
  pick(fresh.filter(u=>u.category!=='共通'),'自由枠');
  for(const u of [...this.shuffle(fresh),...this.shuffle(pool.filter(u=>exclude.includes(u.id)))]){if(out.length>=3)break;if(!out.some(x=>x.id===u.id))out.push({...u,slot:'自由枠'})}return out}
 reroll(){if(this.state==='upgrade'&&this.rerolls>0){this.rerolls--;this.choices=this.rollUpgrades(this.choices.map(u=>u.id))}
  else if(this.state==='weapon'&&this.weaponRerolls>0){this.weaponRerolls--;this.choices=this.rollWeapons(this.choices.map(u=>u.id))}else return false;this.choiceVersion++;return true}
 weaponEligible(d){if(d.stone)return !this.stone(d.id);const w=this.weapons.find(w=>w.id===d.id);return w?w.level<this.c.limits.weaponLevel:this.weapons.length<this.c.limits.slots}
 rollWeapons(exclude=[]){const eligible=this.c.weapons.filter(d=>this.weaponEligible(d)&&!this.pickedWeapons.includes(d.id));const out=[...this.shuffle(eligible.filter(d=>!exclude.includes(d.id))),...this.shuffle(eligible.filter(d=>exclude.includes(d.id)))].slice(0,this.c.weaponChoices).map(d=>this.weaponCard(d));const dominant=Object.entries(this.types).sort((a,b)=>b[1]-a[1])[0];if(this.weapons.length<this.c.limits.slots&&dominant[1]>=1){const inType=eligible.filter(d=>d.type===dominant[0]&&!this.weapons.some(w=>w.id===d.id)&&!exclude.includes(d.id));if(inType.length&&!out.some(d=>inType.some(x=>x.id===d.id))){const card=this.weaponCard(inType[Math.floor(this.rng()*inType.length)]);if(out.length>=this.c.weaponChoices)out.pop();out.push(card)}}const stone=this.rollStone(false,[...exclude,...this.pickedWeapons]);if(stone){if(out.length>=this.c.weaponChoices)out.splice(0,1);out.push(stone)}return out}
 weaponCard(d){const w=this.weapons.find(w=>w.id===d.id);return {...d,name:d.name+(w?' Lv.'+(w.level+1):' NEW'),desc:w?'兵器Lv上昇・'+d.desc:d.desc}}
 openChests(){if(!this.chests)return;const c=this.c.chest;let results=[];for(let i=0;i<this.chests;i++){const lucky=this.rng()<c.luckyChance,n=lucky?c.luckyCount:c.normalCount,items=[];for(let j=0;j<n;j++){const stone=this.rollStone(true);if(stone){this.acquireStone(stone.id);items.push({id:stone.id,stone:true});if(this.state==='infinityReady')break;continue}let pool=this.c.weapons.filter(d=>this.weaponEligible(d));if(this.chestOwnedOnly){const owned=pool.filter(d=>this.weapons.some(w=>w.id===d.id));if(owned.length)pool=owned;else if(pool.length)continue}if(!pool.length)break;const d=pool[Math.floor(this.rng()*pool.length)];this.addWeapon(d.id);items.push({id:d.id,level:this.weapons.find(w=>w.id===d.id).level})}results.push({stage:this.stage,lucky,items});}this.chestHistory.push(...results);this.lastChest=results.at(-1);this.chests=0;this.chestNoticeAt=this.elapsed}
 finishReward(){this.openChests();if(this.state!=='infinityReady')this.nextStage()}
  gainLevel(){if(this.xp<this.xpNeeded)return false;this.xp-=this.xpNeeded;this.level++;this.rerolls=this.c.rerolls;this.choices=this.rollUpgrades();this.choiceVersion++;this.state='upgrade';return true}
 stageEnd(){this.stageTime=this.c.stage.seconds;this.enemies=[];this.effects=[];this.projectiles=[];this.pending=[];this.deaths=[];this.fields=[];this.points+=this.c.stagePoints;if(this.stage>=this.c.stage.count){this.openChests();if(this.state!=='infinityReady')this.state='victory';this.choices=[];return}this.weaponRerolls=this.c.weaponRerolls;this.weaponPicksRemaining=this.c.weaponPicks;this.pickedWeapons=[];this.choices=this.rollWeapons();this.choiceVersion++;if(!this.choices.length){this.finishReward();return}this.state='weapon'}
 nextStage(){this.stage++;this.player={x:0,y:0};this.setInput();this.chestOwnedOnly=false;this.ultimateCycle=-1;this.weaponPicksRemaining=0;this.pickedWeapons=[];this.stageTime=0;this.stageKills=0;this.spawnTimer=0;this.bossSpawned=false;this.effects=[];this.hp=Math.min(this.stats.maxHP,this.hp+this.stats.maxHP*this.c.stage.healFraction);for(const w of this.weapons){w.timer=0;w.streak=0;w.focus=0;w.lastAttack=-99}this.choices=[];this.state='playing'}
 choose(id,rank=0,targetId){if(!['upgrade','weapon'].includes(this.state))return false;const u=this.choices.find(x=>x.id===id);if(!u)return false;
  if(this.state==='weapon'){if(rank!==0||!this.weaponEligible(u))return false;if(u.stone){this.acquireStone(id);if(this.state==='infinityReady')return true}else this.addWeapon(id);this.pickedWeapons.push(id);this.weaponPicksRemaining--;this.choices=this.choices.filter(d=>d.id!==id&&this.weaponEligible(d));this.choiceVersion++;if(this.weaponPicksRemaining<=0){this.finishReward();return true}if(!this.choices.length)this.choices=this.rollWeapons();if(!this.choices.length)this.finishReward();return true}
  const rarity=this.c.rarities[rank];if(!Number.isInteger(rank)||!rarity||this.points<rarity.cost||!this.eligible(u))return false;
  const target=id==='invest'?this.weapons.find(w=>w.id===targetId):null;if(id==='invest'&&!target)return false;
  const value=u.values[rank],v=value/100,oldShield=this.shieldMax;this.points-=rarity.cost;
  const prev=this.b(id);this.bonus[id]=caps[id]===undefined?prev+value:clamp(prev+value,caps[id]);
  switch(id){case 'power':this.stats.power+=v;break;case 'speed':this.stats.rate=Math.min(this.c.limits.rate,this.stats.rate+v);break;case 'range':this.stats.range=Math.min(this.c.limits.range,this.stats.range+v);break;case 'hp':{const diff=this.c.player.maxHP*v*.85**(this.acquired.filter(a=>a.id==='overdrive').length);this.stats.maxHP+=diff;this.hp+=diff;break}case 'overdrive':this.stats.maxHP*=.85;break;case 'invest':target.invest=(target.invest||0)+value;break}
  this.shield=Math.min(this.shieldMax,this.shield+Math.max(0,this.shieldMax-oldShield));
  this.acquired.push({id,rank,value,targetId});this.hp=Math.min(this.hp,this.stats.maxHP);this.choices=[];this.state='playing';if(!this.gainLevel()&&this.remaining<=1e-8)this.stageEnd();return true}
 addWeapon(id){const old=this.shieldMax,w=this.weapons.find(w=>w.id===id);if(w)w.level=Math.min(this.c.limits.weaponLevel,w.level+1);else if(this.weapons.length<this.c.limits.slots&&this.c.weapons.some(d=>d.id===id))this.weapons.push({id,level:1,timer:0});this.shield=Math.min(this.shieldMax,this.shield+Math.max(0,this.shieldMax-old));this.checkActivation()}
 spawn(forced){let d=forced?this.c.enemies.find(e=>e.id===forced):undefined;if(!d){const ds=this.c.enemies.filter(e=>e.unlock<=this.stage&&e.weight>0);let q=this.rng()*ds.reduce((a,e)=>a+e.weight,0);d=ds.find(e=>(q-=e.weight)<0)||ds.at(-1)}
  const a=this.rng()*Math.PI*2,r=(this.c.arena.size/2+d.r+12)/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),n=this.stage-1,s=this.c.stage,hp=d.hp*s.hpGrowth**n*this.difficultyDef.hp;this.enemies.push({id:++this.enemyId,kind:d.id,x:Math.cos(a)*r,y:Math.sin(a)*r,hp,maxHP:hp,speed:d.speed*s.speedGrowth**n*this.difficultyDef.speed,damage:d.damage*s.damageGrowth**n*this.difficultyDef.damage,xp:d.xp,r:d.r,color:d.color})}
 effect(e){if(this.effects.length>=this.c.limits.maxEffects)this.effects.shift();this.effects.push(e)}
 chance(p){return p>0&&this.rng()<Math.min(100,p)/100}
 visible(e){return Math.max(Math.abs(e.x),Math.abs(e.y))<=this.c.arena.size/2+e.r}
 targets(origin,range){return this.enemies.filter(e=>e.hp>0&&this.visible(e)&&dist2(e,origin)<=range*range).sort((a,b)=>dist2(a,origin)-dist2(b,origin))}
 recordDamage(actual){const bucket=Math.floor(this.elapsed*10);const last=this.damageSamples.at(-1);if(last?.bucket===bucket)last.damage+=actual;else this.damageSamples.push({bucket,damage:actual})}
 hit(enemy,damage,color,{crit=true,w=null,depth=0,proc=true}={}){if(enemy.hp<=0||!(damage>0)||!Number.isFinite(damage))return;
  if(['elite','boss'].includes(enemy.kind))damage*=this.m('giant');if(enemy.hp<=enemy.maxHP*.3)damage*=this.m('execute');
  if(enemy.stunned>0)damage*=this.m('overcurrent');if(this.b('compress')){let nearby=0;for(const e of this.enemies)if(e!==enemy&&e.hp>0&&dist2(e,enemy)<=3600&&++nearby>=10)break;damage*=1+nearby*this.b('compress')/100}
  if(w&&lasers.includes(w.id)&&this.b('focus')){w.focus=(w.focusTarget===enemy.id&&this.elapsed-(w.focusTime??-99)<=2)?Math.min(5,(w.focus||0)+1):0;w.focusTarget=enemy.id;w.focusTime=this.elapsed;damage*=1+w.focus*this.b('focus')/100}
  if(crit&&this.chance(this.critRate+(w?.id==='rail'?25:0))){damage*=this.critDamage/100;if(this.chance(this.b('supercrit')))damage*=2;damage*=this.m('critChain')}
  const actual=Math.min(enemy.hp,damage);enemy.hp-=damage;this.totalDamage+=actual;this.recordDamage(actual);this.hp=Math.min(this.stats.maxHP,this.hp+actual*this.leech/100);
  if(proc&&enemy.hp>0){if(this.b('slow')){enemy.slow=Math.max(enemy.slow||0,1);enemy.slowRate=Math.max(enemy.slowRate||0,this.b('slow'))}if((enemy.stunAt??-99)<=this.elapsed-1&&this.chance(this.b('stunChance')+(w&&['chain','tesla','shock'].includes(w.id)?10:0))){enemy.stunned=.3;enemy.stunAt=this.elapsed}}
  const killed=enemy.hp<=0;if(killed){this.kills++;this.stageKills++;this.xp+=enemy.xp*this.xpMult;const c=this.c.chest;if(this.chests<c.maxPerStage&&this.rng()<(enemy.kind==='elite'||enemy.kind==='boss'?c.eliteChance:c.normalChance)){this.chests++;this.effect({kind:'chest',x:enemy.x,y:enemy.y,life:1.5,maxLife:1.5,color:'#ffdc7b'})}if((this.b('deathBlast')&&depth<3)||(this.b('singularity')&&this.kills%20===0))this.deaths.push({x:enemy.x,y:enemy.y,maxHP:enemy.maxHP,depth,gravity:this.kills%20===0})}
  if(proc||killed)this.effect({kind:'hit',x:enemy.x,y:enemy.y,damage,life:.35,maxLife:.35,color,killed})}
 area(o,range,damage,color,{w=null,depth=0,explosion=false,crit=true}={}){range=Math.min(620,range*this.m('fieldRange')*(explosion?this.m('blastRange'):1));const ts=this.targets(o,range),scale=1+Math.min(ts.length,10)*this.b('densityBonus')/100,dominion=this.ultimate==='DOMINION'&&w&&this.def(w).type==='フィールド';for(const e of ts){let overlap=1;if(dominion){let zones=this.fields.filter(f=>dist2(e,f)<=f.r*f.r).length;for(const q of this.weapons)if(['plasma','reactor','barrier'].includes(q.id)&&dist(e,this.player)<(q.id==='barrier'?37:this.range(q)*this.m('fieldRange')))zones++;if(zones>=2)overlap=3}this.hit(e,damage*scale*overlap*(explosion?this.m('blastPower'):1),color,{w,depth,crit})}this.effect({kind:'ring',x:o.x,y:o.y,r:range,life:.38,maxLife:.38,color})}
 resolveDeaths(){while(this.deaths.length){const d=this.deaths.shift();if(this.b('deathBlast')&&d.depth<3)this.area(d,65,d.maxHP*this.b('deathBlast')/100*(1+d.depth*this.b('induction')/100),'#ffab68',{depth:d.depth+1,explosion:true,crit:false});if(d.gravity&&this.b('singularity'))this.gravity(d,100,this.b('singularity'),'#a88bf1',true)}}
 gravity(o,r,time,color,special=false){const a={x:o.x,y:o.y,r:Math.min(260,r*this.m('fieldRange')),life:time,color,special};if(special)this.fields=this.fields.filter(f=>!f.special);if(this.fields.length<24)this.fields.push(a)}
 orbit(w,index=0,count=1){const d=this.def(w),phase=this.c.weapons.indexOf(d)*.9,r=d.orbit||0,a=this.elapsed*(d.orbitRate||1)*this.m('orbitSpeed')+phase+index*2*Math.PI/count;return{x:this.player.x+Math.cos(a)*r,y:this.player.y+Math.sin(a)*r}}
 count(w){let n=1+Math.floor((w.level-1)/2);if(orbs.includes(w.id))n+=this.b('orbitCount')+(this.groupCount('衛星')>=2?1:0)+(this.groupCount('衛星')>=5?2:0);if(orbs.includes(w.id)&&this.ultimate==='ARMADA')n*=2;return Math.min(this.c.limits.maxCount,n)}
 shotCount(w){return Math.min(this.c.limits.maxCount,(orbs.includes(w.id)?1:this.count(w))+this.b('pulseCount'))}
 laserCount(w){return Math.min(this.c.limits.maxCount,(orbs.includes(w.id)?1:this.count(w))+this.b('laserCount'))}
 range(w){const d=this.def(w);return Math.min(620,(d.range||0)*this.effectiveRange*(d.type==='フィールド'&&this.groupCount('フィールド')>=2?1.3:1)*(d.type==='フィールド'&&this.ultimate==='DOMINION'?2:1))}
 power(w){const d=this.def(w);return (d.damage||0)*this.effectivePower*1.48**(w.level-1)*(1+(w.invest||0)/100)*(d.type==='直接攻撃'&&this.groupCount('直接攻撃')>=2?1.3:d.type==='衛星'&&this.groupCount('衛星')>=3?1.5:1)*(d.type==='フィールド'&&this.groupCount('フィールド')>=5?2:1)*(w.id==='reactor'?1+this.lowHP*1.5:1)}
 rate(w){const d=this.def(w),streak=this.elapsed-(w.lastAttack??-99)<=1?(w.streak||0):0;return Math.min(30,this.effectiveRate*(1+streak*this.b('accelerate')/100)*(d.type==='直接攻撃'&&this.groupCount('直接攻撃')>=3?1.3:d.type==='フィールド'&&this.groupCount('フィールド')>=3?1.4:1)*(d.type==='衛星'&&this.groupCount('衛星')>=4?1.4:1)*(d.type==='直接攻撃'&&this.overdriveActive?3:1))}
 line(o,t,range,damage,color,width,w){const a=Math.atan2(t.y-o.y,t.x-o.x),ux=Math.cos(a),uy=Math.sin(a);for(const e of this.enemies){if(e.hp<=0||!this.visible(e))continue;const ex=e.x-o.x,ey=e.y-o.y,along=ex*ux+ey*uy,side=Math.abs(ex*uy-ey*ux);if(along>=0&&along<=range&&side<=e.r+width)this.hit(e,damage,color,{w})}this.effect({kind:'beam',x:o.x,y:o.y,x2:o.x+range*ux,y2:o.y+range*uy,width,life:.22,maxLife:.22,color})}
 launch(o,t,damage,w,range){if(this.projectiles.length>=this.c.limits.maxProjectiles)return;this.projectiles.push({x:o.x,y:o.y,target:t,damage,color:this.def(w).color,speed:Math.min(2400,(blastWeapons.includes(w.id)?470:720)*this.m('projectileSpeed')),life:2,range,w})}
 moveProjectiles(dt){for(const p of this.projectiles){p.life-=dt;if(p.life<=0)continue;let t=p.target;if(t.hp<=0){t=this.targets(p,p.range)[0];if(!t){p.life=0;continue}p.target=t}const d=dist(t,p),move=p.speed*dt;if(d>move+t.r){p.x+=(t.x-p.x)/d*move;p.y+=(t.y-p.y)/d*move;continue}
  p.x=t.x;p.y=t.y;if(blastWeapons.includes(p.w.id))this.area(p,55,p.damage,p.color,{w:p.w,explosion:true});else{this.hit(t,p.damage,p.color,{w:p.w});if(p.w.id==='void')this.gravity(p,95,1.2*this.m('fieldDuration'),p.color)}p.life=0
 }this.projectiles=this.projectiles.filter(p=>p.life>0)}
 chain(o,t,damage,w){const visited=new Set(),d=this.def(w);let start=o;for(let i=0;t&&i<3+w.level+this.b('chainCount');i++){if(t.hp<=0)break;visited.add(t.id);this.hit(t,damage,d.color,{w});this.effect({kind:'chain',x:start.x,y:start.y,x2:t.x,y2:t.y,life:.25,maxLife:.25,color:d.color});start=t;t=this.targets(start,105*this.effectiveRange*this.m('chainRange')).find(e=>!visited.has(e.id))}}
 fire(w,extra=false){const d=this.def(w);if(!d.damage)return false;const damage=this.power(w),range=this.range(w),count=this.count(w);let fired=false;
  const shoot=(o)=>{const ts=this.targets(o,range);if(ts.length){fired=true;for(let i=0;i<this.shotCount(w);i++)this.launch(o,ts[i%ts.length],damage,w,range)}};
  const beam=(o)=>{const ts=this.targets(o,range);if(ts.length){fired=true;for(let i=0;i<this.laserCount(w);i++)this.line(o,ts[i%ts.length],range,damage,d.color,Math.min(55,(5+w.level*1.6)*this.m('laserWidth')),w)}};
  const zap=(o)=>{const ts=this.targets(o,range);if(ts.length){fired=true;for(const t of ts.slice(0,orbs.includes(w.id)?1:count))this.chain(o,t,damage,w)}};
  if(['pulse','missile','void'].includes(w.id))shoot(this.player);
  else if(w.id==='laser')beam(this.player);
  else if(w.id==='rail'){const t=this.targets(this.player,range)[0];if(t){fired=true;this.line(this.player,t,range,damage,d.color,3,w)}}
  else if(w.id==='chain')zap(this.player);
  else if(orbs.includes(w.id)){for(let i=0;i<count;i++){const o=this.orbit(w,i,count);if(w.id==='blade'){const ts=this.targets(o,range*this.m('fieldRange'));for(const t of ts)this.hit(t,damage,d.color,{w});fired||=ts.length>0}else if(w.id==='satellite')beam(o);else if(w.id==='tesla')zap(o);else shoot(o)}}
  else if(w.id==='gravity'){const t=this.targets(this.player,range)[0];if(t){fired=true;const len=dist(t,this.player)||1,o=len<110?{x:this.player.x+(t.x-this.player.x)/len*110,y:this.player.y+(t.y-this.player.y)/len*110}:t;this.gravity(o,100*(this.ultimate==='DOMINION'?2:1),1.4*this.m('fieldDuration'),d.color);this.area(o,100*(this.ultimate==='DOMINION'?2:1),damage,d.color,{w})}}
  else if(w.id==='photon'){fired=this.targets(this.player,range*this.m('fieldRange')).length>0;for(let i=0;i<this.laserCount(w);i++)this.area(this.player,range*this.m('laserWidth'),damage,d.color,{w})}
  else if(['shock','plasma','reactor'].includes(w.id)){const ts=this.targets(this.player,range*this.m('fieldRange'));fired=ts.length>0;this.area(this.player,range,damage,d.color,{w});for(const t of ts){if(t.hp<=0)continue;if(w.id==='shock'){const len=dist(t,this.player)||1,push=22,bound=this.c.arena.size/2+t.r;t.x=Math.max(-bound,Math.min(bound,t.x+(t.x-this.player.x)/len*push));t.y=Math.max(-bound,Math.min(bound,t.y+(t.y-this.player.y)/len*push))}else{t.burn=Math.max(t.burn||0,.5*this.m('fieldDuration'));t.burnDamage=damage*.5;if(w.id==='plasma'){t.slow=Math.max(t.slow||0,.6);t.slowRate=Math.max(t.slowRate||0,12)}}}}
  if(!fired||extra)return fired;
  w.streak=this.elapsed-(w.lastAttack??-99)<=1?Math.min(10,(w.streak||0)+1):1;w.lastAttack=this.elapsed;w.attacks=(w.attacks||0)+1;
  let extras=0;if(d.type==='直接攻撃'&&this.groupCount('直接攻撃')>=4&&this.chance(25))extras++;if(d.type==='直接攻撃'&&this.ultimate==='OVERDRIVE'){extras++;if(this.overdriveActive){for(let i=0;i<6;i++){const a=i*Math.PI/3+this.elapsed;this.line(this.player,{x:this.player.x+Math.cos(a),y:this.player.y+Math.sin(a)},range,damage*.5,d.color,4,w)}}}if(d.type==='フィールド'&&this.groupCount('フィールド')>=4&&this.chance(30))extras++;if(lasers.includes(w.id)&&this.chance(this.b('laserRepeat')))extras++;if(orbs.includes(w.id)&&this.chance(this.b('teamwork')))extras++;if(areaWeapons.includes(w.id)&&this.chance(this.b('fieldRepeat')))extras++;if(w.attacks%10===0)extras+=this.b('followup');
  for(let i=0;i<extras&&this.pending.length<80;i++)this.pending.push({time:this.elapsed+.07*(i+1),w});return true}
 step(dt){if(this.state==='infinity'){this.endingTime+=Math.min(.1,Math.max(0,dt));if(this.endingTime>=2.8)this.finishInfinity();return}if(this.state!=='playing')return;dt=Math.min(.1,Math.max(0,dt),this.remaining);if(dt<=0){if(this.remaining<=1e-8)this.stageEnd();return}this.movePlayer(dt);this.elapsed+=dt;this.stageTime+=dt;this.damageSamples=this.damageSamples.filter(s=>s.bucket>=Math.floor((this.elapsed-2)*10));this.hp=Math.min(this.stats.maxHP,this.hp+this.stats.maxHP*this.b('regen')/100*dt);for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0);
  this.shield=Math.min(this.shieldMax,this.shield+this.shieldRegen*dt);
  this.spawnTimer-=dt;const s=this.c.stage;while(this.spawnTimer<=0&&this.enemies.length<s.maxEnemies){this.spawn();this.spawnTimer+=s.spawnInterval/(s.density[this.stage-1]*this.difficultyDef.density)}if(this.enemies.length>=s.maxEnemies)this.spawnTimer=Math.max(0,this.spawnTimer);
  if(this.stage===s.count&&!this.bossSpawned&&this.stageTime>=4){this.spawn('boss');this.bossSpawned=true}
  for(const w of this.weapons){const d=this.def(w);if(!d.damage)continue;w.timer-=dt;let loops=0;while(w.timer<=0&&loops++<4){this.fire(w);w.timer+=d.interval/this.rate(w)}}
  this.triggerUltimate();const due=this.pending.filter(p=>p.time<=this.elapsed);this.pending=this.pending.filter(p=>p.time>this.elapsed);for(const p of due)this.fire(p.w,true);this.moveProjectiles(dt);
  for(const e of this.enemies){if(e.hp<=0)continue;if(e.burn>0){const t=Math.min(dt,e.burn);e.burn-=t;this.hit(e,e.burnDamage*t,'#e995ff',{crit:false,proc:false})}}
  this.resolveDeaths();this.enemies=this.enemies.filter(e=>e.hp>0);
  for(const f of this.fields){f.life-=dt;for(const e of this.enemies){const d=dist(e,f);if(d>0&&d<=f.r){const move=Math.min(d,70*this.m('gravityPower')*dt*(e.kind==='boss'?.3:1));e.x+=(f.x-e.x)/d*move;e.y+=(f.y-e.y)/d*move}}}this.fields=this.fields.filter(f=>f.life>0);
  for(const e of this.enemies){if(e.hp<=0)continue;if(e.stunned>0){e.stunned-=dt;continue}const slow=e.slow>0?1-clamp(e.slowRate||0,70)/100:1;e.slow=Math.max(0,(e.slow||0)-dt);if(!e.slow)e.slowRate=0;const d=dist(e,this.player),contact=this.c.arena.contactRadius+e.r*.4;if(d<=contact+1e-6){let harm=e.damage*dt*(1-this.reduction/100);const old=this.shield,absorbed=Math.min(this.shield,harm);this.shield-=absorbed;harm-=absorbed;if(absorbed&&this.b('reflect'))this.hit(e,absorbed*this.b('reflect')/100,'#77e9d3',{crit:false,proc:false});if(old>0&&this.shield<=0&&this.b('shieldBurst')&&this.elapsed-this.shieldBurstAt>=5){this.shieldBurstAt=this.elapsed;this.area(this.player,140,this.shieldMax*this.b('shieldBurst')/100,'#77e9d3',{crit:false})}this.hp=Math.max(0,this.hp-harm);if(this.hp<=0){if(this.b('emergency')&&!this.reviveUsed){this.reviveUsed=true;this.hp=this.stats.maxHP*this.b('emergency')/100}else{this.state='over';return}}}else{const move=Math.min(d-contact,e.speed*slow*dt);e.x-=(e.x-this.player.x)/d*move;e.y-=(e.y-this.player.y)/d*move}}
  this.resolveDeaths();this.enemies=this.enemies.filter(e=>e.hp>0);if(this.gainLevel())return;if(this.remaining<=1e-8)this.stageEnd()
 }
}
