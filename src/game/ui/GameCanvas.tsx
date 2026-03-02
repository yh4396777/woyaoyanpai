'use client';

/**
 * 《我要验牌》- 游戏主画布渲染组件
 * Canvas 2D渲染 + 粒子系统 + 视觉效果
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore, useUIStore } from '@/store/gameStore';
import { GAME_CONFIG, NEON_COLORS, TOWER_CONFIG } from '@/game/config';
import { updateEnemy, updateDrop, updateShockwave, updateParticle, checkSynergies } from '@/game/core/Game';
import { updateTower, updateProjectile, createTower, onTowerClick } from '@/game/entities/Towers';
import { updateWave, checkHand, updateFever } from '@/game/systems/WaveSystem';

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  
  // 使用稳定的selector，避免每次创建新对象
  const gameState = useGameStore(s => s.gameState);
  const startRun = useGameStore(s => s.startRun);
  
  // 鼠标事件
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    useGameStore.getState().updateMouse(e.clientX, e.clientY);
  }, []);

  const handleClick = useCallback((e: React.MouseEvent) => {
    const store = useGameStore.getState();
    
    if (store.gameState !== 'playing') return;
    
    // 检查是否点击建筑
    for (const building of store.buildings) {
      const dist = Math.hypot(building.x - e.clientX, building.y - e.clientY);
      if (dist < 25) {
        onTowerClick(building);
        return;
      }
    }
    
    // 建造
    if (store.buildMode) {
      const config = TOWER_CONFIG[store.buildMode as keyof typeof TOWER_CONFIG];
      let cost = config.cost;
      
      if (store.tempStats.discount) cost = Math.floor(cost * 0.9);
      
      // 检查碰撞
      const collision = store.buildings.some(b => 
        Math.hypot(b.x - store.mousePos.gx, b.y - store.mousePos.gy) < 10
      );
      
      if (collision) {
        useUIStore.getState().addToast('位置重叠!', NEON_COLORS.red);
        return;
      }
      
      if (store.resources.ore >= cost) {
        store.spendOre(cost);
        const tower = createTower(store.buildMode as 'dealer' | 'dice' | 'roulette' | 'slot', store.mousePos.gx, store.mousePos.gy);
        store.addBuilding(tower);
        store.addShockwave({
          id: `build_${Date.now()}`,
          type: 'shockwave',
          x: store.mousePos.gx,
          y: store.mousePos.gy,
          dead: false,
          z: 2,
          isShockwave: true,
          radius: 1,
          maxRadius: 50,
          color: NEON_COLORS.blue,
        });
        
        if (store.resources.ore < cost) {
          store.setBuildMode(null);
        }
      } else {
        useUIStore.getState().addToast('矿石不足!', NEON_COLORS.red);
      }
    }
  }, []);

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    useGameStore.getState().setBuildMode(null);
  }, []);

  // 游戏初始化
  useEffect(() => {
    if (gameState === 'menu') {
      startRun();
    }
  }, [gameState, startRun]);

  // 主渲染循环 - 使用ref避免依赖频繁变化的状态
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let frameCount = 0;
    
    const render = () => {
      const store = useGameStore.getState();
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // 更新画布尺寸
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      
      // 清空画布
      ctx.fillStyle = NEON_COLORS.dark;
      ctx.fillRect(0, 0, width, height);
      
      // 背景渐变
      const gradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, Math.max(width, height)/2);
      gradient.addColorStop(0, '#1a1a1a');
      gradient.addColorStop(1, '#000000');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      
      // 绘制网格
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += GAME_CONFIG.GRID_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += GAME_CONFIG.GRID_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
      
      // 绘制核心
      const coreX = width / 2;
      const coreY = height / 2;
      const pulse = Math.sin(frameCount / 10) * 2;
      
      ctx.save();
      ctx.shadowBlur = 20 + Math.sin(frameCount / 10) * 10;
      ctx.shadowColor = NEON_COLORS.blue;
      ctx.fillStyle = '#080808';
      ctx.beginPath();
      ctx.arc(coreX, coreY, GAME_CONFIG.CORE_RADIUS, 0, Math.PI * 2);
      ctx.fill();
      
      // 核心脉冲边框
      const hue = (frameCount % 360);
      ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
      ctx.lineWidth = 3 + pulse;
      ctx.stroke();
      ctx.restore();
      
      // FEVER模式效果
      if (store.fever > 0) {
        ctx.fillStyle = `rgba(255, 215, 0, ${0.05 + Math.sin(frameCount / 4) * 0.03})`;
        ctx.fillRect(0, 0, width, height);
      }
      
      // 游戏逻辑更新
      if (store.gameState === 'playing') {
        // 更新波次
        updateWave(1);
        
        // 更新FEVER
        updateFever(1);
        
        // 更新敌人
        store.enemies.forEach(enemy => updateEnemy(enemy, 1));
        
        // 更新塔
        store.buildings.forEach(building => updateTower(building, 1));
        
        // 检查协同
        checkSynergies(store.buildings);
        
        // 更新投射物
        store.projectiles.forEach(proj => updateProjectile(proj, 1));
        
        // 更新掉落物
        store.drops.forEach(drop => updateDrop(drop, store.mousePos, 1));
        
        // 更新冲击波
        store.shockwaves.forEach(sw => updateShockwave(sw, 1));
        
        // 更新粒子
        store.particles.forEach(p => updateParticle(p, 1));
        
        // 清理死亡实体
        store.removeDeadEntities();
        
        // 检查手牌
        checkHand();
        
        // 增加帧计数
        store.incrementFrame();
      }
      
      // ===== 渲染实体 =====
      
      // 渲染冲击波
      store.shockwaves.forEach(sw => {
        if (sw.dead) return;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 4 * (1 - sw.radius / sw.maxRadius);
        ctx.globalAlpha = 1 - sw.radius / sw.maxRadius;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
      
      // 渲染粒子
      store.particles.forEach(p => {
        if (p.dead) return;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 60;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
      
      // 渲染掉落物
      store.drops.forEach(d => {
        if (d.dead) return;
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 8;
        ctx.shadowColor = NEON_COLORS.blue;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
      
      // 渲染敌人
      store.enemies.forEach(enemy => {
        if (enemy.dead) return;
        
        ctx.save();
        ctx.translate(enemy.x, enemy.y);
        
        const size = enemy.isElite ? 25 : 15;
        
        // 根据类型绘制
        if (enemy.enemyType === 'basic') {
          ctx.rotate(enemy.angle);
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'red';
          ctx.fillStyle = '#500';
          ctx.beginPath();
          ctx.arc(0, 0, size, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'red';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(size, 0);
          ctx.lineTo(-size/2, size/2);
          ctx.lineTo(-size/2, -size/2);
          ctx.closePath();
          ctx.stroke();
        } else if (enemy.enemyType === 'dice') {
          ctx.rotate(enemy.angle);
          ctx.fillStyle = '#fff';
          ctx.fillRect(-size, -size, size * 2, size * 2);
          ctx.fillStyle = '#000';
          ctx.font = 'bold 16px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(enemy.diceValue?.toString() || '?', 0, 0);
        } else if (enemy.enemyType === 'chip') {
          ctx.shadowBlur = 5;
          ctx.shadowColor = NEON_COLORS.blue;
          for (let i = 0; i < 3; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#22a' : '#fff';
            ctx.beginPath();
            ctx.ellipse(0, -i * 4, size, size/2, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#000';
            ctx.stroke();
          }
        } else if (enemy.enemyType === 'mahjong') {
          ctx.fillStyle = '#eee';
          ctx.fillRect(-size * 0.8, -size * 1.2, size * 1.6, size * 2.4);
          ctx.strokeStyle = '#999';
          ctx.strokeRect(-size * 0.8, -size * 1.2, size * 1.6, size * 2.4);
          ctx.fillStyle = enemy.label === '中' ? '#f00' : '#0a0';
          ctx.font = 'bold 18px serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(enemy.label || '?', 0, 0);
        }
        
        ctx.restore();
        
        // 血条
        if (enemy.hp < enemy.maxHp) {
          const barWidth = 30;
          ctx.fillStyle = 'red';
          ctx.fillRect(enemy.x - barWidth/2, enemy.y - size - 15, barWidth, 4);
          ctx.fillStyle = '#0f0';
          ctx.fillRect(enemy.x - barWidth/2, enemy.y - size - 15, barWidth * (enemy.hp / enemy.maxHp), 4);
        }
      });
      
      // 渲染建筑
      store.buildings.forEach(building => {
        const config = TOWER_CONFIG[building.towerType];
        const scale = 1 + building.recoil;
        
        ctx.save();
        ctx.translate(building.x, building.y);
        ctx.scale(scale, scale);
        
        // 协同光效
        if (building.synergy > 0) {
          ctx.shadowBlur = 20;
          ctx.shadowColor = NEON_COLORS.green;
          ctx.strokeStyle = NEON_COLORS.green;
          ctx.lineWidth = 2;
          ctx.strokeRect(-22, -22, 44, 44);
        }
        
        // 底座
        ctx.fillStyle = '#111';
        ctx.fillRect(-18, -18, 36, 36);
        ctx.strokeStyle = config.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 10;
        ctx.shadowColor = config.color;
        ctx.strokeRect(-18, -18, 36, 36);
        
        // 图标
        ctx.shadowBlur = 0;
        ctx.font = '24px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = config.color;
        ctx.fillText(config.icon, 0, 0);
        
        ctx.restore();
      });
      
      // 渲染投射物
      store.projectiles.forEach(proj => {
        if (proj.dead) return;
        
        const card = (proj as any).card;
        const angle = Math.atan2(proj.vy, proj.vx);
        
        ctx.save();
        ctx.translate(proj.x, proj.y);
        ctx.rotate(angle + Math.PI/2);
        ctx.scale(2, 2);
        
        if (card) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = card.isRed ? 'red' : 'cyan';
          ctx.fillStyle = '#fff';
          ctx.fillRect(-6, -9, 12, 18);
          ctx.fillStyle = card.isRed ? 'red' : 'black';
          ctx.font = '10px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(card.suit, 0, 0);
        } else {
          ctx.fillStyle = NEON_COLORS.gold;
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      });
      
      // 建造预览
      if (store.buildMode && store.gameState === 'playing') {
        const gx = store.mousePos.gx;
        const gy = store.mousePos.gy;
        const config = TOWER_CONFIG[store.buildMode as keyof typeof TOWER_CONFIG];
        
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fillRect(gx - 18, gy - 18, 36, 36);
        ctx.strokeStyle = '#fff';
        ctx.strokeRect(gx - 18, gy - 18, 36, 36);
        
        // 范围预览
        ctx.beginPath();
        ctx.arc(gx, gy, config.range * store.tempStats.range, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.5)';
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      
      frameCount++;
      animationRef.current = requestAnimationFrame(render);
    };
    
    render();
    
    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [gameState]);

  // 键盘事件
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const store = useGameStore.getState();
      
      if (store.gameState === 'draft') return;
      
      switch (e.key) {
        case '1': store.setBuildMode('dealer'); break;
        case '2': store.setBuildMode('dice'); break;
        case '3': store.setBuildMode('roulette'); break;
        case '4': store.setBuildMode('slot'); break;
        case 'Escape': 
          store.setBuildMode(null); 
          useUIStore.getState().setShowCrashModal(false);
          break;
        case ' ':
          e.preventDefault();
          useUIStore.getState().setShowCrashModal(true);
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 cursor-crosshair"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    />
  );
}
