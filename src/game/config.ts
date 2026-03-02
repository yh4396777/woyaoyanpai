/**
 * 《我要验牌》- 赛博赌场塔防游戏配置
 * 所有平衡数值和游戏参数集中管理
 */

// 霓虹色彩系统 - 从独立文件导入避免循环依赖
import { NEON_COLORS } from './config/colors';
export { NEON_COLORS };

// 导入成瘾机制配置
export * from './config/addiction';

// 导入游戏曲线配置
export * from './config/curve';

// 游戏常量
export const GAME_CONFIG = {
  GRID_SIZE: 40,
  CORE_RADIUS: 45,
  MAX_HAND_SIZE: 5,
  FEVER_DURATION: 900, // 15秒 @60fps
  MAX_WAVES: Infinity,
} as const;

// 塔类型
export type TowerType = 'dealer' | 'dice' | 'roulette' | 'slot';

// 塔配置 - 平衡参数
export const TOWER_CONFIG: Record<TowerType, {
  name: string;
  icon: string;
  cost: number;
  cooldown: number;
  range: number;
  baseDamage: number;
  color: string;
  synergyPartner: string;
  synergyBonus: Record<string, number>;
  description: string;
}> = {
  dealer: {
    name: '量子荷官',
    icon: '♠',
    cost: 25,
    cooldown: 45,
    range: 350,
    baseDamage: 8,
    color: NEON_COLORS.blue,
    synergyPartner: 'dice',
    synergyBonus: { attackSpeed: 1.2 },
    description: '发牌攻击，红牌带AOE',
  },
  dice: {
    name: '双骰炮塔',
    icon: '🎲',
    cost: 60,
    cooldown: 55,
    range: 300,
    baseDamage: 12,
    color: NEON_COLORS.white,
    synergyPartner: 'roulette',
    synergyBonus: { critRate: 0.1 },
    description: '骰子点数决定伤害和弹射',
  },
  roulette: {
    name: '轮盘迫击',
    icon: '◎',
    cost: 100,
    cooldown: 90,
    range: 400,
    baseDamage: 50,
    color: NEON_COLORS.green,
    synergyPartner: 'slot',
    synergyBonus: { range: 1.2 },
    description: '范围攻击，轮盘旋转',
  },
  slot: {
    name: '老虎机',
    icon: '🎰',
    cost: 80,
    cooldown: 120,
    range: 250,
    baseDamage: 30,
    color: NEON_COLORS.gold,
    synergyPartner: 'any',
    synergyBonus: { production: 1.2 },
    description: '随机奖励生成器',
  },
};

// 从配置文件导入扩展的敌人和升级系统
export type { EnemyType } from './config/enemies';
export { 
  ENEMY_DETAILED_CONFIG, 
  getEnemiesForWave, 
  getRandomEnemyTypeDetailed 
} from './config/enemies';

export type { Rarity, UpgradeOption } from './config/upgrades';
export { 
  ALL_UPGRADES,
  UPGRADES_BY_RARITY,
  RARITY_COLORS,
  RARITY_WEIGHTS as NEW_RARITY_WEIGHTS,
  generateUpgradeOptions,
  UPGRADE_COUNT
} from './config/upgrades';

// 敌人配置（兼容旧版）
export type BasicEnemyType = 'basic' | 'dice' | 'chip' | 'mahjong';

export const ENEMY_CONFIG: Record<BasicEnemyType, {
  name: string;
  baseHp: number;
  speed: number;
  damage: number;
  dropValue: number;
  color: string;
}> = {
  basic: {
    name: '基础敌人',
    baseHp: 30,
    speed: 0.5,
    damage: 5,
    dropValue: 1,
    color: NEON_COLORS.red,
  },
  dice: {
    name: '骰子敌人',
    baseHp: 20,
    speed: 1.5,
    damage: 5,
    dropValue: 1,
    color: NEON_COLORS.white,
  },
  chip: {
    name: '筹码敌人',
    baseHp: 80,
    speed: 0.5,
    damage: 5,
    dropValue: 5,
    color: NEON_COLORS.blue,
  },
  mahjong: {
    name: '麻将敌人',
    baseHp: 50,
    speed: 0.8,
    damage: 5,
    dropValue: 3,
    color: NEON_COLORS.green,
  },
};

// 波次配置
export const WAVE_CONFIG = {
  initialSpawnRate: 80,
  spawnRateDecay: 3.5,
  minSpawnRate: 10,
  waveDuration: 1200,
  waveDurationGrowth: 300,
  eliteWaveInterval: 5,
  hpScalingExponent: 1.15,
  hpLinearGrowth: 5,
} as const;

// CRASH市场配置
export const CRASH_CONFIG = {
  minBet: 100,
  instantCrashChance: 0.01,
  maxMultiplier: 100,
  growthRate: 0.4,
} as const;

// 扑克牌配置
export const POKER_CONFIG = {
  suits: ['♠', '♥', '♣', '♦'] as const,
  redSuits: ['♥', '♦'] as const,
  values: ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'] as const,
} as const;

// 简化升级选项接口（兼容旧版）
export interface SimpleUpgradeOption {
  id: string;
  name: string;
  desc: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  icon: string;
  stat?: string;
  mult?: number;
  add?: number;
  set?: boolean | number;
  heal?: number;
}

// 升级选项池（简化版，用于基础游戏）
export const UPGRADE_POOL: SimpleUpgradeOption[] = [
  { id: 'dmg15', name: '强力发牌', desc: '伤害 x1.15', rarity: 'common', icon: '⚔️', stat: 'dmg', mult: 1.15 },
  { id: 'spd12', name: '快速洗牌', desc: '攻速 x1.12', rarity: 'common', icon: '⏩', stat: 'spd', mult: 1.12 },
  { id: 'luck5', name: '灌铅骰子', desc: '骰子点数+1', rarity: 'rare', icon: '🎲', stat: 'luck', add: 0.5 },
  { id: 'critdmg', name: '高倍杠杆', desc: '暴击伤害 x1.5', rarity: 'rare', icon: '🔥', stat: 'critDmg', mult: 1.5 },
  { id: 'critrate', name: '幸运7', desc: '暴击率 +5%', rarity: 'common', icon: '🍀', stat: 'critRate', add: 0.05 },
  { id: 'magnet', name: '磁力场', desc: '拾取范围 x1.25', rarity: 'common', icon: '🧲', stat: 'magnet', mult: 1.25 },
  { id: 'hp20', name: '纳米装甲', desc: '最大生命 +20', rarity: 'common', icon: '🛡️', stat: 'maxHp', add: 20 },
  { id: 'heal', name: '紧急修复', desc: '恢复30%生命', rarity: 'common', icon: '🔧', heal: 0.3 },
  { id: 'ricochet', name: '跳弹', desc: '子弹弹射 +1', rarity: 'rare', icon: '⤴️', stat: 'ricochet', add: 1 },
  { id: 'execute', name: '处决者', desc: '秒杀<20%血量敌人', rarity: 'legendary', icon: '☠️', stat: 'execute', set: 0.2 },
  { id: 'multicast', name: '多重施法', desc: '多重攻击几率+15%', rarity: 'rare', icon: '👯', stat: 'multicast', add: 0.15 },
  { id: 'crash', name: '内幕交易', desc: 'CRASH乘数 x1.2', rarity: 'common', icon: '📈', stat: 'crashMult', mult: 1.2 },
  { id: 'gold', name: '贪婪', desc: '金币获取 x1.2', rarity: 'rare', icon: '💰', stat: 'goldMult', mult: 1.2 },
  { id: 'slow', name: '冰冻协议', desc: '减速效果+10%', rarity: 'rare', icon: '❄️', stat: 'slow', add: 0.1 },
  { id: 'range', name: '狙击镜', desc: '射程 x1.2', rarity: 'common', icon: '🔭', stat: 'range', mult: 1.2 },
  { id: 'explosive', name: '爆炸黑桃', desc: '黑牌获得AOE', rarity: 'legendary', icon: '💣', stat: 'explosiveSpades', set: true },
  { id: 'house', name: '赌场老板', desc: '每波获得护盾', rarity: 'legendary', icon: '👔', stat: 'housePerk', set: true },
  { id: 'adrenaline', name: '全员加注', desc: '半血伤害x2', rarity: 'legendary', icon: '🩸', stat: 'adrenaline', set: true },
  { id: 'discount', name: '回收利用', desc: '建造花费-10%', rarity: 'common', icon: '♻️', stat: 'discount', set: true },
  { id: 'synergy', name: '量子纠缠', desc: '协同范围增加', rarity: 'rare', icon: '📡', stat: 'synergyBoost', add: 2 },
];

// 稀有度权重（简化版）
export const RARITY_WEIGHTS: Record<SimpleUpgradeOption['rarity'], number> = {
  common: 60,
  uncommon: 25,
  rare: 20,
  epic: 10,
  legendary: 4,
  mythic: 1,
};

// Meta商店配置
export const META_SHOP_ITEMS = [
  { id: 'ore', name: '初始资本', desc: '开局+50矿石', cost: 100, costGrowth: 1.5 },
  { id: 'mag', name: '磁力增强', desc: '拾取范围+50', cost: 150, costGrowth: 1.5 },
  { id: 'luck', name: '幸运因子', desc: '高点数概率提升', cost: 300, costGrowth: 1.5 },
  { id: 'dmg', name: '贫铀弹药', desc: '伤害+20%', cost: 500, costGrowth: 1.5 },
];
