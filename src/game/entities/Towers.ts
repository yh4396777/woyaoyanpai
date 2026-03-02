/**
 * 《我要验牌》- 塔实体系统
 * 4种赌场主题塔：量子荷官、双骰炮塔、轮盘迫击、老虎机
 */

import { Building, Enemy, Projectile, Card } from '@/game/types';
import { TOWER_CONFIG, NEON_COLORS, POKER_CONFIG } from '@/game/config';
import { useGameStore, useUIStore } from '@/store/gameStore';
import { generateId, distance, angle } from '@/game/core/ECS';
import { generateCard, getNearestEnemy, checkSynergies, createShockwave, createParticle, damageEnemy } from '@/game/core/Game';

// 创建塔
export const createTower = (type: 'dealer' | 'dice' | 'roulette' | 'slot', x: number, y: number): Building => {
  const config = TOWER_CONFIG[type];
  
  return {
    id: generateId(),
    type: 'building',
    x,
    y,
    dead: false,
    z: 20,
    isBuilding: true,
    towerType: type,
    cooldown: 0,
    maxCooldown: config.cooldown,
    range: config.range,
    synergy: 0,
    recoil: 0,
  };
};

// 更新塔
export const updateTower = (tower: Building, delta: number): void => {
  if (tower.dead) return;
  
  const gameStore = useGameStore.getState();
  
  // 后坐力衰减
  if (tower.recoil > 0) tower.recoil *= 0.8 ** delta;
  
  // 攻速加成
  let speedMult = gameStore.tempStats.spd;
  if (tower.synergy > 0) speedMult *= 1.2; // 协同加成
  if (gameStore.tempStats.adrenaline && gameStore.hp < gameStore.maxHp * 0.5) speedMult *= 2;
  
  // FEVER模式加速
  const feverMult = gameStore.fever > 0 ? 3 : 1;
  
  if (tower.cooldown > 0) {
    tower.cooldown -= speedMult * feverMult * delta;
    return;
  }
  
  // 寻找目标
  const range = tower.range * gameStore.tempStats.range;
  const target = getNearestEnemy(tower.x, tower.y, range);
  
  if (target) {
    fireTower(tower, target);
    tower.cooldown = tower.maxCooldown;
    tower.recoil = 0.25;
  }
};

// 塔开火
const fireTower = (tower: Building, target: Enemy): void => {
  const gameStore = useGameStore.getState();
  
  switch (tower.towerType) {
    case 'dealer':
      fireDealer(tower, target);
      break;
    case 'dice':
      fireDice(tower, target);
      break;
    case 'roulette':
      fireRoulette(tower, target);
      break;
    case 'slot':
      fireSlot(tower, target);
      break;
  }
  
  // 多重施法
  if (gameStore.tempStats.multicast > 0 && Math.random() < gameStore.tempStats.multicast) {
    setTimeout(() => fireTower(tower, target), 100);
  }
};

// 量子荷官 - 发牌攻击
const fireDealer = (tower: Building, target: Enemy): void => {
  const gameStore = useGameStore.getState();
  const card = generateCard(gameStore.tempStats.luck);
  
  const projectile: Projectile = {
    id: generateId(),
    type: 'projectile',
    x: tower.x,
    y: tower.y,
    dead: false,
    z: 200,
    isProjectile: true,
    vx: 0,
    vy: 0,
    speed: 12,
    damage: 0,
    bounces: gameStore.tempStats.ricochet || 0,
    target,
  };
  
  // 计算伤害
  const baseDamage = (card.numValue + 2) * TOWER_CONFIG.dealer.baseDamage;
  projectile.damage = baseDamage * gameStore.tempStats.dmg * (gameStore.hp < gameStore.maxHp * 0.5 && gameStore.tempStats.adrenaline ? 2 : 1);
  
  gameStore.addProjectile(projectile);
  
  // 卡牌信息存储
  (projectile as Projectile & { card: Card }).card = card;
};

// 双骰炮塔 - 骰子点数攻击
const fireDice = (tower: Building, target: Enemy): void => {
  const gameStore = useGameStore.getState();
  
  const luckBonus = gameStore.tempStats.luck;
  const d1 = Math.min(6, randomInt(1, 6) + Math.floor(luckBonus));
  const d2 = Math.min(6, randomInt(1, 6) + Math.floor(luckBonus));
  
  const projectile: Projectile = {
    id: generateId(),
    type: 'projectile',
    x: tower.x,
    y: tower.y,
    dead: false,
    z: 100,
    isProjectile: true,
    vx: 0,
    vy: 0,
    speed: 14,
    damage: (d1 + d2) * TOWER_CONFIG.dice.baseDamage * gameStore.tempStats.dmg,
    bounces: gameStore.tempStats.ricochet || 0,
    target,
  };
  
  // 骰子信息存储
  (projectile as Projectile & { d1: number; d2: number }).d1 = d1;
  (projectile as Projectile & { d1: number; d2: number }).d2 = d2;
  
  gameStore.addProjectile(projectile);
};

// 轮盘迫击 - 范围攻击
const fireRoulette = (tower: Building, target: Enemy): void => {
  const gameStore = useGameStore.getState();
  
  const projectile: Projectile = {
    id: generateId(),
    type: 'projectile',
    x: tower.x,
    y: tower.y,
    dead: false,
    z: 100,
    isProjectile: true,
    vx: 0,
    vy: 0,
    speed: 8,
    damage: TOWER_CONFIG.roulette.baseDamage * gameStore.tempStats.dmg,
    bounces: 0,
    target,
  };
  
  // 标记为轮盘
  (projectile as Projectile & { isRoulette: boolean }).isRoulette = true;
  
  gameStore.addProjectile(projectile);
};

// 老虎机 - 随机奖励
const fireSlot = (tower: Building, target: Enemy): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  const roll = randomInt(1, 3);
  
  switch (roll) {
    case 1: // 金币
      gameStore.addGold(10 * gameStore.tempStats.goldMult);
      uiStore.addFloatingText(tower.x, tower.y - 30, `+$${10 * gameStore.tempStats.goldMult}`, NEON_COLORS.gold);
      break;
    case 2: // 矿石
      gameStore.addOre(20);
      uiStore.addFloatingText(tower.x, tower.y - 30, '+20 ORE', NEON_COLORS.blue);
      break;
    case 3: // 攻击
      const projectile: Projectile = {
        id: generateId(),
        type: 'projectile',
        x: tower.x,
        y: tower.y,
        dead: false,
        z: 100,
        isProjectile: true,
        vx: 0,
        vy: 0,
        speed: 10,
        damage: TOWER_CONFIG.slot.baseDamage * gameStore.tempStats.dmg * 2,
        bounces: 0,
        target,
      };
      gameStore.addProjectile(projectile);
      break;
  }
  
  gameStore.addShockwave(createShockwave(tower.x, tower.y, NEON_COLORS.gold, 30));
};

// 更新投射物
export const updateProjectile = (projectile: Projectile, delta: number): void => {
  if (projectile.dead) return;
  
  const gameStore = useGameStore.getState();
  
  // 跟踪目标
  if (projectile.target && !projectile.target.dead) {
    const targetAngle = angle(projectile.x, projectile.y, projectile.target.x, projectile.target.y);
    const currentAngle = Math.atan2(projectile.vy, projectile.vx);
    
    let diff = targetAngle - currentAngle;
    while (diff <= -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    
    const newAngle = currentAngle + diff * 0.15;
    projectile.vx = Math.cos(newAngle) * projectile.speed;
    projectile.vy = Math.sin(newAngle) * projectile.speed;
  }
  
  // 移动
  projectile.x += projectile.vx * delta;
  projectile.y += projectile.vy * delta;
  
  // 检测碰撞
  const enemies = gameStore.enemies;
  for (const enemy of enemies) {
    if (enemy.dead) continue;
    const dist = distance(projectile.x, projectile.y, enemy.x, enemy.y);
    const hitRadius = enemy.isElite ? 25 : 15;
    
    if (dist < hitRadius + 10) {
      hitEnemy(projectile, enemy);
      return;
    }
  }
  
  // 出界
  if (projectile.x < -100 || projectile.x > 3000 || projectile.y < -100 || projectile.y > 2000) {
    projectile.dead = true;
  }
};

// 投射物命中
const hitEnemy = (projectile: Projectile, enemy: Enemy): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  const card = (projectile as Projectile & { card?: Card }).card;
  const isRoulette = (projectile as Projectile & { isRoulette?: boolean }).isRoulette;
  
  let damage = projectile.damage;
  
  // 暴击
  if (Math.random() < gameStore.tempStats.critRate) {
    damage *= gameStore.tempStats.critDmg;
    uiStore.addFloatingText(enemy.x, enemy.y - 40, 'CRIT!', NEON_COLORS.gold, 20);
  }
  
  // 卡牌特殊效果
  if (card) {
    // 红牌或爆炸黑桃 = AOE
    if (card.isRed || gameStore.tempStats.explosiveSpades) {
      gameStore.enemies.forEach(e => {
        if (!e.dead && distance(e.x, e.y, projectile.x, projectile.y) < 80) {
          damageEnemy(e, damage);
        }
      });
      gameStore.addShockwave(createShockwave(projectile.x, projectile.y, card.isRed ? NEON_COLORS.red : '#88f', 60));
    } else {
      // 黑牌单体伤害加成
      damage *= 1.5;
    }
    
    // 随机获得卡牌
    if (Math.random() < 0.3 || gameStore.fever > 0) {
      gameStore.addCard(card);
    }
  }
  
  // 轮盘范围伤害
  if (isRoulette) {
    gameStore.enemies.forEach(e => {
      if (!e.dead && distance(e.x, e.y, projectile.x, projectile.y) < 100) {
        damageEnemy(e, damage);
      }
    });
    gameStore.addShockwave(createShockwave(projectile.x, projectile.y, NEON_COLORS.green, 100));
  }
  
  // 造成伤害
  damageEnemy(enemy, damage);
  
  // 弹射
  if (projectile.bounces > 0) {
    projectile.bounces--;
    const newTarget = getNearestEnemy(projectile.x, projectile.y, 300);
    if (newTarget && newTarget !== enemy) {
      projectile.target = newTarget;
      projectile.dead = false;
      return;
    }
  }
  
  projectile.dead = true;
  gameStore.addShockwave(createShockwave(projectile.x, projectile.y, '#fff', 30));
};

// 塔点击处理
export const onTowerClick = (tower: Building): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  if (tower.towerType === 'dealer' && gameStore.resources.ore >= 5) {
    gameStore.spendOre(5);
    tower.cooldown = 0;
    uiStore.addFloatingText(tower.x, tower.y - 30, '换牌!', NEON_COLORS.blue);
  }
};

// 工具函数
const randomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
