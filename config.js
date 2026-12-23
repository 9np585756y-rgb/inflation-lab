import {UPGRADES,RARITIES} from './upgrades.js?v=03';
// Ver.0.3 — バランスはすべて暫定値。ここで調整する。
export const CONFIG = {
  version:'0.3',rarities:RARITIES,stagePoints:1,rerolls:2, player:{maxHP:100,power:1,rate:1,range:1},
  arena:{size:640,contactRadius:27},
  stage:{seconds:20,count:10,density:[1.5,1.9,2.4,3,3.8,4.8,6,7.5,9.5,12],spawnInterval:1.10,healFraction:.12,hpGrowth:1.32,damageGrowth:1.15,speedGrowth:1.03,maxEnemies:220},
  xp:{base:40,growth:1.19,maxRequirement:1800},
  limits:{slots:6,rate:12,range:3,weaponLevel:15,maxEffects:220,maxProjectiles:180,maxCount:12},
  enemies:[
    {id:'normal',name:'スカウト',hp:11,speed:51,damage:6,xp:10,r:10,color:'#f48a79',unlock:1,weight:72},
    {id:'fast',name:'ランナー',hp:9,speed:82,damage:5,xp:15,r:8,color:'#ffd16e',unlock:2,weight:18},
    {id:'heavy',name:'ガーディアン',hp:37,speed:33,damage:12,xp:30,r:15,color:'#c190fa',unlock:3,weight:13},
    {id:'elite',name:'エリート',hp:98,speed:39,damage:17,xp:100,r:19,color:'#f86cad',unlock:6,weight:4},
    {id:'boss',name:'オーバーシア',hp:960,speed:29,damage:30,xp:500,r:28,color:'#ff527e',unlock:10,weight:0}
  ],
  weapons:[
    {id:'pulse',name:'パルスキャノン',type:'直接攻撃',icon:'✦',color:'#73ffdc',desc:'近い敵へ高エネルギー弾を発射',damage:12,interval:.78,range:230},
    {id:'laser',name:'貫通レーザー',type:'直接攻撃',icon:'╱',color:'#77caff',desc:'直線上の複数の敵を貫通',damage:17,interval:1.5,range:330},
    {id:'chain',name:'連鎖電撃',type:'直接攻撃',icon:'ϟ',color:'#f9df7c',desc:'近くの敵へ電撃が連鎖',damage:12,interval:1.2,range:240},
    {id:'drone',name:'攻撃ドローン',type:'衛星',icon:'◇',color:'#80e5f7',desc:'周回するドローンが独立して射撃',damage:9,interval:.7,range:185},
    {id:'satellite',name:'レーザー衛星',type:'衛星',icon:'◎',color:'#b7a0ff',desc:'周回衛星から貫通光線を放つ',damage:20,interval:1.65,range:260},
    {id:'blade',name:'回転ブレード',type:'衛星',icon:'◈',color:'#f9a3c8',desc:'高速回転刃が接近敵を切断',damage:15,interval:.25,range:42},
    {id:'barrier',name:'エネルギーバリア',type:'フィールド',icon:'⬡',color:'#77e9d3',desc:'ダメージを吸収し毎秒シールドを再生',capacity:35,regen:6},
    {id:'shock',name:'電磁衝撃波',type:'フィールド',icon:'◉',color:'#68abff',desc:'コアの周囲へ範囲衝撃波',damage:24,interval:2.2,range:145},
    {id:'plasma',name:'プラズマ領域',type:'フィールド',icon:'✺',color:'#e995ff',desc:'持続する領域で範囲ダメージ',damage:6,interval:.3,range:100}
  ],
  upgrades:UPGRADES
};
