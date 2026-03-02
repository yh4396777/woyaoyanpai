/**
 * 《我要验牌》- 成瘾机制状态管理Hook
 * 管理连击、近差效应、间歇性奖励等状态
 */

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  NEAR_MISS_CONFIG, 
  LDW_CONFIG, 
  ZEIGARNIK_CONFIG,
  FLOW_CONFIG,
} from '../config/addiction';
import { create } from 'zustand';

// ========== 连击系统状态 ==========
interface ComboState {
  count: number;
  lastKillTime: number;
  maxCombo: number;
  incrementCombo: () => void;
  resetCombo: () => void;
  checkComboExpire: () => void;
}

export const useComboStore = create<ComboState>((set, get) => ({
  count: 0,
  lastKillTime: 0,
  maxCombo: 0,
  incrementCombo: () => {
    const now = Date.now();
    const { lastKillTime, count } = get();
    
    // 检查是否在连击窗口内
    if (now - lastKillTime < LDW_CONFIG.comboSystem.comboWindow) {
      const newCount = count + 1;
      set({ 
        count: newCount, 
        lastKillTime: now,
        maxCombo: Math.max(get().maxCombo, newCount),
      });
    } else {
      // 超时，重置连击
      set({ count: 1, lastKillTime: now });
    }
  },
  resetCombo: () => set({ count: 0, lastKillTime: 0 }),
  checkComboExpire: () => {
    const { lastKillTime, count } = get();
    const now = Date.now();
    if (count > 0 && now - lastKillTime > LDW_CONFIG.comboSystem.comboWindow) {
      set({ count: 0 });
    }
  },
}));

// ========== 近差效应状态 ==========
interface NearMissState {
  active: boolean;
  x: number;
  y: number;
  triggerNearMiss: (x: number, y: number) => void;
}

export const useNearMissStore = create<NearMissState>((set) => ({
  active: false,
  x: 0,
  y: 0,
  triggerNearMiss: (x, y) => {
    set({ active: true, x, y });
    // 自动关闭
    setTimeout(() => set({ active: false }), NEAR_MISS_CONFIG.visualFeedback.duration);
  },
}));

// ========== 任务系统状态 ==========
interface Quest {
  id: string;
  type: string;
  name: string;
  desc: string;
  current: number;
  target: number;
  reward: { ore?: number; gold?: number; entropy?: number };
  completed: boolean;
}

interface QuestState {
  quests: Quest[];
  completedCount: number;
  generateQuests: () => void;
  updateProgress: (type: string, amount: number) => Quest | null;
  claimReward: (id: string) => { ore?: number; gold?: number; entropy?: number } | null;
}

const generateRandomQuest = (): Quest => {
  const types = ZEIGARNIK_CONFIG.quests.types;
  const type = types[Math.floor(Math.random() * types.length)];
  const target = type.baseN + Math.floor(Math.random() * type.baseN * 0.5);
  
  return {
    id: `quest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type: type.id,
    name: type.name,
    desc: type.desc.replace('{n}', target.toString()),
    current: 0,
    target,
    reward: { ...type.reward },
    completed: false,
  };
};

export const useQuestStore = create<QuestState>((set, get) => ({
  quests: [],
  completedCount: 0,
  generateQuests: () => {
    const count = Math.min(ZEIGARNIK_CONFIG.quests.maxActive, 3);
    const quests: Quest[] = [];
    for (let i = 0; i < count; i++) {
      quests.push(generateRandomQuest());
    }
    set({ quests });
  },
  updateProgress: (type, amount) => {
    let completedQuest: Quest | null = null;
    
    set(state => ({
      quests: state.quests.map(q => {
        if (q.type === type && !q.completed) {
          const newCurrent = Math.min(q.current + amount, q.target);
          const completed = newCurrent >= q.target;
          if (completed) completedQuest = { ...q, current: newCurrent, completed };
          return { ...q, current: newCurrent, completed };
        }
        return q;
      }),
    }));
    
    return completedQuest;
  },
  claimReward: (id) => {
    const quest = get().quests.find(q => q.id === id);
    if (!quest || !quest.completed) return null;
    
    set(state => ({
      quests: state.quests.filter(q => q.id !== id),
      completedCount: state.completedCount + 1,
    }));
    
    // 自动生成新任务
    if (ZEIGARNIK_CONFIG.quests.refreshOnComplete) {
      setTimeout(() => {
        set(state => ({
          quests: [...state.quests, generateRandomQuest()],
        }));
      }, 500);
    }
    
    return quest.reward;
  },
}));

// ========== 自定义Hook：连击检测 ==========
export const useComboDetection = () => {
  const { count, lastKillTime, maxCombo, incrementCombo, resetCombo, checkComboExpire } = useComboStore();
  
  // 定期检查连击过期
  useEffect(() => {
    const interval = setInterval(checkComboExpire, 500);
    return () => clearInterval(interval);
  }, [checkComboExpire]);
  
  // 击杀处理
  const handleKill = useCallback(() => {
    incrementCombo();
  }, [incrementCombo]);
  
  return {
    combo: count,
    maxCombo,
    lastKillTime,
    handleKill,
    resetCombo,
  };
};

// ========== 自定义Hook：近差效应检测 ==========
export const useNearMissDetection = () => {
  const { active, x, y, triggerNearMiss } = useNearMissStore();
  
  const checkNearMiss = useCallback((damage: number, enemyHp: number, enemyX: number, enemyY: number) => {
    // 检查是否是近差效应（伤害接近敌人血量但没击杀）
    const damageRatio = damage / enemyHp;
    if (damageRatio >= NEAR_MISS_CONFIG.damageThreshold && damage < enemyHp) {
      // 有几率触发近差效果
      if (Math.random() < 0.3) {
        triggerNearMiss(enemyX, enemyY);
        // 可能给予小奖励
        if (Math.random() < NEAR_MISS_CONFIG.bonusChance) {
          return NEAR_MISS_CONFIG.bonusValue;
        }
      }
    }
    return 0;
  }, [triggerNearMiss]);
  
  return {
    isNearMiss: active,
    nearMissX: x,
    nearMissY: y,
    checkNearMiss,
  };
};

// ========== 自定义Hook：动态难度 ==========
export const useDynamicDifficulty = (wave: number) => {
  const [performance, setPerformance] = useState({
    hpRemaining: 1,
    killSpeed: 1,
    resourceAccum: 1,
    towerCount: 1,
    upgradeCount: 1,
  });
  
  const updatePerformance = useCallback((metrics: Partial<typeof performance>) => {
    setPerformance(prev => ({ ...prev, ...metrics }));
  }, []);
  
  // 使用 useMemo 计算难度倍率，避免在 effect 中调用 setState
  const difficultyMultiplier = React.useMemo(() => {
    if (wave > 0 && wave % FLOW_CONFIG.dynamicDifficulty.adjustInterval === 0) {
      const factors = FLOW_CONFIG.dynamicDifficulty.factors;
      const adjustment = FLOW_CONFIG.dynamicDifficulty.adjustment;
      
      // 计算综合表现分数 (0-1)
      const score = 
        performance.hpRemaining * factors.hpRemaining +
        performance.killSpeed * factors.killSpeed +
        performance.resourceAccum * factors.resourceAccum +
        performance.towerCount * factors.towerCount +
        performance.upgradeCount * factors.upgradeCount;
      
      // 根据表现调整难度
      const difficultyShift = (score - 0.5) * 0.2;
      
      return {
        hp: Math.max(adjustment.minHpMult, Math.min(adjustment.maxHpMult, 1 + difficultyShift)),
        spawnRate: Math.max(adjustment.minSpawnRate, Math.min(adjustment.maxSpawnRate, 1 + difficultyShift)),
      };
    }
    return { hp: 1, spawnRate: 1 };
  }, [wave, performance]);
  
  return {
    performance,
    updatePerformance,
    difficultyMultiplier,
  };
};

// 导出命名变量而不是匿名对象
const AddictionHooks = {
  useComboStore,
  useNearMissStore,
  useQuestStore,
  useComboDetection,
  useNearMissDetection,
  useDynamicDifficulty,
};

export default AddictionHooks;
