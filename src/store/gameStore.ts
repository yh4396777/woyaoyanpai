/**
 * 《我要验牌》- Zustand 游戏状态管理
 * 核心游戏状态、Meta进度、UI状态分离管理
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  GameState,
  WaveState,
  Resources,
  TempStats,
  PermaStats,
  CrashState,
  WaveInfo,
  Card,
  ToastMessage,
  FloatingText,
  Enemy,
  Building,
  Projectile,
  Drop,
  Particle,
  Shockwave,
  SaveData,
} from '@/game/types';
import type { SimpleUpgradeOption } from '@/game/config';
import { GAME_CONFIG, WAVE_CONFIG, UPGRADE_POOL, RARITY_WEIGHTS } from '@/game/config';

// ============== 游戏核心Store ==============
interface GameStore {
  // 游戏状态
  gameState: GameState;
  waveState: WaveState;
  
  // 资源
  resources: Resources;
  hp: number;
  maxHp: number;
  
  // 波次
  wave: WaveInfo;
  
  // 临时加成
  tempStats: TempStats;
  
  // 手牌
  hand: Card[];
  fever: number;
  
  // 实体池
  enemies: Enemy[];
  buildings: Building[];
  projectiles: Projectile[];
  drops: Drop[];
  particles: Particle[];
  shockwaves: Shockwave[];
  
  // CRASH
  crash: CrashState;
  
  // Draft
  draftOptions: SimpleUpgradeOption[];
  
  // 帧计数
  frame: number;
  gameSpeed: number;
  
  // 建造模式
  buildMode: string | null;
  mousePos: { x: number; y: number; gx: number; gy: number };
  
  // Actions
  setGameState: (state: GameState) => void;
  setWaveState: (state: WaveState) => void;
  
  // 资源操作
  addOre: (amount: number) => void;
  addGold: (amount: number) => void;
  addEntropy: (amount: number) => void;
  spendOre: (amount: number) => boolean;
  spendGold: (amount: number) => boolean;
  
  // 生命值
  takeDamage: (amount: number) => void;
  heal: (amount: number) => void;
  
  // 波次
  nextWave: () => void;
  updateWaveTimer: (delta: number) => void;
  
  // 手牌
  addCard: (card: Card) => void;
  removeCard: (index: number) => void;
  clearHand: () => void;
  setFever: (frames: number) => void;
  
  // 实体操作
  addEnemy: (enemy: Enemy) => void;
  addBuilding: (building: Building) => void;
  addProjectile: (projectile: Projectile) => void;
  addDrop: (drop: Drop) => void;
  addParticle: (particle: Particle) => void;
  addShockwave: (shockwave: Shockwave) => void;
  removeDeadEntities: () => void;
  clearEntities: () => void;
  
  // CRASH
  startCrash: (bet: number) => void;
  updateCrash: (multiplier: number) => void;
  endCrash: (crashed: boolean) => void;
  
  // Draft
  generateDraftOptions: () => void;
  applyUpgrade: (option: UpgradeOption) => void;
  
  // 游戏控制
  startRun: () => void;
  gameOver: () => void;
  restart: () => void;
  setGameSpeed: (speed: number) => void;
  setBuildMode: (mode: string | null) => void;
  updateMouse: (x: number, y: number) => void;
  incrementFrame: () => void;
}

const defaultTempStats: TempStats = {
  dmg: 1.0,
  spd: 1.0,
  range: 1.0,
  luck: 0,
  critRate: 0.05,
  critDmg: 1.5,
  ricochet: 0,
  execute: 0,
  slow: 0,
  multicast: 0,
  crashMult: 1.0,
  goldMult: 1.0,
  magnet: 0,
  synergyBoost: 0,
  discount: false,
  explosiveSpades: false,
  housePerk: false,
  adrenaline: false,
  shield: 0,
  maxHp: 100,
};

const defaultResources: Resources = {
  ore: 65,
  gold: 0,
  entropy: 0,
};

const defaultWave: WaveInfo = {
  level: 1,
  timer: 0,
  nextWaveTime: WAVE_CONFIG.waveDuration,
  enemiesSpawned: 0,
  enemiesKilled: 0,
};

export const useGameStore = create<GameStore>((set, get) => ({
  // 初始状态
  gameState: 'menu',
  waveState: 'active',
  resources: { ...defaultResources },
  hp: 100,
  maxHp: 100,
  wave: { ...defaultWave },
  tempStats: { ...defaultTempStats },
  hand: [],
  fever: 0,
  enemies: [],
  buildings: [],
  projectiles: [],
  drops: [],
  particles: [],
  shockwaves: [],
  crash: {
    active: false,
    multiplier: 1.0,
    crashPoint: 0,
    bet: 0,
    crashed: false,
    startTime: 0,
    history: [],
  },
  draftOptions: [],
  frame: 0,
  gameSpeed: 1,
  buildMode: null,
  mousePos: { x: 0, y: 0, gx: 0, gy: 0 },

  // Actions
  setGameState: (state) => set({ gameState: state }),
  setWaveState: (state) => set({ waveState: state }),

  addOre: (amount) => set((s) => ({ resources: { ...s.resources, ore: s.resources.ore + amount } })),
  addGold: (amount) => set((s) => ({ resources: { ...s.resources, gold: s.resources.gold + amount * s.tempStats.goldMult } })),
  addEntropy: (amount) => set((s) => ({ resources: { ...s.resources, entropy: s.resources.entropy + amount } })),
  
  spendOre: (amount) => {
    const s = get();
    if (s.resources.ore >= amount) {
      set({ resources: { ...s.resources, ore: s.resources.ore - amount } });
      return true;
    }
    return false;
  },
  
  spendGold: (amount) => {
    const s = get();
    if (s.resources.gold >= amount) {
      set({ resources: { ...s.resources, gold: s.resources.gold - amount } });
      return true;
    }
    return false;
  },

  takeDamage: (amount) => {
    const s = get();
    if (s.tempStats.shield > 0) {
      set({ tempStats: { ...s.tempStats, shield: s.tempStats.shield - 1 } });
      return;
    }
    const newHp = Math.max(0, s.hp - amount);
    set({ hp: newHp });
    if (newHp <= 0) {
      get().gameOver();
    }
  },

  heal: (amount) => set((s) => ({ hp: Math.min(s.maxHp, s.hp + amount) })),

  nextWave: () => set((s) => ({
    wave: {
      ...s.wave,
      level: s.wave.level + 1,
      timer: 0,
      nextWaveTime: s.wave.nextWaveTime + WAVE_CONFIG.waveDurationGrowth,
      enemiesSpawned: 0,
      enemiesKilled: 0,
    },
    waveState: 'active',
    tempStats: s.tempStats.housePerk 
      ? { ...s.tempStats, shield: s.tempStats.shield + 1 }
      : s.tempStats,
  })),

  updateWaveTimer: (delta) => set((s) => ({
    wave: { ...s.wave, timer: s.wave.timer + delta },
  })),

  addCard: (card) => set((s) => {
    if (s.hand.length >= GAME_CONFIG.MAX_HAND_SIZE) {
      return { resources: { ...s.resources, gold: s.resources.gold + 1 } };
    }
    return { hand: [...s.hand, card] };
  }),

  removeCard: (index) => set((s) => ({
    hand: s.hand.filter((_, i) => i !== index),
  })),

  clearHand: () => set({ hand: [], fever: 0 }),
  setFever: (frames) => set({ fever: frames }),

  addEnemy: (enemy) => set((s) => ({ enemies: [...s.enemies, enemy] })),
  addBuilding: (building) => set((s) => ({ buildings: [...s.buildings, building] })),
  addProjectile: (projectile) => set((s) => ({ projectiles: [...s.projectiles, projectile] })),
  addDrop: (drop) => set((s) => ({ drops: [...s.drops, drop] })),
  addParticle: (particle) => set((s) => ({ particles: [...s.particles, particle] })),
  addShockwave: (shockwave) => set((s) => ({ shockwaves: [...s.shockwaves, shockwave] })),

  removeDeadEntities: () => set((s) => ({
    enemies: s.enemies.filter((e) => !e.dead),
    buildings: s.buildings.filter((e) => !e.dead),
    projectiles: s.projectiles.filter((e) => !e.dead),
    drops: s.drops.filter((e) => !e.dead),
    particles: s.particles.filter((e) => !e.dead),
    shockwaves: s.shockwaves.filter((e) => !e.dead),
  })),

  clearEntities: () => set({
    enemies: [],
    buildings: [],
    projectiles: [],
    drops: [],
    particles: [],
    shockwaves: [],
  }),

  startCrash: (bet) => set((s) => ({
    crash: {
      active: true,
      multiplier: 1.0,
      crashPoint: Math.max(1.0, (0.99 / (1 - Math.random()))) * s.tempStats.crashMult,
      bet,
      crashed: false,
      startTime: Date.now(),
      history: s.crash.history,
    },
    resources: { ...s.resources, gold: s.resources.gold - bet },
  })),

  updateCrash: (multiplier) => set((s) => ({
    crash: { ...s.crash, multiplier },
  })),

  endCrash: (crashed) => set((s) => {
    if (crashed) {
      return {
        crash: { ...s.crash, active: false, crashed: true },
      };
    }
    const win = Math.floor(s.crash.bet * s.crash.multiplier);
    return {
      crash: { 
        ...s.crash, 
        active: false, 
        history: [...s.crash.history, s.crash.multiplier].slice(-20) 
      },
      resources: { ...s.resources, entropy: s.resources.entropy + win },
    };
  }),

  generateDraftOptions: () => {
    const pool = [...UPGRADE_POOL];
    const options: UpgradeOption[] = [];
    
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      // 按稀有度权重筛选
      const rand = Math.random() * 100;
      let targetRarity: 'common' | 'rare' | 'legendary' = 'common';
      if (rand > 90) targetRarity = 'legendary';
      else if (rand > 60) targetRarity = 'rare';
      
      const filtered = pool.filter((o) => o.rarity === targetRarity);
      const candidatePool = filtered.length > 0 ? filtered : pool;
      
      const idx = Math.floor(Math.random() * candidatePool.length);
      options.push(candidatePool[idx]);
      pool.splice(pool.indexOf(candidatePool[idx]), 1);
    }
    
    set({ draftOptions: options, gameState: 'draft' });
  },

  applyUpgrade: (option) => set((s) => {
    const newStats = { ...s.tempStats };
    
    if (option.heal) {
      const healAmount = Math.floor(s.maxHp * option.heal);
      return {
        tempStats: newStats,
        hp: Math.min(s.maxHp, s.hp + healAmount),
        gameState: 'playing',
        draftOptions: [],
      };
    }
    
    if (option.stat && option.mult !== undefined) {
      const current = (newStats as Record<string, number | boolean>)[option.stat];
      if (typeof current === 'number') {
        (newStats as Record<string, number | boolean>)[option.stat] = current * option.mult;
      }
    }
    
    if (option.stat && option.add !== undefined) {
      const current = (newStats as Record<string, number | boolean>)[option.stat];
      if (typeof current === 'number') {
        (newStats as Record<string, number | boolean>)[option.stat] = current + option.add;
      }
    }
    
    if (option.stat && option.set !== undefined) {
      (newStats as Record<string, number | boolean>)[option.stat] = option.set;
    }
    
    if (option.stat === 'maxHp' && option.add) {
      return {
        tempStats: newStats,
        maxHp: s.maxHp + option.add,
        hp: s.hp + option.add,
        gameState: 'playing',
        draftOptions: [],
      };
    }
    
    return { tempStats: newStats, gameState: 'playing', draftOptions: [] };
  }),

  startRun: () => set({
    gameState: 'playing',
    waveState: 'active',
    resources: { ...defaultResources },
    hp: 100,
    maxHp: 100,
    wave: { ...defaultWave },
    tempStats: { ...defaultTempStats },
    hand: [],
    fever: 0,
    enemies: [],
    buildings: [],
    projectiles: [],
    drops: [],
    particles: [],
    shockwaves: [],
    draftOptions: [],
    frame: 0,
    buildMode: null,
  }),

  gameOver: () => {
    const s = get();
    const bonus = Math.floor(s.resources.gold / 10 + s.resources.ore / 5);
    const totalEntropy = s.resources.entropy + bonus;
    
    // 更新Meta Store
    useMetaStore.getState().addEntropy(totalEntropy);
    
    set({ 
      gameState: 'gameover',
      resources: { ...s.resources, entropy: totalEntropy },
    });
  },

  restart: () => get().startRun(),

  setGameSpeed: (speed) => set({ gameSpeed: speed }),
  setBuildMode: (mode) => set({ buildMode: mode }),
  
  updateMouse: (x, y) => set({
    mousePos: {
      x,
      y,
      gx: Math.round(x / GAME_CONFIG.GRID_SIZE) * GAME_CONFIG.GRID_SIZE,
      gy: Math.round(y / GAME_CONFIG.GRID_SIZE) * GAME_CONFIG.GRID_SIZE,
    },
  }),

  incrementFrame: () => set((s) => ({ frame: s.frame + 1 })),
}));

// ============== Meta进度Store（持久化）==============
interface MetaStore extends PermaStats {
  achievements: Array<{
    id: string;
    name: string;
    desc: string;
    icon: string;
    unlocked: boolean;
    progress: number;
    target: number;
  }>;
  stats: {
    totalKills: number;
    totalWaves: number;
    totalEntropy: number;
    totalPlayTime: number;
    bestWave: number;
  };
  
  addEntropy: (amount: number) => void;
  upgradeStartOre: () => void;
  upgradeMagnet: () => void;
  upgradeLuck: () => void;
  upgradeDamage: () => void;
  recordKill: () => void;
  recordWave: (wave: number) => void;
  recordPlayTime: (seconds: number) => void;
  resetProgress: () => void;
}

const defaultMetaState: PermaStats & { achievements: MetaStore['achievements']; stats: MetaStore['stats'] } = {
  startOre: 65,
  luck: 0,
  magnet: 150,
  dmgMult: 1.0,
  totalEntropy: 0,
  unlocked: [],
  achievements: [
    { id: 'first_wave', name: '初次尝试', desc: '完成第1波', icon: '🎯', unlocked: false, progress: 0, target: 1 },
    { id: 'wave_10', name: '入门玩家', desc: '完成第10波', icon: '🎮', unlocked: false, progress: 0, target: 10 },
    { id: 'wave_25', name: '资深玩家', desc: '完成第25波', icon: '🏆', unlocked: false, progress: 0, target: 25 },
    { id: 'killer_100', name: '猎杀者', desc: '击杀100敌人', icon: '💀', unlocked: false, progress: 0, target: 100 },
    { id: 'killer_1000', name: '死神', desc: '击杀1000敌人', icon: '☠️', unlocked: false, progress: 0, target: 1000 },
    { id: 'entropy_1000', name: '熵收集者', desc: '累计获得1000熵', icon: '🌌', unlocked: false, progress: 0, target: 1000 },
  ],
  stats: {
    totalKills: 0,
    totalWaves: 0,
    totalEntropy: 0,
    totalPlayTime: 0,
    bestWave: 0,
  },
};

export const useMetaStore = create<MetaStore>()(
  persist(
    (set, get) => ({
      ...defaultMetaState,

      addEntropy: (amount) => set((s) => {
        const newTotal = s.totalEntropy + amount;
        const achievements = s.achievements.map((a) => {
          if (a.id === 'entropy_1000') {
            return { ...a, progress: newTotal, unlocked: newTotal >= a.target };
          }
          return a;
        });
        return { 
          totalEntropy: newTotal, 
          stats: { ...s.stats, totalEntropy: s.stats.totalEntropy + amount },
          achievements,
        };
      }),

      upgradeStartOre: () => set((s) => ({ startOre: s.startOre + 50 })),
      upgradeMagnet: () => set((s) => ({ magnet: s.magnet + 50 })),
      upgradeLuck: () => set((s) => ({ luck: s.luck + 0.1 })),
      upgradeDamage: () => set((s) => ({ dmgMult: s.dmgMult * 1.2 })),

      recordKill: () => set((s) => {
        const newKills = s.stats.totalKills + 1;
        const achievements = s.achievements.map((a) => {
          if (a.id === 'killer_100' || a.id === 'killer_1000') {
            return { ...a, progress: newKills, unlocked: newKills >= a.target };
          }
          return a;
        });
        return { stats: { ...s.stats, totalKills: newKills }, achievements };
      }),

      recordWave: (wave) => set((s) => {
        const newWaves = s.stats.totalWaves + 1;
        const bestWave = Math.max(s.stats.bestWave, wave);
        const achievements = s.achievements.map((a) => {
          if (a.id === 'first_wave' || a.id === 'wave_10' || a.id === 'wave_25') {
            return { ...a, progress: wave, unlocked: wave >= a.target };
          }
          return a;
        });
        return { stats: { ...s.stats, totalWaves: newWaves, bestWave }, achievements };
      }),

      recordPlayTime: (seconds) => set((s) => ({
        stats: { ...s.stats, totalPlayTime: s.stats.totalPlayTime + seconds },
      })),

      resetProgress: () => set({ ...defaultMetaState }),
    }),
    {
      name: 'entropy-verification-save',
    }
  )
);

// ============== UI Store ==============
interface UIStore {
  toasts: ToastMessage[];
  floatingTexts: FloatingText[];
  showCrashModal: boolean;
  showDraftModal: boolean;
  showGameOverModal: boolean;
  showSettingsModal: boolean;
  showMetaShop: boolean;
  
  addToast: (text: string, color: string, duration?: number) => void;
  removeToast: (id: string) => void;
  addFloatingText: (x: number, y: number, text: string, color: string, size?: number) => void;
  removeFloatingText: (id: string) => void;
  
  setShowCrashModal: (show: boolean) => void;
  setShowDraftModal: (show: boolean) => void;
  setShowGameOverModal: (show: boolean) => void;
  setShowSettingsModal: (show: boolean) => void;
  setShowMetaShop: (show: boolean) => void;
}

export const useUIStore = create<UIStore>((set, get) => ({
  toasts: [],
  floatingTexts: [],
  showCrashModal: false,
  showDraftModal: false,
  showGameOverModal: false,
  showSettingsModal: false,
  showMetaShop: false,

  addToast: (text, color, duration = 2500) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    set((s) => ({
      toasts: [...s.toasts, { id, text, color, duration }],
    }));
    setTimeout(() => get().removeToast(id), duration);
  },

  removeToast: (id) => set((s) => ({
    toasts: s.toasts.filter((t) => t.id !== id),
  })),

  addFloatingText: (x, y, text, color, size = 16) => {
    const id = `float-${Date.now()}-${Math.random()}`;
    set((s) => ({
      floatingTexts: [...s.floatingTexts, { id, x, y, text, color, size, life: 60 }],
    }));
  },

  removeFloatingText: (id) => set((s) => ({
    floatingTexts: s.floatingTexts.filter((t) => t.id !== id),
  })),

  setShowCrashModal: (show) => set({ showCrashModal: show }),
  setShowDraftModal: (show) => set({ showDraftModal: show }),
  setShowGameOverModal: (show) => set({ showGameOverModal: show }),
  setShowSettingsModal: (show) => set({ showSettingsModal: show }),
  setShowMetaShop: (show) => set({ showMetaShop: show }),
}));
