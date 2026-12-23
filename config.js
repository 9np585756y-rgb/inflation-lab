// 仮のバランス設定。変更はここから。
export const CONFIG = {
  player: { maxHP:100, attack:10, rate:1, range:190, shots:1 },
  arena: { size:640, contactRadius:24 },
  enemy: { hp:8, hpGrowth:1.22, speed:42, speedGrowth:1.025, damage:5, damageGrowth:1.12, minSpawn:0.22, spawnInterval:0.9, spawnGrowth:0.96 },
  stage: { baseKills:12, extraKills:4, maxKills:80, healFraction:0.12 },
  limits: { maxRate:20, maxShots:16, maxRange:400, maxStage:150 },
  upgrades: [
    {id:'power', name:'火力増幅', icon:'✦', description:'攻撃力 +50%', factor:1.5},
    {id:'speed', name:'高速連射', icon:'⚡', description:'攻撃速度 +30%', factor:1.3},
    {id:'range', name:'射程拡張', icon:'◎', description:'射程 +20%', factor:1.2},
    {id:'shots', name:'追加射撃', icon:'↗', description:'同時発射数 +1', amount:1},
    {id:'heal', name:'再生装甲', icon:'✚', description:'最大HP +25%・最大HPの25%回復', factor:1.25},
    {id:'overdrive', name:'破壊増幅', icon:'◆', description:'攻撃力 +100%', factor:2}
  ]
};
