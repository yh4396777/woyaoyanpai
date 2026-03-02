/**
 * 《我要验牌》- 核心类型定义
 * Entity-Component-System 架构类型
 */

import { TowerType, EnemyType, Rarity, UpgradeOption } from './config';

// Re-export types from config
export type { TowerType, EnemyType, Rarity, UpgradeOption } from './config';

// 扑克牌
export interface Card {
  suit: '♠' | '♥' | '♣' | '♦';
  value: string; // 'A'-'K'
  numValue: number; // 1-13
  isRed: boolean;
}

// 实体基础接口
export interface Entity {
  id: string;
  type: string;
  x: number;
  y: number;
  dead: boolean;
  z: number; // 渲染层级
}

// 建筑组件
export interface BuildingComponent {
  isBuilding: true;
  towerType: TowerType;
  cooldown: number;
  maxCooldown: number;
  range: number;
  synergy: number; // 协同数量
  recoil: number; // 后坐力动画
}

// 敌人组件
export interface EnemyComponent {
  isEnemy: true;
  enemyType: EnemyType;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  isElite: boolean;
  angle: number;
  label?: string; // 麻将牌面
  diceValue?: number; // 骰子点数
}

// 投射物组件
export interface ProjectileComponent {
  isProjectile: true;
  vx: number;
  vy: number;
  speed: number;
  damage: number;
  bounces: number;
  target: Enemy | null;
}

// 资源掉落组件
export interface DropComponent {
  isDrop: true;
  value: number;
  vx: number;
  vy: number;
  life: number;
}

// 粒子效果组件
export interface ParticleComponent {
  isParticle: true;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

// 冲击波组件
export interface ShockwaveComponent {
  isShockwave: true;
  radius: number;
  maxRadius: number;
  color: string;
}

// 游戏状态
export type GameState = 'menu' | 'playing' | 'paused' | 'draft' | 'gameover';

// 波次状态
export type WaveState = 'active' | 'spawning' | 'waiting' | 'complete';

// 临时加成（每局重置）
export interface TempStats {
  dmg: number;
  spd: number;
  range: number;
  luck: number;
  critRate: number;
  critDmg: number;
  ricochet: number;
  execute: number;
  slow: number;
  multicast: number;
  crashMult: number;
  goldMult: number;
  magnet: number;
  synergyBoost: number;
  discount: boolean;
  explosiveSpades: boolean;
  housePerk: boolean;
  adrenaline: boolean;
  shield: number;
  maxHp: number;
}

// 永久加成（跨局持久化）
export interface PermaStats {
  startOre: number;
  luck: number;
  magnet: number;
  dmgMult: number;
  totalEntropy: number;
  unlocked: string[];
}

// 资源
export interface Resources {
  ore: number;
  gold: number;
  entropy: number;
}

// CRASH游戏状态
export interface CrashState {
  active: boolean;
  multiplier: number;
  crashPoint: number;
  bet: number;
  crashed: boolean;
  startTime: number;
  history: number[];
}

// 波次信息
export interface WaveInfo {
  level: number;
  timer: number;
  nextWaveTime: number;
  enemiesSpawned: number;
  enemiesKilled: number;
}

// 成就
export interface Achievement {
  id: string;
  name: string;
  desc: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  target: number;
}

// 存档数据
export interface SaveData {
  perma: PermaStats;
  achievements: Achievement[];
  stats: {
    totalKills: number;
    totalWaves: number;
    totalEntropy: number;
    totalCrashWins: number;
    totalCrashLosses: number;
    bestWave: number;
    totalPlayTime: number;
  };
}

// 敌人实体（完整）
export interface Enemy extends Entity, EnemyComponent {}

// 建筑实体（完整）
export interface Building extends Entity, BuildingComponent {}

// 投射物实体（完整）
export interface Projectile extends Entity, ProjectileComponent {}

// 资源掉落（完整）
export interface Drop extends Entity, DropComponent {}

// 粒子效果（完整）
export interface Particle extends Entity, ParticleComponent {}

// 冲击波（完整）
export interface Shockwave extends Entity, ShockwaveComponent {}

// 手牌管理
export interface HandState {
  cards: Card[];
  fever: number;
}

// Draft选择
export interface DraftState {
  options: UpgradeOption[];
  selecting: boolean;
}

// 音效类型
export type SoundType = 
  | 'shoot' 
  | 'hit' 
  | 'kill' 
  | 'fever' 
  | 'crash' 
  | 'build' 
  | 'upgrade' 
  | 'wave'
  | 'gameover';

// Toast消息
export interface ToastMessage {
  id: string;
  text: string;
  color: string;
  duration: number;
}

// 浮动文字
export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  size: number;
  life: number;
}
