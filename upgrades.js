export const RARITIES=[{name:'COMMON',cost:0,color:'#c3cbd3'},{name:'RARE',cost:1,color:'#65b4ff'},{name:'EPIC',cost:3,color:'#cf95ff'},{name:'LEGENDARY',cost:5,color:'#ffd16e'}];
export const DECKS=["レーザー特化","衛星艦隊","高速連射","連鎖電撃","爆発連鎖","フィールド制圧","バリア反撃","重力制御","会心特化","背水特化","高速機動","回避反撃","資源回収"];
export const UPGRADES=[
 {
  "id": "power",
  "category": "共通",
  "name": "出力増幅",
  "effect": "全兵器攻撃力増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "共通",
   "火力"
  ]
 },
 {
  "id": "speed",
  "category": "共通",
  "name": "高速処理",
  "effect": "全兵器攻撃速度増加（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "共通",
   "高速連射"
  ]
 },
 {
  "id": "range",
  "category": "共通",
  "name": "広域照準",
  "effect": "射程増加（%）",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "tags": [
   "共通",
   "フィールド制圧"
  ]
 },
 {
  "id": "hp",
  "category": "共通",
  "name": "耐久強化",
  "effect": "最大HP増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "共通",
   "バリア反撃"
  ]
 },
 {
  "id": "armor",
  "category": "共通",
  "name": "強化装甲",
  "effect": "被ダメージ軽減率（pt）",
  "values": [
   8,
   12,
   16,
   24
  ],
  "tags": [
   "共通",
   "バリア反撃",
   "背水特化"
  ]
 },
 {
  "id": "regen",
  "category": "共通",
  "name": "自己修復",
  "effect": "毎秒最大HP回復（%）",
  "values": [
   1,
   1.5,
   2,
   3
  ],
  "tags": [
   "共通",
   "バリア反撃"
  ]
 },
 {
  "id": "leech",
  "category": "共通",
  "name": "吸収回路",
  "effect": "実与ダメージのHP吸収率（pt）",
  "values": [
   0.5,
   0.75,
   1,
   1.5
  ],
  "tags": [
   "共通"
  ]
 },
 {
  "id": "xp",
  "category": "共通",
  "name": "学習システム",
  "effect": "XP獲得量増加（%）",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "tags": [
   "共通"
  ]
 },
 {
  "id": "giant",
  "category": "共通",
  "name": "巨体特効",
  "effect": "エリート・ボスへのダメージ増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "共通",
   "会心特化"
  ]
 },
 {
  "id": "execute",
  "category": "共通",
  "name": "処刑回路",
  "effect": "HP30%以下の敵へのダメージ増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "共通"
  ]
 },
 {
  "id": "laserCount",
  "category": "レーザー特化",
  "name": "多重照射",
  "effect": "レーザー本数追加（本）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "tags": [
   "レーザー特化"
  ],
  "targets": [
   "laser",
   "satellite",
   "photon"
  ]
 },
 {
  "id": "laserWidth",
  "category": "レーザー特化",
  "name": "広域光線",
  "effect": "レーザー幅増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "レーザー特化"
  ],
  "targets": [
   "laser",
   "satellite",
   "photon"
  ]
 },
 {
  "id": "focus",
  "category": "レーザー特化",
  "name": "光学集中",
  "effect": "同一敵に対する連続命中1回ごとのダメージ増加（%）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "tags": [
   "レーザー特化",
   "会心特化"
  ],
  "targets": [
   "laser",
   "satellite",
   "photon"
  ]
 },
 {
  "id": "laserRepeat",
  "category": "レーザー特化",
  "name": "再照射",
  "effect": "レーザー攻撃時の追加照射発生率（pt）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "レーザー特化"
  ],
  "targets": [
   "laser",
   "satellite",
   "photon"
  ]
 },
 {
  "id": "orbitCount",
  "category": "衛星艦隊",
  "name": "増援展開",
  "effect": "各衛星兵器の展開数追加（機）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "tags": [
   "衛星艦隊"
  ],
  "targets": [
   "drone",
   "satellite",
   "blade",
   "missileSat",
   "tesla",
   "support"
  ]
 },
 {
  "id": "orbitSpeed",
  "category": "衛星艦隊",
  "name": "高速軌道",
  "effect": "周回速度増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "衛星艦隊"
  ],
  "targets": [
   "drone",
   "satellite",
   "blade",
   "missileSat",
   "tesla",
   "support"
  ]
 },
 {
  "id": "fleet",
  "category": "衛星艦隊",
  "name": "艦隊共鳴",
  "effect": "展開衛星1機ごとの全兵器火力増加（%）",
  "values": [
   4,
   6,
   8,
   12
  ],
  "tags": [
   "衛星艦隊",
   "高速連射"
  ]
 },
 {
  "id": "teamwork",
  "category": "衛星艦隊",
  "name": "共同作戦",
  "effect": "攻撃衛星の追加攻撃発生率（pt）",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "tags": [
   "衛星艦隊",
   "高速連射"
  ],
  "targets": [
   "drone",
   "satellite",
   "blade",
   "missileSat",
   "tesla"
  ]
 },
 {
  "id": "pulseCount",
  "category": "高速連射",
  "name": "多重射撃",
  "effect": "弾丸系・ミサイル系の発射数追加（発）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "tags": [
   "高速連射"
  ],
  "targets": [
   "pulse",
   "drone",
   "missile",
   "missileSat",
   "void"
  ]
 },
 {
  "id": "projectileSpeed",
  "category": "高速連射",
  "name": "高速弾",
  "effect": "飛翔弾の弾速増加（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "高速連射"
  ],
  "targets": [
   "pulse",
   "drone",
   "missile",
   "missileSat",
   "void"
  ]
 },
 {
  "id": "accelerate",
  "category": "高速連射",
  "name": "加速回路",
  "effect": "連続攻撃1回ごとの攻撃速度増加（%）",
  "values": [
   2,
   3,
   4,
   6
  ],
  "tags": [
   "高速連射"
  ]
 },
 {
  "id": "followup",
  "category": "高速連射",
  "name": "追撃回路",
  "effect": "基礎攻撃10回ごとの追加攻撃数（回）",
  "values": [
   1,
   2,
   3,
   4
  ],
  "tags": [
   "高速連射",
   "会心特化"
  ]
 },
 {
  "id": "chainCount",
  "category": "連鎖電撃",
  "name": "多重伝導",
  "effect": "電撃の連鎖対象追加（体）",
  "values": [
   2,
   3,
   4,
   6
  ],
  "tags": [
   "連鎖電撃"
  ],
  "targets": [
   "chain",
   "tesla"
  ]
 },
 {
  "id": "chainRange",
  "category": "連鎖電撃",
  "name": "広域伝導",
  "effect": "電撃連鎖距離増加（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "連鎖電撃"
  ],
  "targets": [
   "chain",
   "tesla"
  ]
 },
 {
  "id": "stunChance",
  "category": "連鎖電撃",
  "name": "感電回路",
  "effect": "攻撃命中時の麻痺発生率（pt）",
  "values": [
   8,
   12,
   16,
   24
  ],
  "tags": [
   "連鎖電撃",
   "重力制御"
  ]
 },
 {
  "id": "overcurrent",
  "category": "連鎖電撃",
  "name": "過電流",
  "effect": "麻痺中の敵へのダメージ増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "連鎖電撃",
   "会心特化"
  ]
 },
 {
  "id": "deathBlast",
  "category": "爆発連鎖",
  "name": "撃破爆発",
  "effect": "敵最大HPに対する爆発ダメージ比（%）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "tags": [
   "爆発連鎖",
   "フィールド制圧"
  ]
 },
 {
  "id": "blastPower",
  "category": "爆発連鎖",
  "name": "高性能爆薬",
  "effect": "爆発威力増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "爆発連鎖"
  ]
 },
 {
  "id": "blastRange",
  "category": "爆発連鎖",
  "name": "拡散爆薬",
  "effect": "爆発半径増加（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "爆発連鎖",
   "フィールド制圧"
  ]
 },
 {
  "id": "induction",
  "category": "爆発連鎖",
  "name": "誘爆反応",
  "effect": "爆発連鎖1世代ごとの威力増加（%）",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "tags": [
   "爆発連鎖"
  ]
 },
 {
  "id": "fieldRange",
  "category": "フィールド制圧",
  "name": "領域拡張",
  "effect": "範囲攻撃半径増加（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "フィールド制圧"
  ]
 },
 {
  "id": "fieldDuration",
  "category": "フィールド制圧",
  "name": "持続領域",
  "effect": "持続範囲攻撃の効果時間増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "フィールド制圧"
  ],
  "targets": [
   "plasma",
   "gravity",
   "reactor",
   "void"
  ]
 },
 {
  "id": "fieldRepeat",
  "category": "フィールド制圧",
  "name": "多重領域",
  "effect": "範囲攻撃の追加発動率（pt）",
  "values": [
   15,
   22.5,
   30,
   45
  ],
  "tags": [
   "フィールド制圧"
  ]
 },
 {
  "id": "densityBonus",
  "category": "フィールド制圧",
  "name": "密集特効",
  "effect": "範囲内の敵1体ごとの範囲ダメージ増加（%）",
  "values": [
   3,
   4.5,
   6,
   9
  ],
  "tags": [
   "フィールド制圧",
   "重力制御"
  ]
 },
 {
  "id": "shieldCapacity",
  "category": "バリア反撃",
  "name": "多層装甲",
  "effect": "バリア容量増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "バリア反撃"
  ],
  "targets": [
   "barrier",
   "support"
  ]
 },
 {
  "id": "shieldRegen",
  "category": "バリア反撃",
  "name": "急速再生",
  "effect": "バリア再生速度増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "バリア反撃"
  ],
  "targets": [
   "barrier",
   "support"
  ]
 },
 {
  "id": "reflect",
  "category": "バリア反撃",
  "name": "反射回路",
  "effect": "バリアが吸収したダメージに対する反撃比（%）",
  "values": [
   100,
   150,
   200,
   300
  ],
  "tags": [
   "バリア反撃",
   "背水特化"
  ],
  "targets": [
   "barrier",
   "support"
  ]
 },
 {
  "id": "shieldBurst",
  "category": "バリア反撃",
  "name": "破壊衝動",
  "effect": "バリア最大容量に対する消滅時衝撃波ダメージ比（%）",
  "values": [
   150,
   225,
   300,
   450
  ],
  "tags": [
   "バリア反撃"
  ],
  "targets": [
   "barrier",
   "support"
  ]
 },
 {
  "id": "gravityPower",
  "category": "重力制御",
  "name": "重力増幅",
  "effect": "引き寄せ速度増加（%）",
  "values": [
   25,
   37.5,
   50,
   75
  ],
  "tags": [
   "重力制御"
  ]
 },
 {
  "id": "slow",
  "category": "重力制御",
  "name": "重力汚染",
  "effect": "攻撃命中時の敵減速率（pt）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "tags": [
   "重力制御",
   "フィールド制圧"
  ]
 },
 {
  "id": "compress",
  "category": "重力制御",
  "name": "圧縮破壊",
  "effect": "近隣の敵1体ごとの対象へのダメージ増加（%）",
  "values": [
   4,
   6,
   8,
   12
  ],
  "tags": [
   "重力制御",
   "フィールド制圧"
  ]
 },
 {
  "id": "singularity",
  "category": "重力制御",
  "name": "特異点生成",
  "effect": "20討伐ごとの重力場持続時間（秒）",
  "values": [
   1,
   1.5,
   2,
   3
  ],
  "tags": [
   "重力制御",
   "爆発連鎖"
  ]
 },
 {
  "id": "crit",
  "category": "会心特化",
  "name": "精密照準",
  "effect": "会心率（pt）",
  "values": [
   8,
   12,
   16,
   24
  ],
  "tags": [
   "会心特化",
   "高速連射"
  ]
 },
 {
  "id": "critDamage",
  "category": "会心特化",
  "name": "臨界出力",
  "effect": "会心ダメージ倍率への加算（pt）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "会心特化"
  ]
 },
 {
  "id": "supercrit",
  "category": "会心特化",
  "name": "超会心",
  "effect": "会心時にさらに2倍になる確率（pt）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "tags": [
   "会心特化"
  ]
 },
 {
  "id": "critChain",
  "category": "会心特化",
  "name": "臨界連鎖",
  "effect": "会心時の追加ダメージ比（%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "会心特化",
   "高速連射"
  ]
 },
 {
  "id": "lastStand",
  "category": "背水特化",
  "name": "ラストスタンド",
  "effect": "HP低下に応じた最大火力増加（%）",
  "values": [
   50,
   75,
   100,
   150
  ],
  "tags": [
   "背水特化"
  ]
 },
 {
  "id": "berserk",
  "category": "背水特化",
  "name": "暴走回路",
  "effect": "HP低下に応じた最大攻撃速度増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "背水特化"
  ]
 },
 {
  "id": "lastArmor",
  "category": "背水特化",
  "name": "限界防衛",
  "effect": "HP低下に応じた最大軽減率（pt）",
  "values": [
   12,
   18,
   24,
   36
  ],
  "tags": [
   "背水特化"
  ]
 },
 {
  "id": "overdrive",
  "category": "背水特化",
  "name": "過剰出力",
  "effect": "最大HP15%減少と引き換えの全兵器火力増加（%）",
  "values": [
   35,
   52.5,
   70,
   105
  ],
  "tags": [
   "背水特化",
   "会心特化"
  ]
 },
 {
  "id": "overclock",
  "category": "その他・特殊",
  "name": "オーバークロック",
  "effect": "各ステージ開始5秒間の攻撃速度増加（%）",
  "values": [
   40,
   60,
   80,
   120
  ],
  "tags": [
   "その他・特殊",
   "高速連射"
  ]
 },
 {
  "id": "emergency",
  "category": "その他・特殊",
  "name": "緊急起動",
  "effect": "ラン中1回限定の致死回避時HP回復（最大HP比%）",
  "values": [
   20,
   30,
   40,
   60
  ],
  "tags": [
   "その他・特殊",
   "背水特化"
  ]
 },
 {
  "id": "battleLearn",
  "category": "その他・特殊",
  "name": "戦闘学習",
  "effect": "同一ステージ討伐10体ごとの火力増加（%）",
  "values": [
   5,
   7.5,
   10,
   15
  ],
  "tags": [
   "その他・特殊"
  ]
 },
 {
  "id": "timePower",
  "category": "その他・特殊",
  "name": "時間加速",
  "effect": "同一ステージ経過5秒ごとの火力増加（%）",
  "values": [
   10,
   15,
   20,
   30
  ],
  "tags": [
   "その他・特殊"
  ]
 },
 {
  "id": "weaponResonance",
  "category": "その他・特殊",
  "name": "兵器共鳴",
  "effect": "装備する異なる兵器1種ごとの火力増加（%）",
  "values": [
   5,
   7.5,
   10,
   15
  ],
  "tags": [
   "その他・特殊"
  ]
 },
 {
  "id": "invest",
  "category": "その他・特殊",
  "name": "集中投資",
  "effect": "取得時に選んだ1兵器の火力増加（%）",
  "values": [
   60,
   90,
   120,
   180
  ],
  "tags": [
   "その他・特殊",
   "火力"
  ]
 },
{"id": "moveSpeed", "category": "高速機動", "name": "機動力増幅", "effect": "移動速度増加（%）", "values": [15, 22.5, 30, 45], "tags": ["高速機動"]},
{"id": "kinetic", "category": "高速機動", "name": "運動エネルギー", "effect": "移動中の全兵器火力増加（%）", "values": [30, 45, 60, 90], "tags": ["高速機動"]},
{"id": "moveAccel", "category": "高速機動", "name": "加速駆動", "effect": "連続移動1秒ごとに速度増加・10秒上限（%）", "values": [5, 7.5, 10, 15], "tags": ["高速機動"]},
{"id": "trail", "category": "高速機動", "name": "残光軌跡", "effect": "移動軌跡の持続ダメージ・基準火力比（%）", "values": [20, 30, 40, 60], "tags": ["高速機動"]},
{"id": "phase", "category": "回避反撃", "name": "位相回避", "effect": "被弾後無敵時間延長（秒）", "values": [0.2, 0.3, 0.4, 0.6], "tags": ["回避反撃"]},
{"id": "evadeRate", "category": "回避反撃", "name": "反応加速", "effect": "ニアミス後3秒間の攻撃速度増加（%）", "values": [30, 45, 60, 90], "tags": ["回避反撃"]},
{"id": "evadePulse", "category": "回避反撃", "name": "カウンターパルス", "effect": "ニアミス時の衝撃波・基準火力比（%）", "values": [100, 150, 200, 300], "tags": ["回避反撃"]},
{"id": "evadePower", "category": "回避反撃", "name": "精密回避", "effect": "ステージ中ニアミス1回ごとの火力増加（%）", "values": [2, 3, 4, 6], "tags": ["回避反撃"]},
{"id": "magnet", "category": "資源回収", "name": "磁力回収", "effect": "アイテム回収半径増加（%）", "values": [40, 60, 80, 120], "tags": ["資源回収"]},
{"id": "recoveryDrop", "category": "資源回収", "name": "再生資源", "effect": "回復アイテム出現率増加（%）", "values": [25, 37.5, 50, 75], "tags": ["資源回収"]},
{"id": "pickupPower", "category": "資源回収", "name": "資源変換", "effect": "ステージ中回収1個ごとの火力増加（%）", "values": [5, 7.5, 10, 15], "tags": ["資源回収"]},
{"id": "overheal", "category": "資源回収", "name": "過剰回復", "effect": "回復超過分を一時バリアへ変換（%）", "values": [50, 75, 100, 150], "tags": ["資源回収"]}
];
export function describe(u,rank){return u.effect+' ＋'+u.values[rank]}
