'use client';

/**
 * 《我要验牌》- CRASH市场模态框
 * Provably Fair 博彩系统
 */

import { useState, useEffect, useRef } from 'react';
import { useGameStore, useUIStore } from '@/store/gameStore';
import { NEON_COLORS, CRASH_CONFIG } from '@/game/config';
import { motion, AnimatePresence } from 'framer-motion';

export default function CrashModal() {
  const showCrashModal = useUIStore(s => s.showCrashModal);
  const setShowCrashModal = useUIStore(s => s.setShowCrashModal);
  
  const resources = useGameStore(s => s.resources);
  const crash = useGameStore(s => s.crash);
  const tempStats = useGameStore(s => s.tempStats);
  
  const startCrash = useGameStore(s => s.startCrash);
  const updateCrash = useGameStore(s => s.updateCrash);
  const endCrash = useGameStore(s => s.endCrash);
  const addToast = useUIStore(s => s.addToast);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [localMultiplier, setLocalMultiplier] = useState(1.0);
  
  // CRASH动画循环
  useEffect(() => {
    if (!crash.active || crash.crashed) return;
    
    const interval = setInterval(() => {
      const elapsed = (Date.now() - crash.startTime) / 1000;
      const newMult = 1 + elapsed * elapsed * CRASH_CONFIG.growthRate;
      
      setLocalMultiplier(newMult);
      updateCrash(newMult);
      
      if (newMult >= crash.crashPoint) {
        endCrash(true);
        addToast('💥 CRASHED!', NEON_COLORS.red);
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, [crash.active, crash.crashed, crash.startTime, crash.crashPoint]);
  
  // 绘制图表
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !showCrashModal) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, 440, 180);
    
    if (crash.active && !crash.crashed) {
      const h = Math.min(170, (localMultiplier - 1) * 50);
      
      ctx.beginPath();
      ctx.moveTo(0, 180);
      ctx.quadraticCurveTo(220, 180, 440, 180 - h);
      ctx.strokeStyle = NEON_COLORS.green;
      ctx.lineWidth = 4;
      ctx.stroke();
      
      // 火箭图标
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(440, 180 - h, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [showCrashModal, crash.active, crash.crashed, localMultiplier]);
  
  const handleAction = () => {
    if (!crash.active) {
      // 开始下注
      if (resources.gold < CRASH_CONFIG.minBet) {
        addToast('信用点不足!', NEON_COLORS.red);
        return;
      }
      startCrash(CRASH_CONFIG.minBet);
    } else {
      // 套现
      endCrash(false);
      const win = Math.floor(crash.bet * localMultiplier);
      addToast(`套现成功! +${win} 熵`, NEON_COLORS.pink);
    }
  };
  
  return (
    <AnimatePresence>
      {showCrashModal && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !crash.active && setShowCrashModal(false)}
        >
          <motion.div
            className="p-8 rounded-2xl border text-center pointer-events-auto"
            style={{ 
              backgroundColor: '#0a0a0f',
              borderColor: NEON_COLORS.red,
              width: 500,
              boxShadow: '0 0 100px rgba(0,0,0,0.8)'
            }}
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            <h2 
              className="text-2xl font-black mb-1"
              style={{ color: NEON_COLORS.red, textShadow: `0 0 10px ${NEON_COLORS.red}` }}
            >
              CRASH 市场
            </h2>
            <p className="text-xs text-gray-500 mb-4">
              "贪婪是好的。恐惧是昂贵的。"
            </p>
            
            {/* 图表区域 */}
            <div 
              className="relative h-44 border rounded-lg overflow-hidden mb-4"
              style={{ backgroundColor: '#000', borderColor: '#333' }}
            >
              <div 
                className="absolute inset-0 opacity-10"
                style={{ 
                  background: 'repeating-linear-gradient(45deg, #333 0, #333 1px, transparent 0, transparent 50%)'
                }}
              />
              <canvas ref={canvasRef} width={440} height={180} className="w-full h-full" />
              
              {/* 倍数显示 */}
              <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-black tracking-tighter"
                style={{ 
                  color: crash.crashed ? NEON_COLORS.red : '#fff',
                  textShadow: crash.crashed ? `0 0 20px ${NEON_COLORS.red}` : undefined
                }}
              >
                {crash.crashed 
                  ? `CRASHED @ ${crash.crashPoint.toFixed(2)}x`
                  : `${localMultiplier.toFixed(2)}x`
                }
              </div>
            </div>
            
            {/* 按钮组 */}
            <div className="flex gap-3">
              <motion.button
                className="flex-1 py-5 rounded-lg font-black text-lg border-none"
                style={{ 
                  backgroundColor: crash.active ? NEON_COLORS.gold : NEON_COLORS.green,
                  color: crash.active ? '#000' : '#000'
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAction}
                disabled={crash.crashed}
              >
                {crash.active ? '套现 (CASHOUT)' : `投入 ${CRASH_CONFIG.minBet} CR`}
              </motion.button>
              <motion.button
                className="py-5 px-6 rounded-lg bg-gray-700 text-white border-none"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => !crash.active && setShowCrashModal(false)}
                disabled={crash.active}
              >
                关闭
              </motion.button>
            </div>
            
            <p className="text-[11px] text-gray-600 mt-4">
              提示：崩溃点是预先决定的（Provably Fair）。<br/>
              但你真的能忍住不点击吗？
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
