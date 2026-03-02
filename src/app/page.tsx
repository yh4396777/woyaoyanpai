'use client';

/**
 * 《我要验牌》- 赛博赌场塔防游戏
 * 主入口页面
 */

import dynamic from 'next/dynamic';

// 动态导入游戏组件避免SSR问题
const Game = dynamic(() => import('@/game/ui/Game'), { 
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div 
          className="text-4xl font-black animate-pulse"
          style={{ 
            color: '#00f3ff',
            textShadow: '0 0 30px #00f3ff'
          }}
        >
          我要验牌
        </div>
        <div className="text-gray-500 text-sm mt-2">
          加载游戏资源中...
        </div>
      </div>
    </div>
  )
});

export default function Home() {
  return <Game />;
}
