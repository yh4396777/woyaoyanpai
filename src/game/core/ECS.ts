/**
 * 《我要验牌》- ECS核心引擎
 * Entity-Component-System架构基础类
 */

import { Application, Container, Graphics, Text, TextStyle, Ticker } from 'pixi.js';
import { Entity } from '../types';

// 实体ID生成器
let entityIdCounter = 0;
export const generateId = (): string => `entity_${++entityIdCounter}_${Date.now()}`;

// 实体基类
export abstract class EntityBase implements Entity {
  id: string;
  type: string;
  x: number;
  y: number;
  dead: boolean = false;
  z: number = 10;
  graphics: Graphics | null = null;
  
  constructor(type: string, x: number, y: number) {
    this.id = generateId();
    this.type = type;
    this.x = x;
    this.y = y;
  }
  
  abstract update(delta: number): void;
  abstract render(g: Graphics): void;
  
  destroy() {
    this.dead = true;
    if (this.graphics) {
      this.graphics.destroy();
      this.graphics = null;
    }
  }
}

// 系统基类
export abstract class System {
  abstract update(delta: number): void;
  abstract entities: Set<Entity>;
  
  addEntity(entity: Entity) {
    this.entities.add(entity);
  }
  
  removeEntity(entity: Entity) {
    this.entities.delete(entity);
  }
}

// 游戏核心类
export class GameEngine {
  app: Application | null = null;
  container: Container;
  entities: Entity[] = [];
  systems: System[] = [];
  isRunning: boolean = false;
  frame: number = 0;
  
  constructor() {
    this.container = new Container();
  }
  
  async init(canvas: HTMLCanvasElement) {
    this.app = new Application();
    await this.app.init({
      canvas,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: 0x050505,
      antialias: true,
      resolution: window.devicePixelRatio || 1,
      autoDensity: true,
    });
    
    this.app.stage.addChild(this.container);
    
    // 主循环
    this.app.ticker.add((ticker) => {
      if (this.isRunning) {
        this.update(ticker.deltaTime);
      }
    });
    
    // 响应式
    window.addEventListener('resize', () => this.resize());
    
    return this.app;
  }
  
  resize() {
    if (this.app) {
      this.app.renderer.resize(window.innerWidth, window.innerHeight);
    }
  }
  
  update(delta: number) {
    this.frame++;
    
    // 更新所有系统
    for (const system of this.systems) {
      system.update(delta);
    }
    
    // 清理死亡实体
    this.entities = this.entities.filter(e => !e.dead);
  }
  
  addEntity(entity: Entity) {
    this.entities.push(entity);
  }
  
  removeEntity(id: string) {
    const entity = this.entities.find(e => e.id === id);
    if (entity) {
      entity.dead = true;
    }
  }
  
  start() {
    this.isRunning = true;
  }
  
  stop() {
    this.isRunning = false;
  }
  
  destroy() {
    this.isRunning = false;
    this.entities.forEach(e => {
      if ('destroy' in e && typeof (e as EntityBase).destroy === 'function') {
        (e as EntityBase).destroy();
      }
    });
    this.entities = [];
    this.systems = [];
    this.app?.destroy(true);
  }
}

// 工具函数
export const distance = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
};

export const angle = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.atan2(y2 - y1, x2 - x1);
};

export const lerp = (a: number, b: number, t: number): number => {
  return a + (b - a) * t;
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

export const randomRange = (min: number, max: number): number => {
  return min + Math.random() * (max - min);
};

export const randomInt = (min: number, max: number): number => {
  return Math.floor(randomRange(min, max + 1));
};

// 颜色工具
export const hexToNumber = (hex: string): number => {
  return parseInt(hex.replace('#', ''), 16);
};

export const numberToHex = (num: number): string => {
  return '#' + num.toString(16).padStart(6, '0');
};
