/**
 * 《我要验牌》- 100+种升级选项
 * Roguelike升级系统，提供丰富的Build可能性
 */

import { NEON_COLORS } from './colors';

// 稀有度
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';

// 升级选项接口
export interface UpgradeOption {
  id: string;
  name: string;
  desc: string;
  rarity: Rarity;
  icon: string;
  category: string;
  // 效果类型
  stat?: string;
  mult?: number;
  add?: number;
  set?: boolean | number;
  heal?: number;
  // 特殊效果
  special?: string;
  // 互斥组
  exclusive?: string;
  // 最大堆叠
  maxStacks?: number;
}

// 稀有度颜色
export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#888888',
  uncommon: '#00aa00',
  rare: NEON_COLORS.blue,
  epic: '#aa00aa',
  legendary: NEON_COLORS.gold,
  mythic: '#ff00ff',
};

// 稀有度权重
export const RARITY_WEIGHTS: Record<Rarity, number> = {
  common: 40,
  uncommon: 25,
  rare: 20,
  epic: 10,
  legendary: 4,
  mythic: 1,
};

// ========== 伤害类升级 (1-20) ==========
const DAMAGE_UPGRADES: UpgradeOption[] = [
  { id: 'dmg_1', name: '强力发牌', desc: '伤害 +10%', rarity: 'common', icon: '⚔️', category: 'damage', stat: 'dmg', mult: 1.1 },
  { id: 'dmg_2', name: '重击', desc: '伤害 +15%', rarity: 'uncommon', icon: '🗡️', category: 'damage', stat: 'dmg', mult: 1.15 },
  { id: 'dmg_3', name: '致命一击', desc: '伤害 +25%', rarity: 'rare', icon: '⚔️', category: 'damage', stat: 'dmg', mult: 1.25 },
  { id: 'dmg_4', name: '毁灭打击', desc: '伤害 +40%', rarity: 'epic', icon: '💥', category: 'damage', stat: 'dmg', mult: 1.4 },
  { id: 'dmg_5', name: '天灾', desc: '伤害 x2', rarity: 'legendary', icon: '☄️', category: 'damage', stat: 'dmg', mult: 2.0 },
  { id: 'dmg_6', name: '末日审判', desc: '伤害 x3', rarity: 'mythic', icon: '🔥', category: 'damage', stat: 'dmg', mult: 3.0 },
  { id: 'dmg_7', name: '荷官精通', desc: '荷官伤害 +50%', rarity: 'rare', icon: '♠', category: 'damage', special: 'dealer_dmg', stat: 'dealerDmg', mult: 1.5 },
  { id: 'dmg_8', name: '骰子大师', desc: '骰子塔伤害 +50%', rarity: 'rare', icon: '🎲', category: 'damage', special: 'dice_dmg', stat: 'diceDmg', mult: 1.5 },
  { id: 'dmg_9', name: '轮盘掌控', desc: '轮盘伤害 +50%', rarity: 'rare', icon: '◎', category: 'damage', special: 'roulette_dmg', stat: 'rouletteDmg', mult: 1.5 },
  { id: 'dmg_10', name: '老虎机祝福', desc: '老虎机伤害 +50%', rarity: 'rare', icon: '🎰', category: 'damage', special: 'slot_dmg', stat: 'slotDmg', mult: 1.5 },
  { id: 'dmg_11', name: '暴击强化', desc: '暴击伤害 +25%', rarity: 'uncommon', icon: '🎯', category: 'damage', stat: 'critDmg', mult: 1.25 },
  { id: 'dmg_12', name: '致命暴击', desc: '暴击伤害 +50%', rarity: 'rare', icon: '💀', category: 'damage', stat: 'critDmg', mult: 1.5 },
  { id: 'dmg_13', name: '处决者', desc: '暴击伤害 +100%', rarity: 'epic', icon: '☠️', category: 'damage', stat: 'critDmg', mult: 2.0 },
  { id: 'dmg_14', name: '弱点识破', desc: '暴击率 +5%', rarity: 'common', icon: '👁️', category: 'damage', stat: 'critRate', add: 0.05 },
  { id: 'dmg_15', name: '鹰眼', desc: '暴击率 +10%', rarity: 'uncommon', icon: '🦅', category: 'damage', stat: 'critRate', add: 0.1 },
  { id: 'dmg_16', name: '必中', desc: '暴击率 +15%', rarity: 'rare', icon: '🎯', category: 'damage', stat: 'critRate', add: 0.15 },
  { id: 'dmg_17', name: '绝对暴击', desc: '暴击率 +25%', rarity: 'epic', icon: '⚡', category: 'damage', stat: 'critRate', add: 0.25 },
  { id: 'dmg_18', name: '满盘皆暴', desc: '暴击率 100%', rarity: 'legendary', icon: '🌟', category: 'damage', stat: 'critRate', set: 1.0 },
  { id: 'dmg_19', name: '流血效果', desc: '敌人每秒受到伤害', rarity: 'rare', icon: '🩸', category: 'damage', special: 'bleed' },
  { id: 'dmg_20', name: '毒素', desc: '攻击附带毒伤', rarity: 'uncommon', icon: '☠️', category: 'damage', special: 'poison' },
];

// ========== 攻速类升级 (21-40) ==========
const SPEED_UPGRADES: UpgradeOption[] = [
  { id: 'spd_1', name: '快速洗牌', desc: '攻速 +8%', rarity: 'common', icon: '⏩', category: 'speed', stat: 'spd', mult: 1.08 },
  { id: 'spd_2', name: '急速', desc: '攻速 +12%', rarity: 'uncommon', icon: '⚡', category: 'speed', stat: 'spd', mult: 1.12 },
  { id: 'spd_3', name: '闪电手', desc: '攻速 +20%', rarity: 'rare', icon: '⚡', category: 'speed', stat: 'spd', mult: 1.2 },
  { id: 'spd_4', name: '时间膨胀', desc: '攻速 +35%', rarity: 'epic', icon: '⏰', category: 'speed', stat: 'spd', mult: 1.35 },
  { id: 'spd_5', name: '时间静止', desc: '攻速 x2', rarity: 'legendary', icon: '⏱️', category: 'speed', stat: 'spd', mult: 2.0 },
  { id: 'spd_6', name: '超频', desc: '攻速 x3', rarity: 'mythic', icon: '🚀', category: 'speed', stat: 'spd', mult: 3.0 },
  { id: 'spd_7', name: '荷官速发', desc: '荷官攻速 +50%', rarity: 'rare', icon: '♠', category: 'speed', special: 'dealer_spd', stat: 'dealerSpd', mult: 1.5 },
  { id: 'spd_8', name: '骰子连投', desc: '骰子塔攻速 +50%', rarity: 'rare', icon: '🎲', category: 'speed', special: 'dice_spd', stat: 'diceSpd', mult: 1.5 },
  { id: 'spd_9', name: '轮盘加速', desc: '轮盘攻速 +50%', rarity: 'rare', icon: '◎', category: 'speed', special: 'roulette_spd', stat: 'rouletteSpd', mult: 1.5 },
  { id: 'spd_10', name: '老虎机加速', desc: '老虎机攻速 +50%', rarity: 'rare', icon: '🎰', category: 'speed', special: 'slot_spd', stat: 'slotSpd', mult: 1.5 },
  { id: 'spd_11', name: '连击', desc: '每次攻击增加1%攻速', rarity: 'rare', icon: '🔗', category: 'speed', special: 'combo_spd' },
  { id: 'spd_12', name: '狂热', desc: '击杀后攻速+20%持续5秒', rarity: 'epic', icon: '🔥', category: 'speed', special: 'kill_spd_boost' },
  { id: 'spd_13', name: '肾上腺素', desc: '低血量时攻速翻倍', rarity: 'rare', icon: '💉', category: 'speed', stat: 'adrenaline', set: true },
  { id: 'spd_14', name: 'FEVER延长', desc: 'FEVER时长 +3秒', rarity: 'uncommon', icon: '🎉', category: 'speed', stat: 'feverDuration', add: 180 },
  { id: 'spd_15', name: 'FEVER狂热', desc: 'FEVER时长 +5秒', rarity: 'rare', icon: '🎊', category: 'speed', stat: 'feverDuration', add: 300 },
  { id: 'spd_16', name: '无尽FEVER', desc: 'FEVER时长 +10秒', rarity: 'epic', icon: '✨', category: 'speed', stat: 'feverDuration', add: 600 },
  { id: 'spd_17', name: '永恒派对', desc: 'FEVER无限时长', rarity: 'legendary', icon: '🎆', category: 'speed', stat: 'infiniteFever', set: true },
  { id: 'spd_18', name: '节拍器', desc: '攻击有节奏加成', rarity: 'uncommon', icon: '🎵', category: 'speed', special: 'rhythm' },
  { id: 'spd_19', name: '超载', desc: '攻速+50%但伤害-20%', rarity: 'uncommon', icon: '⚡', category: 'speed', special: 'overload' },
  { id: 'spd_20', name: '极速领域', desc: '周围攻速+30%', rarity: 'rare', icon: '🌀', category: 'speed', special: 'speed_aura' },
];

// ========== 范围类升级 (41-60) ==========
const RANGE_UPGRADES: UpgradeOption[] = [
  { id: 'range_1', name: '狙击镜', desc: '射程 +10%', rarity: 'common', icon: '🔭', category: 'range', stat: 'range', mult: 1.1 },
  { id: 'range_2', name: '望远', desc: '射程 +20%', rarity: 'uncommon', icon: '🔍', category: 'range', stat: 'range', mult: 1.2 },
  { id: 'range_3', name: '鹰眼视界', desc: '射程 +35%', rarity: 'rare', icon: '🦅', category: 'range', stat: 'range', mult: 1.35 },
  { id: 'range_4', name: '全域覆盖', desc: '射程 +50%', rarity: 'epic', icon: '🌍', category: 'range', stat: 'range', mult: 1.5 },
  { id: 'range_5', name: '无限射程', desc: '射程 x2', rarity: 'legendary', icon: '♾️', category: 'range', stat: 'range', mult: 2.0 },
  { id: 'range_6', name: 'AOE增强', desc: '范围伤害+30%', rarity: 'uncommon', icon: '💥', category: 'range', special: 'aoe_bonus', stat: 'aoeMult', mult: 1.3 },
  { id: 'range_7', name: '核弹', desc: '范围伤害+50%', rarity: 'rare', icon: '☢️', category: 'range', special: 'aoe_bonus', stat: 'aoeMult', mult: 1.5 },
  { id: 'range_8', name: '毁灭领域', desc: '范围伤害 x2', rarity: 'legendary', icon: '🔥', category: 'range', special: 'aoe_bonus', stat: 'aoeMult', mult: 2.0 },
  { id: 'range_9', name: '爆炸黑桃', desc: '黑牌带AOE', rarity: 'epic', icon: '♠', category: 'range', stat: 'explosiveSpades', set: true },
  { id: 'range_10', name: '红牌风暴', desc: '红牌AOE+100%', rarity: 'rare', icon: '♥', category: 'range', special: 'red_aoe_boost' },
  { id: 'range_11', name: '链式反应', desc: '击杀后爆炸', rarity: 'rare', icon: '🔗', category: 'range', special: 'chain_explosion' },
  { id: 'range_12', name: '冲击波', desc: '攻击带冲击波', rarity: 'uncommon', icon: '💨', category: 'range', special: 'shockwave_attack' },
  { id: 'range_13', name: '穿透射击', desc: '子弹穿透1个敌人', rarity: 'rare', icon: '➡️', category: 'range', stat: 'pierce', add: 1 },
  { id: 'range_14', name: '多重穿透', desc: '子弹穿透3个敌人', rarity: 'epic', icon: '🏹', category: 'range', stat: 'pierce', add: 3 },
  { id: 'range_15', name: '无限穿透', desc: '子弹无限穿透', rarity: 'legendary', icon: '♾️', category: 'range', stat: 'pierce', set: 999 },
  { id: 'range_16', name: '散射', desc: '攻击分裂3发', rarity: 'rare', icon: '✴️', category: 'range', special: 'split_shot' },
  { id: 'range_17', name: '弹幕', desc: '攻击分裂5发', rarity: 'epic', icon: '🌟', category: 'range', special: 'split_shot_5' },
  { id: 'range_18', name: '磁力场', desc: '拾取范围+25%', rarity: 'common', icon: '🧲', category: 'range', stat: 'magnet', mult: 1.25 },
  { id: 'range_19', name: '强力磁铁', desc: '拾取范围+50%', rarity: 'uncommon', icon: '🧲', category: 'range', stat: 'magnet', mult: 1.5 },
  { id: 'range_20', name: '黑洞', desc: '拾取范围 x3', rarity: 'legendary', icon: '🕳️', category: 'range', stat: 'magnet', mult: 3.0 },
];

// ========== 经济类升级 (61-80) ==========
const ECONOMY_UPGRADES: UpgradeOption[] = [
  { id: 'eco_1', name: '贪婪', desc: '金币+15%', rarity: 'common', icon: '💰', category: 'economy', stat: 'goldMult', mult: 1.15 },
  { id: 'eco_2', name: '吝啬鬼', desc: '金币+25%', rarity: 'uncommon', icon: '💎', category: 'economy', stat: 'goldMult', mult: 1.25 },
  { id: 'eco_3', name: '黄金手', desc: '金币+40%', rarity: 'rare', icon: '🪙', category: 'economy', stat: 'goldMult', mult: 1.4 },
  { id: 'eco_4', name: '点金术', desc: '金币 x2', rarity: 'legendary', icon: '✨', category: 'economy', stat: 'goldMult', mult: 2.0 },
  { id: 'eco_5', name: '矿工', desc: '掉落+20%', rarity: 'common', icon: '⛏️', category: 'economy', special: 'drop_bonus', stat: 'dropMult', mult: 1.2 },
  { id: 'eco_6', name: '矿脉', desc: '掉落+40%', rarity: 'uncommon', icon: '🏔️', category: 'economy', special: 'drop_bonus', stat: 'dropMult', mult: 1.4 },
  { id: 'eco_7', name: '黄金矿脉', desc: '掉落 x2', rarity: 'epic', icon: '🪨', category: 'economy', special: 'drop_bonus', stat: 'dropMult', mult: 2.0 },
  { id: 'eco_8', name: '折扣卡', desc: '建造花费-10%', rarity: 'common', icon: '🏷️', category: 'economy', stat: 'discount', set: true },
  { id: 'eco_9', name: '优惠券', desc: '建造花费-20%', rarity: 'uncommon', icon: '🎫', category: 'economy', stat: 'discount20', set: true },
  { id: 'eco_10', name: 'VIP卡', desc: '建造花费-30%', rarity: 'rare', icon: '💎', category: 'economy', stat: 'discount30', set: true },
  { id: 'eco_11', name: '内部折扣', desc: '建造花费-50%', rarity: 'legendary', icon: '👑', category: 'economy', stat: 'discount50', set: true },
  { id: 'eco_12', name: '利息', desc: '每波获得5%金币', rarity: 'uncommon', icon: '📈', category: 'economy', special: 'interest' },
  { id: 'eco_13', name: '高利贷', desc: '每波获得10%金币', rarity: 'rare', icon: '📊', category: 'economy', special: 'high_interest' },
  { id: 'eco_14', name: '熵增', desc: '熵获取+20%', rarity: 'common', icon: '🌌', category: 'economy', stat: 'entropyMult', mult: 1.2 },
  { id: 'eco_15', name: '熵爆发', desc: '熵获取+50%', rarity: 'rare', icon: '💫', category: 'economy', stat: 'entropyMult', mult: 1.5 },
  { id: 'eco_16', name: '熵主宰', desc: '熵获取 x2', rarity: 'legendary', icon: '🔮', category: 'economy', stat: 'entropyMult', mult: 2.0 },
  { id: 'eco_17', name: 'CRASH内幕', desc: 'CRASH乘数+20%', rarity: 'uncommon', icon: '📈', category: 'economy', stat: 'crashMult', mult: 1.2 },
  { id: 'eco_18', name: 'CRASH专家', desc: 'CRASH乘数+50%', rarity: 'rare', icon: '📉', category: 'economy', stat: 'crashMult', mult: 1.5 },
  { id: 'eco_19', name: 'CRASH王者', desc: 'CRASH乘数 x2', rarity: 'legendary', icon: '👑', category: 'economy', stat: 'crashMult', mult: 2.0 },
  { id: 'eco_20', name: '回收利用', desc: '卖塔返还50%', rarity: 'rare', icon: '♻️', category: 'economy', special: 'refund' },
];

// ========== 生存类升级 (81-100) ==========
const SURVIVAL_UPGRADES: UpgradeOption[] = [
  { id: 'surv_1', name: '纳米装甲', desc: '生命+20', rarity: 'common', icon: '🛡️', category: 'survival', stat: 'maxHp', add: 20 },
  { id: 'surv_2', name: '强化装甲', desc: '生命+40', rarity: 'uncommon', icon: '🛡️', category: 'survival', stat: 'maxHp', add: 40 },
  { id: 'surv_3', name: '重装甲', desc: '生命+80', rarity: 'rare', icon: '🛡️', category: 'survival', stat: 'maxHp', add: 80 },
  { id: 'surv_4', name: '堡垒', desc: '生命+150', rarity: 'epic', icon: '🏰', category: 'survival', stat: 'maxHp', add: 150 },
  { id: 'surv_5', name: '不朽', desc: '生命 x2', rarity: 'legendary', icon: '♾️', category: 'survival', stat: 'maxHp', mult: 2.0 },
  { id: 'surv_6', name: '紧急修复', desc: '恢复30%生命', rarity: 'common', icon: '🔧', category: 'survival', heal: 0.3 },
  { id: 'surv_7', name: '大修', desc: '恢复50%生命', rarity: 'uncommon', icon: '🩺', category: 'survival', heal: 0.5 },
  { id: 'surv_8', name: '完全修复', desc: '恢复100%生命', rarity: 'rare', icon: '💊', category: 'survival', heal: 1.0 },
  { id: 'surv_9', name: '护盾', desc: '每波获得护盾', rarity: 'epic', icon: '🔰', category: 'survival', stat: 'housePerk', set: true },
  { id: 'surv_10', name: '双重护盾', desc: '每波获得2层护盾', rarity: 'legendary', icon: '🛡️', category: 'survival', special: 'double_shield' },
  { id: 'surv_11', name: '闪避', desc: '10%闪避伤害', rarity: 'uncommon', icon: '💨', category: 'survival', stat: 'dodge', add: 0.1 },
  { id: 'surv_12', name: '幻影', desc: '25%闪避伤害', rarity: 'rare', icon: '👻', category: 'survival', stat: 'dodge', add: 0.25 },
  { id: 'surv_13', name: '虚无', desc: '50%闪避伤害', rarity: 'legendary', icon: '🌀', category: 'survival', stat: 'dodge', add: 0.5 },
  { id: 'surv_14', name: '吸血', desc: '击杀恢复1点生命', rarity: 'uncommon', icon: '🧛', category: 'survival', special: 'lifesteal' },
  { id: 'surv_15', name: '嗜血', desc: '击杀恢复3点生命', rarity: 'rare', icon: '🩸', category: 'survival', special: 'lifesteal_3' },
  { id: 'surv_16', name: '处决奖励', desc: '击杀精英恢复10点', rarity: 'rare', icon: '💀', category: 'survival', special: 'elite_heal' },
  { id: 'surv_17', name: '减伤', desc: '受到伤害-10%', rarity: 'uncommon', icon: '🛡️', category: 'survival', stat: 'damageReduction', add: 0.1 },
  { id: 'surv_18', name: '坚韧', desc: '受到伤害-20%', rarity: 'rare', icon: '🪨', category: 'survival', stat: 'damageReduction', add: 0.2 },
  { id: 'surv_19', name: '钢铁意志', desc: '受到伤害-30%', rarity: 'epic', icon: '🔩', category: 'survival', stat: 'damageReduction', add: 0.3 },
  { id: 'surv_20', name: '不死', desc: '首次死亡复活', rarity: 'mythic', icon: '✨', category: 'survival', special: 'resurrection' },
];

// ========== 特殊类升级 (101-120) ==========
const SPECIAL_UPGRADES: UpgradeOption[] = [
  { id: 'spec_1', name: '跳弹', desc: '子弹弹射+1', rarity: 'rare', icon: '⤴️', category: 'special', stat: 'ricochet', add: 1 },
  { id: 'spec_2', name: '多重跳弹', desc: '子弹弹射+3', rarity: 'epic', icon: '↩️', category: 'special', stat: 'ricochet', add: 3 },
  { id: 'spec_3', name: '无限跳弹', desc: '子弹弹射+10', rarity: 'legendary', icon: '♾️', category: 'special', stat: 'ricochet', add: 10 },
  { id: 'spec_4', name: '处决', desc: '秒杀<20%血量', rarity: 'epic', icon: '☠️', category: 'special', stat: 'execute', set: 0.2 },
  { id: 'spec_5', name: '死神', desc: '秒杀<40%血量', rarity: 'legendary', icon: '💀', category: 'special', stat: 'execute', set: 0.4 },
  { id: 'spec_6', name: '多重施法', desc: '15%几率双发', rarity: 'rare', icon: '👯', category: 'special', stat: 'multicast', add: 0.15 },
  { id: 'spec_7', name: '三重施法', desc: '25%几率双发', rarity: 'epic', icon: '✨', category: 'special', stat: 'multicast', add: 0.25 },
  { id: 'spec_8', name: '法术连发', desc: '40%几率双发', rarity: 'legendary', icon: '🌟', category: 'special', stat: 'multicast', add: 0.4 },
  { id: 'spec_9', name: '幸运骰子', desc: '骰子点数+1', rarity: 'uncommon', icon: '🎲', category: 'special', stat: 'luck', add: 0.5 },
  { id: 'spec_10', name: '灌铅骰子', desc: '骰子点数+2', rarity: 'rare', icon: '🎲', category: 'special', stat: 'luck', add: 1.0 },
  { id: 'spec_11', name: '作弊骰子', desc: '骰子必定6点', rarity: 'legendary', icon: '🎰', category: 'special', special: 'always_six' },
  { id: 'spec_12', name: '减速', desc: '敌人减速10%', rarity: 'uncommon', icon: '❄️', category: 'special', stat: 'slow', add: 0.1 },
  { id: 'spec_13', name: '冰冻', desc: '敌人减速20%', rarity: 'rare', icon: '🧊', category: 'special', stat: 'slow', add: 0.2 },
  { id: 'spec_14', name: '绝对零度', desc: '敌人减速40%', rarity: 'epic', icon: '❄️', category: 'special', stat: 'slow', add: 0.4 },
  { id: 'spec_15', name: '量子纠缠', desc: '协同范围+100%', rarity: 'rare', icon: '📡', category: 'special', stat: 'synergyBoost', add: 2 },
  { id: 'spec_16', name: '全员协同', desc: '所有塔互相协同', rarity: 'legendary', icon: '🔗', category: 'special', special: 'global_synergy' },
  { id: 'spec_17', name: '幸运', desc: '高牌概率+10%', rarity: 'uncommon', icon: '🍀', category: 'special', stat: 'luck', add: 0.1 },
  { id: 'spec_18', name: '超幸运', desc: '高牌概率+25%', rarity: 'rare', icon: '🌟', category: 'special', stat: 'luck', add: 0.25 },
  { id: 'spec_19', name: '命运眷顾', desc: '必定抽到红牌', rarity: 'epic', icon: '💫', category: 'special', special: 'red_card_guarantee' },
  { id: 'spec_20', name: '天选之子', desc: '必定抽到A/K', rarity: 'legendary', icon: '👑', category: 'special', special: 'high_card_guarantee' },
];

// ========== 协同光环类升级 (121-140) ==========
const SYNERGY_UPGRADES: UpgradeOption[] = [
  { id: 'syn_1', name: '荷官协同', desc: '荷官相邻+20%伤害', rarity: 'uncommon', icon: '♠', category: 'synergy', special: 'dealer_synergy_dmg' },
  { id: 'syn_2', name: '荷官联盟', desc: '荷官相邻+30%攻速', rarity: 'rare', icon: '♠', category: 'synergy', special: 'dealer_synergy_spd' },
  { id: 'syn_3', name: '骰子协同', desc: '骰子塔相邻+暴击率', rarity: 'uncommon', icon: '🎲', category: 'synergy', special: 'dice_synergy_crit' },
  { id: 'syn_4', name: '骰子联盟', desc: '骰子塔相邻+伤害', rarity: 'rare', icon: '🎲', category: 'synergy', special: 'dice_synergy_dmg' },
  { id: 'syn_5', name: '轮盘协同', desc: '轮盘相邻+范围', rarity: 'uncommon', icon: '◎', category: 'synergy', special: 'roulette_synergy_range' },
  { id: 'syn_6', name: '轮盘联盟', desc: '轮盘相邻+AOE伤害', rarity: 'rare', icon: '◎', category: 'synergy', special: 'roulette_synergy_aoe' },
  { id: 'syn_7', name: '老虎机协同', desc: '老虎机相邻+产出', rarity: 'uncommon', icon: '🎰', category: 'synergy', special: 'slot_synergy_drop' },
  { id: 'syn_8', name: '老虎机联盟', desc: '老虎机相邻+金产出', rarity: 'rare', icon: '🎰', category: 'synergy', special: 'slot_synergy_gold' },
  { id: 'syn_9', name: '彩虹协同', desc: '4种塔全齐+30%伤害', rarity: 'epic', icon: '🌈', category: 'synergy', special: 'rainbow_synergy' },
  { id: 'syn_10', name: '完美组合', desc: '4种塔全齐+50%攻速', rarity: 'legendary', icon: '✨', category: 'synergy', special: 'perfect_synergy' },
  { id: 'syn_11', name: '三角阵', desc: '三角形布局+伤害', rarity: 'rare', icon: '🔺', category: 'synergy', special: 'triangle_bonus' },
  { id: 'syn_12', name: '方阵', desc: '方形布局+防御', rarity: 'rare', icon: '⬜', category: 'synergy', special: 'square_bonus' },
  { id: 'syn_13', name: '一线天', desc: '直线布局+穿透', rarity: 'rare', icon: '➖', category: 'synergy', special: 'line_bonus' },
  { id: 'syn_14', name: '星形阵', desc: '星形布局+范围', rarity: 'epic', icon: '⭐', category: 'synergy', special: 'star_bonus' },
  { id: 'syn_15', name: '光环共享', desc: '协同效果翻倍', rarity: 'legendary', icon: '💫', category: 'synergy', special: 'double_synergy' },
  { id: 'syn_16', name: '连锁反应', desc: '协同塔触发爆炸', rarity: 'epic', icon: '💥', category: 'synergy', special: 'chain_explosion' },
  { id: 'syn_17', name: '能量传导', desc: '伤害在协同塔间传递', rarity: 'epic', icon: '⚡', category: 'synergy', special: 'damage_transfer' },
  { id: 'syn_18', name: '共鸣', desc: '每多一个协同+5%伤害', rarity: 'rare', icon: '🔔', category: 'synergy', special: 'resonance' },
  { id: 'syn_19', name: '过载共鸣', desc: '每多一个协同+10%伤害', rarity: 'legendary', icon: '🔊', category: 'synergy', special: 'overload_resonance' },
  { id: 'syn_20', name: '完美谐振', desc: '协同塔共享所有属性', rarity: 'mythic', icon: '🌟', category: 'synergy', special: 'perfect_resonance' },
];

// ========== Meta类升级 (141-150) ==========
const META_UPGRADES: UpgradeOption[] = [
  { id: 'meta_1', name: '初始资本', desc: '开局+50矿石', rarity: 'uncommon', icon: '💰', category: 'meta', special: 'start_ore_50' },
  { id: 'meta_2', name: '大额资本', desc: '开局+100矿石', rarity: 'rare', icon: '💎', category: 'meta', special: 'start_ore_100' },
  { id: 'meta_3', name: '无限资本', desc: '开局+200矿石', rarity: 'legendary', icon: '🪙', category: 'meta', special: 'start_ore_200' },
  { id: 'meta_4', name: '初始护盾', desc: '开局护盾+1', rarity: 'rare', icon: '🛡️', category: 'meta', special: 'start_shield' },
  { id: 'meta_5', name: '超级护盾', desc: '开局护盾+3', rarity: 'legendary', icon: '🔰', category: 'meta', special: 'start_shield_3' },
  { id: 'meta_6', name: '继承力量', desc: '每局开始+5%伤害', rarity: 'rare', icon: '💪', category: 'meta', special: 'inherit_dmg' },
  { id: 'meta_7', name: '继承速度', desc: '每局开始+5%攻速', rarity: 'rare', icon: '⚡', category: 'meta', special: 'inherit_spd' },
  { id: 'meta_8', name: '继承幸运', desc: '每局开始+5%暴击', rarity: 'rare', icon: '🍀', category: 'meta', special: 'inherit_crit' },
  { id: 'meta_9', name: '保留手牌', desc: '死亡后保留一半熵', rarity: 'epic', icon: '🃏', category: 'meta', special: 'keep_entropy' },
  { id: 'meta_10', name: '轮回', desc: '每10波获得一次选择', rarity: 'legendary', icon: '🔄', category: 'meta', special: 'extra_draft' },
];

// 合并所有升级
export const ALL_UPGRADES: UpgradeOption[] = [
  ...DAMAGE_UPGRADES,
  ...SPEED_UPGRADES,
  ...RANGE_UPGRADES,
  ...ECONOMY_UPGRADES,
  ...SURVIVAL_UPGRADES,
  ...SPECIAL_UPGRADES,
  ...SYNERGY_UPGRADES,
  ...META_UPGRADES,
];

// 按稀有度分组
export const UPGRADES_BY_RARITY: Record<Rarity, UpgradeOption[]> = {
  common: ALL_UPGRADES.filter(u => u.rarity === 'common'),
  uncommon: ALL_UPGRADES.filter(u => u.rarity === 'uncommon'),
  rare: ALL_UPGRADES.filter(u => u.rarity === 'rare'),
  epic: ALL_UPGRADES.filter(u => u.rarity === 'epic'),
  legendary: ALL_UPGRADES.filter(u => u.rarity === 'legendary'),
  mythic: ALL_UPGRADES.filter(u => u.rarity === 'mythic'),
};

// 生成随机升级选项
export const generateUpgradeOptions = (count: number = 3, wave: number = 1): UpgradeOption[] => {
  const options: UpgradeOption[] = [];
  const pool = [...ALL_UPGRADES];
  
  // 波次越高，稀有度权重越高
  const weights = { ...RARITY_WEIGHTS };
  if (wave >= 5) weights.rare += 5;
  if (wave >= 10) { weights.rare += 5; weights.epic += 5; }
  if (wave >= 15) { weights.epic += 5; weights.legendary += 3; }
  if (wave >= 20) { weights.legendary += 5; weights.mythic += 2; }
  
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  
  for (let i = 0; i < count && pool.length > 0; i++) {
    // 随机选择稀有度
    let random = Math.random() * totalWeight;
    let targetRarity: Rarity = 'common';
    
    for (const [rarity, weight] of Object.entries(weights)) {
      random -= weight;
      if (random <= 0) {
        targetRarity = rarity as Rarity;
        break;
      }
    }
    
    // 从该稀有度中随机选择
    const rarityOptions = pool.filter(u => u.rarity === targetRarity);
    const candidatePool = rarityOptions.length > 0 ? rarityOptions : pool;
    
    const idx = Math.floor(Math.random() * candidatePool.length);
    options.push(candidatePool[idx]);
    pool.splice(pool.indexOf(candidatePool[idx]), 1);
  }
  
  return options;
};

// 导出总数
export const UPGRADE_COUNT = ALL_UPGRADES.length;
