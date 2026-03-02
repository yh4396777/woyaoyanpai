/**
 * 《我要验牌》- 游戏主控制器
 * 协调ECS系统、渲染、输入处理
 */

import { Application, Container, Graphics, Text, Assets, Texture, Sprite } from 'pixi.js';
import { useGameStore, useUIStore, useMetaStore } from '@/store/gameStore';
import { GAME_CONFIG, NEON_COLORS, TOWER_CONFIG, ENEMY_CONFIG, WAVE_CONFIG, POKER_CONFIG } from '@/game/config';
import { Entity, Enemy, Building, Projectile, Drop, Particle, Shockwave, Card } from '@/game/types';
import { generateId, distance, angle, randomRange, randomInt, hexToNumber } from '@/game/core/ECS';

// 游戏尺寸
let GAME_WIDTH = typeof window !== 'undefined' ? window.innerWidth : 1920;
let GAME_HEIGHT = typeof window !== 'undefined' ? window.innerHeight : 1080;
const CORE_X = () => GAME_WIDTH / 2;
const CORE_Y = () => GAME_HEIGHT / 2;

// 生成扑克牌
export const generateCard = (luckBonus: number = 0): Card => {
  const suits = POKER_CONFIG.suits;
  const values = POKER_CONFIG.values;
  
  const suit = suits[randomInt(0, 3)];
  const isRed = POKER_CONFIG.redSuits.includes(suit as '♥' | '♦');
  
  // 幸运加成：更高概率出现大牌
  let valueIndex = randomInt(0, 12);
  if (Math.random() < luckBonus * 0.1) {
    valueIndex = Math.max(valueIndex, randomInt(7, 12));
  }
  
  const value = values[valueIndex];
  const numValue = valueIndex === 0 ? 14 : valueIndex + 1; // A = 14
  
  return { suit, value, numValue, isRed };
};

// 检查手牌组合
export const checkHandCombos = (hand: Card[]): { type: 'flush' | 'trips' | null } => {
  if (hand.length < 5) return { type: null };
  
  const suitCounts: Record<string, number> = {};
  const valueCounts: Record<string, number> = {};
  
  hand.forEach(card => {
    suitCounts[card.suit] = (suitCounts[card.suit] || 0) + 1;
    valueCounts[card.value] = (valueCounts[card.value] || 0) + 1;
  });
  
  // 同花顺
  if (Object.values(suitCounts).some(c => c >= 5)) {
    return { type: 'flush' };
  }
  
  // 三条
  if (Object.values(valueCounts).some(c => c >= 3)) {
    return { type: 'trips' };
  }
  
  return { type: null };
};

// 获取最近敌人
export const getNearestEnemy = (x: number, y: number, range: number): Enemy | null => {
  const enemies = useGameStore.getState().enemies;
  let nearest: Enemy | null = null;
  let nearestDist = range;
  
  for (const enemy of enemies) {
    if (enemy.dead) continue;
    const dist = distance(x, y, enemy.x, enemy.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = enemy;
    }
  }
  
  return nearest;
};

// 检查塔协同
export const checkSynergies = (buildings: Building[]): void => {
  const gameStore = useGameStore.getState();
  
  buildings.forEach(building => {
    if (!building.isBuilding) return;
    
    const config = TOWER_CONFIG[building.towerType];
    let synergyCount = 0;
    
    buildings.forEach(other => {
      if (other.id === building.id) return;
      if (!other.isBuilding) return;
      
      const dist = distance(building.x, building.y, other.x, other.y);
      const synergyRange = 150 + (gameStore.tempStats.synergyBoost || 0) * 20;
      
      if (dist < synergyRange) {
        if (config.synergyPartner === 'any' || 
            other.towerType === config.synergyPartner) {
          synergyCount++;
        }
      }
    });
    
    building.synergy = synergyCount;
  });
};

// 创建敌人
export const createEnemy = (level: number, type: 'basic' | 'dice' | 'chip' | 'mahjong', isElite: boolean = false): Enemy => {
  const config = ENEMY_CONFIG[type];
  const edge = randomInt(0, 3);
  
  let x: number, y: number;
  const margin = 50;
  
  switch (edge) {
    case 0: // 上
      x = randomRange(0, GAME_WIDTH);
      y = -margin;
      break;
    case 1: // 右
      x = GAME_WIDTH + margin;
      y = randomRange(0, GAME_HEIGHT);
      break;
    case 2: // 下
      x = randomRange(0, GAME_WIDTH);
      y = GAME_HEIGHT + margin;
      break;
    default: // 左
      x = -margin;
      y = randomRange(0, GAME_HEIGHT);
  }
  
  // 指数HP增长
  const hpScaling = Math.pow(WAVE_CONFIG.hpScalingExponent, level - 1);
  const baseHp = config.baseHp * (isElite ? 5 : 1);
  const hp = Math.floor(baseHp * hpScaling + level * WAVE_CONFIG.hpLinearGrowth);
  
  const enemy: Enemy = {
    id: generateId(),
    type: 'enemy',
    x,
    y,
    dead: false,
    z: 10,
    isEnemy: true,
    enemyType: type,
    hp,
    maxHp: hp,
    speed: config.speed * (isElite ? 0.8 : 1),
    damage: config.damage * (isElite ? 4 : 1),
    isElite,
    angle: 0,
  };
  
  // 骰子敌人特殊属性
  if (type === 'dice') {
    enemy.diceValue = randomInt(1, 6);
    enemy.speed = enemy.diceValue * 0.3;
  }
  
  // 麻将敌人标签
  if (type === 'mahjong') {
    enemy.label = ['中', '發', '白'][randomInt(0, 2)];
  }
  
  return enemy;
};

// 创建资源掉落
export const createDrop = (x: number, y: number, value: number): Drop => {
  const angle = Math.random() * Math.PI * 2;
  const speed = randomRange(5, 12);
  
  return {
    id: generateId(),
    type: 'drop',
    x,
    y,
    dead: false,
    z: 30,
    isDrop: true,
    value,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    life: 1200,
  };
};

// 创建冲击波
export const createShockwave = (x: number, y: number, color: string, maxRadius: number): Shockwave => ({
  id: generateId(),
  type: 'shockwave',
  x,
  y,
  dead: false,
  z: 2,
  isShockwave: true,
  radius: 1,
  maxRadius,
  color,
});

// 创建粒子
export const createParticle = (x: number, y: number, color: string, count: number = 1): Particle[] => {
  const particles: Particle[] = [];
  
  for (let i = 0; i < count; i++) {
    particles.push({
      id: generateId(),
      type: 'particle',
      x,
      y,
      dead: false,
      z: 5,
      isParticle: true,
      vx: randomRange(-3, 3),
      vy: randomRange(-3, 3),
      life: randomInt(30, 90),
      size: randomRange(1, 3),
      color,
    });
  }
  
  return particles;
};

// 更新敌人
export const updateEnemy = (enemy: Enemy, delta: number): void => {
  if (enemy.dead) return;
  
  const gameStore = useGameStore.getState();
  const coreX = CORE_X();
  const coreY = CORE_Y();
  
  // 向核心移动
  const dx = coreX - enemy.x;
  const dy = coreY - enemy.y;
  const dist = distance(enemy.x, enemy.y, coreX, coreY);
  
  // 减速效果
  const slowFactor = 1 - (gameStore.tempStats.slow || 0);
  // FEVER模式减速
  const feverFactor = gameStore.fever > 0 ? 0.2 : 1;
  
  const speed = enemy.speed * slowFactor * feverFactor;
  
  enemy.x += (dx / dist) * speed * delta;
  enemy.y += (dy / dist) * speed * delta;
  enemy.angle += 0.05 * delta;
  
  // 骰子敌人随机改变速度
  if (enemy.enemyType === 'dice' && Math.random() < 0.02) {
    enemy.diceValue = randomInt(1, 6);
    enemy.speed = enemy.diceValue * 0.3;
  }
  
  // 到达核心
  if (dist < GAME_CONFIG.CORE_RADIUS) {
    gameStore.takeDamage(enemy.damage);
    enemy.dead = true;
    
    // 冲击波效果
    gameStore.addShockwave(createShockwave(coreX, coreY, NEON_COLORS.red, 200));
  }
};

// 敌人受伤
export const damageEnemy = (enemy: Enemy, damage: number): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  // 处决机制
  if (!enemy.isElite && gameStore.tempStats.execute > 0) {
    if (enemy.hp / enemy.maxHp < gameStore.tempStats.execute) {
      damage = 9999;
    }
  }
  
  enemy.hp -= damage;
  
  // 浮动伤害数字
  uiStore.addFloatingText(enemy.x, enemy.y - 20, `-${Math.round(damage)}`, '#fff', 18);
  
  if (enemy.hp <= 0) {
    killEnemy(enemy);
  }
};

// 击杀敌人
export const killEnemy = (enemy: Enemy): void => {
  const gameStore = useGameStore.getState();
  const metaStore = useMetaStore.getState();
  const uiStore = useUIStore.getState();
  
  enemy.dead = true;
  
  // 记录击杀
  metaStore.recordKill();
  
  // 掉落
  const dropCount = enemy.isElite ? 30 : (enemy.enemyType === 'chip' ? 6 : 1);
  const dropValue = ENEMY_CONFIG[enemy.enemyType].dropValue + Math.floor(gameStore.tempStats.luck * 0.5);
  
  for (let i = 0; i < dropCount * (gameStore.fever > 0 ? 2 : 1); i++) {
    gameStore.addDrop(createDrop(enemy.x, enemy.y, dropValue));
  }
  
  // 冲击波
  gameStore.addShockwave(createShockwave(enemy.x, enemy.y, '#fff', 50));
  
  // 骰子敌人6点爆炸
  if (enemy.enemyType === 'dice' && enemy.diceValue === 6) {
    // 范围爆炸
    gameStore.enemies.forEach(e => {
      if (!e.dead && distance(e.x, e.y, enemy.x, enemy.y) < 100) {
        damageEnemy(e, 50);
      }
    });
    gameStore.addShockwave(createShockwave(enemy.x, enemy.y, NEON_COLORS.red, 100));
  }
  
  // 精英击杀提示
  if (enemy.isElite) {
    uiStore.addToast('精英击杀！', NEON_COLORS.gold);
  }
};

// 更新掉落物
export const updateDrop = (drop: Drop, mouse: { x: number; y: number }, delta: number): void => {
  if (drop.dead) return;
  
  const gameStore = useGameStore.getState();
  
  // 重力
  drop.vy += 0.2 * delta;
  
  // 摩擦力
  drop.vx *= 0.95;
  drop.vy *= 0.95;
  
  drop.x += drop.vx * delta;
  drop.y += drop.vy * delta;
  
  // 边界反弹
  if (drop.x < 0 || drop.x > GAME_WIDTH) drop.vx *= -0.8;
  if (drop.y < 0 || drop.y > GAME_HEIGHT) drop.vy *= -0.8;
  
  drop.x = Math.max(0, Math.min(GAME_WIDTH, drop.x));
  drop.y = Math.max(0, Math.min(GAME_HEIGHT, drop.y));
  
  // 磁力吸附
  const magnetRange = (gameStore.tempStats.magnet + 150) * (gameStore.fever > 0 ? 2 : 1);
  const dist = distance(drop.x, drop.y, mouse.x, mouse.y);
  
  if (dist < magnetRange) {
    const force = (magnetRange - dist) / magnetRange;
    const angle = Math.atan2(mouse.y - drop.y, mouse.x - drop.x);
    drop.vx += Math.cos(angle) * force * 3 * delta;
    drop.vy += Math.sin(angle) * force * 3 * delta;
  }
  
  // 拾取
  if (dist < 20) {
    drop.dead = true;
    gameStore.addOre(drop.value);
    useUIStore.getState().addFloatingText(drop.x, drop.y, `+${drop.value}`, NEON_COLORS.blue);
  }
  
  drop.life -= delta;
  if (drop.life <= 0) drop.dead = true;
};

// 更新冲击波
export const updateShockwave = (shockwave: Shockwave, delta: number): void => {
  if (shockwave.dead) return;
  
  shockwave.radius += 5 * delta;
  if (shockwave.radius >= shockwave.maxRadius) {
    shockwave.dead = true;
  }
};

// 更新粒子
export const updateParticle = (particle: Particle, delta: number): void => {
  if (particle.dead) return;
  
  particle.x += particle.vx * delta;
  particle.y += particle.vy * delta;
  particle.life -= delta;
  
  if (particle.life <= 0) particle.dead = true;
};
