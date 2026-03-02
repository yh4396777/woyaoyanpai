/**
 * 《我要验牌》- 任务UI组件
 * 显示当前任务进度，实现蔡格尼克效应
 */

'use client';

import React from 'react';
import { useQuestStore } from '../hooks/useAddictionMechanics';
import { ZEIGARNIK_CONFIG } from '../config/addiction';

// ========== 任务面板组件 ==========
export const QuestPanel: React.FC = () => {
  const { quests, claimReward } = useQuestStore();
  
  if (quests.length === 0) return null;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: '80px',
        right: '10px',
        width: '220px',
        background: 'rgba(0, 0, 0, 0.85)',
        borderRadius: '8px',
        border: '1px solid #333',
        padding: '10px',
        zIndex: 100,
      }}
    >
      <div
        style={{
          fontSize: '14px',
          fontWeight: 'bold',
          color: '#ffd700',
          marginBottom: '8px',
          borderBottom: '1px solid #333',
          paddingBottom: '4px',
        }}
      >
        📋 任务目标
      </div>
      
      {quests.map(quest => (
        <QuestItem 
          key={quest.id} 
          quest={quest} 
          onClaim={() => claimReward(quest.id)}
        />
      ))}
    </div>
  );
};

// ========== 单个任务项 ==========
interface QuestItemProps {
  quest: {
    id: string;
    name: string;
    desc: string;
    current: number;
    target: number;
    reward: { ore?: number; gold?: number; entropy?: number };
    completed: boolean;
  };
  onClaim: () => void;
}

const QuestItem: React.FC<QuestItemProps> = ({ quest, onClaim }) => {
  const progress = Math.min(quest.current / quest.target, 1);
  
  return (
    <div
      style={{
        background: quest.completed ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)',
        borderRadius: '4px',
        padding: '8px',
        marginBottom: '6px',
        border: quest.completed ? '1px solid #00ff00' : '1px solid transparent',
        cursor: quest.completed ? 'pointer' : 'default',
        transition: 'all 0.2s',
      }}
      onClick={quest.completed ? onClaim : undefined}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '4px',
        }}
      >
        <span
          style={{
            fontSize: '12px',
            fontWeight: 'bold',
            color: quest.completed ? '#00ff00' : '#fff',
          }}
        >
          {quest.completed ? '✓ ' : ''}{quest.name}
        </span>
        {quest.completed && (
          <span
            style={{
              fontSize: '10px',
              color: '#ffd700',
              animation: 'pulse 1s infinite',
            }}
          >
            点击领取
          </span>
        )}
      </div>
      
      <div
        style={{
          fontSize: '10px',
          color: '#888',
          marginBottom: '4px',
        }}
      >
        {quest.desc}
      </div>
      
      {/* 进度条 */}
      <div
        style={{
          height: '4px',
          background: '#333',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background: quest.completed 
              ? 'linear-gradient(90deg, #00ff00, #88ff88)' 
              : 'linear-gradient(90deg, #0088ff, #00ffff)',
            transition: 'width 0.3s ease-out',
          }}
        />
      </div>
      
      <div
        style={{
          fontSize: '10px',
          color: '#666',
          marginTop: '2px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>{quest.current}/{quest.target}</span>
        <span>
          {quest.reward.ore && `💎${quest.reward.ore}`}
          {quest.reward.gold && ` 🪙${quest.reward.gold}`}
          {quest.reward.entropy && ` ✨${quest.reward.entropy}`}
        </span>
      </div>
    </div>
  );
};

// ========== 连击显示组件 ==========
interface ComboCounterProps {
  combo: number;
  maxCombo: number;
}

export const ComboCounter: React.FC<ComboCounterProps> = ({ combo, maxCombo }) => {
  if (combo < 2) return null;
  
  const getComboColor = (c: number) => {
    if (c >= 20) return '#ff0000';
    if (c >= 15) return '#ff00ff';
    if (c >= 10) return '#ffd700';
    if (c >= 5) return '#ff8800';
    return '#00ff00';
  };
  
  const getComboText = (c: number) => {
    if (c >= 20) return '超神!';
    if (c >= 15) return '无敌!';
    if (c >= 10) return '疯狂!';
    if (c >= 5) return '三杀!';
    if (c >= 3) return '双杀!';
    return '连击!';
  };
  
  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        right: '20px',
        transform: 'translateY(-50%)',
        textAlign: 'right',
        pointerEvents: 'none',
        zIndex: 150,
      }}
    >
      <div
        style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: getComboColor(combo),
          textShadow: `0 0 20px ${getComboColor(combo)}, 0 2px 4px rgba(0,0,0,0.8)`,
          animation: 'pulse 0.3s ease-out',
        }}
      >
        {combo}x
      </div>
      <div
        style={{
          fontSize: '24px',
          color: getComboColor(combo),
          textShadow: `0 0 10px ${getComboColor(combo)}`,
        }}
      >
        {getComboText(combo)}
      </div>
      {maxCombo > 5 && (
        <div
          style={{
            fontSize: '12px',
            color: '#666',
            marginTop: '5px',
          }}
        >
          最高: {maxCombo}x
        </div>
      )}
    </div>
  );
};

// ========== 随机事件通知 ==========
interface EventNotificationProps {
  event: {
    name: string;
    effect: string;
    duration: number;
  } | null;
}

export const EventNotification: React.FC<EventNotificationProps> = ({ event }) => {
  if (!event) return null;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: '120px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.9), rgba(255, 140, 0, 0.9))',
        borderRadius: '20px',
        padding: '10px 30px',
        zIndex: 200,
        animation: 'fadeIn 0.3s ease-out, pulse 1s infinite',
        boxShadow: '0 0 30px rgba(255, 215, 0, 0.5)',
      }}
    >
      <div
        style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#000',
          textShadow: '0 1px 2px rgba(255, 255, 255, 0.5)',
        }}
      >
        ⭐ {event.name} ⭐
      </div>
      <div
        style={{
          fontSize: '12px',
          color: '#333',
          textAlign: 'center',
        }}
      >
        持续 {event.duration} 秒
      </div>
    </div>
  );
};

// ========== Boss警告横幅 ==========
interface BossWarningProps {
  bossName: string;
  wave: number;
  countdown: number;
}

export const BossWarning: React.FC<BossWarningProps> = ({ bossName, wave, countdown }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'linear-gradient(180deg, rgba(255, 0, 0, 0.8), transparent)',
        padding: '10px 0 30px 0',
        zIndex: 300,
        animation: 'fadeIn 0.5s ease-out',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <div
          style={{
            fontSize: '16px',
            fontWeight: 'bold',
            textShadow: '0 0 10px #ff0000',
          }}
        >
          ⚠️ 警告：Boss即将到来 ⚠️
        </div>
        <div
          style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#ffd700',
            textShadow: '0 0 20px #ffd700',
            marginTop: '5px',
          }}
        >
          {bossName}
        </div>
        <div
          style={{
            fontSize: '14px',
            color: '#ff8800',
            marginTop: '5px',
          }}
        >
          波次 {wave} · {countdown}秒后到达
        </div>
      </div>
    </div>
  );
};

// ========== 升级获得动画 ==========
interface UpgradeAcquiredProps {
  upgrade: {
    name: string;
    desc: string;
    rarity: string;
    icon: string;
  } | null;
  onComplete: () => void;
}

export const UpgradeAcquired: React.FC<UpgradeAcquiredProps> = ({ upgrade, onComplete }) => {
  if (!upgrade) return null;
  
  const rarityColors: Record<string, string> = {
    common: '#888888',
    uncommon: '#00aa00',
    rare: '#0088ff',
    epic: '#aa00aa',
    legendary: '#ffd700',
    mythic: '#ff00ff',
  };
  
  const color = rarityColors[upgrade.rarity] || '#888888';
  
  // 使用 animationEnd 代替 useEffect + setTimeout
  const handleAnimationEnd = () => {
    onComplete();
  };
  
  return (
    <div
      style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        background: 'rgba(0, 0, 0, 0.9)',
        borderRadius: '16px',
        border: `2px solid ${color}`,
        padding: '30px 50px',
        zIndex: 1000,
        animation: 'fadeIn 0.3s ease-out, fadeOut 0.3s ease-out 1.7s forwards',
        boxShadow: `0 0 50px ${color}66`,
        textAlign: 'center',
      }}
      onAnimationEnd={handleAnimationEnd}
    >
      <div style={{ fontSize: '48px', marginBottom: '10px' }}>
        {upgrade.icon}
      </div>
      <div
        style={{
          fontSize: '24px',
          fontWeight: 'bold',
          color,
          textShadow: `0 0 20px ${color}`,
          marginBottom: '10px',
        }}
      >
        {upgrade.name}
      </div>
      <div
        style={{
          fontSize: '14px',
          color: '#aaa',
        }}
      >
        {upgrade.desc}
      </div>
      <div
        style={{
          fontSize: '12px',
          color: '#666',
          marginTop: '15px',
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}
      >
        {upgrade.rarity}
      </div>
    </div>
  );
};

// 导出命名变量而不是匿名对象
const QuestUIComponents = {
  QuestPanel,
  ComboCounter,
  EventNotification,
  BossWarning,
  UpgradeAcquired,
};

export default QuestUIComponents;
