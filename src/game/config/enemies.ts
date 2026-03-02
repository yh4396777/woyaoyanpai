/**
 * 《我要验牌》- 100+种怪物配置
 * 包含增强光环系统、Boss系统、精英系统
 */

import { NEON_COLORS } from './colors';

// 敌人类型定义（100+种）
export type EnemyType = 
  // ========== 基础系 (1-8) ==========
  | 'basic' | 'fast' | 'tank' | 'swarm'
  | 'crawler' | 'floater' | 'burrower' | 'leaper'
  // ========== 骰子系 (9-20) ==========
  | 'dice' | 'dice_elite' | 'dice_exploder' | 'dice_splitter'
  | 'dice_duo' | 'dice_triple' | 'dice_lucky' | 'dice_curse'
  | 'dice_mega' | 'dice_ninja' | 'dice_roller' | 'dice_ghost'
  // ========== 筹码系 (21-32) ==========
  | 'chip' | 'chip_stack' | 'chip_gold' | 'chip_bomb'
  | 'chip_red' | 'chip_blue' | 'chip_green' | 'chip_black'
  | 'chip_platinum' | 'chip_diamond' | 'chip_ancient' | 'chip_cursed'
  // ========== 麻将系 (33-48) ==========
  | 'mahjong' | 'mahjong_red' | 'mahjong_green' | 'mahjong_honors'
  | 'mahjong_bamboo' | 'mahjong_circle' | 'mahjong_character'
  | 'mahjong_wind_east' | 'mahjong_wind_south' | 'mahjong_wind_west' | 'mahjong_wind_north'
  | 'mahjong_dragon_red' | 'mahjong_dragon_green' | 'mahjong_dragon_white'
  | 'mahjong_flower' | 'mahjong_season' | 'mahjong_joker'
  // ========== 扑克系 (49-64) ==========
  | 'poker_spade' | 'poker_heart' | 'poker_club' | 'poker_diamond'
  | 'poker_joker' | 'poker_royal' | 'poker_ace' | 'poker_king'
  | 'poker_queen' | 'poker_jack' | 'poker_10' | 'poker_wild'
  | 'poker_flush' | 'poker_straight' | 'poker_fullhouse' | 'poker_4kind'
  // ========== 老虎机系 (65-76) ==========
  | 'slot_cherry' | 'slot_seven' | 'slot_bar' | 'slot_jackpot'
  | 'slot_bell' | 'slot_grape' | 'slot_lemon' | 'slot_orange'
  | 'slot_watermelon' | 'slot_star' | 'slot_diamond' | 'slot_crown'
  // ========== 轮盘系 (77-84) ==========
  | 'roulette_red' | 'roulette_black' | 'roulette_green' | 'roulette_zero'
  | 'roulette_double_zero' | 'roulette_triple' | 'roulette_split' | 'roulette_corner'
  // ========== Boss系 (85-90) ==========
  | 'boss_whale' | 'boss_shark' | 'boss_dealer' | 'boss_house'
  | 'boss_abyss' | 'boss_final'
  // ========== 特殊系 (91-100) ==========
  | 'ghost' | 'splitter' | 'healer' | 'carrier'
  | 'armored' | 'stealth' | 'berserker' | 'necromancer'
  | 'mimic' | 'treasure';

// 增强光环类型
export type AuraType = 
  | 'speed'           // 加速光环
  | 'damage'          // 伤害光环
  | 'defense'         // 防御光环
  | 'heal'            // 治疗光环
  | 'spawn'           // 召唤光环
  | 'shield'          // 护盾光环
  | 'frenzy'          // 狂暴光环
  | 'curse'           // 诅咒光环（削弱玩家）
  | 'gold'            // 黄金光环（增加掉落）
  | 'luck';           // 幸运光环（暴击率）

// 光环配置
export interface AuraConfig {
  type: AuraType;
  name: string;
  radius: number;
  effect: number;
  color: string;
  icon: string;
  description: string;
}

export const AURA_CONFIGS: Record<AuraType, AuraConfig> = {
  speed: {
    type: 'speed',
    name: '加速光环',
    radius: 120,
    effect: 1.3,
    color: '#00ffff',
    icon: '⚡',
    description: '范围内敌人移动速度+30%',
  },
  damage: {
    type: 'damage',
    name: '伤害光环',
    radius: 100,
    effect: 1.25,
    color: '#ff4444',
    icon: '⚔️',
    description: '范围内敌人伤害+25%',
  },
  defense: {
    type: 'defense',
    name: '防御光环',
    radius: 80,
    effect: 0.7,
    color: '#8888ff',
    icon: '🛡️',
    description: '范围内敌人受伤-30%',
  },
  heal: {
    type: 'heal',
    name: '治疗光环',
    radius: 100,
    effect: 3,
    color: '#44ff44',
    icon: '💚',
    description: '范围内敌人每秒回复3点HP',
  },
  spawn: {
    type: 'spawn',
    name: '召唤光环',
    radius: 150,
    effect: 5,
    color: '#ff88ff',
    icon: '👻',
    description: '每5秒召唤一个小怪',
  },
  shield: {
    type: 'shield',
    name: '护盾光环',
    radius: 100,
    effect: 20,
    color: '#ffffff',
    icon: '🔰',
    description: '范围内敌人获得20点护盾',
  },
  frenzy: {
    type: 'frenzy',
    name: '狂暴光环',
    radius: 80,
    effect: 1.5,
    color: '#ff8800',
    icon: '🔥',
    description: '范围内敌人攻速+50%，受伤+20%',
  },
  curse: {
    type: 'curse',
    name: '诅咒光环',
    radius: 120,
    effect: 0.8,
    color: '#880088',
    icon: '💀',
    description: '范围内玩家塔伤害-20%',
  },
  gold: {
    type: 'gold',
    name: '黄金光环',
    radius: 100,
    effect: 2,
    color: '#ffd700',
    icon: '💰',
    description: '范围内敌人掉落翻倍',
  },
  luck: {
    type: 'luck',
    name: '幸运光环',
    radius: 80,
    effect: 0.2,
    color: '#00ff00',
    icon: '🍀',
    description: '范围内敌人暴击率+20%',
  },
};

// 敌人详细配置（100+种）
export const ENEMY_DETAILED_CONFIG: Record<EnemyType, {
  name: string;
  nameCn: string;
  baseHp: number;
  speed: number;
  damage: number;
  dropValue: number;
  color: string;
  category: string;
  special?: string;
  unlockWave?: number;
  aura?: AuraType;
  isElite?: boolean;
  isBoss?: boolean;
}> = {
  // ========== 基础系 (1-8) ==========
  basic: {
    name: 'Basic', nameCn: '基础敌人',
    baseHp: 30, speed: 0.5, damage: 5, dropValue: 1,
    color: NEON_COLORS.red, category: 'basic',
  },
  fast: {
    name: 'Runner', nameCn: '疾跑者',
    baseHp: 15, speed: 1.5, damage: 3, dropValue: 1,
    color: '#ff8800', category: 'basic', special: 'fast',
  },
  tank: {
    name: 'Tank', nameCn: '重装兵',
    baseHp: 100, speed: 0.25, damage: 10, dropValue: 3,
    color: '#885500', category: 'basic', special: 'tank',
  },
  swarm: {
    name: 'Swarm', nameCn: '蜂群',
    baseHp: 10, speed: 0.8, damage: 2, dropValue: 1,
    color: '#ffaa00', category: 'basic', special: 'swarm',
  },
  crawler: {
    name: 'Crawler', nameCn: '爬行者',
    baseHp: 25, speed: 0.6, damage: 4, dropValue: 1,
    color: '#666666', category: 'basic', special: 'crawl',
    unlockWave: 2,
  },
  floater: {
    name: 'Floater', nameCn: '漂浮者',
    baseHp: 20, speed: 0.4, damage: 5, dropValue: 2,
    color: '#aaaaff', category: 'basic', special: 'float',
    unlockWave: 3,
  },
  burrower: {
    name: 'Burrower', nameCn: '钻地者',
    baseHp: 35, speed: 0.3, damage: 8, dropValue: 2,
    color: '#884400', category: 'basic', special: 'burrow',
    unlockWave: 4,
  },
  leaper: {
    name: 'Leaper', nameCn: '跳跃者',
    baseHp: 18, speed: 0.7, damage: 6, dropValue: 2,
    color: '#44aa44', category: 'basic', special: 'leap',
    unlockWave: 3,
  },

  // ========== 骰子系 (9-20) ==========
  dice: {
    name: 'Dice', nameCn: '骰子敌人',
    baseHp: 20, speed: 1.0, damage: 5, dropValue: 1,
    color: '#ffffff', category: 'dice', special: 'dice_value',
  },
  dice_elite: {
    name: 'Dice Elite', nameCn: '精英骰子',
    baseHp: 50, speed: 0.8, damage: 8, dropValue: 3,
    color: '#ffd700', category: 'dice', special: 'dice_high',
    isElite: true, aura: 'damage',
    unlockWave: 3,
  },
  dice_exploder: {
    name: 'Dice Exploder', nameCn: '爆炸骰子',
    baseHp: 25, speed: 0.6, damage: 5, dropValue: 2,
    color: '#ff4444', category: 'dice', special: 'explode_on_death',
    unlockWave: 5,
  },
  dice_splitter: {
    name: 'Dice Splitter', nameCn: '分裂骰子',
    baseHp: 40, speed: 0.5, damage: 5, dropValue: 2,
    color: '#88ff88', category: 'dice', special: 'split_on_death',
    unlockWave: 7,
  },
  dice_duo: {
    name: 'Dice Duo', nameCn: '双子骰子',
    baseHp: 35, speed: 0.9, damage: 6, dropValue: 2,
    color: '#ff88ff', category: 'dice', special: 'dual_dice',
    unlockWave: 4,
  },
  dice_triple: {
    name: 'Dice Triple', nameCn: '三连骰子',
    baseHp: 55, speed: 0.7, damage: 9, dropValue: 4,
    color: '#ffff00', category: 'dice', special: 'triple_dice',
    isElite: true,
    unlockWave: 8,
  },
  dice_lucky: {
    name: 'Lucky Dice', nameCn: '幸运骰子',
    baseHp: 30, speed: 0.8, damage: 7, dropValue: 5,
    color: '#00ff00', category: 'dice', special: 'lucky_drop',
    aura: 'luck',
    unlockWave: 6,
  },
  dice_curse: {
    name: 'Curse Dice', nameCn: '诅咒骰子',
    baseHp: 45, speed: 0.6, damage: 10, dropValue: 3,
    color: '#880088', category: 'dice', special: 'curse_dice',
    aura: 'curse',
    unlockWave: 10,
  },
  dice_mega: {
    name: 'Mega Dice', nameCn: '巨型骰子',
    baseHp: 150, speed: 0.3, damage: 15, dropValue: 8,
    color: '#ff0000', category: 'dice', special: 'mega_dice',
    isElite: true, aura: 'damage',
    unlockWave: 12,
  },
  dice_ninja: {
    name: 'Dice Ninja', nameCn: '骰子忍者',
    baseHp: 25, speed: 1.3, damage: 8, dropValue: 3,
    color: '#222222', category: 'dice', special: 'ninja_dash',
    unlockWave: 9,
  },
  dice_roller: {
    name: 'Dice Roller', nameCn: '滚轴骰子',
    baseHp: 40, speed: 1.1, damage: 6, dropValue: 2,
    color: '#00aaaa', category: 'dice', special: 'roller',
    unlockWave: 7,
  },
  dice_ghost: {
    name: 'Ghost Dice', nameCn: '幽灵骰子',
    baseHp: 20, speed: 0.9, damage: 5, dropValue: 4,
    color: '#8888ff', category: 'dice', special: 'ghost',
    unlockWave: 11,
  },

  // ========== 筹码系 (21-32) ==========
  chip: {
    name: 'Chip', nameCn: '筹码敌人',
    baseHp: 80, speed: 0.5, damage: 5, dropValue: 5,
    color: NEON_COLORS.blue, category: 'chip',
  },
  chip_stack: {
    name: 'Chip Stack', nameCn: '筹码堆',
    baseHp: 150, speed: 0.3, damage: 8, dropValue: 8,
    color: '#0066ff', category: 'chip', special: 'multi_layer',
    unlockWave: 4,
  },
  chip_gold: {
    name: 'Gold Chip', nameCn: '黄金筹码',
    baseHp: 60, speed: 0.6, damage: 5, dropValue: 15,
    color: NEON_COLORS.gold, category: 'chip', special: 'high_drop',
    aura: 'gold',
    unlockWave: 6,
  },
  chip_bomb: {
    name: 'Bomb Chip', nameCn: '炸弹筹码',
    baseHp: 50, speed: 0.7, damage: 15, dropValue: 3,
    color: '#ff0066', category: 'chip', special: 'big_explosion',
    unlockWave: 8,
  },
  chip_red: {
    name: 'Red Chip', nameCn: '红色筹码',
    baseHp: 70, speed: 0.55, damage: 6, dropValue: 5,
    color: '#ff0000', category: 'chip', special: 'fire_chip',
    unlockWave: 5,
  },
  chip_blue: {
    name: 'Blue Chip', nameCn: '蓝色筹码',
    baseHp: 90, speed: 0.45, damage: 4, dropValue: 6,
    color: '#0000ff', category: 'chip', special: 'ice_chip',
    unlockWave: 5,
  },
  chip_green: {
    name: 'Green Chip', nameCn: '绿色筹码',
    baseHp: 75, speed: 0.5, damage: 5, dropValue: 7,
    color: '#00ff00', category: 'chip', special: 'poison_chip',
    unlockWave: 6,
  },
  chip_black: {
    name: 'Black Chip', nameCn: '黑色筹码',
    baseHp: 120, speed: 0.4, damage: 7, dropValue: 8,
    color: '#111111', category: 'chip', special: 'dark_chip',
    unlockWave: 8,
  },
  chip_platinum: {
    name: 'Platinum Chip', nameCn: '白金筹码',
    baseHp: 100, speed: 0.5, damage: 8, dropValue: 20,
    color: '#e5e4e2', category: 'chip', special: 'platinum_drop',
    isElite: true, aura: 'gold',
    unlockWave: 12,
  },
  chip_diamond: {
    name: 'Diamond Chip', nameCn: '钻石筹码',
    baseHp: 80, speed: 0.6, damage: 10, dropValue: 30,
    color: '#00ffff', category: 'chip', special: 'diamond_drop',
    isElite: true,
    unlockWave: 15,
  },
  chip_ancient: {
    name: 'Ancient Chip', nameCn: '古老筹码',
    baseHp: 200, speed: 0.25, damage: 12, dropValue: 25,
    color: '#8b4513', category: 'chip', special: 'ancient',
    isElite: true, aura: 'defense',
    unlockWave: 18,
  },
  chip_cursed: {
    name: 'Cursed Chip', nameCn: '诅咒筹码',
    baseHp: 60, speed: 0.7, damage: 15, dropValue: 10,
    color: '#4b0082', category: 'chip', special: 'cursed_drop',
    aura: 'curse',
    unlockWave: 14,
  },

  // ========== 麻将系 (33-48) ==========
  mahjong: {
    name: 'Mahjong', nameCn: '麻将牌',
    baseHp: 50, speed: 0.8, damage: 5, dropValue: 3,
    color: '#eeeeee', category: 'mahjong', special: 'mahjong_tile',
  },
  mahjong_red: {
    name: 'Red Mahjong', nameCn: '红中麻将',
    baseHp: 40, speed: 1.0, damage: 6, dropValue: 4,
    color: '#ff0000', category: 'mahjong', special: 'fire_trail',
    unlockWave: 5,
  },
  mahjong_green: {
    name: 'Green Mahjong', nameCn: '发财麻将',
    baseHp: 60, speed: 0.6, damage: 4, dropValue: 5,
    color: '#00aa00', category: 'mahjong', special: 'drop_bonus',
    unlockWave: 5,
  },
  mahjong_honors: {
    name: 'Honors', nameCn: '字牌麻将',
    baseHp: 80, speed: 0.5, damage: 8, dropValue: 6,
    color: '#880088', category: 'mahjong', special: 'random_effect',
    unlockWave: 10,
  },
  mahjong_bamboo: {
    name: 'Bamboo', nameCn: '条子麻将',
    baseHp: 45, speed: 0.85, damage: 5, dropValue: 3,
    color: '#228b22', category: 'mahjong', special: 'bamboo',
    unlockWave: 4,
  },
  mahjong_circle: {
    name: 'Circle', nameCn: '筒子麻将',
    baseHp: 55, speed: 0.75, damage: 5, dropValue: 3,
    color: '#4169e1', category: 'mahjong', special: 'circle',
    unlockWave: 4,
  },
  mahjong_character: {
    name: 'Character', nameCn: '万子麻将',
    baseHp: 50, speed: 0.8, damage: 6, dropValue: 3,
    color: '#dc143c', category: 'mahjong', special: 'character',
    unlockWave: 4,
  },
  mahjong_wind_east: {
    name: 'East Wind', nameCn: '东风',
    baseHp: 70, speed: 0.9, damage: 7, dropValue: 5,
    color: '#00bfff', category: 'mahjong', special: 'wind_east',
    aura: 'speed',
    unlockWave: 8,
  },
  mahjong_wind_south: {
    name: 'South Wind', nameCn: '南风',
    baseHp: 75, speed: 0.85, damage: 8, dropValue: 5,
    color: '#ff6347', category: 'mahjong', special: 'wind_south',
    aura: 'damage',
    unlockWave: 8,
  },
  mahjong_wind_west: {
    name: 'West Wind', nameCn: '西风',
    baseHp: 80, speed: 0.8, damage: 6, dropValue: 6,
    color: '#ffd700', category: 'mahjong', special: 'wind_west',
    aura: 'gold',
    unlockWave: 8,
  },
  mahjong_wind_north: {
    name: 'North Wind', nameCn: '北风',
    baseHp: 85, speed: 0.75, damage: 7, dropValue: 5,
    color: '#9370db', category: 'mahjong', special: 'wind_north',
    aura: 'defense',
    unlockWave: 8,
  },
  mahjong_dragon_red: {
    name: 'Red Dragon', nameCn: '红龙',
    baseHp: 100, speed: 0.6, damage: 12, dropValue: 10,
    color: '#ff0000', category: 'mahjong', special: 'dragon_red',
    isElite: true, aura: 'frenzy',
    unlockWave: 12,
  },
  mahjong_dragon_green: {
    name: 'Green Dragon', nameCn: '青龙',
    baseHp: 120, speed: 0.5, damage: 10, dropValue: 12,
    color: '#00ff00', category: 'mahjong', special: 'dragon_green',
    isElite: true, aura: 'heal',
    unlockWave: 12,
  },
  mahjong_dragon_white: {
    name: 'White Dragon', nameCn: '白龙',
    baseHp: 150, speed: 0.4, damage: 8, dropValue: 15,
    color: '#ffffff', category: 'mahjong', special: 'dragon_white',
    isElite: true, aura: 'shield',
    unlockWave: 12,
  },
  mahjong_flower: {
    name: 'Flower', nameCn: '花牌',
    baseHp: 30, speed: 1.0, damage: 4, dropValue: 8,
    color: '#ff69b4', category: 'mahjong', special: 'flower',
    unlockWave: 10,
  },
  mahjong_season: {
    name: 'Season', nameCn: '季节牌',
    baseHp: 35, speed: 0.95, damage: 5, dropValue: 8,
    color: '#ffa500', category: 'mahjong', special: 'season',
    unlockWave: 10,
  },
  mahjong_joker: {
    name: 'Mahjong Joker', nameCn: '百搭麻将',
    baseHp: 90, speed: 0.7, damage: 10, dropValue: 12,
    color: '#ff00ff', category: 'mahjong', special: 'mahjong_joker',
    isElite: true,
    unlockWave: 15,
  },

  // ========== 扑克系 (49-64) ==========
  poker_spade: {
    name: 'Spade', nameCn: '黑桃牌',
    baseHp: 35, speed: 0.7, damage: 6, dropValue: 2,
    color: '#000000', category: 'poker', special: 'black_card',
  },
  poker_heart: {
    name: 'Heart', nameCn: '红心牌',
    baseHp: 30, speed: 0.8, damage: 5, dropValue: 2,
    color: '#ff0044', category: 'poker', special: 'heal_aura',
  },
  poker_club: {
    name: 'Club', nameCn: '梅花牌',
    baseHp: 40, speed: 0.6, damage: 7, dropValue: 2,
    color: '#004400', category: 'poker', special: 'black_card',
  },
  poker_diamond: {
    name: 'Diamond', nameCn: '方块牌',
    baseHp: 25, speed: 1.0, damage: 4, dropValue: 3,
    color: '#ff8800', category: 'poker', special: 'gold_drop',
  },
  poker_joker: {
    name: 'Joker', nameCn: '小丑牌',
    baseHp: 100, speed: 0.5, damage: 10, dropValue: 10,
    color: '#ff00ff', category: 'poker', special: 'wild_card',
    isElite: true,
    unlockWave: 8,
  },
  poker_royal: {
    name: 'Royal', nameCn: '皇家牌',
    baseHp: 150, speed: 0.4, damage: 15, dropValue: 15,
    color: '#ffd700', category: 'poker', special: 'royal_flush',
    isElite: true, aura: 'gold',
    unlockWave: 15,
  },
  poker_ace: {
    name: 'Ace', nameCn: 'A牌',
    baseHp: 60, speed: 0.9, damage: 12, dropValue: 5,
    color: '#ff0000', category: 'poker', special: 'ace_high',
    unlockWave: 6,
  },
  poker_king: {
    name: 'King', nameCn: 'K牌',
    baseHp: 80, speed: 0.7, damage: 10, dropValue: 4,
    color: '#8b0000', category: 'poker', special: 'king',
    unlockWave: 6,
  },
  poker_queen: {
    name: 'Queen', nameCn: 'Q牌',
    baseHp: 50, speed: 0.85, damage: 8, dropValue: 4,
    color: '#ff1493', category: 'poker', special: 'queen',
    unlockWave: 6,
  },
  poker_jack: {
    name: 'Jack', nameCn: 'J牌',
    baseHp: 45, speed: 0.9, damage: 7, dropValue: 3,
    color: '#4169e1', category: 'poker', special: 'jack',
    unlockWave: 5,
  },
  poker_10: {
    name: 'Ten', nameCn: '10牌',
    baseHp: 40, speed: 0.8, damage: 6, dropValue: 3,
    color: '#2e8b57', category: 'poker', special: 'ten',
    unlockWave: 5,
  },
  poker_wild: {
    name: 'Wild Card', nameCn: '万能牌',
    baseHp: 70, speed: 0.6, damage: 9, dropValue: 8,
    color: '#9400d3', category: 'poker', special: 'wild',
    aura: 'luck',
    unlockWave: 10,
  },
  poker_flush: {
    name: 'Flush', nameCn: '同花',
    baseHp: 120, speed: 0.5, damage: 12, dropValue: 10,
    color: '#00ced1', category: 'poker', special: 'flush',
    isElite: true,
    unlockWave: 12,
  },
  poker_straight: {
    name: 'Straight', nameCn: '顺子',
    baseHp: 100, speed: 0.65, damage: 10, dropValue: 8,
    color: '#ff8c00', category: 'poker', special: 'straight',
    unlockWave: 10,
  },
  poker_fullhouse: {
    name: 'Full House', nameCn: '葫芦',
    baseHp: 180, speed: 0.45, damage: 15, dropValue: 15,
    color: '#8a2be2', category: 'poker', special: 'fullhouse',
    isElite: true, aura: 'damage',
    unlockWave: 18,
  },
  poker_4kind: {
    name: 'Four of a Kind', nameCn: '四条',
    baseHp: 250, speed: 0.35, damage: 20, dropValue: 25,
    color: '#ffd700', category: 'poker', special: '4kind',
    isElite: true, aura: 'frenzy',
    unlockWave: 22,
  },

  // ========== 老虎机系 (65-76) ==========
  slot_cherry: {
    name: 'Cherry', nameCn: '樱桃',
    baseHp: 20, speed: 0.9, damage: 4, dropValue: 2,
    color: '#ff0066', category: 'slot', special: 'small_jackpot',
  },
  slot_seven: {
    name: 'Lucky 7', nameCn: '幸运7',
    baseHp: 77, speed: 0.7, damage: 7, dropValue: 7,
    color: '#ff0000', category: 'slot', special: 'lucky_number',
    unlockWave: 5,
  },
  slot_bar: {
    name: 'BAR', nameCn: 'BAR符号',
    baseHp: 100, speed: 0.5, damage: 10, dropValue: 8,
    color: '#0044aa', category: 'slot', special: 'bar_bonus',
    unlockWave: 7,
  },
  slot_jackpot: {
    name: 'Jackpot', nameCn: '头奖',
    baseHp: 200, speed: 0.3, damage: 20, dropValue: 50,
    color: '#ffd700', category: 'slot', special: 'mega_jackpot',
    isElite: true, aura: 'gold',
    unlockWave: 20,
  },
  slot_bell: {
    name: 'Bell', nameCn: '铃铛',
    baseHp: 35, speed: 0.8, damage: 5, dropValue: 3,
    color: '#ffd700', category: 'slot', special: 'bell',
    unlockWave: 4,
  },
  slot_grape: {
    name: 'Grape', nameCn: '葡萄',
    baseHp: 25, speed: 0.85, damage: 4, dropValue: 2,
    color: '#8b008b', category: 'slot', special: 'grape',
    unlockWave: 3,
  },
  slot_lemon: {
    name: 'Lemon', nameCn: '柠檬',
    baseHp: 18, speed: 1.0, damage: 3, dropValue: 2,
    color: '#fff44f', category: 'slot', special: 'lemon',
    unlockWave: 2,
  },
  slot_orange: {
    name: 'Orange', nameCn: '橙子',
    baseHp: 22, speed: 0.95, damage: 4, dropValue: 2,
    color: '#ff8c00', category: 'slot', special: 'orange',
    unlockWave: 3,
  },
  slot_watermelon: {
    name: 'Watermelon', nameCn: '西瓜',
    baseHp: 45, speed: 0.6, damage: 6, dropValue: 4,
    color: '#228b22', category: 'slot', special: 'watermelon',
    unlockWave: 6,
  },
  slot_star: {
    name: 'Star', nameCn: '星星',
    baseHp: 55, speed: 0.7, damage: 8, dropValue: 5,
    color: '#ffff00', category: 'slot', special: 'star',
    aura: 'luck',
    unlockWave: 8,
  },
  slot_diamond: {
    name: 'Slot Diamond', nameCn: '老虎机钻石',
    baseHp: 80, speed: 0.55, damage: 10, dropValue: 12,
    color: '#00ffff', category: 'slot', special: 'slot_diamond',
    isElite: true,
    unlockWave: 12,
  },
  slot_crown: {
    name: 'Crown', nameCn: '皇冠',
    baseHp: 150, speed: 0.4, damage: 15, dropValue: 20,
    color: '#ffd700', category: 'slot', special: 'crown',
    isElite: true, aura: 'shield',
    unlockWave: 16,
  },

  // ========== 轮盘系 (77-84) ==========
  roulette_red: {
    name: 'Red', nameCn: '红色轮盘',
    baseHp: 40, speed: 0.7, damage: 5, dropValue: 2,
    color: '#cc0000', category: 'roulette', special: 'red_bet',
  },
  roulette_black: {
    name: 'Black', nameCn: '黑色轮盘',
    baseHp: 40, speed: 0.7, damage: 5, dropValue: 2,
    color: '#222222', category: 'roulette', special: 'black_bet',
  },
  roulette_green: {
    name: 'Zero', nameCn: '零号轮盘',
    baseHp: 80, speed: 0.5, damage: 8, dropValue: 10,
    color: '#00aa00', category: 'roulette', special: 'green_payout',
    unlockWave: 6,
  },
  roulette_zero: {
    name: 'Double Zero', nameCn: '双零轮盘',
    baseHp: 120, speed: 0.4, damage: 12, dropValue: 20,
    color: '#00ff00', category: 'roulette', special: 'double_zero',
    isElite: true,
    unlockWave: 12,
  },
  roulette_double_zero: {
    name: 'Triple Zero', nameCn: '三零轮盘',
    baseHp: 150, speed: 0.35, damage: 15, dropValue: 30,
    color: '#00ff00', category: 'roulette', special: 'triple_zero',
    isElite: true, aura: 'curse',
    unlockWave: 18,
  },
  roulette_triple: {
    name: 'Triple Bet', nameCn: '三连押',
    baseHp: 90, speed: 0.55, damage: 9, dropValue: 8,
    color: '#ff4500', category: 'roulette', special: 'triple_bet',
    unlockWave: 10,
  },
  roulette_split: {
    name: 'Split', nameCn: '分注轮盘',
    baseHp: 60, speed: 0.65, damage: 7, dropValue: 5,
    color: '#9370db', category: 'roulette', special: 'split',
    unlockWave: 8,
  },
  roulette_corner: {
    name: 'Corner', nameCn: '角注轮盘',
    baseHp: 70, speed: 0.6, damage: 8, dropValue: 6,
    color: '#20b2aa', category: 'roulette', special: 'corner',
    unlockWave: 9,
  },

  // ========== Boss系 (85-90) ==========
  boss_whale: {
    name: 'The Whale', nameCn: '鲸鱼大佬',
    baseHp: 500, speed: 0.2, damage: 25, dropValue: 100,
    color: '#0088ff', category: 'boss', special: 'boss_whale',
    isBoss: true, aura: 'spawn',
    unlockWave: 5,
  },
  boss_shark: {
    name: 'The Shark', nameCn: '鲨鱼庄家',
    baseHp: 800, speed: 0.3, damage: 30, dropValue: 150,
    color: '#444444', category: 'boss', special: 'boss_shark',
    isBoss: true, aura: 'frenzy',
    unlockWave: 10,
  },
  boss_dealer: {
    name: 'The Dealer', nameCn: '荷官之王',
    baseHp: 1200, speed: 0.25, damage: 35, dropValue: 250,
    color: '#ff00ff', category: 'boss', special: 'boss_dealer',
    isBoss: true, aura: 'damage',
    unlockWave: 15,
  },
  boss_house: {
    name: 'The House', nameCn: '赌场之主',
    baseHp: 2000, speed: 0.15, damage: 50, dropValue: 500,
    color: '#ffd700', category: 'boss', special: 'boss_house',
    isBoss: true, aura: 'shield',
    unlockWave: 20,
  },
  boss_abyss: {
    name: 'Abyss Lord', nameCn: '深渊领主',
    baseHp: 3500, speed: 0.12, damage: 60, dropValue: 800,
    color: '#4b0082', category: 'boss', special: 'boss_abyss',
    isBoss: true, aura: 'curse',
    unlockWave: 25,
  },
  boss_final: {
    name: 'Final Boss', nameCn: '终极赌神',
    baseHp: 5000, speed: 0.1, damage: 80, dropValue: 1500,
    color: '#ff0000', category: 'boss', special: 'boss_final',
    isBoss: true, aura: 'frenzy',
    unlockWave: 30,
  },

  // ========== 特殊系 (91-100) ==========
  ghost: {
    name: 'Ghost', nameCn: '幽灵',
    baseHp: 30, speed: 0.8, damage: 5, dropValue: 3,
    color: '#8888ff', category: 'special', special: 'phase_through',
    unlockWave: 6,
  },
  splitter: {
    name: 'Splitter', nameCn: '分裂者',
    baseHp: 60, speed: 0.5, damage: 5, dropValue: 2,
    color: '#88ff88', category: 'special', special: 'split_two',
    unlockWave: 4,
  },
  healer: {
    name: 'Healer', nameCn: '治疗者',
    baseHp: 40, speed: 0.4, damage: 3, dropValue: 4,
    color: '#44ff44', category: 'special', special: 'heal_aura',
    aura: 'heal',
    unlockWave: 8,
  },
  carrier: {
    name: 'Carrier', nameCn: '携带者',
    baseHp: 80, speed: 0.3, damage: 5, dropValue: 5,
    color: '#886600', category: 'special', special: 'spawn_on_death',
    unlockWave: 7,
  },
  armored: {
    name: 'Armored', nameCn: '装甲兵',
    baseHp: 150, speed: 0.3, damage: 8, dropValue: 4,
    color: '#666666', category: 'special', special: 'damage_reduction',
    aura: 'defense',
    unlockWave: 5,
  },
  stealth: {
    name: 'Stealth', nameCn: '潜行者',
    baseHp: 25, speed: 1.2, damage: 8, dropValue: 3,
    color: '#333333', category: 'special', special: 'invisible',
    unlockWave: 9,
  },
  berserker: {
    name: 'Berserker', nameCn: '狂战士',
    baseHp: 50, speed: 0.6, damage: 15, dropValue: 4,
    color: '#ff4400', category: 'special', special: 'low_hp_fury',
    aura: 'frenzy',
    unlockWave: 6,
  },
  necromancer: {
    name: 'Necromancer', nameCn: '死灵法师',
    baseHp: 60, speed: 0.35, damage: 5, dropValue: 6,
    color: '#660066', category: 'special', special: 'revive_dead',
    aura: 'spawn',
    unlockWave: 12,
  },
  mimic: {
    name: 'Mimic', nameCn: '宝箱怪',
    baseHp: 200, speed: 0.2, damage: 20, dropValue: 50,
    color: '#8b4513', category: 'special', special: 'mimic',
    isElite: true, aura: 'gold',
    unlockWave: 10,
  },
  treasure: {
    name: 'Treasure', nameCn: '宝藏怪',
    baseHp: 10, speed: 0.5, damage: 1, dropValue: 100,
    color: '#ffd700', category: 'special', special: 'treasure',
    unlockWave: 5,
  },
};

// 获取波次可用敌人
export const getEnemiesForWave = (wave: number): EnemyType[] => {
  const available: EnemyType[] = [];
  
  for (const [type, config] of Object.entries(ENEMY_DETAILED_CONFIG)) {
    if (!config.unlockWave || wave >= config.unlockWave) {
      available.push(type as EnemyType);
    }
  }
  
  return available;
};

// 获取随机敌人类型
export const getRandomEnemyTypeDetailed = (wave: number): EnemyType => {
  const available = getEnemiesForWave(wave);
  
  // Boss波次
  if (wave % 5 === 0 && Math.random() < 0.3) {
    const bosses: EnemyType[] = ['boss_whale', 'boss_shark', 'boss_dealer', 'boss_house', 'boss_abyss', 'boss_final'];
    const availableBosses = bosses.filter(b => 
      !ENEMY_DETAILED_CONFIG[b].unlockWave || wave >= ENEMY_DETAILED_CONFIG[b].unlockWave!
    );
    if (availableBosses.length > 0) {
      return availableBosses[Math.floor(Math.random() * availableBosses.length)];
    }
  }
  
  // 过滤掉Boss
  const nonBossAvailable = available.filter(e => !ENEMY_DETAILED_CONFIG[e].isBoss);
  
  // 精英敌人几率
  const elites = nonBossAvailable.filter(e => ENEMY_DETAILED_CONFIG[e].isElite);
  const eliteChance = wave < 5 ? 0.05 : wave < 10 ? 0.1 : wave < 20 ? 0.15 : 0.2;
  
  if (elites.length > 0 && Math.random() < eliteChance) {
    return elites[Math.floor(Math.random() * elites.length)];
  }
  
  return nonBossAvailable[Math.floor(Math.random() * nonBossAvailable.length)];
};

// 获取带光环的敌人
export const getEnemiesWithAura = (wave: number): EnemyType[] => {
  return getEnemiesForWave(wave).filter(e => ENEMY_DETAILED_CONFIG[e].aura);
};

// 敌人类型总数
export const ENEMY_TYPE_COUNT = Object.keys(ENEMY_DETAILED_CONFIG).length;
