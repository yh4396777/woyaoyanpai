# 《我要验牌》- 赛博赌场塔防游戏开发日志

---
Task ID: 1
Agent: EntropyForge (主架构师)
Task: 从单文件HTML原型演进为完整的现代网页游戏

Work Log:
- 分析原始 game.docx 中的 HTML/CSS/JavaScript 原型代码
- 设计并实现 ECS (Entity-Component-System) 架构
- 创建 Zustand 状态管理系统 (GameStore, MetaStore, UIStore)
- 实现 4 种赌场主题塔实体 (量子荷官、双骰炮塔、轮盘迫击、老虎机)
- 实现敌人系统和波次生成逻辑 (指数HP增长模型)
- 实现扑克手牌系统 (同花顺/三条特效)
- 实现 CRASH 市场 (Provably Fair 博彩系统)
- 实现 Meta 商店和成就系统 (跨局持久化)
- 构建 Canvas 2D 渲染引擎和 UI 层
- 整合所有模块到 Next.js 16 项目

Stage Summary:
- 完成项目架构搭建，符合用户要求的模块化结构
- 核心游戏循环正常运行 (60FPS)
- 所有 lint 检查通过
- 技术栈：Next.js 16 + TypeScript + Zustand + Tailwind CSS + Framer Motion

## 项目文件结构

```
src/
├── game/
│   ├── config.ts          # 游戏配置和平衡参数
│   ├── types.ts           # TypeScript 类型定义
│   ├── core/
│   │   ├── ECS.ts         # Entity-Component-System 基类
│   │   └── Game.ts        # 游戏主控制器和工具函数
│   ├── entities/
│   │   └── Towers.ts      # 4种塔实体和投射物系统
│   ├── systems/
│   │   └── WaveSystem.ts  # 波次生成和管理
│   └── ui/
│       ├── Game.tsx       # 主游戏组件
│       ├── GameCanvas.tsx # Canvas渲染组件
│       ├── GameHUD.tsx    # HUD界面
│       ├── BuildDock.tsx  # 建造栏
│       ├── CrashModal.tsx # CRASH市场模态框
│       ├── DraftModal.tsx # 升级选择模态框
│       ├── GameOverModal.tsx # 游戏结束模态框
│       ├── ToastContainer.tsx # Toast消息系统
│       └── FloatingText.tsx # 浮动文字系统
├── store/
│   └── gameStore.ts       # Zustand状态管理
└── app/
    └── page.tsx           # 主入口页面
```

## 核心功能

### 塔防系统
- 4种赌场主题塔，各有独特攻击方式
- 塔协同系统 (相邻塔获得加成)
- 建造预览和热键支持 (1-4)

### 敌人系统
- 4种敌人类型 (基础/骰子/筹码/麻将)
- 指数HP增长模型
- 精英敌人和Boss波次

### 卡牌系统
- 扑克手牌收集
- 同花顺触发 FEVER 模式
- 三条触发全屏轰炸

### CRASH市场
- Provably Fair 博彩
- 实时曲线可视化
- 熵货币系统

### Meta进度
- 永久升级 (初始资源/磁力/幸运/伤害)
- 成就系统
- localStorage持久化

## 操作说明
- 鼠标移动：吸附掉落物
- 点击：放置塔/选择升级
- 右键：取消建造
- 键盘 1-4：选择塔类型
- 空格：打开CRASH市场
- ESC：关闭模态框
