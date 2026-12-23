import {CONFIG} from './config.js';
export class Game {
  constructor(random=Math.random,config=CONFIG){this.rng=random;this.c=config;this.reset()}
  reset(){Object.assign(this,{state:'ready',stage:1,level:1,kills:0,stageKills:0,elapsed:0,spawnTimer:0,shotTimer:0,enemyId:0,enemies:[],effects:[],choices:[],stats:{...this.c.player},hp:this.c.player.maxHP});}
  start(){if(this.state==='ready')this.state='playing'}
  get quota(){return Math.min(this.c.stage.maxKills,this.c.stage.baseKills+(this.stage-1)*this.c.stage.extraKills)}
  get enemyStats(){const e=this.c.enemy,n=this.stage-1;return {hp:e.hp*e.hpGrowth**n,speed:e.speed*e.speedGrowth**n,damage:e.damage*e.damageGrowth**n}}
  spawn(){const angle=this.rng()*Math.PI*2,r=this.c.arena.size/2-10,s=this.enemyStats;this.enemies.push({id:++this.enemyId,x:Math.cos(angle)*r,y:Math.sin(angle)*r,hp:s.hp,maxHP:s.hp,speed:s.speed,damage:s.damage})}
  pause(){if(this.state==='playing')this.state='paused';else if(this.state==='paused')this.state='playing'}
  roll(){const s=this.stats,l=this.c.limits;const options=this.c.upgrades.filter(u=>!(u.id==='speed'&&s.rate>=l.maxRate)&&!(u.id==='range'&&s.range>=l.maxRange)&&!(u.id==='shots'&&s.shots>=l.maxShots));for(let i=options.length-1;i>0;i--){const j=Math.floor(this.rng()*(i+1));[options[i],options[j]]=[options[j],options[i]]}return options.slice(0,3)}
  advance(){this.state=this.stage>=this.c.limits.maxStage?'victory':'upgrade';this.level++;this.choices=this.state==='upgrade'?this.roll():[];this.enemies=[]}
  choose(id){if(this.state!=='upgrade')return false;const u=this.choices.find(x=>x.id===id);if(!u)return false;const s=this.stats,l=this.c.limits;switch(id){case 'power':case 'overdrive':s.attack*=u.factor;break;case 'speed':s.rate=Math.min(l.maxRate,s.rate*u.factor);break;case 'range':s.range=Math.min(l.maxRange,s.range*u.factor);break;case 'shots':s.shots=Math.min(l.maxShots,s.shots+u.amount);break;case 'heal':s.maxHP*=u.factor;this.hp+=s.maxHP*.25;break;}this.hp=Math.min(s.maxHP,this.hp+s.maxHP*this.c.stage.healFraction);this.stage++;this.stageKills=0;this.spawnTimer=0;this.shotTimer=0;this.effects=[];this.choices=[];this.state='playing';return true}
  step(dt){if(this.state!=='playing')return;dt=Math.min(.1,Math.max(0,dt));this.elapsed+=dt;this.effects=this.effects.filter(e=>(e.life-=dt)>0);
    const e=this.c.enemy;this.spawnTimer-=dt;while(this.spawnTimer<=0&&this.stageKills+this.enemies.length<this.quota){this.spawn();this.spawnTimer+=Math.max(e.minSpawn,e.spawnInterval*e.spawnGrowth**(this.stage-1))}
    this.shotTimer-=dt;
    if(this.shotTimer<=0){const targets=this.enemies.filter(e=>Math.hypot(e.x,e.y)<=this.stats.range).sort((a,b)=>Math.hypot(a.x,a.y)-Math.hypot(b.x,b.y));if(targets.length){for(let i=0;i<this.stats.shots;i++){const target=targets.find(e=>e.hp>0);if(!target)break;target.hp-=this.stats.attack;this.effects.push({x:target.x,y:target.y,damage:this.stats.attack,life:.28,killed:target.hp<=0,kind:'arrow'});if(target.hp<=0){this.kills++;this.stageKills++;if(this.stageKills>=this.quota){this.advance();return}}}this.enemies=this.enemies.filter(e=>e.hp>0);this.shotTimer+=1/this.stats.rate;}else this.shotTimer=0}
    for(const enemy of this.enemies){const d=Math.hypot(enemy.x,enemy.y);if(d<=this.c.arena.contactRadius){this.hp=Math.max(0,this.hp-enemy.damage*dt);if(this.hp<=0){this.state='over';return}}else{const move=Math.min(d-this.c.arena.contactRadius,enemy.speed*dt);enemy.x-=enemy.x/d*move;enemy.y-=enemy.y/d*move}}
  }
}
