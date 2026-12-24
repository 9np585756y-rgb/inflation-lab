import {UPGRADES,RARITIES} from './upgrades.js?v=10';
// Ver.1.0 — バランスはすべて暫定値。ここで調整する。
export const CONFIG = {
  version:'1.0',rarities:RARITIES,stagePoints:1,rerolls:2,weaponRerolls:1, weaponChoices:5, weaponPicks:2, chest:{normalChance:.03,eliteChance:.35,luckyChance:.15,maxPerStage:2,normalCount:3,luckyCount:5}, player:{maxHP:100,power:1,rate:1,range:1},
  difficulties:[{id:'normal',name:'01 — NORMAL',hp:1,damage:1,speed:1,density:1},{id:'overload',name:'02 — OVERLOAD',hp:3,damage:2,speed:1.15,density:1.5}],
  movement:{speed:120,margin:32},
  hidden:{firstWeapon:.08,nextWeapon:.22,firstChest:.025,nextChest:.07},
  stones:[
    {id:'stonePower',name:'パワーストーン',short:'力',color:'#b578ff',desc:'未知の物質・収集専用'},
    {id:'stoneSpace',name:'スペースストーン',short:'空間',color:'#539dff',desc:'未知の物質・収集専用'},
    {id:'stoneTime',name:'タイムストーン',short:'時間',color:'#54dd8b',desc:'未知の物質・収集専用'},
    {id:'stoneReality',name:'リアリティストーン',short:'現実',color:'#ff626f',desc:'未知の物質・収集専用'},
    {id:'stoneMind',name:'マインドストーン',short:'精神',color:'#f7d452',desc:'未知の物質・収集専用'},
    {id:'stoneSoul',name:'ソウルストーン',short:'魂',color:'#ff9c48',desc:'未知の物質・収集専用'}
  ],
  synergy:[
    {type:'直接攻撃',name:'OVERDRIVE',color:'#78caff',steps:['火力＋30%','攻撃速度＋30%','追加攻撃25%','会心率＋25pt・会心倍率＋100pt','無限砲火：常時追加攻撃・5秒周期の超過駆動']},
    {type:'衛星',name:'ARMADA',color:'#bda0ff',steps:['展開数＋1','火力＋50%','攻撃速度＋40%','展開数さらに＋2','終末艦隊：展開数2倍・母艦総攻撃']},
    {type:'フィールド',name:'DOMINION',color:'#61e5cb',steps:['範囲・バリア容量＋30%','発動・再生速度＋40%','追加発動30%','範囲火力2倍','絶対支配領域：範囲2倍・重複3倍・超広域爆発']}
  ],
  arena:{size:640,world:2560,contactRadius:27}, pickups:{heart:20,chance:.012,maxHealth:2,radius:32,magnetChance:.006,maxMagnets:1,xpCap:180,xpRadius:46}, combat:{invulnerability:.7,maxEnemyShots:120},
  stage:{seconds:20,count:10,density:[3,5.7,8.64,12,15.2,19.2,24,30,38,48],spawnInterval:1.10,healFraction:.12,hpGrowth:1.32,damageGrowth:1,speedGrowth:1.03,maxEnemies:500},
  xp:{base:50,growth:1.28,maxRequirement:3000},
  limits:{slots:6,rate:12,range:3,weaponLevel:15,maxEffects:220,maxProjectiles:180,maxCount:12},
  enemies:[
    {id:'normal',name:'スカウト',hp:6,speed:41,damage:10,xp:3,r:7,color:'#f48a79',unlock:1,weight:72},
    {id:'fast',name:'ランナー',hp:5,speed:67,damage:10,xp:4,r:6,color:'#ffd16e',unlock:2,weight:18},
    {id:'heavy',name:'ガーディアン',hp:22,speed:29,damage:20,xp:10,r:12,color:'#c190fa',unlock:3,weight:13},
    {id:'elite',name:'エリート',hp:75,speed:34,damage:30,xp:35,r:17,color:'#f86cad',unlock:6,weight:4},
    {id:'shooter',name:'シューター',hp:12,speed:43,damage:10,xp:5,r:9,color:'#ff9e59',unlock:2,weight:8.4},
    {id:'sniper',name:'スナイパー',hp:24,speed:35,damage:20,xp:8,r:10,color:'#ff5a87',unlock:4,weight:4.9},
    {id:'bomber',name:'ボンバー',hp:35,speed:37,damage:20,xp:12,r:12,color:'#f5bd50',unlock:6,weight:4.2},
    {id:'boss',name:'オーバーシア',hp:960,speed:29,damage:40,xp:150,r:28,color:'#ff527e',unlock:10,weight:0}
  ],
  weapons:[
    {id:'pulse',name:'パルスキャノン',type:'直接攻撃',element:'エネルギー',tags:['高速連射','会心特化'],icon:'✦',color:'#73ffdc',desc:'高速エネルギー弾',damage:12,interval:.78,range:230},
    {id:'laser',name:'貫通レーザー',type:'直接攻撃',element:'光',tags:['レーザー特化','会心特化'],icon:'╱',color:'#77caff',desc:'直線上の敵を貫通',damage:17,interval:1.5,range:330},
    {id:'chain',name:'連鎖電撃',type:'直接攻撃',element:'電撃',tags:['連鎖電撃','高速連射'],icon:'ϟ',color:'#f9df7c',desc:'敵から敵へ電撃を伝導',damage:12,interval:1.2,range:240},
    {id:'rail',name:'レールガン',type:'直接攻撃',element:'物理',tags:['会心特化','背水特化'],icon:'➤',color:'#fbce8a',desc:'高威力貫通弾・固有会心率25%',damage:54,interval:2.4,range:360},
    {id:'missile',name:'ミサイルランチャー',type:'直接攻撃',element:'熱',tags:['爆発連鎖','高速連射'],icon:'▲',color:'#fa9162',desc:'追尾ミサイルで範囲爆発',damage:25,interval:1.8,range:300},
    {id:'void',name:'ヴォイドキャノン',type:'直接攻撃',element:'重力',tags:['重力制御','フィールド制圧'],icon:'●',color:'#b79aff',desc:'着弾付近に重力場を生成',damage:18,interval:2.1,range:280},
    {id:'drone',name:'攻撃ドローン',type:'衛星',element:'物理',tags:['高速機動','衛星艦隊','高速連射','会心特化'],icon:'◇',color:'#80e5f7',desc:'周回ドローンが独立射撃',damage:9,interval:.7,range:185,orbit:95,orbitRate:1.15},
    {id:'satellite',name:'レーザー衛星',type:'衛星',element:'光',tags:['衛星艦隊','レーザー特化'],icon:'◎',color:'#b7a0ff',desc:'周回衛星から貫通光線',damage:20,interval:1.65,range:260,orbit:150,orbitRate:.7},
    {id:'blade',name:'回転ブレード',type:'衛星',element:'物理',tags:['高速機動','衛星艦隊','会心特化','高速連射'],icon:'◈',color:'#f9a3c8',desc:'回転刃で接近敵を切断',damage:15,interval:.25,range:42,orbit:70,orbitRate:3.1},
    {id:'missileSat',name:'ミサイル衛星',type:'衛星',element:'熱',tags:['衛星艦隊','爆発連鎖','高速連射'],icon:'△',color:'#ffad69',desc:'周回衛星から追尾爆発弾',damage:16,interval:1.5,range:230,orbit:120,orbitRate:1.1},
    {id:'tesla',name:'テスラ衛星',type:'衛星',element:'電撃',tags:['衛星艦隊','連鎖電撃'],icon:'ϟ',color:'#f3e36e',desc:'衛星を起点に連鎖電撃',damage:11,interval:1.1,range:170,orbit:110,orbitRate:1.3},
    {id:'support',name:'支援ドローン',type:'衛星',element:'エネルギー',tags:['資源回収','衛星艦隊','バリア反撃'],icon:'✚',color:'#7ff2bb',desc:'1機につき全火力+8%、小型バリア供給',capacity:12,regen:2,orbit:60,orbitRate:1},
    {id:'barrier',name:'エネルギーバリア',type:'フィールド',element:'エネルギー',tags:['回避反撃','バリア反撃','フィールド制圧'],icon:'⬡',color:'#77e9d3',desc:'吸収・シールド再生',capacity:35,regen:6},
    {id:'shock',name:'電磁衝撃波',type:'フィールド',element:'電撃',tags:['回避反撃','フィールド制圧','連鎖電撃'],icon:'◉',color:'#68abff',desc:'範囲衝撃波・押し戻し',damage:24,interval:2.2,range:145},
    {id:'plasma',name:'プラズマ領域',type:'フィールド',element:'熱',tags:['高速機動','フィールド制圧','爆発連鎖'],icon:'✺',color:'#e995ff',desc:'持続領域・残留ダメージ',damage:6,interval:.3,range:100},
    {id:'gravity',name:'重力炉',type:'フィールド',element:'重力',tags:['重力制御','フィールド制圧','爆発連鎖'],icon:'⊙',color:'#aa92f5',desc:'敵集団へ重力場を生成',damage:12,interval:2.6,range:180},
    {id:'photon',name:'光子リング',type:'フィールド',element:'光',tags:['レーザー特化','フィールド制圧'],icon:'☼',color:'#a3e9ff',desc:'全周方向に光の波を放射',damage:19,interval:1.6,range:155},
    {id:'reactor',name:'暴走リアクター',type:'フィールド',element:'エネルギー',tags:['高速機動','背水特化','フィールド制圧'],icon:'✹',color:'#ff7b9c',desc:'HP低下で火力上昇・残留ダメージ',damage:13,interval:.8,range:115}
  ],
  evolutions:{"pulse": {"name": "ガトリングノヴァ", "icon": "✺", "color": "#60ffe0", "desc": "扇状の追加弾を大量連射"}, "laser": {"name": "オメガレーザー", "icon": "╱", "color": "#93d9ff", "desc": "太い3方向レーザーで薙ぎ払い"}, "chain": {"name": "サンダーネット", "icon": "ϟ", "color": "#ffe976", "desc": "複数の敵へ電撃を枝分かれ"}, "rail": {"name": "デストロイヤー", "icon": "➤", "color": "#ffcf8b", "desc": "極太貫通弾と衝撃波"}, "missile": {"name": "カタストロフ", "icon": "▲", "color": "#ff9a61", "desc": "着弾後に小型ミサイルへ分裂"}, "void": {"name": "ダークマター", "icon": "●", "color": "#d0a4ff", "desc": "弾の軌道で敵を吸引"}, "drone": {"name": "ナノマシン艦隊", "icon": "◇", "color": "#8ff6ff", "desc": "追加の小型機群による追尾弾"}, "satellite": {"name": "オービタルレイ", "icon": "◎", "color": "#d1b5ff", "desc": "衛星間を連結するレーザー"}, "blade": {"name": "ファントムブレード", "icon": "◈", "color": "#ffa8d7", "desc": "周回刃から外側へ斬撃を放つ"}, "missileSat": {"name": "メテオクラスター", "icon": "△", "color": "#ffd288", "desc": "複数目標へのミサイルの雨"}, "tesla": {"name": "テスラケージ", "icon": "ϟ", "color": "#fff393", "desc": "衛星を結ぶ電撃結界"}, "support": {"name": "マザーシップ", "icon": "✚", "color": "#a6ffd0", "desc": "小型支援機を増援・補給パルス"}, "barrier": {"name": "イージスシステム", "icon": "⬡", "color": "#9affde", "desc": "バリア容量増加・吸収時に反撃波"}, "shock": {"name": "EMPテンペスト", "icon": "◉", "color": "#89c9ff", "desc": "多重衝撃波で敵を麻痺"}, "plasma": {"name": "ヘルファイア", "icon": "✺", "color": "#ff8eb0", "desc": "移動経路に燃焼領域を生成"}, "gravity": {"name": "ブラックホール", "icon": "⊙", "color": "#bb8eff", "desc": "広範囲吸引後に大爆発"}, "photon": {"name": "ハイペリオン", "icon": "☼", "color": "#b7faff", "desc": "時間差で三重の拡散光輪"}, "reactor": {"name": "メルトダウン", "icon": "✹", "color": "#ff8a8a", "desc": "周期的に超広範囲爆発"}},
  zones:{startStage:2,radius:76,healPerSecond:6,speedBonus:.35,speedDuration:3,damage:20,power:2},
  upgrades:UPGRADES
};
