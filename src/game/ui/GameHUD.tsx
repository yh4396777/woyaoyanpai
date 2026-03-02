'use client';

/**
 * 《我要验牌》- HUD顶部界面
 * 波次信息、手牌系统、资源面板
 */

import { useGameStore, useUIStore } from '@/store/gameStore';
import { NEON_COLORS, TOWER_CONFIG } from '@/game/config';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function GameHUD() {
  const wave = useGameStore(s => s.wave);
  const resources = useGameStore(s => s.resources);
  const hp = useGameStore(s => s.hp);
  const maxHp = useGameStore(s => s.maxHp);
  const hand = useGameStore(s => s.hand);
  const fever = useGameStore(s => s.fever);
  const tempStats = useGameStore(s => s.tempStats);
  const gameState = useGameStore(s => s.gameState);
  
  const removeCard = useGameStore(s => s.removeCard);
  const setShowCrashModal = useUIStore(s => s.setShowCrashModal);
  
  const timeLeft = Math.ceil((wave.nextWaveTime - wave.timer) / 60);
  const hpPercent = (hp / maxHp) * 100;
  
  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* 顶部栏 */}
      <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-black/95 to-transparent flex justify-center items-start gap-10 pt-4 pointer-events-auto">
        {/* 波次信息 */}
        <div className="text-center">
          <div className="text-[10px] text-gray-500 tracking-widest mb-1">THREAT LEVEL</div>
          <div 
            className="text-3xl font-black tracking-tight"
            style={{ color: NEON_COLORS.red, textShadow: `0 0 20px ${NEON_COLORS.red}` }}
          >
            WAVE {wave.level}
          </div>
          <div className="text-xs text-gray-400 mt-1">
            NEXT IN: {timeLeft}s
          </div>
        </div>
        
        {/* 手牌区域 */}
        <div className="flex flex-col items-center">
          <div className="text-[10px] text-gray-500 tracking-widest mb-1 text-center">
            POKER HAND (DROPS)
          </div>
          <div 
            className="flex gap-2 p-3 px-6 rounded-xl border border-white/10 bg-black/80 backdrop-blur-sm shadow-2xl relative overflow-hidden"
            style={{ boxShadow: '0 0 25px rgba(0,0,0,0.6)' }}
          >
            {/* FEVER进度条 */}
            <motion.div 
              className="absolute bottom-0 left-0 h-1"
              style={{ backgroundColor: NEON_COLORS.gold }}
              initial={{ width: 0 }}
              animate={{ width: `${(hand.length / 5) * 100}%` }}
            />
            
            {/* 卡牌槽位 */}
            {[0, 1, 2, 3, 4].map((i) => {
              const card = hand[i];
              const isRed = card?.isRed;
              
              return (
                <motion.div
                  key={i}
                  className={`w-12 h-16 rounded-lg border-2 flex flex-col items-center justify-center cursor-pointer transition-all pointer-events-auto
                    ${card ? 'bg-gray-100 border-white shadow-lg' : 'bg-gray-900 border-gray-700'}
                  `}
                  style={card ? { 
                    color: isRed ? NEON_COLORS.red : '#222',
                    boxShadow: '0 5px 20px rgba(0,0,0,0.5)'
                  } : {}}
                  whileHover={card ? { y: -5, rotate: 2 } : {}}
                  onClick={() => card && removeCard(i)}
                >
                  {card && (
                    <>
                      <span className="text-xl font-black">{card.suit}</span>
                      <span className="text-xs font-bold">{card.value}</span>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* CRASH按钮 */}
        <div className="flex flex-col items-center">
          <div className="text-[10px] text-gray-500 tracking-widest mb-1">MARKET</div>
          <motion.button
            className="px-5 py-2 rounded-lg font-black text-sm border border-white"
            style={{ 
              backgroundColor: NEON_COLORS.red,
              boxShadow: `0 0 15px ${NEON_COLORS.red}`
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCrashModal(true)}
          >
            📈 CRASH
            <div className="text-[10px] font-normal mt-0.5">高风险交易</div>
          </motion.button>
        </div>
      </div>
      
      {/* 左侧资源面板 */}
      <div 
        className="absolute top-20 left-5 w-56 p-4 rounded-r-lg pointer-events-auto"
        style={{ 
          backgroundColor: 'rgba(16, 16, 22, 0.95)',
          borderLeft: `4px solid ${NEON_COLORS.blue}`,
          boxShadow: '5px 5px 30px rgba(0,0,0,0.6)'
        }}
      >
        {/* 生命值 */}
        <div className="mb-2">
          <div className="flex justify-between items-center text-sm text-gray-400">
            <span>CORE INTEGRITY</span>
            <span className="font-black text-lg" style={{ color: NEON_COLORS.red }}>{Math.round(hpPercent)}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded overflow-hidden border border-gray-600 mt-1">
            <motion.div 
              className="h-full"
              style={{ 
                background: `linear-gradient(90deg, ${NEON_COLORS.red}, #ff6666)`,
                boxShadow: `0 0 10px ${NEON_COLORS.red}`
              }}
              animate={{ width: `${hpPercent}%` }}
            />
          </div>
        </div>
        
        <div className="border-t border-gray-700 my-2" />
        
        {/* 资源 */}
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">ORE (矿石)</span>
            <span className="font-black text-lg">{Math.floor(resources.ore)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">CREDIT (信用)</span>
            <span className="font-black text-lg" style={{ color: NEON_COLORS.gold }}>
              {Math.floor(resources.gold)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">ENTROPY (熵)</span>
            <span className="font-black text-lg" style={{ color: NEON_COLORS.pink }}>
              {Math.floor(resources.entropy)}
            </span>
          </div>
        </div>
        
        <div className="text-[10px] text-gray-600 mt-3 italic">
          "数学模型已重构。指数增长就绪..."
        </div>
      </div>
      
      {/* FEVER模式指示器 */}
      <AnimatePresence>
        {fever > 0 && (
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl font-black tracking-widest"
            style={{ 
              color: NEON_COLORS.gold,
              textShadow: `0 0 30px ${NEON_COLORS.gold}`
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
          >
            🔥 FEVER MODE 🔥
            <div className="text-sm text-center mt-1">
              {Math.ceil(fever / 60)}s
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Draft状态提示 */}
      <AnimatePresence>
        {gameState === 'draft' && (
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold"
            style={{ color: NEON_COLORS.gold }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            &gt;&gt;&gt; 时间已冻结 TIME FROZEN &lt;&lt;&lt;
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
