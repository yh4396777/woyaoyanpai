'use client';

/**
 * 《我要验牌》- 主游戏组件
 * 整合所有游戏模块
 */

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';

// 动态导入避免SSR问题
const GameCanvas = dynamic(() => import('./GameCanvas'), { ssr: false });
const GameHUD = dynamic(() => import('./GameHUD'), { ssr: false });
const BuildDock = dynamic(() => import('./BuildDock'), { ssr: false });
const CrashModal = dynamic(() => import('./CrashModal'), { ssr: false });
const DraftModal = dynamic(() => import('./DraftModal'), { ssr: false });
const GameOverModal = dynamic(() => import('./GameOverModal'), { ssr: false });
const ToastContainer = dynamic(() => import('./ToastContainer'), { ssr: false });
const FloatingTextContainer = dynamic(() => import('./FloatingText'), { ssr: false });

export default function Game() {
  const gameState = useGameStore(s => s.gameState);
  const startRun = useGameStore(s => s.startRun);
  
  // 自动开始游戏
  useEffect(() => {
    if (gameState === 'menu') {
      startRun();
    }
  }, [gameState, startRun]);
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* 主游戏画布 */}
      <GameCanvas />
      
      {/* HUD界面 */}
      <GameHUD />
      
      {/* 建造栏 */}
      <BuildDock />
      
      {/* 模态框 */}
      <CrashModal />
      <DraftModal />
      <GameOverModal />
      
      {/* 通知系统 */}
      <ToastContainer />
      <FloatingTextContainer />
      
      {/* 扫描线效果 */}
      <div 
        className="fixed inset-0 pointer-events-none z-50 opacity-20"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1) 100%)',
          backgroundSize: '100% 4px'
        }}
      />
    </div>
  );
}
