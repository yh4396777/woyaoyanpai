'use client';

/**
 * 《我要验牌》- 浮动文字系统
 * 伤害数字、资源获取提示
 */

import { useUIStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingTextContainer() {
  const floatingTexts = useUIStore(s => s.floatingTexts);
  
  return (
    <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
      <AnimatePresence>
        {floatingTexts.map((ft) => (
          <motion.div
            key={ft.id}
            className="absolute font-black"
            style={{ 
              left: ft.x,
              top: ft.y,
              color: ft.color,
              fontSize: ft.size,
              textShadow: '0 2px 4px rgba(0,0,0,0.8)'
            }}
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 0, y: -30, scale: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {ft.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
