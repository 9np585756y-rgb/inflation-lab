import {CONFIG} from './config.js?v=02';
const dist=(a,b={x:0,y:0})=>Math.hypot(a.x-b.x,a.y-b.y);
export class Game {
  constructor(random=Math.random,config=CONFIG){this.rng=random;this.c=config;this.reset()}
  reset(){Object.assign(this,{state:'ready',stage:1,level:1,xp:0,kills:0,stageKills:0,elapsed:0,stageTime:0,spawnTimer:0,bossSpawned:false,enemyId:0,enemies:[],effects:[],choices:[],stats:{...this.c.player},hp:this.c.player.maxHP,shield:0,totalDamage:0,weapons:[{id:'pulse',level:1,timer:0}]})}
  start(){if(this.state==='ready')this.state='playing'}
  pause(){if(this.state==='playing')this.state='paused';else if(this.state==='paused')this.state='playing'}
  get xpNeeded(){return Math.min(this.c.xp.maxRequirement,Math.ceil(this.c.xp.base*this.c.xp.growth**(this.level-1)))}
  get remaining(){return Math.max(0,this.c.stage.seconds-this.stageTime)}
  get shieldMax(){const w=this.weapons.find(w=>w.id==='barrier');return w?this.def(w).capacity*(1+.45*(w.level-1)):0}
  def(w){return this.c.weapons.find(d=>d.id===w.id)}
  shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  rollUpgrades(){const choices=this.c.upgrades.filter(u=>!(u.id==='speed'&&this.stats.rate>=this.c.limits.rate)&&!(u.id==='range'&&this.stats.range>=this.c.limits.range)&&!(u.id==='repair'&&this.hp>=this.stats.maxHP*.95));for(const w of this.weapons){if(w.level<this.c.limits.weaponLevel){const d=this.def(w);choices.push({id:'enhance:'+w.id,name:d.name+' 強化',icon:d.icon,desc:w.id==='barrier'?'バリア容量・再生量を増加':'兵器レベル +1・威力と挙動を強化',color:d.color})}}return this.shuffle(choices).slice(0,3)}
  rollWeapons(){const eligible=this.c.weapons.filter(d=>{const w=this.weapons.find(w=>w.id===d.id);return w?w.level<this.c.limits.weaponLevel:this.weapons.length<this.c.limits.slots});return this.shuffle(eligible).slice(0,3).map(d=>{const w=this.weapons.find(w=>w.id===d.id);return {...d,name:d.name+(w?' Lv.'+(w.level+1):' NEW'),desc:w?'所持兵器をレベルアップ':d.desc}})}
  gainLevel(){if(this.xp<this.xpNeeded)return false;this.xp-=this.xpNeeded;this.level++;this.choices=this.rollUpgrades();this.state='upgrade';return true}
  stageEnd(){this.stageTime=this.c.stage.seconds;this.enemies=[];this.effects=[];if(this.stage>=this.c.stage.count){this.state='victory';this.choices=[];return}this.choices=this.rollWeapons();if(!this.choices.length){this.nextStage();return}this.state='weapon'}
  nextStage(){this.stage++;this.stageTime=0;this.stageKills=0;this.spawnTimer=0;this.bossSpawned=false;this.effects=[];this.hp=Math.min(this.stats.maxHP,this.hp+this.stats.maxHP*this.c.stage.healFraction);for(const w of this.weapons)w.timer=0;this.choices=[];this.state='playing'}
  choose(id){if(!['upgrade','weapon'].includes(this.state))return false;const u=this.choices.find(x=>x.id===id);if(!u)return false;
    if(this.state==='weapon'){this.addWeapon(id);this.nextStage();return true}
    if(id.startsWith('enhance:'))this.addWeapon(id.slice(8));
    else switch(id){case 'power':this.stats.power*=u.factor;break;case 'speed':this.stats.rate=Math.min(this.c.limits.rate,this.stats.rate*u.factor);break;case 'range':this.stats.range=Math.min(this.c.limits.range,this.stats.range*u.factor);break;case 'hp':this.stats.maxHP*=u.factor;this.hp+=this.stats.maxHP*.25;break;case 'repair':this.hp+=this.stats.maxHP*u.factor;break}
    this.hp=Math.min(this.hp,this.stats.maxHP);this.choices=[];this.state='playing';if(!this.gainLevel()&&this.remaining<=1e-8)this.stageEnd();return true
  }
  addWeapon(id){const w=this.weapons.find(w=>w.id===id);if(w){w.level=Math.min(this.c.limits.weaponLevel,w.level+1)}else if(this.weapons.length<this.c.limits.slots&&this.c.weapons.some(d=>d.id===id)){this.weapons.push({id,level:1,timer:0})}if(id==='barrier')this.shield=this.shieldMax}
  spawn(forced){let d=forced?this.c.enemies.find(e=>e.id===forced):undefined;if(!d){const ds=this.c.enemies.filter(e=>e.unlock<=this.stage&&e.weight>0);let q=this.rng()*ds.reduce((a,e)=>a+e.weight,0);d=ds.find(e=>(q-=e.weight)<0)||ds.at(-1)}
    const a=this.rng()*Math.PI*2,r=this.c.arena.size/2-8,n=this.stage-1,s=this.c.stage,hp=d.hp*s.hpGrowth**n;this.enemies.push({id:++this.enemyId,kind:d.id,x:Math.cos(a)*r,y:Math.sin(a)*r,hp,maxHP:hp,speed:d.speed*s.speedGrowth**n,damage:d.damage*s.damageGrowth**n,xp:d.xp,r:d.r,color:d.color})}
  effect(e){if(this.effects.length>=this.c.limits.maxEffects)this.effects.shift();this.effects.push(e)}
  hit(enemy,damage,color){if(enemy.hp<=0)return;const actual=Math.min(enemy.hp,damage);enemy.hp-=damage;this.totalDamage+=actual;const killed=enemy.hp<=0;if(killed){this.kills++;this.stageKills++;this.xp+=enemy.xp}this.effect({kind:'hit',x:enemy.x,y:enemy.y,damage,life:.35,maxLife:.35,color,killed})}
  orbit(w,index=0,count=1){const phase={drone:0,satellite:1.8,blade:3.5}[w.id]||0,r={drone:95,satellite:150,blade:70}[w.id]||0,a=this.elapsed*(w.id==='blade'?3.1:w.id==='satellite'?.7:1.15)+phase+index*2*Math.PI/count;return{x:Math.cos(a)*r,y:Math.sin(a)*r}}
  count(w){return Math.min(6,1+Math.floor((w.level-1)/2))}
  targets(origin,range){return this.enemies.filter(e=>e.hp>0&&dist(e,origin)<=range).sort((a,b)=>dist(a,origin)-dist(b,origin))}
  line(o,t,range,damage,color,width){const dx=t.x-o.x,dy=t.y-o.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;for(const e of this.enemies){if(e.hp<=0)continue;const ex=e.x-o.x,ey=e.y-o.y,along=ex*ux+ey*uy,side=Math.abs(ex*uy-ey*ux);if(along>=0&&along<=range&&side<=e.r+width)this.hit(e,damage,color)}this.effect({kind:'beam',x:o.x,y:o.y,x2:o.x+range*ux,y2:o.y+range*uy,width,life:.22,maxLife:.22,color})}
  fire(w){const d=this.def(w),damage=d.damage*this.stats.power*1.48**(w.level-1),range=Math.min(620,d.range*this.stats.range),zero={x:0,y:0},count=this.count(w);
    const shot=(o,t)=>{this.hit(t,damage,d.color);this.effect({kind:'shot',x:o.x,y:o.y,x2:t.x,y2:t.y,life:.22,maxLife:.22,color:d.color})};
    if(w.id==='pulse'){for(let i=0;i<count;i++){const t=this.targets(zero,range)[0];if(!t)break;shot(zero,t)}}
    else if(w.id==='laser'){const ts=this.targets(zero,range).slice(0,count);for(const t of ts)this.line(zero,t,range,damage,d.color,5+w.level*1.6)}
    else if(w.id==='chain'){let start=zero,t=this.targets(start,range)[0];const visited=new Set();for(let i=0;t&&i<3+w.level;i++){visited.add(t.id);this.hit(t,damage,d.color);this.effect({kind:'chain',x:start.x,y:start.y,x2:t.x,y2:t.y,life:.25,maxLife:.25,color:d.color});start=t;t=this.targets(start,105*this.stats.range).find(e=>!visited.has(e.id))}}
    else if(w.id==='drone'||w.id==='satellite'||w.id==='blade'){for(let i=0;i<count;i++){const o=this.orbit(w,i,count),ts=this.targets(o,range);if(w.id==='blade'){for(const t of ts)this.hit(t,damage,d.color)}else if(ts.length){if(w.id==='drone')shot(o,ts[0]);else this.line(o,ts[0],range,damage,d.color,4+w.level)}}}
    else if(w.id==='shock'||w.id==='plasma'){for(const t of this.targets(zero,range))this.hit(t,damage,d.color);if(w.id==='shock')this.effect({kind:'ring',x:0,y:0,r:range,life:.4,maxLife:.4,color:d.color})}
  }
  step(dt){if(this.state!=='playing')return;dt=Math.min(.1,Math.max(0,dt),this.remaining);if(dt<=0){this.stageEnd();return}this.elapsed+=dt;this.stageTime+=dt;for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0);
    this.spawnTimer-=dt;const s=this.c.stage;while(this.spawnTimer<=0&&this.enemies.length<s.maxEnemies){this.spawn();this.spawnTimer+=s.spawnInterval/s.density[this.stage-1]}if(this.enemies.length>=s.maxEnemies)this.spawnTimer=Math.max(0,this.spawnTimer);
    if(this.stage===s.count&&!this.bossSpawned&&this.stageTime>=4){this.spawn('boss');this.bossSpawned=true}
    for(const w of this.weapons){const d=this.def(w);if(w.id==='barrier'){this.shield=Math.min(this.shieldMax,this.shield+d.regen*(1+.45*(w.level-1))*dt);continue}w.timer-=dt;let loops=0;while(w.timer<=0&&loops++<4){this.fire(w);w.timer+=d.interval/this.stats.rate}}
    this.enemies=this.enemies.filter(e=>e.hp>0);
    for(const e of this.enemies){const d=dist(e),contact=this.c.arena.contactRadius+e.r*.4;if(d<=contact+1e-6){let harm=e.damage*dt;const absorbed=Math.min(this.shield,harm);this.shield-=absorbed;harm-=absorbed;this.hp=Math.max(0,this.hp-harm);if(this.hp<=0){this.state='over';return}}else{const move=Math.min(d-contact,e.speed*dt);e.x-=e.x/d*move;e.y-=e.y/d*move}}
    if(this.gainLevel())return;if(this.remaining<=1e-8)this.stageEnd()
  }
}
