/**
 * 《我要验牌》- 肉鸽游戏曲线设计
 * 参考：杀戮尖塔、以撒的结合、Hades、Vampire Survivors
 */

// ========== 阶段划分（参考杀戮尖塔） ==========

export type GamePhase = 'early' | 'mid' | 'late' | 'endless';

export const PHASE_CONFIG = {
  early: {
    waves: [1, 5],
    name: '建立基础',
    description: '学习游戏机制，建立初始防御',
    // 前期特点：宽松的难度，引导玩家学习
    hpMultiplier: 0.8,        // 敌人血量降低
    spawnRateMultiplier: 0.9, // 生成速度降低
    dropBonus: 1.2,           // 掉落加成
    // 前期保证
    guaranteedUpgrades: 2,    // 前2波必定出升级
    guaranteedCards: 3,       // 前3波抽牌必有好牌
  },
  mid: {
    waves: [6, 15],
    name: '选择Build',
    description: '确定发展方向，挑战精英敌人',
    hpMultiplier: 1.0,
    spawnRateMultiplier: 1.0,
    dropBonus: 1.0,
    // 中期特点：选择多样性
    upgradeChoices: 4,        // 升级选择从3变4
    eliteChance: 0.2,         // 20%精英几率
    miniBossEvery: 5,         // 每5波小Boss
  },
  late: {
    waves: [16, 30],
    name: 'Build成型',
    description: '发挥协同效应，挑战强大Boss',
    hpMultiplier: 1.3,
    spawnRateMultiplier: 1.2,
    dropBonus: 0.9,
    // 后期特点：高难度高回报
    upgradeQualityBoost: 1.5, // 升级品质提升
    bossEvery: 5,             // 每5波Boss
    guaranteedLegendary: 20,  // 20波必出传奇
  },
  endless: {
    waves: [31, Infinity],
    name: '无尽挑战',
    description: '测试极限，追求高分',
    hpMultiplier: 2.0,
    spawnRateMultiplier: 1.5,
    dropBonus: 0.8,
    // 无尽模式：指数增长
    difficultyGrowth: 1.05,   // 每波难度+5%
  },
};

// ========== 波次难度曲线 ==========

export const WAVE_DIFFICULTY = {
  // HP缩放公式：baseHp * (scalingBase ^ (wave - 1)) * phaseMultiplier
  hpScaling: {
    base: 1.12,              // 基础缩放（比原来的1.15更平缓）
    softCap: 50,             // 软上限波次
    softCapReduction: 0.02,  // 软上限后缩放降低
  },
  
  // 敌人数量曲线
  enemyCount: {
    base: 5,                 // 基础数量
    perWave: 1.5,            // 每波增加
    maxPerWave: 50,          // 单波上限
  },
  
  // 生成速度曲线
  spawnRate: {
    base: 80,                // 基础帧数（约1.3秒）
    min: 15,                 // 最小帧数（0.25秒）
    decay: 2,                // 每波减少帧数
  },
  
  // 波次时长
  waveDuration: {
    base: 1200,              // 基础帧数（20秒）
    growth: 150,             // 每波增加帧数
    max: 3600,               // 最大帧数（60秒）
  },
};

// ========== 经济曲线（参考Vampire Survivors） ==========

export const ECONOMY_CURVE = {
  // 矿石获取
  ore: {
    baseDrop: 1,             // 基础掉落
    eliteBonus: 3,           // 精英加成
    bossBonus: 10,           // Boss加成
    waveMultiplier: 1.02,    // 每波倍率
    playerMultiplier: 1.0,   // 玩家加成（升级获得）
  },
  
  // 建造成本
  buildCost: {
    dealer: 25,              // 荷官成本
    dice: 60,                // 骰子塔成本
    roulette: 100,           // 轮盘成本
    slot: 80,                // 老虎机成本
    // 成本随波次增加（控制节奏）
    waveScaling: 1.02,       // 每波成本+2%
    maxScaling: 2.0,         // 最大翻倍
  },
  
  // 升级成本（Meta商店）
  upgradeCost: {
    base: 100,
    growth: 1.5,             // 每级成本x1.5
    max: 5000,
  },
};

// ========== 升级稀有度曲线 ==========

export const UPGRADE_RARITY_CURVE = {
  // 基础权重
  baseWeights: {
    common: 40,
    uncommon: 30,
    rare: 20,
    epic: 8,
    legendary: 1.8,
    mythic: 0.2,
  },
  
  // 波次调整（后期稀有升级更容易出现）
  waveAdjustments: [
    { wave: 5, adjustments: { rare: 5 } },
    { wave: 10, adjustments: { rare: 5, epic: 3 } },
    { wave: 15, adjustments: { epic: 5, legendary: 1 } },
    { wave: 20, adjustments: { legendary: 3, mythic: 0.5 } },
    { wave: 25, adjustments: { legendary: 5, mythic: 1 } },
    { wave: 30, adjustments: { legendary: 8, mythic: 2 } },
  ],
  
  // 保底系统（避免长时间无稀有）
  pitySystem: {
    commonPity: 5,           // 5次普通后必出稀有
    rarePity: 15,            // 15次无稀有后必出稀有
    legendaryPity: 30,       // 30次后必出传奇
    mythicPity: 100,         // 100次后必出神话
  },
};

// ========== Boss战设计 ==========

export const BOSS_DESIGN = {
  // Boss波次
  bossWaves: [5, 10, 15, 20, 25, 30],
  
  // Boss血量公式：baseHp * (scaling ^ bossIndex) * phaseMultiplier
  bosses: [
    { wave: 5, name: '鲸鱼大佬', hp: 500, type: 'boss_whale', reward: { ore: 50, entropy: 20 } },
    { wave: 10, name: '鲨鱼庄家', hp: 800, type: 'boss_shark', reward: { ore: 100, entropy: 40 } },
    { wave: 15, name: '荷官之王', hp: 1200, type: 'boss_dealer', reward: { ore: 200, entropy: 80 } },
    { wave: 20, name: '赌场之主', hp: 2000, type: 'boss_house', reward: { ore: 500, entropy: 150 } },
    { wave: 25, name: '深渊领主', hp: 3500, type: 'boss_abyss', reward: { ore: 1000, entropy: 300 } },
    { wave: 30, name: '终极赌神', hp: 5000, type: 'boss_final', reward: { ore: 2000, entropy: 500 } },
  ],
  
  // Boss前波次提示
  bossWarning: {
    wavesBefore: 1,          // 提前1波提示
    text: 'Boss即将到来，做好准备！',
    showIndicator: true,     // 显示倒计时
  },
};

// ========== 精英敌人设计 ==========

export const ELITE_DESIGN = {
  // 精英出现频率
  eliteChance: {
    early: 0.05,             // 前期5%
    mid: 0.15,               // 中期15%
    late: 0.25,              // 后期25%
  },
  
  // 精英类型
  eliteTypes: [
    { name: '精英骰子', hpMult: 2, damageMult: 1.5, dropMult: 3, special: 'dice_high' },
    { name: '黄金筹码', hpMult: 1.5, damageMult: 1, dropMult: 5, special: 'high_drop' },
    { name: '狂暴者', hpMult: 1.2, damageMult: 2, dropMult: 2, special: 'berserk' },
    { name: '装甲兵', hpMult: 3, damageMult: 0.8, dropMult: 2, special: 'armored' },
    { name: '分裂者', hpMult: 1.5, damageMult: 1, dropMult: 2, special: 'split' },
  ],
  
  // 精英光环效果
  eliteAuras: [
    { name: '加速光环', effect: 'speed_boost', radius: 100, value: 1.3 },
    { name: '防御光环', effect: 'damage_reduction', radius: 80, value: 0.7 },
    { name: '治疗光环', effect: 'heal', radius: 120, value: 2 }, // 每秒回血
    { name: '召唤光环', effect: 'spawn', radius: 150, value: 5 }, // 每5秒生成
  ],
};

// ========== CRASH市场曲线 ==========

export const CRASH_CURVE = {
  // 基础参数
  minBet: 50,                // 最小下注
  maxBet: 10000,             // 最大下注
  instantCrashChance: 0.01,  // 1.00x瞬间崩溃
  
  // 崩溃点分布
  crashPoint: {
    baseMultiplier: 1.0,     // 基础倍率
    houseEdge: 0.01,         // 庄家优势1%
    // 公式：crashPoint = (1 - houseEdge) * (1 / random(0, 1))
  },
  
  // 波次影响
  waveInfluence: {
    // 波次越高，可能的最大倍率越高
    maxMultiplierGrowth: 0.5, // 每波+0.5倍最大上限
    baseMaxMultiplier: 10,    // 基础最大倍率
  },
  
  // Provably Fair种子
  provablyFair: {
    serverSeedLength: 32,
    clientSeedLength: 32,
    nonceStart: 0,
  },
};

// ========== 手牌系统曲线 ==========

export const HAND_CURVE = {
  // 抽牌频率
  drawFrequency: {
    base: 3,                 // 基础每波抽牌数
    waveBonus: 0.1,          // 每波额外+0.1张（平均）
    feverBonus: 2,           // FEVER期间额外+2张
  },
  
  // 手牌上限
  handLimit: 5,
  
  // FEVER触发条件
  feverTrigger: {
    type: 'flush',           // 同花触发FEVER
    duration: 900,           // 15秒
    effects: {
      attackSpeed: 2.0,      // 攻速翻倍
      critRate: 0.5,         // 50%暴击
      oreMultiplier: 2.0,    // 掉落翻倍
    },
  },
  
  // 同花大刊（Trips）效果
  tripsEffect: {
    type: 'screen_nuke',     // 屏幕清怪
    damage: 9999,            // 高伤害
    radius: 'full_screen',   // 全屏
  },
};

// ========== Meta进度曲线（参考Hades） ==========

export const META_CURVE = {
  // 死亡奖励
  deathRewards: {
    entropyPerWave: 5,       // 每波获得熵
    entropyPerBoss: 20,      // Boss额外熵
    entropyMultiplier: 1.0,  // 玩家加成
  },
  
  // Meta商店解锁
  shopUnlocks: [
    { wave: 1, items: ['start_ore'] },
    { wave: 5, items: ['magnet_range'] },
    { wave: 10, items: ['luck_boost'] },
    { wave: 15, items: ['damage_boost'] },
    { wave: 20, items: ['start_shield'] },
    { wave: 25, items: ['legendary_start'] },
  ],
  
  // 成就系统
  achievements: [
    { id: 'first_win', name: '初出茅庐', desc: '完成第5波', reward: 50 },
    { id: 'boss_slayer', name: 'Boss杀手', desc: '击杀10个Boss', reward: 200 },
    { id: 'crash_master', name: 'CRASH大师', desc: 'CRASH累计赢取1000', reward: 100 },
    { id: 'survivor', name: '幸存者', desc: '存活50波', reward: 500 },
    { id: 'legendary_find', name: '传奇发现', desc: '获得10个传奇升级', reward: 300 },
  ],
};

// ========== 难度等级 ==========

export const DIFFICULTY_LEVELS = {
  easy: {
    name: '新手',
    hpMultiplier: 0.7,
    spawnRateMultiplier: 0.8,
    dropBonus: 1.3,
    startOre: 100,
  },
  normal: {
    name: '标准',
    hpMultiplier: 1.0,
    spawnRateMultiplier: 1.0,
    dropBonus: 1.0,
    startOre: 50,
  },
  hard: {
    name: '困难',
    hpMultiplier: 1.3,
    spawnRateMultiplier: 1.2,
    dropBonus: 0.8,
    startOre: 30,
  },
  nightmare: {
    name: '噩梦',
    hpMultiplier: 1.8,
    spawnRateMultiplier: 1.5,
    dropBonus: 0.6,
    startOre: 20,
  },
  hell: {
    name: '地狱',
    hpMultiplier: 2.5,
    spawnRateMultiplier: 2.0,
    dropBonus: 0.5,
    startOre: 10,
  },
};

// ========== 辅助函数 ==========

/**
 * 获取当前游戏阶段
 */
export const getGamePhase = (wave: number): GamePhase => {
  if (wave <= 5) return 'early';
  if (wave <= 15) return 'mid';
  if (wave <= 30) return 'late';
  return 'endless';
};

/**
 * 计算敌人HP（使用软上限曲线）
 */
export const calculateEnemyHp = (baseHp: number, wave: number): number => {
  const { base, softCap, softCapReduction } = WAVE_DIFFICULTY.hpScaling;
  const phase = getGamePhase(wave);
  const phaseMultiplier = PHASE_CONFIG[phase].hpMultiplier;
  
  if (wave <= softCap) {
    return Math.floor(baseHp * Math.pow(base, wave - 1) * phaseMultiplier);
  } else {
    // 软上限后，缩放降低
    const effectiveScaling = base - softCapReduction * (wave - softCap);
    return Math.floor(baseHp * Math.pow(Math.max(1.02, effectiveScaling), wave - 1) * phaseMultiplier);
  }
};

/**
 * 计算升级稀有度权重
 */
export const calculateRarityWeights = (wave: number): Record<string, number> => {
  const weights = { ...UPGRADE_RARITY_CURVE.baseWeights };
  
  for (const adjustment of UPGRADE_RARITY_CURVE.waveAdjustments) {
    if (wave >= adjustment.wave) {
      Object.assign(weights, adjustment.adjustments);
    }
  }
  
  return weights;
};

/**
 * 计算CRASH最大倍率
 */
export const calculateCrashMaxMultiplier = (wave: number): number => {
  const { baseMaxMultiplier, maxMultiplierGrowth } = CRASH_CURVE.waveInfluence;
  return baseMaxMultiplier + (wave - 1) * maxMultiplierGrowth;
};

/**
 * 判断是否为Boss波次
 */
export const isBossWave = (wave: number): boolean => {
  return BOSS_DESIGN.bossWaves.includes(wave);
};

/**
 * 获取Boss配置
 */
export const getBossForWave = (wave: number) => {
  return BOSS_DESIGN.bosses.find(b => b.wave === wave);
};
