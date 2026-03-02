/**
 * 《我要验牌》- 视觉反馈效果系统
 * 实现成瘾机制的视觉反馈：连击、近差效应、LDW等
 */

import React, { useMemo } from 'react';
import { NEON_COLORS } from '../config/colors';
import { 
  NEAR_MISS_CONFIG, 
  LDW_CONFIG, 
  INTERMITTENT_REINFORCEMENT,
  SENSORY_CONFIG,
  ADDICTION_LOOP 
} from '../config/addiction';

// ========== 浮动伤害数字组件 ==========
interface DamageNumberProps {
  x: number;
  y: number;
  damage: number;
  isCrit?: boolean;
  isKill?: boolean;
  isNearMiss?: boolean;
}

export const DamageNumber: React.FC<DamageNumberProps> = ({
  x, y, damage, isCrit, isKill, isNearMiss
}) => {
  const getScale = useMemo(() => {
    if (isKill) return LDW_CONFIG.damageNumber.killScale;
    if (isCrit) return LDW_CONFIG.damageNumber.critScale;
    return 1;
  }, [isCrit, isKill]);
  
  const getColor = useMemo(() => {
    if (isNearMiss) return NEAR_MISS_CONFIG.visualFeedback.color;
    if (isKill) return '#ff0000';
    if (isCrit) return '#ffd700';
    return '#ffffff';
  }, [isCrit, isKill, isNearMiss]);
  
  const getText = useMemo(() => {
    if (isKill) return `💥${Math.floor(damage)}`;
    if (isNearMiss) return NEAR_MISS_CONFIG.visualFeedback.text[Math.floor(Math.random() * NEAR_MISS_CONFIG.visualFeedback.text.length)];
    return Math.floor(damage).toString();
  }, [damage, isKill, isNearMiss]);
  
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${getScale})`,
        color: getColor,
        fontSize: isCrit || isKill ? '24px' : '18px',
        fontWeight: 'bold',
        textShadow: `0 0 10px ${getColor}, 0 2px 4px rgba(0,0,0,0.8)`,
        pointerEvents: 'none',
        zIndex: 1000,
        whiteSpace: 'nowrap',
        animation: 'floatUp 0.8s ease-out forwards',
      }}
    >
      {getText}
    </div>
  );
};

// ========== 连击显示组件 ==========
interface ComboDisplayProps {
  combo: number;
  lastKillTime: number;
}

export const ComboDisplay: React.FC<ComboDisplayProps> = ({ combo }) => {
  const shouldShow = combo >= LDW_CONFIG.comboSystem.minComboForCelebration;
  
  if (!shouldShow) return null;
  
  const textIndex = Math.min(combo - 3, LDW_CONFIG.comboSystem.comboText.length - 1);
  const colorIndex = Math.min(combo - 3, LDW_CONFIG.comboSystem.comboColors.length - 1);
  
  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: '48px',
        fontWeight: 'bold',
        color: LDW_CONFIG.comboSystem.comboColors[colorIndex],
        textShadow: `0 0 20px ${LDW_CONFIG.comboSystem.comboColors[colorIndex]}, 0 4px 8px rgba(0,0,0,0.5)`,
        animation: 'pulse 0.3s ease-out',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      {LDW_CONFIG.comboSystem.comboText[textIndex]}
      <div style={{ fontSize: '24px' }}>{combo} 连击!</div>
    </div>
  );
};

// ========== 近差效果显示 ==========
interface NearMissEffectProps {
  active: boolean;
  x?: number;
  y?: number;
}

export const NearMissEffect: React.FC<NearMissEffectProps> = ({ active, x, y }) => {
  if (!active) return null;
  
  return (
    <>
      {/* 金色闪烁效果 */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at ${x || '50%'} ${y || '50%'}, ${NEAR_MISS_CONFIG.visualFeedback.color}33 0%, transparent 50%)`,
          pointerEvents: 'none',
          zIndex: 999,
          animation: 'flash 0.3s ease-out forwards',
        }}
      />
    </>
  );
};

// ========== 粒子效果组件 ==========
interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

interface ParticleSystemProps {
  particles: Particle[];
}

export const ParticleSystem: React.FC<ParticleSystemProps> = ({ particles }) => {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            opacity: p.life,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  );
};

// ========== 奖励弹出动画 ==========
interface RewardPopupProps {
  value: number;
  type: 'ore' | 'gold' | 'entropy';
  x: number;
  y: number;
  onComplete: () => void;
}

export const RewardPopup: React.FC<RewardPopupProps> = ({ value, type, x, y, onComplete }) => {
  const colors = {
    ore: '#00ff88',
    gold: '#ffd700',
    entropy: '#ff00ff',
  };
  
  const icons = {
    ore: '💎',
    gold: '🪙',
    entropy: '✨',
  };
  
  // 使用 onAnimationEnd 代替 setTimeout + state
  const handleAnimationEnd = () => {
    onComplete();
  };
  
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        color: colors[type],
        fontSize: '20px',
        fontWeight: 'bold',
        textShadow: `0 0 10px ${colors[type]}`,
        pointerEvents: 'none',
        zIndex: 1000,
        animation: 'floatUp 1s ease-out forwards',
      }}
      onAnimationEnd={handleAnimationEnd}
    >
      {icons[type]} +{value}
    </div>
  );
};

// ========== 神秘宝箱组件 ==========
interface MysteryBoxProps {
  x: number;
  y: number;
  onOpen: () => void;
  reward?: { type: string; value: number };
  isOpening: boolean;
}

export const MysteryBox: React.FC<MysteryBoxProps> = ({ x, y, onOpen, reward, isOpening }) => {
  const phase = isOpening ? (reward ? 'revealed' : 'spinning') : 'closed';
  
  const displayValue = useMemo(() => {
    if (phase === 'revealed' && reward) {
      return reward.value.toString();
    }
    if (phase === 'spinning') {
      const randomValues = ['5', '10', '20', '50', '100', '???', '💎', '✨'];
      return randomValues[Math.floor(Math.random() * randomValues.length)];
    }
    return '';
  }, [phase, reward]);
  
  return (
    <div
      onClick={phase === 'closed' ? onOpen : undefined}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        width: '60px',
        height: '60px',
        background: phase === 'closed' 
          ? 'linear-gradient(135deg, #8b4513 0%, #d2691e 50%, #8b4513 100%)'
          : phase === 'spinning'
          ? 'linear-gradient(135deg, #ffd700 0%, #ff8c00 50%, #ffd700 100%)'
          : 'linear-gradient(135deg, #00ff00 0%, #00aa00 100%)',
        borderRadius: '8px',
        border: '3px solid #ffd700',
        boxShadow: `0 0 20px ${phase === 'revealed' ? '#00ff00' : '#ffd700'}`,
        cursor: phase === 'closed' ? 'pointer' : 'default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: phase === 'spinning' ? '14px' : '18px',
        fontWeight: 'bold',
        color: phase === 'revealed' ? '#000' : '#fff',
        animation: phase === 'spinning' ? 'pulse 0.1s infinite' : 'none',
        zIndex: 100,
      }}
    >
      {phase === 'closed' ? '📦' : displayValue}
    </div>
  );
};

// ========== Boss登场特效 ==========
interface BossIntroProps {
  bossName: string;
  onComplete: () => void;
}

export const BossIntro: React.FC<BossIntroProps> = ({ bossName, onComplete }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        animation: 'fadeIn 0.5s ease-out, fadeOut 0.5s ease-out 2.5s forwards',
      }}
      onAnimationEnd={onComplete}
    >
      <div
        style={{
          fontSize: '72px',
          fontWeight: 'bold',
          color: '#ff0000',
          textShadow: '0 0 30px #ff0000, 0 0 60px #ff4444',
          animation: 'scaleIn 0.5s ease-out 0.5s both',
        }}
      >
        ⚠️ WARNING ⚠️
      </div>
      <div
        style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#ffd700',
          textShadow: '0 0 20px #ffd700',
          marginTop: '20px',
          animation: 'scaleIn 0.3s ease-out 1.5s both',
        }}
      >
        {bossName}
      </div>
      <div
        style={{
          fontSize: '24px',
          color: '#ff8800',
          marginTop: '10px',
          animation: 'scaleIn 0.3s ease-out 1.8s both',
        }}
      >
        Boss即将登场!
      </div>
    </div>
  );
};

// ========== FEVER模式特效 ==========
interface FeverOverlayProps {
  active: boolean;
  duration: number;
}

export const FeverOverlay: React.FC<FeverOverlayProps> = ({ active, duration }) => {
  if (!active) return null;
  
  const seconds = Math.ceil(duration / 60);
  
  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle, transparent 30%, rgba(255, 0, 255, 0.3) 100%)',
          pointerEvents: 'none',
          zIndex: 500,
          animation: 'feverPulse 0.5s infinite',
        }}
      />
      <div
        style={{
          position: 'fixed',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#ff00ff',
          textShadow: '0 0 30px #ff00ff, 0 0 60px #ff00ff',
          animation: 'pulse 0.5s infinite',
          zIndex: 501,
        }}
      >
        🎉 FEVER MODE 🎉
        <div style={{ fontSize: '24px' }}>{seconds}s</div>
      </div>
    </>
  );
};

// ========== 低血量警告 ==========
interface LowHpWarningProps {
  hpPercent: number;
}

export const LowHpWarning: React.FC<LowHpWarningProps> = ({ hpPercent }) => {
  if (hpPercent > 0.3) return null;
  
  const intensity = 1 - hpPercent / 0.3;
  
  return (
    <>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: `radial-gradient(circle, transparent 30%, rgba(255, 0, 0, ${0.3 + intensity * 0.4}) 100%)`,
          pointerEvents: 'none',
          zIndex: 400,
          animation: `vignettePulse${Math.floor(intensity * 10) % 2} 1s infinite`,
        }}
      />
      {hpPercent < 0.15 && (
        <div
          style={{
            position: 'fixed',
            bottom: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#ff0000',
            textShadow: '0 0 20px #ff0000',
            animation: 'pulse 0.5s infinite',
            zIndex: 401,
          }}
        >
          ⚠️ 危险! 生命危急! ⚠️
        </div>
      )}
    </>
  );
};

// ========== 全局动画样式 ==========
export const GlobalAnimationStyles: React.FC = () => (
  <style>{`
    @keyframes flash {
      0% { opacity: 0; }
      50% { opacity: 1; }
      100% { opacity: 0; }
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes fadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
    
    @keyframes scaleIn {
      from { transform: scale(0); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    
    @keyframes floatUp {
      0% { transform: translate(-50%, -50%) translateY(0); opacity: 1; }
      100% { transform: translate(-50%, -50%) translateY(-40px); opacity: 0; }
    }
    
    @keyframes glow {
      0%, 100% { box-shadow: 0 0 5px currentColor; }
      50% { box-shadow: 0 0 20px currentColor, 0 0 30px currentColor; }
    }
    
    @keyframes feverPulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.5; }
    }
    
    @keyframes vignettePulse0 {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.5; }
    }
    
    @keyframes vignettePulse1 {
      0%, 100% { opacity: 0.4; }
      50% { opacity: 0.7; }
    }
  `}
  </style>
);

// 导出所有组件
const EffectsComponents = {
  DamageNumber,
  ComboDisplay,
  NearMissEffect,
  ParticleSystem,
  RewardPopup,
  MysteryBox,
  BossIntro,
  FeverOverlay,
  LowHpWarning,
  GlobalAnimationStyles,
};

export default EffectsComponents;
