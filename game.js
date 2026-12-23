import {Game} from './engine.js?v=03';
import {CONFIG} from './config.js?v=03';
import {describe} from './upgrades.js?v=03';
const g=new Game(),$=id=>document.getElementById(id),canvas=$('field'),ctx=canvas.getContext('2d'),S=CONFIG.arena.size;
const fmt=n=>n<1000?Number(n.toFixed(1)).toString():n<1e6?(n/1e3).toFixed(2)+'K':n<1e9?(n/1e6).toFixed(2)+'M':n.toExponential(2);
const overlay=$('dialog'),panel=$('panel');let lastState='',lastChoices='',lastLoadout='',lastHistory=-1,selectedRank=0,lastVersion=-1;
const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
function updateUI(){const s=g.stats;for(const [id,v] of Object.entries({stage:String(g.stage).padStart(2,'0')+' / '+CONFIG.stage.count,level:g.level,kills:g.kills,time:g.remaining.toFixed(1)+'s',quota:fmt(g.xp)+' / '+g.xpNeeded,points:g.points+' PT',hp:fmt(g.hp)+' / '+fmt(s.maxHP),atk:'×'+fmt(s.power),rate:'×'+fmt(s.rate),damage:fmt(g.totalDamage),slots:g.weapons.length+' / '+CONFIG.limits.slots,shield:fmt(g.shield)+' / '+fmt(g.shieldMax)})){if($(id).textContent!==String(v))$(id).textContent=v}
$('xp').style.width=Math.min(100,100*g.xp/g.xpNeeded)+'%';$('timerFill').style.width=100*g.remaining/CONFIG.stage.seconds+'%';$('health').style.width=100*g.hp/s.maxHP+'%';$('shieldRow').hidden=!g.shieldMax;$('shieldFill').style.width=(g.shieldMax?100*g.shield/g.shieldMax:0)+'%';
$('pause').disabled=!['playing','paused'].includes(g.state);$('pause').textContent=g.state==='paused'?'▶':'Ⅱ';$('pause').setAttribute('aria-label',g.state==='paused'?'再開':'一時停止');
const loadout=g.weapons.map(w=>w.id+w.level).join('|');if(loadout!==lastLoadout){lastLoadout=loadout;$('weapons').replaceChildren();$('weaponDetail').hidden=true;for(const w of g.weapons){const d=g.def(w),b=el('button',undefined,'weapon'),icon=el('i',d.icon);icon.style.color=d.color;const info=el('div');info.append(el('b',d.name),el('em','Lv.'+w.level));b.append(icon,info);b.onclick=()=>{$('weaponDetail').hidden=false;$('weaponDetail').textContent=d.name+' Lv.'+w.level+' ｜ '+d.type+'系 ｜ '+d.desc};$('weapons').append(b)}}
if(lastHistory!==g.acquired.length){lastHistory=g.acquired.length;$('historyCount').textContent=lastHistory;$('history').replaceChildren();for(const a of [...g.acquired].reverse()){const u=CONFIG.upgrades.find(u=>u.id===a.id),r=CONFIG.rarities[a.rank],line=el('div',undefined,'history-item'),name=el('span',u.name),value=el('b',r.name+' · '+describe(u,a.rank));value.style.color=r.color;line.append(name,value);$('history').append(line)}}
if(lastVersion!==g.choiceVersion||lastState!==g.state){selectedRank=0;lastVersion=g.choiceVersion}
const choices=g.choices.map(x=>x.id).join('|')+'@'+g.level+'@'+g.choiceVersion+'@'+selectedRank;
if(lastState===g.state&&lastChoices===choices)return;lastState=g.state;lastChoices=choices;overlay.hidden=g.state==='playing';panel.replaceChildren();
const title=(t,d)=>panel.append(el('h1',t),el('p',d));
const button=(label,fn)=>{const b=el('button',label,'primary');b.onclick=()=>{fn();updateUI()};panel.append(b)};
switch(g.state){case 'ready':title('DEFEND THE CORE','20秒 × 10ステージ。兵器と強化を組み合わせ、コアを守れ。');button('バトル開始',()=>g.start());break;
case 'paused':title('PAUSE','戦闘とタイマーを一時停止中');button('再開する',()=>g.pause());break;
case 'upgrade':case 'weapon':{const isUpgrade=g.state==='upgrade';title(isUpgrade?'LEVEL UP!':'STAGE CLEAR!',isUpgrade?'レアリティを選んで強化を獲得':'＋'+CONFIG.stagePoints+' PT 獲得 ・ 次は STAGE '+(g.stage+1));
if(isUpgrade){const ranks=el('div',undefined,'ranks');for(const [i,r] of CONFIG.rarities.entries()){const b=el('button',undefined,'rank');b.style.setProperty('--rarity',r.color);b.classList.toggle('chosen',selectedRank===i);b.setAttribute('aria-pressed',selectedRank===i);b.disabled=g.points<r.cost;b.append(el('b',r.name),el('span',r.cost+' PT'));b.onclick=()=>{selectedRank=i;updateUI()};ranks.append(b)}panel.append(ranks);
const hint=el('div','保有 '+g.points+' PT → 選択後 '+(g.points-CONFIG.rarities[selectedRank].cost)+' PT','point-hint');panel.append(hint)}
const opts=el('div',undefined,'choices');for(const u of g.choices){const b=el('button',undefined,'choice'),icon=el('i',isUpgrade?'✦':u.icon);if(isUpgrade){b.style.setProperty('--rarity',CONFIG.rarities[selectedRank].color);b.classList.add('rarity-choice');icon.style.color=CONFIG.rarities[selectedRank].color}else if(u.color)icon.style.color=u.color;const info=el('div');if(u.type)info.append(el('span',u.type+'系','tag'));if(isUpgrade)info.append(el('span',({base:'基礎',group:'系統専用',weapon:'兵器専用',special:'特殊'})[u.category],'tag'));info.append(el('b',u.name),el('span',isUpgrade?describe(u,selectedRank):u.desc));b.append(icon,info);b.onclick=()=>{g.choose(u.id,isUpgrade?selectedRank:0);updateUI()};opts.append(b)}panel.append(opts);
if(isUpgrade){const reroll=el('button','↻ リロード　残り '+g.rerolls+' / '+CONFIG.rerolls,'reroll');reroll.disabled=g.rerolls<=0;reroll.onclick=()=>{g.reroll();updateUI()};panel.append(reroll)}break}
case 'over':case 'victory':title(g.state==='over'?'GAME OVER':'MISSION CLEAR!','STAGE '+g.stage+' / LEVEL '+g.level+' / 総討伐 '+g.kills+'体 / 総ダメージ '+fmt(g.totalDamage));button('もう一度挑戦',()=>{g.reset();g.start()});break}}
$('pause').onclick=()=>{g.pause();updateUI()};document.addEventListener('visibilitychange',()=>{if(document.hidden&&g.state==='playing'){g.pause();updateUI()}});
function circle(x,y,r,fill,stroke,width=1){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function line(x,y,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
function poly(x,y,r,n,angle,fill,stroke){ctx.beginPath();for(let i=0;i<n;i++){const a=angle+i*Math.PI*2/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.5;ctx.stroke()}}
function draw(){ctx.clearRect(0,0,S,S);ctx.fillStyle='#101f28';ctx.fillRect(0,0,S,S);ctx.save();ctx.translate(S/2,S/2);ctx.lineCap='round';
for(let x=-S/2;x<=S/2;x+=40){line(x,-S/2,x,S/2,'#243b47',1);line(-S/2,x,S/2,x,'#243b47',1)}
ctx.setLineDash([5,8]);circle(0,0,Math.min(310,CONFIG.weapons[0].range*g.stats.range),'#64dfcf08','#68d2c046');ctx.setLineDash([]);
for(const w of g.weapons){const d=g.def(w);if(w.id==='plasma')circle(0,0,Math.min(620,g.range(w)),'#d886f21a','#e995ff65',2);if(['drone','satellite','blade'].includes(w.id)){const n=g.count(w);const p=g.orbit(w,0,n);circle(0,0,Math.hypot(p.x,p.y),null,d.color+'33');for(let i=0;i<n;i++){const o=g.orbit(w,i,n);poly(o.x,o.y,w.id==='blade'?Math.min(28,13*g.m('bladeSize')):10,w.id==='blade'?3:4,g.elapsed*3+i,d.color,'#e4ffff')}}}
for(const e of g.enemies){poly(e.x,e.y,e.r,e.kind==='fast'?3:e.kind==='boss'?6:4,Math.atan2(e.y,e.x),e.color,'#ffe2e5');ctx.fillStyle='#392d3d';ctx.fillRect(e.x-e.r,e.y-e.r-7,e.r*2,3);ctx.fillStyle=e.color;ctx.fillRect(e.x-e.r,e.y-e.r-7,e.r*2*Math.max(0,e.hp/e.maxHP),3)}
for(const p of g.projectiles){circle(p.x,p.y,4,p.color,'#efffff',1)}
for(const e of g.effects){const p=1-e.life/e.maxLife;ctx.globalAlpha=Math.min(1,e.life/e.maxLife*1.4);
 if(e.kind==='beam'){line(e.x,e.y,e.x2,e.y2,e.color,e.width*2.6);line(e.x,e.y,e.x2,e.y2,'#e7ffff',Math.max(1,e.width*.6))}
 else if(e.kind==='shot'){const a=Math.max(0,p-.45);line(e.x+(e.x2-e.x)*a,e.y+(e.y2-e.y)*a,e.x+(e.x2-e.x)*p,e.y+(e.y2-e.y)*p,e.color,4)}
 else if(e.kind==='chain'){let x=e.x,y=e.y;for(let i=1;i<=6;i++){const f=i/6,xx=e.x+(e.x2-e.x)*f,yy=e.y+(e.y2-e.y)*f+(i===6?0:Math.sin(i*5+p*8)*9);line(x,y,xx,yy,e.color,2);x=xx;y=yy}}
 else if(e.kind==='ring')circle(e.x||0,e.y||0,e.r*(.15+.85*p),null,e.color,6*(1-p)+1);
 else if(e.kind==='hit'){if(e.killed)circle(e.x,e.y,10+20*p,null,e.color,2);ctx.fillStyle='#fff4d7';ctx.font='bold 14px system-ui';ctx.textAlign='center';ctx.fillText(fmt(e.damage),e.x,e.y-13-24*p)}}
ctx.globalAlpha=1;if(g.shield>0){circle(0,0,37,'#77e9d326','#77e9d3',2+2*g.shield/g.shieldMax)}
poly(0,0,24,6,g.elapsed*.4,'#1f4750','#74f4d1');poly(0,0,12,6,-g.elapsed*.7,'#b5ffe2','#edffff');circle(0,0,5,'#fff');
ctx.restore()}
let prev=performance.now();function frame(now){g.step((now-prev)/1000);prev=now;draw();updateUI();requestAnimationFrame(frame)}updateUI();draw();requestAnimationFrame(frame);
