'use client';

/**
 * 《我要验牌》- Draft升级模态框
 * Roguelike升级选择系统
 */

import { useGameStore, useUIStore } from '@/store/gameStore';
import { NEON_COLORS } from '@/game/config';
import { UpgradeOption } from '@/game/types';
import { motion } from 'framer-motion';

const RARITY_COLORS: Record<string, string> = {
  common: '#888',
  rare: NEON_COLORS.blue,
  legendary: NEON_COLORS.gold,
};

export default function DraftModal() {
  const gameState = useGameStore(s => s.gameState);
  const draftOptions = useGameStore(s => s.draftOptions);
  const applyUpgrade = useGameStore(s => s.applyUpgrade);
  const proceedToNextWave = useGameStore(s => s.nextWave);
  
  const addToast = useUIStore(s => s.addToast);
  
  // 直接使用 store 中的 draftOptions
  const options = draftOptions;
  
  const handleSelect = (option: UpgradeOption) => {
    applyUpgrade(option);
    addToast(`获得: ${option.name}`, NEON_COLORS.green);
    proceedToNextWave();
  };
  
  if (gameState !== 'draft') return null;
  
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center z-50"
      style={{ backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="p-8 rounded-2xl border text-center"
        style={{ 
          backgroundColor: '#0a0a0f',
          borderColor: NEON_COLORS.blue,
          width: 700,
          boxShadow: '0 0 100px rgba(0,0,0,0.8)'
        }}
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
      >
        <h2 
          className="text-xl font-black mb-1"
          style={{ color: NEON_COLORS.blue, textShadow: `0 0 10px ${NEON_COLORS.blue}` }}
        >
          系统迭代 (SYSTEM UPGRADE)
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          乘法堆叠已生效。选择你的指数曲线。
        </p>
        
        {/* 升级选项卡片 */}
        <div className="flex gap-4 justify-center">
          {options.map((option, i) => (
            <motion.div
              key={option.id}
              className="w-40 h-52 rounded-xl border p-3 cursor-pointer flex flex-col items-center text-center relative overflow-hidden"
              style={{ 
                backgroundColor: '#15151a',
                borderColor: RARITY_COLORS[option.rarity]
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ 
                y: -10, 
                borderColor: NEON_COLORS.gold,
                boxShadow: '0 0 30px rgba(255, 215, 0, 0.2)'
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelect(option)}
            >
              {/* 稀有度 */}
              <div 
                className="text-[10px] uppercase tracking-widest mb-1"
                style={{ color: RARITY_COLORS[option.rarity] }}
              >
                {option.rarity}
              </div>
              
              {/* 图标 */}
              <div className="text-4xl mb-2">{option.icon}</div>
              
              {/* 名称 */}
              <div className="text-sm font-bold text-white mb-1">{option.name}</div>
              
              {/* 描述 */}
              <div className="text-[11px] text-gray-400 leading-tight mt-auto">
                {option.desc}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div 
          className="mt-6 text-sm font-bold animate-pulse"
          style={{ color: NEON_COLORS.gold }}
        >
          &gt;&gt;&gt; 时间已冻结 TIME FROZEN &lt;&lt;&lt;
        </div>
      </motion.div>
    </motion.div>
  );
}
