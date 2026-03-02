/**
 * 《我要验牌》- 波次系统
 * 敌人生成、波次进度、精英Boss
 */

import { useGameStore, useUIStore, useMetaStore } from '@/store/gameStore';
import { WAVE_CONFIG, NEON_COLORS } from '@/game/config';
import { createEnemy, checkHandCombos, createShockwave, createParticle, killEnemy } from '@/game/core/Game';
import { Enemy } from '@/game/types';

// 更新波次
export const updateWave = (delta: number): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  const metaStore = useMetaStore.getState();
  
  if (gameStore.gameState !== 'playing') return;
  if (gameStore.fever > 0) return; // FEVER暂停时间
  
  gameStore.updateWaveTimer(delta);
  
  const wave = gameStore.wave;
  
  // 计算生成速率
  const spawnRate = Math.max(
    WAVE_CONFIG.minSpawnRate,
    WAVE_CONFIG.initialSpawnRate - Math.floor(wave.level * WAVE_CONFIG.spawnRateDecay)
  );
  
  // 生成敌人
  if (wave.timer % Math.floor(spawnRate) < delta) {
    const count = 1 + Math.floor(wave.level / 5);
    
    for (let i = 0; i < count; i++) {
      const type = getRandomEnemyType(wave.level);
      const enemy = createEnemy(wave.level, type);
      gameStore.addEnemy(enemy);
    }
  }
  
  // 检查波次结束
  const timeLeft = wave.nextWaveTime - wave.timer;
  
  if (timeLeft <= 0) {
    triggerDraft();
  }
};

// 获取随机敌人类型
const getRandomEnemyType = (level: number): 'basic' | 'dice' | 'chip' | 'mahjong' => {
  const rand = Math.random();
  
  if (level > 6 && rand > 0.95) return 'mahjong';
  if (level > 4 && rand > 0.8) return 'chip';
  if (level > 2 && rand < 0.3) return 'dice';
  return 'basic';
};

// 触发Draft（升级选择）
const triggerDraft = (): void => {
  const gameStore = useGameStore.getState();
  const metaStore = useMetaStore.getState();
  
  metaStore.recordWave(gameStore.wave.level);
  gameStore.generateDraftOptions();
  useUIStore.getState().setShowDraftModal(true);
};

// 进入下一波
export const proceedToNextWave = (): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  gameStore.nextWave();
  useUIStore.getState().setShowDraftModal(false);
  
  uiStore.addToast(`WAVE ${gameStore.wave.level} 开始`, NEON_COLORS.red);
  
  // 冲击波
  gameStore.addShockwave({
    id: `wave_${Date.now()}`,
    type: 'shockwave',
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    dead: false,
    z: 2,
    isShockwave: true,
    radius: 1,
    maxRadius: 200,
    color: NEON_COLORS.red,
  });
  
  // 精英波次
  if (gameStore.wave.level % WAVE_CONFIG.eliteWaveInterval === 0) {
    setTimeout(() => {
      spawnElite();
    }, 2000);
  }
};

// 生成精英
const spawnElite = (): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  uiStore.addToast('⚠️ 鲸鱼级敌人接近 ⚠️', NEON_COLORS.gold);
  
  const elite = createEnemy(gameStore.wave.level, 'chip', true);
  gameStore.addEnemy(elite);
  
  // 震动效果
  gameStore.addShockwave({
    id: `elite_${Date.now()}`,
    type: 'shockwave',
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    dead: false,
    z: 2,
    isShockwave: true,
    radius: 1,
    maxRadius: 300,
    color: NEON_COLORS.gold,
  });
};

// 手牌检查
export const checkHand = (): void => {
  const gameStore = useGameStore.getState();
  const uiStore = useUIStore.getState();
  
  const combo = checkHandCombos(gameStore.hand);
  
  if (combo.type === 'flush') {
    // 同花顺 = FEVER模式
    uiStore.addToast('🔥 同花顺! FEVER MODE! 🔥', NEON_COLORS.gold);
    gameStore.setFever(900);
    gameStore.clearHand();
    
    gameStore.addShockwave({
      id: `fever_${Date.now()}`,
      type: 'shockwave',
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      dead: false,
      z: 2,
      isShockwave: true,
      radius: 1,
      maxRadius: 500,
      color: NEON_COLORS.gold,
    });
  } else if (combo.type === 'trips') {
    // 三条 = 全屏轰炸
    uiStore.addToast('💣 三条! 全屏轰炸! 💣', NEON_COLORS.red);
    
    gameStore.enemies.forEach(enemy => {
      if (!enemy.dead) {
        enemy.hp -= 999;
        if (enemy.hp <= 0) {
          enemy.dead = true;
          killEnemy(enemy);
        }
      }
    });
    
    gameStore.clearHand();
    
    // 全屏闪白
    gameStore.addShockwave({
      id: `trips_${Date.now()}`,
      type: 'shockwave',
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      dead: false,
      z: 2,
      isShockwave: true,
      radius: 1,
      maxRadius: Math.max(window.innerWidth, window.innerHeight),
      color: '#fff',
    });
  }
};

// FEVER模式更新
export const updateFever = (delta: number): void => {
  const gameStore = useGameStore.getState();
  
  if (gameStore.fever > 0) {
    useGameStore.getState().setFever(gameStore.fever - delta);
    
    if (gameStore.fever <= 0) {
      useUIStore.getState().addToast('FEVER ENDED', '#fff');
    }
  }
};
