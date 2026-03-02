'use client';

/**
 * 《我要验牌》- 建造栏
 * 4种塔的建造选择
 */

import { useGameStore, useUIStore } from '@/store/gameStore';
import { NEON_COLORS, TOWER_CONFIG } from '@/game/config';
import { motion } from 'framer-motion';

const TOWER_KEYS = ['dealer', 'dice', 'roulette', 'slot'] as const;
const HOTKEYS = ['1', '2', '3', '4'];

export default function BuildDock() {
  const buildMode = useGameStore(s => s.buildMode);
  const resources = useGameStore(s => s.resources);
  const tempStats = useGameStore(s => s.tempStats);
  const gameState = useGameStore(s => s.gameState);
  
  const setBuildMode = useGameStore(s => s.setBuildMode);
  
  if (gameState !== 'playing') return null;
  
  return (
    <div 
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-5 p-4 px-8 rounded-2xl border border-white/10 pointer-events-auto"
      style={{ 
        backgroundColor: 'rgba(10, 10, 15, 0.9)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
        backdropFilter: 'blur(10px)'
      }}
    >
      {TOWER_KEYS.map((key, i) => {
        const config = TOWER_CONFIG[key];
        const isActive = buildMode === key;
        let cost = config.cost;
        if (tempStats.discount) cost = Math.floor(cost * 0.9);
        const canAfford = resources.ore >= cost;
        
        return (
          <motion.div
            key={key}
            className={`relative w-24 h-32 rounded-xl border flex flex-col items-center justify-between py-2 cursor-pointer
              ${isActive ? 'border-yellow-400' : 'border-white/10'}
              ${!canAfford ? 'opacity-40 grayscale' : ''}
            `}
            style={{ 
              background: isActive 
                ? 'rgba(255, 215, 0, 0.15)' 
                : 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(0,0,0,0.2))',
              boxShadow: isActive ? '0 0 25px rgba(255,215,0,0.3)' : undefined
            }}
            whileHover={canAfford ? { y: -10, scale: 1.05 } : {}}
            whileTap={canAfford ? { scale: 0.95 } : {}}
            onClick={() => canAfford && setBuildMode(isActive ? null : key)}
          >
            {/* 热键 */}
            <div className="absolute top-1 left-1.5 text-[10px] text-white/50 font-black">
              [{HOTKEYS[i]}]
            </div>
            
            {/* 图标 */}
            <div 
              className="text-3xl mt-2"
              style={{ 
                color: config.color,
                filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.3))'
              }}
            >
              {config.icon}
            </div>
            
            {/* 名称 */}
            <div className="text-xs font-bold text-white text-center px-1">
              {config.name}
            </div>
            
            {/* 协同提示 */}
            <div 
              className="text-[8px] text-center px-1 leading-tight opacity-0 hover:opacity-100 transition-opacity"
              style={{ color: NEON_COLORS.green }}
            >
              协同: {config.synergyPartner === 'any' ? '任意' : TOWER_CONFIG[config.synergyPartner as keyof typeof TOWER_CONFIG]?.name || config.synergyPartner}
            </div>
            
            {/* 花费 */}
            <div 
              className="text-xs font-black px-3 py-1 rounded-full border border-gray-700"
              style={{ 
                color: NEON_COLORS.blue,
                backgroundColor: 'rgba(0,0,0,0.8)'
              }}
            >
              {cost} ORE
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
