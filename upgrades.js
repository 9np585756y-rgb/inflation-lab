export const RARITIES=[
 {name:'COMMON',cost:0,color:'#c3cbd3'},
 {name:'RARE',cost:1,color:'#65b4ff'},
 {name:'EPIC',cost:3,color:'#cf95ff'},
 {name:'LEGENDARY',cost:5,color:'#ffd16e'}
];
export const UPGRADES=[
 {
  "id": "power",
  "category": "base",
  "name": "出力増幅",
  "effect": "全兵器攻撃力",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "unit": "%"
 },
 {
  "id": "speed",
  "category": "base",
  "name": "高速処理",
  "effect": "全兵器攻撃速度",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "%"
 },
 {
  "id": "range",
  "category": "base",
  "name": "広域照準",
  "effect": "射程",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "unit": "%"
 },
 {
  "id": "crit",
  "category": "base",
  "name": "精密照準",
  "effect": "会心率（ポイント）",
  "values": [
   8,
   12,
   16,
   24
  ],
  "unit": "pt"
 },
 {
  "id": "critDamage",
  "category": "base",
  "name": "臨界出力",
  "effect": "会心ダメージ（ポイント）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "pt"
 },
 {
  "id": "hp",
  "category": "base",
  "name": "耐久強化",
  "effect": "最大HP",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "unit": "%"
 },
 {
  "id": "armor",
  "category": "base",
  "name": "強化装甲",
  "effect": "軽減率（ポイント）",
  "values": [
   8,
   12,
   16,
   24
  ],
  "unit": "pt"
 },
 {
  "id": "regen",
  "category": "base",
  "name": "自己修復",
  "effect": "毎秒最大HP回復",
  "values": [
   1,
   1.5,
   2,
   3
  ],
  "unit": "%"
 },
 {
  "id": "leech",
  "category": "base",
  "name": "吸収回路",
  "effect": "実与ダメージ吸収率（ポイント）",
  "values": [
   0.5,
   0.75,
   1,
   1.5
  ],
  "unit": "pt"
 },
 {
  "id": "xp",
  "category": "base",
  "name": "学習システム",
  "effect": "XP獲得量",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "unit": "%"
 },
 {
  "id": "directPower",
  "category": "group",
  "name": "直接攻撃・火力",
  "effect": "火力",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "pulse",
   "laser",
   "chain"
  ]
 },
 {
  "id": "directCount",
  "category": "group",
  "name": "直接攻撃・発射数（発）",
  "effect": "発射数（発）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "発",
  "targets": [
   "pulse",
   "laser",
   "chain"
  ]
 },
 {
  "id": "pierce",
  "category": "group",
  "name": "直接攻撃・貫通数（体）",
  "effect": "貫通数（体）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "体",
  "targets": [
   "pulse"
  ]
 },
 {
  "id": "projectileSpeed",
  "category": "group",
  "name": "直接攻撃・弾速",
  "effect": "弾速",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "%",
  "targets": [
   "pulse"
  ]
 },
 {
  "id": "orbitPower",
  "category": "group",
  "name": "衛星・火力",
  "effect": "火力",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "drone",
   "satellite",
   "blade"
  ]
 },
 {
  "id": "orbitCount",
  "category": "group",
  "name": "衛星・展開数（機）",
  "effect": "展開数（機）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "機",
  "targets": [
   "drone",
   "satellite",
   "blade"
  ]
 },
 {
  "id": "orbitSpeed",
  "category": "group",
  "name": "衛星・周回速度",
  "effect": "周回速度",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "unit": "%",
  "targets": [
   "drone",
   "satellite",
   "blade"
  ]
 },
 {
  "id": "orbitRadius",
  "category": "group",
  "name": "衛星・周回半径",
  "effect": "周回半径",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "unit": "%",
  "targets": [
   "drone",
   "satellite",
   "blade"
  ]
 },
 {
  "id": "fieldPower",
  "category": "group",
  "name": "フィールド・火力",
  "effect": "火力",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "shock",
   "plasma"
  ]
 },
 {
  "id": "fieldRange",
  "category": "group",
  "name": "フィールド・範囲",
  "effect": "範囲",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "%",
  "targets": [
   "shock",
   "plasma"
  ]
 },
 {
  "id": "fieldDuration",
  "category": "group",
  "name": "フィールド・持続時間",
  "effect": "持続時間",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "%",
  "targets": [
   "plasma"
  ]
 },
 {
  "id": "fieldRate",
  "category": "group",
  "name": "フィールド・発動速度",
  "effect": "発動速度",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "unit": "%",
  "targets": [
   "shock",
   "plasma"
  ]
 },
 {
  "id": "pulseCount",
  "category": "weapon",
  "name": "パルス・弾数（発）",
  "effect": "弾数（発）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "発",
  "targets": [
   "pulse"
  ]
 },
 {
  "id": "bounce",
  "category": "weapon",
  "name": "パルス・跳弾数（回）",
  "effect": "跳弾数（回）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "回",
  "targets": [
   "pulse"
  ]
 },
 {
  "id": "pulseBlast",
  "category": "weapon",
  "name": "パルス・着弾爆発：元ダメージ比",
  "effect": "着弾爆発：元ダメージ比",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "%",
  "targets": [
   "pulse"
  ]
 },
 {
  "id": "laserCount",
  "category": "weapon",
  "name": "レーザー・照射本数（本）",
  "effect": "照射本数（本）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "本",
  "targets": [
   "laser"
  ]
 },
 {
  "id": "laserWidth",
  "category": "weapon",
  "name": "レーザー・太さ",
  "effect": "太さ",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "laser"
  ]
 },
 {
  "id": "laserRepeat",
  "category": "weapon",
  "name": "レーザー・追加照射（回）",
  "effect": "追加照射（回）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "回",
  "targets": [
   "laser"
  ]
 },
 {
  "id": "chainCount",
  "category": "weapon",
  "name": "連鎖電撃・連鎖数（体）",
  "effect": "連鎖数（体）",
  "values": [
   2,
   3,
   4,
   6
  ],
  "unit": "体",
  "targets": [
   "chain"
  ]
 },
 {
  "id": "chainRange",
  "category": "weapon",
  "name": "連鎖電撃・連鎖距離",
  "effect": "連鎖距離",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "%",
  "targets": [
   "chain"
  ]
 },
 {
  "id": "stun",
  "category": "weapon",
  "name": "連鎖電撃・麻痺時間（秒）",
  "effect": "麻痺時間（秒）",
  "values": [
   0.2,
   0.3,
   0.4,
   0.6
  ],
  "unit": "秒",
  "targets": [
   "chain"
  ]
 },
 {
  "id": "droneCount",
  "category": "weapon",
  "name": "ドローン・機数（機）",
  "effect": "機数（機）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "機",
  "targets": [
   "drone"
  ]
 },
 {
  "id": "droneRate",
  "category": "weapon",
  "name": "ドローン・攻撃速度",
  "effect": "攻撃速度",
  "values": [
   35,
   52.5,
   70,
   105
  ],
  "unit": "%",
  "targets": [
   "drone"
  ]
 },
 {
  "id": "retarget",
  "category": "weapon",
  "name": "ドローン・追尾弾の再捕捉回数",
  "effect": "追尾弾の再捕捉回数",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "",
  "targets": [
   "drone"
  ]
 },
 {
  "id": "satelliteCount",
  "category": "weapon",
  "name": "レーザー衛星・衛星数（機）",
  "effect": "衛星数（機）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "機",
  "targets": [
   "satellite"
  ]
 },
 {
  "id": "sweep",
  "category": "weapon",
  "name": "レーザー衛星・レーザー掃射角度（度）",
  "effect": "レーザー掃射角度（度）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "unit": "°",
  "targets": [
   "satellite"
  ]
 },
 {
  "id": "bladeSize",
  "category": "weapon",
  "name": "ブレード・刃のサイズ",
  "effect": "刃のサイズ",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "%",
  "targets": [
   "blade"
  ]
 },
 {
  "id": "bladeCount",
  "category": "weapon",
  "name": "ブレード・刃数（枚）",
  "effect": "刃数（枚）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "unit": "枚",
  "targets": [
   "blade"
  ]
 },
 {
  "id": "bladeSpeed",
  "category": "weapon",
  "name": "ブレード・回転速度",
  "effect": "回転速度",
  "values": [
   35,
   52.5,
   70,
   105
  ],
  "unit": "%",
  "targets": [
   "blade"
  ]
 },
 {
  "id": "shieldCapacity",
  "category": "weapon",
  "name": "バリア・容量",
  "effect": "容量",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "barrier"
  ]
 },
 {
  "id": "shieldRegen",
  "category": "weapon",
  "name": "バリア・再生速度",
  "effect": "再生速度",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "barrier"
  ]
 },
 {
  "id": "reflect",
  "category": "weapon",
  "name": "バリア・吸収量に対する反撃倍率",
  "effect": "吸収量に対する反撃倍率",
  "values": [
   100,
   150,
   200,
   300
  ],
  "unit": "%",
  "targets": [
   "barrier"
  ]
 },
 {
  "id": "shockRange",
  "category": "weapon",
  "name": "衝撃波・範囲",
  "effect": "範囲",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "%",
  "targets": [
   "shock"
  ]
 },
 {
  "id": "knockback",
  "category": "weapon",
  "name": "衝撃波・押し戻し距離（画面座標）",
  "effect": "押し戻し距離（画面座標）",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "",
  "targets": [
   "shock"
  ]
 },
 {
  "id": "shockEcho",
  "category": "weapon",
  "name": "衝撃波・追加波の威力（元ダメージ比）",
  "effect": "追加波の威力（元ダメージ比）",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "%",
  "targets": [
   "shock"
  ]
 },
 {
  "id": "plasmaRange",
  "category": "weapon",
  "name": "プラズマ・範囲",
  "effect": "範囲",
  "values": [
   30,
   45,
   60,
   90
  ],
  "unit": "%",
  "targets": [
   "plasma"
  ]
 },
 {
  "id": "plasmaPower",
  "category": "weapon",
  "name": "プラズマ・継続火力",
  "effect": "継続火力",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%",
  "targets": [
   "plasma"
  ]
 },
 {
  "id": "slow",
  "category": "weapon",
  "name": "プラズマ・減速率（ポイント）",
  "effect": "減速率（ポイント）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "unit": "pt",
  "targets": [
   "plasma"
  ]
 },
 {
  "id": "deathBlast",
  "category": "special",
  "name": "連鎖爆発",
  "effect": "撃破時爆発：敵最大HP比",
  "values": [
   10,
   15,
   20,
   30
  ],
  "unit": "%"
 },
 {
  "id": "overclock",
  "category": "special",
  "name": "オーバークロック",
  "effect": "開始5秒の攻撃速度",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%"
 },
 {
  "id": "lastStand",
  "category": "special",
  "name": "ラストスタンド",
  "effect": "低HP時最大火力増",
  "values": [
   50,
   75,
   100,
   150
  ],
  "unit": "%"
 },
 {
  "id": "deathCharge",
  "category": "special",
  "name": "デスチャージ",
  "effect": "10討伐ごとの衝撃波：パルス基礎攻撃比",
  "values": [
   100,
   150,
   200,
   300
  ],
  "unit": "%"
 },
 {
  "id": "giant",
  "category": "special",
  "name": "巨体特効",
  "effect": "エリート・ボスへの与ダメージ",
  "values": [
   40,
   60,
   80,
   120
  ],
  "unit": "%"
 },
 {
  "id": "overdrive",
  "category": "special",
  "name": "過剰出力",
  "effect": "最大HP−15%の代わりに火力上昇",
  "values": [
   35,
   52.5,
   70,
   105
  ],
  "unit": "%"
 }
];
export function describe(u,rank){const v=u.values[rank];return u.effect+' '+(u.id==='overdrive'?'':'＋')+v+u.unit+(u.id==='overdrive'?'（獲得ごとに最大HP−15%）':'')}
