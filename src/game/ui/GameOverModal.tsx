'use client';

/**
 * 《我要验牌》- 游戏结束模态框
 * Meta商店、成就、重启
 */

import { useGameStore, useUIStore, useMetaStore } from '@/store/gameStore';
import { NEON_COLORS, META_SHOP_ITEMS } from '@/game/config';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function GameOverModal() {
  const gameState = useGameStore(s => s.gameState);
  const resources = useGameStore(s => s.resources);
  
  const totalEntropy = useMetaStore(s => s.totalEntropy);
  const addEntropy = useMetaStore(s => s.addEntropy);
  const upgradeStartOre = useMetaStore(s => s.upgradeStartOre);
  const upgradeMagnet = useMetaStore(s => s.upgradeMagnet);
  const upgradeLuck = useMetaStore(s => s.upgradeLuck);
  const upgradeDamage = useMetaStore(s => s.upgradeDamage);
  
  const restart = useGameStore(s => s.restart);
  
  const [shopItems, setShopItems] = useState(
    META_SHOP_ITEMS.map(item => ({ ...item, currentCost: item.cost }))
  );
  
  const handleBuy = (itemId: string) => {
    const item = shopItems.find(i => i.id === itemId);
    if (!item || totalEntropy < item.currentCost) return;
    
    switch (itemId) {
      case 'ore': upgradeStartOre(); break;
      case 'mag': upgradeMagnet(); break;
      case 'luck': upgradeLuck(); break;
      case 'dmg': upgradeDamage(); break;
    }
    
    // 扣除熵
    const newTotal = totalEntropy - item.currentCost;
    // 更新价格
    setShopItems(items => items.map(i => 
      i.id === itemId 
        ? { ...i, currentCost: Math.floor(i.currentCost * i.costGrowth) }
        : i
    ));
  };
  
  const handleRestart = () => {
    restart();
  };
  
  return (
    <AnimatePresence>
      {gameState === 'gameover' && (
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
              borderColor: NEON_COLORS.pink,
              width: 520,
              boxShadow: '0 0 100px rgba(0,0,0,0.8)'
            }}
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
          >
            <h1 
              className="text-3xl font-black mb-1"
              style={{ color: NEON_COLORS.pink }}
            >
              系统崩溃 SYSTEM FAILURE
            </h1>
            <p className="text-sm text-gray-400 mb-4">
              "胜败乃兵家常事，或者是算法的必然？"
            </p>
            
            {/* 获得熵 */}
            <div className="text-2xl my-5">
              本次获得熵 (Entropy):{' '}
              <span className="font-bold" style={{ color: NEON_COLORS.pink }}>
                {Math.floor(resources.entropy)}
              </span>
            </div>
            
            {/* Meta商店 */}
            <div className="border-t border-gray-700 pt-4 mt-4">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold" style={{ color: NEON_COLORS.gold }}>
                  轮回商店 (Meta Persistence)
                </span>
                <span className="text-xs text-gray-500">
                  持有熵: <span className="text-white">{Math.floor(totalEntropy)}</span>
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {shopItems.map(item => {
                  const canAfford = totalEntropy >= item.currentCost;
                  
                  return (
                    <motion.div
                      key={item.id}
                      className="p-3 rounded-lg border cursor-pointer"
                      style={{ 
                        backgroundColor: '#1a1a1a',
                        borderColor: canAfford ? NEON_COLORS.pink : '#333'
                      }}
                      whileHover={canAfford ? { x: 5, borderColor: NEON_COLORS.pink } : {}}
                      whileTap={canAfford ? { scale: 0.98 } : {}}
                      onClick={() => canAfford && handleBuy(item.id)}
                    >
                      <div className="font-bold text-sm mb-1" style={{ color: NEON_COLORS.pink }}>
                        {item.name}
                      </div>
                      <div className="text-[11px] text-gray-500 mb-2">{item.desc}</div>
                      <div className="text-xs font-bold text-right">{item.currentCost} 熵</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
            
            {/* 重启按钮 */}
            <motion.button
              className="w-full mt-6 py-4 rounded-lg font-black text-base border-none bg-white text-black"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRestart}
            >
              重启时间线 (REBOOT)
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
