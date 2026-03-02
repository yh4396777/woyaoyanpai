/**
 * 《我要验牌》- 成瘾机制设计
 * 基于心理学研究：近差效应、LDW、间歇性强化、蔡格尼克效应等
 */

// ========== 近差效应 (Near-Miss Effect) ==========
// "差一点点就赢了"的错觉激活大脑奖励区域

export const NEAR_MISS_CONFIG = {
  // 触发近差效果的条件阈值
  damageThreshold: 0.1, // 伤害差10%以内触发
  hpThreshold: 0.15,    // 血量差15%以内触发
  
  // 近差效果的视觉反馈
  visualFeedback: {
    color: '#ffd700',      // 金色闪烁
    duration: 500,          // 500ms
    shakeIntensity: 3,      // 屏幕抖动强度
    textSize: 'big',        // 大号文字
    text: ['差一点!', '就差一点!', '再来!', '快击杀了!'],
  },
  
  // 近差效果的游戏奖励（保持玩家动力）
  bonusChance: 0.15,        // 15%几率获得小奖励
  bonusValue: 2,            // 额外2矿石
  
  // CRASH近差效果（倍数接近崩溃点）
  crashNearMiss: {
    threshold: 0.1,         // 在崩溃点10%内提现
    text: '好险! 差点归零!',
    bonusMultiplier: 1.05,  // 下次CRASH奖励+5%
  },
};

// ========== 伪装成胜利的失败 (LDW - Loss Disguised as Win) ==========
// 净亏损但视听反馈像赢了

export const LDW_CONFIG = {
  // 连击系统（即使伤害不高也有满足感）
  comboSystem: {
    enabled: true,
    comboWindow: 2000,      // 2秒内击杀算连击
    comboText: ['连击!', '双杀!', '三杀!', '疯狂!', '超神!', '无敌!'],
    comboColors: ['#88ff88', '#ffff00', '#ff8800', '#ff0088', '#8800ff', '#ff0000'],
    // 连击奖励（视觉满足感）
    minComboForCelebration: 3,
  },
  
  // 小额掉落的夸张反馈
  smallDropCelebration: {
    threshold: 3,           // 掉落<3矿石时也庆祝
    particleCount: 5,       // 粒子数量
    soundVolume: 0.8,       // 音效音量
    flashDuration: 200,     // 闪烁时长
  },
  
  // 伤害数字动画
  damageNumber: {
    critScale: 1.5,         // 暴击数字放大
    killScale: 1.8,         // 击杀数字放大
    bounceHeight: 20,       // 弹跳高度
    fadeTime: 800,          // 消失时间
  },
};

// ========== 间歇性强化 (Intermittent Reinforcement) ==========
// 随机奖励比固定奖励更上瘾

export const INTERMITTENT_REINFORCEMENT = {
  // 随机奖励箱系统
  mysteryBox: {
    enabled: true,
    spawnChance: 0.05,      // 每波5%几率出现
    // 奖励池（稀有度符合心理预期）
    rewards: [
      { type: 'ore', min: 5, max: 20, weight: 50, color: '#888888' },
      { type: 'ore', min: 20, max: 50, weight: 30, color: '#00aa00' },
      { type: 'ore', min: 50, max: 100, weight: 15, color: '#0088ff' },
      { type: 'ore', min: 100, max: 300, weight: 4, color: '#aa00aa' },
      { type: 'ore', min: 300, max: 500, weight: 0.9, color: '#ffd700' },
      { type: 'upgrade', weight: 0.1, color: '#ff00ff' }, // 直接获得升级
    ],
    // 开箱动画（模仿老虎机）
    openAnimation: {
      spinDuration: 1500,    // 旋转1.5秒
      suspenseDelay: 300,    // 悬停延迟
      celebrationTime: 1000, // 庆祝时间
    },
  },
  
  // 随机升级品质跳跃（"天胡"体验）
  qualityJump: {
    chance: 0.02,           // 2%几率直接获得传奇升级
    minWave: 5,             // 波次5后开启
    announcement: '天降鸿运!',
  },
  
  // 随机事件系统
  randomEvents: {
    enabled: true,
    chancePerWave: 0.1,     // 每波10%几率
    events: [
      { id: 'gold_rush', name: '淘金热', effect: 'gold_mult', value: 2, duration: 30, weight: 20 },
      { id: 'lucky_day', name: '幸运日', effect: 'crit_rate', value: 0.5, duration: 30, weight: 15 },
      { id: 'fever_mode', name: '狂欢时刻', effect: 'free_build', duration: 15, weight: 10 },
      { id: 'jackpot', name: '头奖时刻', effect: 'ore_bonus', value: 100, weight: 5 },
      { id: 'boss_slayer', name: '猎杀时刻', effect: 'boss_spawn', weight: 8 },
    ],
  },
};

// ========== 蔡格尼克效应 (Zeigarnik Effect) ==========
// 未完成的任务造成心理张力

export const ZEIGARNIK_CONFIG = {
  // 任务系统
  quests: {
    enabled: true,
    maxActive: 3,           // 最多3个并行任务
    // 任务类型
    types: [
      { id: 'kill_wave', name: '清理波次', desc: '击杀{n}只敌人', baseN: 20, reward: { ore: 10, entropy: 5 } },
      { id: 'no_damage', name: '完美防守', desc: '本波不受伤害', reward: { ore: 15, gold: 5 } },
      { id: 'build_towers', name: '扩张领土', desc: '建造{n}座塔', baseN: 3, reward: { ore: 20 } },
      { id: 'fever_trigger', name: '热场高手', desc: '触发{n}次FEVER', baseN: 1, reward: { gold: 10 } },
      { id: 'crash_win', name: 'CRASH达人', desc: 'CRASH赢{n}次', baseN: 1, reward: { entropy: 10 } },
      { id: 'combo_master', name: '连击大师', desc: '达成{n}连击', baseN: 5, reward: { ore: 15 } },
      { id: 'boss_kill', name: '猎人', desc: '击杀{n}个Boss', baseN: 1, reward: { entropy: 20, gold: 15 } },
      { id: 'survive', name: '生存专家', desc: '存活{n}波', baseN: 5, reward: { ore: 30 } },
    ],
    // 任务刷新
    refreshOnComplete: true,
    refreshOnWave: 5,       // 每5波刷新未完成任务
  },
  
  // 瓶颈提示系统
  bottleneckHints: {
    enabled: true,
    // 当玩家遇到瓶颈时给出提示
    triggers: [
      { condition: 'low_hp', threshold: 0.3, hint: '生命危急! 考虑建造更多防御塔?' },
      { condition: 'low_ore', threshold: 20, hint: '矿石不足! 击杀敌人获取资源!' },
      { condition: 'weak_damage', threshold: 0.5, hint: '伤害不足! 尝试升级攻击塔!' },
    ],
  },
  
  // 进度条系统（可视化未完成状态）
  progressBars: {
    waveProgress: true,     // 波次进度
    questProgress: true,    // 任务进度
    buildProgress: true,    // 建造进度
  },
};

// ========== 心流状态 (Flow State) ==========
// 挑战与技能的平衡

export const FLOW_CONFIG = {
  // 动态难度调整
  dynamicDifficulty: {
    enabled: true,
    // 根据玩家表现调整
    adjustInterval: 5,      // 每5波评估一次
    factors: {
      hpRemaining: 0.3,     // 剩余血量权重
      killSpeed: 0.25,      // 击杀速度权重
      resourceAccum: 0.2,   // 资源积累权重
      towerCount: 0.15,     // 塔数量权重
      upgradeCount: 0.1,    // 升级数量权重
    },
    // 调整范围
    adjustment: {
      maxHpMult: 1.2,       // 最高血量倍率
      minHpMult: 0.8,       // 最低血量倍率
      maxSpawnRate: 1.3,    // 最高生成率倍率
      minSpawnRate: 0.7,    // 最低生成率倍率
    },
  },
  
  // 心流保持机制
  flowMaintenance: {
    // 当检测到玩家可能无聊时
    boredomTriggers: {
      noAction: 10000,      // 10秒无操作
      lowThreat: 30000,     // 30秒无威胁
    },
    boredomActions: [
      'spawn_bonus_enemy',  // 生成奖励敌人
      'drop_free_ore',      // 掉落免费矿石
      'show_hint',          // 显示提示
    ],
    // 当检测到玩家可能焦虑时
    anxietyTriggers: {
      hpCritical: 0.15,     // 血量低于15%
      manyEnemies: 50,      // 敌人数量超过50
    },
    anxietyActions: [
      'slow_enemies',       // 减缓敌人
      'spawn_healing_drop', // 生成治疗掉落
      'reduce_spawn',       // 减少生成
    ],
  },
};

// ========== FOMO与社会性证明 ==========
export const FOMO_CONFIG = {
  // CRASH排行榜模拟（单人游戏中的社会感）
  crashLeaderboard: {
    enabled: true,
    // 模拟其他玩家
    simulatedPlayers: [
      { name: '幸运儿', avatar: '🎰', betMultiplier: [1.5, 2.3, 5.1, 1.2, 8.7] },
      { name: '大户', avatar: '💰', betMultiplier: [2.1, 3.4, 1.8, 4.2, 1.1] },
      { name: '新手', avatar: '🎲', betMultiplier: [1.2, 1.0, 2.5, 1.3, 1.8] },
    ],
    // 高倍数提示
    highMultiplierAnnouncement: {
      threshold: 5,         // 5倍以上公告
      text: '{name}在{x}倍离场!',
    },
  },
  
  // 稀有掉落公告
  rareDropAnnouncement: {
    enabled: true,
    rarities: {
      legendary: { threshold: 1, text: '✨ 传奇掉落!' },
      mythic: { threshold: 1, text: '🌟 神话降临!' },
    },
  },
};

// ========== 感官过载 (Sensory Overload) ==========
// 适度的感官刺激增强沉浸感

export const SENSORY_CONFIG = {
  // 视觉效果
  visual: {
    killFlash: true,        // 击杀闪烁
    feverGlow: true,        // FEVER发光
    crashPulse: true,       // CRASH脉冲
    damageShake: true,      // 受伤抖动
    // 粒子系统
    particles: {
      kill: 8,              // 击杀粒子
      crit: 12,             // 暴击粒子
      fever: 20,            // FEVER粒子
      crash: 30,            // CRASH崩溃粒子
    },
  },
  
  // 屏幕效果
  screenEffects: {
    lowHpVignette: true,    // 低血量暗角
    feverZoom: true,        // FEVER缩放
    bossIntro: true,        // Boss登场特效
  },
  
  // 音效设计（参考文档建议）
  audio: {
    // 背景音乐
    bgMusic: {
      normalTempo: 100,     // 正常节奏BPM
      feverTempo: 140,      // FEVER节奏BPM
      lowHpTempo: 80,       // 低血量节奏BPM
    },
    // 获胜音效（高频大调和声）
    winSounds: {
      kill: { pitch: [523, 659, 784], duration: 100 },      // C大调和弦
      crit: { pitch: [784, 988, 1175], duration: 150 },     // 更高音
      fever: { pitch: [523, 659, 784, 1047], duration: 200 }, // 完整和弦
    },
    // 经验宝石拾取（音调递增）
    pickupSound: {
      basePitch: 440,       // 基础音高
      pitchIncrement: 50,   // 连续拾取音高递增
      maxPitch: 880,        // 最高音高
    },
  },
};

// ========== 赌徒谬误利用 ==========
// 玩家相信"该出现了"

export const GAMBLER_FALLACY_CONFIG = {
  // 历史记录板（类似百家乐路单）
  historyBoard: {
    enabled: true,
    // 记录类型
    records: {
      crashHistory: 10,     // CRASH历史记录
      cardHistory: 10,      // 手牌历史记录
      upgradeHistory: 10,   // 升级历史记录
    },
    // "趋势"提示（伪科学，增加趣味）
    trendHints: [
      '最近5次CRASH都低于2x，感觉要高了...',
      '已经连续3次黑桃了，红心还会远吗？',
      '今天运气不错，感觉能出大货！',
    ],
  },
  
  // "该出现了"的错觉强化
  dueForWin: {
    enabled: true,
    // 连续失败后的"补偿"
    compensation: {
      failsBeforeHint: 5,   // 5次失败后提示
      bonusChance: 0.3,     // 30%几率给额外奖励
      hintText: '风水轮流转，这把感觉不错!',
    },
  },
};

// ========== 总结：成瘾循环 ==========
export const ADDICTION_LOOP = {
  // 核心循环
  loop: [
    'anticipation',   // 期待（等待结果）
    'action',         // 行动（做出选择）
    'feedback',       // 反馈（即时结果）
    'near_miss',      // 近差（差点就赢）
    'reward',         // 奖励（获得收益）
    'incomplete',     // 未完成（新目标出现）
    'repeat',         // 重复
  ],
  
  // 循环时间（毫秒）
  loopTiming: {
    anticipation: 500,     // 期待时间
    action: 100,           // 行动时间
    feedback: 300,         // 反馈时间
    reward: 200,           // 奖励时间
  },
  
  // 多巴胺触发点
  dopamineTriggers: [
    { event: 'kill', intensity: 1 },
    { event: 'crit', intensity: 1.5 },
    { event: 'combo', intensity: 2 },
    { event: 'fever', intensity: 3 },
    { event: 'crash_win', intensity: 2.5 },
    { event: 'legendary_drop', intensity: 4 },
    { event: 'mythic_drop', intensity: 5 },
    { event: 'boss_kill', intensity: 3.5 },
  ],
};
