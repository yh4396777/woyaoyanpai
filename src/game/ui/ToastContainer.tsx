'use client';

/**
 * 《我要验牌》- Toast消息系统
 * 游戏内提示信息
 */

import { useUIStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function ToastContainer() {
  const toasts = useUIStore(s => s.toasts);
  
  return (
    <div className="absolute bottom-52 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-40">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            className="px-4 py-2 rounded-md font-bold text-base backdrop-blur-sm"
            style={{ 
              backgroundColor: 'rgba(0,0,0,0.85)',
              borderLeft: `4px solid ${toast.color}`,
              color: '#fff',
              textShadow: '0 2px 4px black',
              boxShadow: '0 5px 15px rgba(0,0,0,0.5)'
            }}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.3 }}
          >
            {toast.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
