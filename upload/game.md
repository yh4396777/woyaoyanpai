\<!DOCTYPE html\>

\<html lang=\"zh-CN\"\>

\<head\>

\<meta charset=\"UTF-8\"\>

\<meta name=\"viewport\" content=\"width=device-width,
initial-scale=1.0\"\>

\<title\>我要验牌\</title\>

\<style\>

:root {

\--neon-blue: #00f3ff;

\--neon-pink: #bc13fe;

\--neon-gold: #ffd700;

\--neon-red: #ff3333;

\--neon-green: #39ff14;

\--bg-dark: #050505;

\--glass-panel: rgba(16, 16, 22, 0.95);

\--glass-border: 1px solid rgba(255, 255, 255, 0.15);

\--font-main: \'Segoe UI\', \'Consolas\', monospace;

}

body {

margin: 0; overflow: hidden; background-color: var(\--bg-dark);

font-family: var(\--font-main); color: white; user-select: none;

background-image: radial-gradient(circle at 50% 50%, #1a1a1a 0%, #000
100%);

}

canvas { display: block; cursor: crosshair; }

/\* \-\-- UI Layer \-\-- \*/

#ui-layer { position: absolute; top: 0; left: 0; width: 100%; height:
100%; pointer-events: none; }

.interactive { pointer-events: auto !important; cursor: pointer;
transition: all 0.1s; }

.interactive:active { transform: scale(0.95); filter: brightness(1.2); }

button { font-family: var(\--font-main); text-transform: uppercase;
letter-spacing: 1px; }

/\* Top HUD \*/

#top-bar {

position: absolute; top: 0; left: 0; width: 100%; height: 140px;

background: linear-gradient(to bottom, rgba(0,0,0,0.95), transparent);

display: flex; justify-content: center; align-items: flex-start; gap:
40px;

padding-top: 15px; pointer-events: none; z-index: 10;

}

/\* Hand Manager (Poker) \*/

#hand-wrapper {

position: relative; pointer-events: auto; display: flex; flex-direction:
column; align-items: center;

}

#hand-container {

display: flex; gap: 8px; padding: 12px 25px; background:
var(\--glass-panel);

border-radius: 12px; border: var(\--glass-border); box-shadow: 0 0 25px
rgba(0,0,0,0.6);

position: relative; overflow: hidden;

}

#fever-bar {

position: absolute; bottom: 0; left: 0; height: 4px; width: 0%;

background: var(\--neon-gold); transition: width 0.1s linear;

box-shadow: 0 0 15px var(\--neon-gold);

}

.card-slot {

width: 48px; height: 68px; background: #1a1a1a; border: 2px solid #444;

display: flex; flex-direction: column; align-items: center;
justify-content: center;

font-size: 22px; font-weight: 900; transition: 0.2s; border-radius: 6px;

cursor: pointer; position: relative; overflow: hidden;

}

.card-slot:hover { border-color: var(\--neon-red); transform:
translateY(-5px) rotate(2deg); }

.card-slot.filled { background: #eee; border-color: #fff; box-shadow: 0
5px 20px rgba(0,0,0,0.5); }

/\* Resource Panel \*/

#res-panel {

position: absolute; top: 20px; left: 20px; width: 240px;

background: var(\--glass-panel); padding: 20px; border-left: 4px solid
var(\--neon-blue);

border-radius: 0 8px 8px 0; box-shadow: 5px 5px 30px rgba(0,0,0,0.6);

pointer-events: auto; display: flex; flex-direction: column; gap: 8px;

}

.res-item { display: flex; justify-content: space-between; align-items:
center; font-size: 14px; color: #bbb; }

.res-num { font-family: \'Consolas\', monospace; font-weight: 900;
color: white; font-size: 18px; }

#hp-bar-container { height: 8px; background: #222; border-radius: 4px;
overflow: hidden; margin-bottom: 5px; border:1px solid #444; }

#hp-bar { height: 100%; background: linear-gradient(90deg,
var(\--neon-red), #ff6666); width: 100%; transition: width 0.2s;
box-shadow: 0 0 10px var(\--neon-red); }

/\* Build Dock \*/

#build-dock {

position: absolute; bottom: 30px; left: 50%; transform:
translateX(-50%);

display: flex; gap: 20px; padding: 15px 30px; background:
rgba(10,10,15,0.9);

border-radius: 20px; border: 1px solid rgba(255,255,255,0.1);
pointer-events: auto;

box-shadow: 0 20px 50px rgba(0,0,0,0.9); backdrop-filter: blur(10px);

}

.build-card {

width: 90px; height: 130px; background: linear-gradient(180deg,
rgba(255,255,255,0.05), rgba(0,0,0,0.2));

border: 1px solid rgba(255,255,255,0.1);

display: flex; flex-direction: column; align-items: center;
justify-content: space-between; padding: 10px 0;

cursor: pointer; position: relative; transition: all 0.2s
cubic-bezier(0.175, 0.885, 0.32, 1.275); border-radius: 10px;

}

.build-card:hover { transform: translateY(-15px) scale(1.05);
background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.5);
z-index: 10; }

.build-card.active { border-color: var(\--neon-gold); background:
rgba(255,215,0,0.15); box-shadow: 0 0 25px rgba(255,215,0,0.3);
transform: translateY(-20px) scale(1.1); }

.build-card.disabled { opacity: 0.4; filter: grayscale(1);
pointer-events: none; }

.card-key { position: absolute; top: 4px; left: 6px; font-size: 10px;
color: rgba(255,255,255,0.5); font-weight: 900; }

.card-icon { font-size: 32px; margin-top: 5px; filter: drop-shadow(0 0
8px rgba(255,255,255,0.3)); transition: transform 0.2s; }

.build-card:hover .card-icon { transform: scale(1.2); }

.card-name { font-size: 12px; font-weight: bold; color: #fff;
text-shadow: 0 2px 4px black; }

.card-synergy { font-size: 9px; color: var(\--neon-green); text-align:
center; margin: 0 4px; line-height: 1.1; display:none;}

.build-card:hover .card-synergy { display:block; }

.card-cost { font-size: 12px; font-weight:900; color: var(\--neon-blue);
background: rgba(0,0,0,0.8); padding: 4px 10px; border-radius: 12px;
border:1px solid #333; }

/\* Toast \*/

#toast-container {

position: absolute; bottom: 200px; left: 50%; transform:
translateX(-50%);

display: flex; flex-direction: column; align-items: center; gap: 8px;
pointer-events: none; z-index: 100;

}

.toast {

background: rgba(0,0,0,0.85); color: white; padding: 8px 16px;
border-radius: 6px;

font-size: 16px; animation: fadeUp 2.5s forwards; border-left: 4px
solid; backdrop-filter: blur(5px);

text-shadow: 0 2px 4px black; font-weight: bold; box-shadow: 0 5px 15px
rgba(0,0,0,0.5);

}

\@keyframes fadeUp { 0%{opacity:0; transform:translateY(20px)
scale(0.9);} 10%{opacity:1; transform:translateY(0) scale(1);}
90%{opacity:1;} 100%{opacity:0; transform:translateY(-40px);} }

/\* Overlays \*/

.modal-overlay {

display: none; position: absolute; top: 0; left: 0; width: 100%; height:
100%;

background: rgba(0,0,0,0.8); z-index: 200; backdrop-filter: blur(8px);
pointer-events: auto;

animation: fadeIn 0.3s;

}

\@keyframes fadeIn { from {opacity:0;} to {opacity:1;} }

.modal {

position: absolute; top: 50%; left: 50%; transform: translate(-50%,
-50%);

background: #0a0a0f; border: 1px solid #444; padding: 30px; width:
600px;

box-shadow: 0 0 100px rgba(0,0,0,0.8); border-radius: 16px; color:
white; text-align: center;

}

/\* Draft Screen (Roguelike) \*/

#draft-container {

display: flex; gap: 15px; justify-content: center; margin-top: 20px;
flex-wrap: wrap;

}

.draft-card {

width: 140px; height: 180px; background: #15151a; border: 1px solid
#333; border-radius: 10px;

padding: 10px; cursor: pointer; transition: 0.2s; display: flex;
flex-direction: column; align-items: center; text-align: center;

position: relative; overflow: hidden;

}

.draft-card:hover { transform: translateY(-10px); border-color:
var(\--neon-gold); box-shadow: 0 0 30px rgba(255, 215, 0, 0.2); }

.draft-rarity { font-size: 10px; text-transform: uppercase;
letter-spacing: 2px; margin-bottom: 5px; color: #666; }

.draft-title { font-size: 13px; font-weight: bold; color: white;
margin-bottom: 5px; }

.draft-desc { font-size: 11px; color: #aaa; line-height: 1.3;
margin-top: auto; margin-bottom: auto;}

.draft-icon { font-size: 36px; margin-bottom: 5px; }

/\* Crash Graph \*/

.crash-graph-box { background:#000; height:180px; border:1px solid #333;
margin:20px 0; position:relative; overflow:hidden; border-radius: 8px; }

#crash-val { position:absolute; top:50%; left:50%;
transform:translate(-50%,-50%); font-size:48px; font-weight:900;
letter-spacing: -2px; z-index: 5; }

.crash-bg-anim { position: absolute; width:100%; height:100%; opacity:
0.1; background: repeating-linear-gradient(45deg, #333 0, #333 1px,
transparent 0, transparent 50%); }

/\* Meta Shop \*/

.shop-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px;
margin-top: 20px; text-align: left; }

.shop-item {

background: #1a1a1a; border: 1px solid #333; padding: 15px; cursor:
pointer; transition: 0.2s;

display: flex; flex-direction: column; justify-content: space-between;
height: 90px; border-radius: 8px;

}

.shop-item:hover { border-color: var(\--neon-pink); background: #222;
transform: translateX(5px); }

.shop-name { font-weight: bold; color: var(\--neon-pink); font-size:
14px; margin-bottom: 4px; }

.shop-desc { font-size: 11px; color: #888; line-height: 1.3; }

.shop-cost { font-size: 12px; color: white; margin-top: 8px; text-align:
right; font-weight: bold; }

/\* FX \*/

#nuke-flash {

position: absolute; top:0; left:0; width:100%; height:100%;

background: white; opacity: 0; pointer-events: none; z-index: 999;

transition: opacity 0.1s;

}

#scanlines {

position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
pointer-events: none; z-index: 50;

background: linear-gradient(to bottom, rgba(255,255,255,0),
rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.1));

background-size: 100% 4px;

}

\</style\>

\</head\>

\<body\>

\<div id=\"game-container\"\>

\<canvas id=\"gameCanvas\"\>\</canvas\>

\<div id=\"nuke-flash\"\>\</div\>

\<div id=\"scanlines\"\>\</div\>

\<div id=\"ui-layer\"\>

\<!\-- Top HUD \--\>

\<div id=\"top-bar\"\>

\<!\-- Wave Info \--\>

\<div style=\"text-align:center;\"\>

\<div style=\"font-size:10px; color:#666; letter-spacing:2px;
margin-bottom:5px;\"\>THREAT LEVEL\</div\>

\<div id=\"wave-info\" style=\"font-size: 32px; font-weight: 900; color:
var(\--neon-red); text-shadow:0 0 20px var(\--neon-red);\"\>WAVE
1\</div\>

\<div id=\"wave-timer\" style=\"font-size: 12px; color: #aaa;
margin-top: 5px;\"\>NEXT IN: 30s\</div\>

\</div\>

\<div id=\"hand-wrapper\"\>

\<div style=\"font-size:10px; color:#666; margin-bottom:4px;
letter-spacing:1px; text-align:center;\"\>POKER HAND (DROPS)\</div\>

\<div id=\"hand-container\"\>

\<div class=\"card-slot interactive\" onclick=\"HandManager.discard(0)\"
id=\"c0\"\>\</div\>

\<div class=\"card-slot interactive\" onclick=\"HandManager.discard(1)\"
id=\"c1\"\>\</div\>

\<div class=\"card-slot interactive\" onclick=\"HandManager.discard(2)\"
id=\"c2\"\>\</div\>

\<div class=\"card-slot interactive\" onclick=\"HandManager.discard(3)\"
id=\"c3\"\>\</div\>

\<div class=\"card-slot interactive\" onclick=\"HandManager.discard(4)\"
id=\"c4\"\>\</div\>

\<div id=\"fever-bar\"\>\</div\>

\</div\>

\</div\>

\<!\-- Crash Button \--\>

\<div style=\"display: flex; flex-direction: column; align-items:
center;\"\>

\<div style=\"font-size:10px; color:#666; letter-spacing:2px;
margin-bottom:5px;\"\>MARKET\</div\>

\<div class=\"interactive\" onclick=\"UI.openCrash()\"
style=\"background:var(\--neon-red); padding:10px 20px;
border-radius:8px; font-weight:900; box-shadow:0 0 15px
var(\--neon-red); font-size:14px; text-align: center; border: 1px solid
#fff;\"\>

📈 CRASH

\<div style=\"font-size: 10px; font-weight: normal; margin-top:
2px;\"\>高风险交易\</div\>

\</div\>

\</div\>

\</div\>

\<!\-- Resources \--\>

\<div id=\"res-panel\"\>

\<div\>

\<div class=\"res-item\"\>\<span\>CORE INTEGRITY\</span\> \<span
class=\"res-num\" id=\"ui-hp\"
style=\"color:var(\--neon-red)\"\>100%\</span\>\</div\>

\<div id=\"hp-bar-container\"\>\<div id=\"hp-bar\"\>\</div\>\</div\>

\</div\>

\<div style=\"margin:5px 0; border-bottom:1px solid #333;\"\>\</div\>

\<div class=\"res-item\"\>

\<span\>ORE (矿石)\</span\>

\<span class=\"res-num\" id=\"ui-ore\"\>0\</span\>

\</div\>

\<div class=\"res-item\"\>

\<span\>CREDIT (信用)\</span\>

\<span class=\"res-num\" id=\"ui-gold\"
style=\"color:var(\--neon-gold)\"\>0\</span\>

\</div\>

\<div class=\"res-item\"\>

\<span\>ENTROPY (熵)\</span\>

\<span class=\"res-num\" id=\"ui-entropy\"
style=\"color:var(\--neon-pink)\"\>0\</span\>

\</div\>

\<div style=\"font-size:10px; color:#555; margin-top:10px; font-style:
italic;\"\>

\"数学模型已重构。指数增长就绪\...\"

\</div\>

\</div\>

\<!\-- Build Dock \--\>

\<div id=\"build-dock\"\>

\<div class=\"build-card interactive\" id=\"btn-dealer\"
onclick=\"Game.setBuildMode(\'dealer\')\" data-cost=\"25\"\>

\<div class=\"card-key\"\>\[1\]\</div\>

\<div class=\"card-icon\" style=\"color:var(\--neon-blue)\"\>♠\</div\>

\<div class=\"card-name\"\>量子荷官\</div\>

\<div class=\"card-synergy\"\>协同: 骰子塔\<br\>效果: 射速 x1.2\</div\>

\<div class=\"card-cost\"\>25 ORE\</div\>

\</div\>

\<div class=\"build-card interactive\" id=\"btn-dice\"
onclick=\"Game.setBuildMode(\'dice\')\" data-cost=\"60\"\>

\<div class=\"card-key\"\>\[2\]\</div\>

\<div class=\"card-icon\" style=\"color:#fff\"\>🎲\</div\>

\<div class=\"card-name\"\>双骰炮塔\</div\>

\<div class=\"card-synergy\"\>协同: 轮盘炮\<br\>效果: 暴击率
x1.2\</div\>

\<div class=\"card-cost\"\>60 ORE\</div\>

\</div\>

\<div class=\"build-card interactive\" id=\"btn-roulette\"
onclick=\"Game.setBuildMode(\'roulette\')\" data-cost=\"100\"\>

\<div class=\"card-key\"\>\[3\]\</div\>

\<div class=\"card-icon\" style=\"color:var(\--neon-green)\"\>◎\</div\>

\<div class=\"card-name\"\>轮盘迫击\</div\>

\<div class=\"card-synergy\"\>协同: 老虎机\<br\>效果: 范围 x1.2\</div\>

\<div class=\"card-cost\"\>100 ORE\</div\>

\</div\>

\<div class=\"build-card interactive\" id=\"btn-slot\"
onclick=\"Game.setBuildMode(\'slot\')\" data-cost=\"80\"\>

\<div class=\"card-key\"\>\[4\]\</div\>

\<div class=\"card-icon\" style=\"color:var(\--neon-gold)\"\>🎰\</div\>

\<div class=\"card-name\"\>老虎机\</div\>

\<div class=\"card-synergy\"\>协同: 任何塔\<br\>效果: 产出 x1.2\</div\>

\<div class=\"card-cost\"\>80 ORE\</div\>

\</div\>

\</div\>

\<!\-- Toast \--\>

\<div id=\"toast-container\"\>\</div\>

\</div\>

\</div\>

\<!\-- Modal: Crash Market \--\>

\<div id=\"modal-crash\" class=\"modal-overlay\"\>

\<div class=\"modal\" style=\"border-color:var(\--neon-red);\"\>

\<h2 style=\"margin:0; color:var(\--neon-red); text-shadow:0 0 10px
var(\--neon-red); font-size: 28px;\"\>CRASH 市场\</h2\>

\<p style=\"font-size:12px; color:#888; margin-top:
5px;\"\>\"贪婪是好的。恐惧是昂贵的。\"\</p\>

\<div class=\"crash-graph-box\"\>

\<div class=\"crash-bg-anim\"\>\</div\>

\<canvas id=\"crash-canvas\" width=\"440\" height=\"180\"\>\</canvas\>

\<div id=\"crash-val\"\>1.00x\</div\>

\</div\>

\<div style=\"display:flex; gap:10px;\"\>

\<button id=\"crash-btn\" class=\"interactive\"
onclick=\"CrashGame.action()\" style=\"flex:1; padding:20px;
background:var(\--neon-green); border:none; color:black;
font-weight:900; font-size:18px; border-radius: 8px;\"\>

投入 100 CR

\</button\>

\<button class=\"interactive\" onclick=\"UI.closeCrash()\"
style=\"padding:20px; background:#333; border:none; color:white;
border-radius: 8px;\"\>关闭\</button\>

\</div\>

\<div style=\"font-size: 11px; color: #666; margin-top:
15px;\"\>提示：崩溃点是预先决定的（Provably
Fair）。\<br\>但你真的能忍住不点击吗？\</div\>

\</div\>

\</div\>

\<!\-- Modal: Draft (Roguelike Upgrade) \--\>

\<div id=\"modal-draft\" class=\"modal-overlay\"\>

\<div class=\"modal\" style=\"width: 700px; border-color:
var(\--neon-blue);\"\>

\<h2 style=\"color: var(\--neon-blue); text-shadow: 0 0 10px
var(\--neon-blue);\"\>系统迭代 (SYSTEM UPGRADE)\</h2\>

\<p style=\"color: #aaa;\"\>乘法堆叠已生效。选择你的指数曲线。\</p\>

\<div id=\"draft-container\"\>

\<!\-- Cards injected via JS \--\>

\</div\>

\<div style=\"text-align: center; margin-top: 20px; color:
var(\--neon-gold); font-weight: bold; font-size: 14px; animation: pulse
1s infinite;\"\>\>\>\> 时间已冻结 TIME FROZEN \<\<\<\</div\>

\</div\>

\</div\>

\<!\-- Modal: Game Over \--\>

\<div id=\"modal-gameover\" class=\"modal-overlay\"\>

\<div class=\"modal\" style=\"border-color:var(\--neon-pink);
width:500px;\"\>

\<h1 style=\"margin:0; color:var(\--neon-pink); font-size:
36px;\"\>系统崩溃 SYSTEM FAILURE\</h1\>

\<p style=\"color:#aaa;\"\>\"胜败乃兵家常事，或者是算法的必然？\"\</p\>

\<div style=\"font-size:24px; margin:20px 0;\"\>本次获得熵 (Entropy):
\<span id=\"run-entropy\" style=\"color:var(\--neon-pink);
font-weight:bold;\"\>0\</span\>\</div\>

\<div style=\"border-top:1px solid #333; padding-top:15px; margin-top:
20px;\"\>

\<div style=\"color:var(\--neon-gold); font-size:16px; font-weight:bold;
display: flex; justify-content: space-between;\"\>

\<span\>轮回商店 (Meta Persistence)\</span\>

\<span style=\"font-size:12px; color:#666;\"\>持有熵: \<span
id=\"total-entropy\"\>0\</span\>\</span\>

\</div\>

\<div class=\"shop-grid\" id=\"meta-shop-grid\"\>

\<!\-- JS Generated \--\>

\</div\>

\</div\>

\<button class=\"interactive\" onclick=\"Game.restart()\"
style=\"width:100%; margin-top:25px; padding:18px; background:white;
color:black; font-weight:900; border:none; border-radius: 8px;
font-size: 16px;\"\>重启时间线 (REBOOT)\</button\>

\</div\>

\</div\>

\<script\>

const CONST = {

GRID: 40,

W: window.innerWidth, H: window.innerHeight,

COLORS: { bg: \'#050505\', red: \'#ff3333\', green: \'#39ff14\', gold:
\'#ffd700\', blue: \'#00f3ff\', pink: \'#bc13fe\' }

};

// 全局状态管理

const SaveSystem = {

load() {

const data = JSON.parse(localStorage.getItem(\'entropy_sim_save\') \|\|
\'{}\');

Game.perma = {

// Tighten start resources to enforce strategy

startOre: data.startOre \|\| 65,

luck: data.luck \|\| 0.0,

magnet: data.magnet \|\| 150,

dmgMult: data.dmgMult \|\| 1.0,

totalEntropy: data.totalEntropy \|\| 0,

unlocked: data.unlocked \|\| \[\]

};

},

save() {

localStorage.setItem(\'entropy_sim_save\', JSON.stringify(Game.perma));

}

};

const Game = {

canvas: null, ctx: null, frame: 0, active: true,

res: { ore: 0, gold: 0, entropy: 0 },

hp: 100, maxHp: 100,

perma: {}, // Loaded from save

tempStats: {}, // Reset every run

entities: \[\],

mode: null,

mouse: { x:0, y:0, gx:0, gy:0 },

fever: 0,

waveState: \'active\', // \'active\', \'draft\'

init() {

SaveSystem.load();

this.canvas = document.getElementById(\'gameCanvas\');

this.canvas.width = CONST.W; this.canvas.height = CONST.H;

this.ctx = this.canvas.getContext(\'2d\');

window.addEventListener(\'mousemove\', e =\> {

this.mouse.x = e.clientX; this.mouse.y = e.clientY;

this.mouse.gx = Math.round(e.clientX/CONST.GRID)\*CONST.GRID;

this.mouse.gy = Math.round(e.clientY/CONST.GRID)\*CONST.GRID;

});

window.addEventListener(\'mousedown\', e =\> {

if(e.button === 2) this.setBuildMode(null);

else this.handleClick();

});

window.addEventListener(\'contextmenu\', e =\> e.preventDefault());

window.addEventListener(\'keydown\', e =\> {

if(this.waveState === \'draft\') return;

if(e.key === \'1\') this.setBuildMode(\'dealer\');

if(e.key === \'2\') this.setBuildMode(\'dice\');

if(e.key === \'3\') this.setBuildMode(\'roulette\');

if(e.key === \'4\') this.setBuildMode(\'slot\');

if(e.key === \'Escape\') { this.setBuildMode(null); UI.closeCrash(); }

if(e.code === \'Space\') UI.openCrash();

});

window.addEventListener(\'resize\', () =\> {

CONST.W = window.innerWidth; CONST.H = window.innerHeight;

this.canvas.width = CONST.W; this.canvas.height = CONST.H;

});

this.startRun();

this.loop();

},

startRun() {

this.active = true; this.frame = 0;

this.res = { ore: this.perma.startOre, gold: 0, entropy: 0 };

this.hp = 100; this.maxHp = 100; this.fever = 0;

// Reset temp stats to 1.0 (Multipliers)

this.tempStats = {

luck: 0, crashMult: 1, synergyBoost: 0, adrenaline: false,

dmg: 1.0, spd: 1.0, range: 1.0, ricochet: 0, execute: 0, slow: 0,

critDmg: 1.5, critRate: 0.05, goldMult: 1.0, multicast: 0

};

this.entities = \[\];

this.setBuildMode(null);

WaveManager.reset();

HandManager.init();

UI.closeGameOver();

UI.closeDraft();

// Decor

for(let i=0;i\<40;i++) this.entities.push(new Particle(CONST.W/2,
CONST.H/2, \'rgba(255,255,255,0.03)\'));

UI.toast(\"概率工厂启动。数值模型：指数级\", CONST.COLORS.blue);

},

setBuildMode(m) {

this.mode = m;

document.querySelectorAll(\'.build-card\').forEach(b =\>
b.classList.remove(\'active\'));

if(m) document.getElementById(\'btn-\'+m).classList.add(\'active\');

},

handleClick() {

let clicked = false;

// Priority: UI interactions in canvas (Entities)

for(let e of this.entities) {

if(e.interactive && Math.hypot(e.x - this.mouse.x, e.y - this.mouse.y)
\< e.radius) {

if(e.onClick) { e.onClick(); clicked = true; }

}

}

if(clicked) return;

if(this.mode) {

let cost = 0, Cls = null;

// Rebalanced costs

if(this.mode === \'dealer\') { cost = 25; Cls = DealerTower; }

if(this.mode === \'dice\') { cost = 60; Cls = DiceTower; }

if(this.mode === \'roulette\') { cost = 100; Cls = RouletteTower; }

if(this.mode === \'slot\') { cost = 80; Cls = SlotMachine; }

// Discount buff

if(this.tempStats.discount) cost = Math.floor(cost \* 0.9);

if(this.res.ore \>= cost) {

// Check collision

if(!this.entities.some(e =\> e.isBuilding && Math.hypot(e.x -
this.mouse.gx, e.y - this.mouse.gy) \< 10)) {

this.res.ore -= cost;

let tower = new Cls(this.mouse.gx, this.mouse.gy);

this.entities.push(tower);

// Juice

Juice.pop(this.mouse.gx, this.mouse.gy, 15, \'#fff\');

Game.entities.push(new Shockwave(this.mouse.gx, this.mouse.gy,
CONST.COLORS.blue));

// Check Synergies immediately

checkSynergies();

if(this.res.ore \< cost) this.setBuildMode(null);

} else {

UI.toast(\"位置重叠 (COLLISION)\", CONST.COLORS.red);

}

} else {

UI.toast(\"矿石不足 (NEED ORE)\", CONST.COLORS.red);

}

}

},

loop() {

requestAnimationFrame(() =\> this.loop());

if(!this.active) return;

// \-\-- 1. RENDER BACKGROUND & GRID \-\--

this.ctx.fillStyle = CONST.COLORS.bg;

this.ctx.fillRect(0, 0, CONST.W, CONST.H);

this.ctx.strokeStyle = \'#111\'; this.ctx.lineWidth = 1;
this.ctx.beginPath();

for(let x=0;x\<CONST.W;x+=CONST.GRID) { this.ctx.moveTo(x,0);
this.ctx.lineTo(x, CONST.H); }

for(let y=0;y\<CONST.H;y+=CONST.GRID) { this.ctx.moveTo(0,y);
this.ctx.lineTo(CONST.W, y); }

this.ctx.stroke();

// Core Area

this.ctx.shadowBlur = 20 + Math.sin(this.frame/10)\*10;

this.ctx.shadowColor = \'var(\--neon-blue)\';

this.ctx.fillStyle = \'#080808\';

this.ctx.beginPath(); this.ctx.arc(CONST.W/2, CONST.H/2, 45, 0,
Math.PI\*2); this.ctx.fill();

let pulse = Math.sin(this.frame/10)\*2;

this.ctx.strokeStyle = \`hsl(\${this.frame % 360}, 100%, 50%)\`;

this.ctx.lineWidth = 3 + pulse; this.ctx.stroke();

// Magnet Range

this.ctx.shadowBlur = 0;

this.ctx.beginPath();

this.ctx.arc(this.mouse.x, this.mouse.y, this.perma.magnet, 0,
Math.PI\*2);

this.ctx.strokeStyle = \'rgba(255,255,255,0.03)\';

this.ctx.stroke();

if(this.fever \> 0) {

this.fever\--;

if(this.frame % 4 === 0) {

this.ctx.fillStyle = \`rgba(255,215,0,0.05)\`;

this.ctx.fillRect(0,0,CONST.W, CONST.H);

Juice.shake(2);

}

if(this.fever === 0) UI.toast(\"FEVER ENDED\", \'#fff\');

}

if(this.waveState === \'draft\') {

this.ctx.fillStyle = \'rgba(0,0,0,0.5)\';

this.ctx.fillRect(0,0,CONST.W, CONST.H);

this.entities.sort((a,b) =\> (a.z\|\|0) - (b.z\|\|0));

this.entities.forEach(e =\> e.draw(this.ctx));

UI.update();

return;

}

// \-\-- 2. GAME LOGIC UPDATES \-\--

this.frame++;

WaveManager.update();

CrashGame.update();

// \-\-- 3. ENTITY LOOP REFACTOR (FIXED) \-\--

// Step A: Update

this.entities.forEach(e =\> {

if(!e.dead) e.update();

});

// Step B: Cleanup

this.entities = this.entities.filter(e =\> !e.dead);

// Step C: Draw

this.entities.sort((a,b) =\> (a.z\|\|0) - (b.z\|\|0));

this.entities.forEach(e =\> e.draw(this.ctx));

// \-\-- 4. PREVIEW \-\--

if(this.mode) {

let gx = this.mouse.gx, gy = this.mouse.gy;

this.ctx.fillStyle = \'rgba(255,255,255,0.1)\';

this.ctx.fillRect(gx-18, gy-18, 36, 36);

this.ctx.strokeStyle = \'#fff\';

this.ctx.strokeRect(gx-18, gy-18, 36, 36);

this.ctx.beginPath(); this.ctx.arc(gx, gy, 60 +
(Game.tempStats.synergyBoost\|\|0)\*20, 0, Math.PI\*2);

this.ctx.strokeStyle = \'rgba(57, 255, 20, 0.5)\';

this.ctx.setLineDash(\[2,2\]); this.ctx.stroke();
this.ctx.setLineDash(\[\]);

}

UI.update();

},

damageCore(amount) {

if(this.tempStats.shield \> 0) {

this.tempStats.shield\--;

UI.toast(\"护盾抵消伤害!\", CONST.COLORS.blue);

Game.entities.push(new Shockwave(CONST.W/2, CONST.H/2,
CONST.COLORS.blue, 200));

return;

}

this.hp -= amount;

Juice.shake(20);

Juice.flash(CONST.COLORS.red);

UI.toast(\"警告：核心受损!\", CONST.COLORS.red);

if(this.hp \<= 0) this.gameOver();

},

gameOver() {

this.active = false;

let bonus = Math.floor(this.res.gold/10 + this.res.ore/5);

this.res.entropy += bonus;

this.perma.totalEntropy += this.res.entropy;

SaveSystem.save();

UI.openGameOver();

},

restart() { this.startRun(); }

};

// \-\-- Systems \-\--

const WaveManager = {

timer: 0, lvl: 1, nextWaveTime: 1200, isDrafting: false,

reset() { this.timer=0; this.lvl=1; this.nextWaveTime=1200;
this.isDrafting=false; },

update() {

if(Game.fever \> 0) return; // Time stops in fever

this.timer++;

// Spawn Logic: Segemented Linear

// Harder cap at start, but scales faster

let spawnRate = Math.max(10, 80 - Math.floor(this.lvl \* 3.5));

if(this.timer % spawnRate === 0) {

// Mob density increases linearly

let count = 1 + Math.floor(this.lvl / 5);

for(let i=0; i\<count; i++) {

let type = \'BASIC\';

let rand = Math.random();

if(this.lvl \> 2 && rand \< 0.3) type = \'DICE\';

else if(this.lvl \> 4 && rand \> 0.8) type = \'CHIP\';

else if(this.lvl \> 6 && rand \> 0.95) type = \'MAHJONG\';

Game.entities.push(new Enemy(this.lvl, type));

}

}

let timeLeft = this.nextWaveTime - this.timer;

document.getElementById(\'wave-timer\').innerText = \`NEXT WAVE:
\${Math.ceil(timeLeft/60)}s\`;

if(this.timer \>= this.nextWaveTime) {

this.triggerDraft();

}

},

triggerDraft() {

Game.waveState = \'draft\';

UI.openDraft();

},

nextWave() {

this.lvl++;

this.timer = 0;

this.nextWaveTime += 300; // Waves get longer

Game.waveState = \'active\';

UI.closeDraft();

UI.toast(\`WAVE \${this.lvl} 开始\`, CONST.COLORS.red);

Game.entities.push(new Shockwave(CONST.W/2, CONST.H/2, CONST.COLORS.red,
200));

// Reset shield if \"The House\" perk

if(Game.tempStats.housePerk) Game.tempStats.shield = 1;

if(this.lvl % 5 === 0) {

setTimeout(() =\> {

UI.toast(\"⚠️ 鲸鱼级敌人接近 ⚠️\", CONST.COLORS.gold);

Game.entities.push(new Enemy(this.lvl, \'CHIP\', true));

Juice.shake(30);

}, 2000);

}

}

};

const DraftSystem = {

// REFACTORED: Multiplicative Scaling (Exponential Growth)

options: \[

{ name: \"强力发牌\", desc: \"伤害 x 1.15\", rarity: \"common\", icon:
\"⚔️\", fn: () =\> Game.tempStats.dmg \*= 1.15 },

{ name: \"快速洗牌\", desc: \"攻速 x 1.12\", rarity: \"common\", icon:
\"⏩\", fn: () =\> Game.tempStats.spd \*= 1.12 },

{ name: \"灌铅骰子\", desc: \"骰子塔点数+1\", rarity: \"rare\", icon:
\"🎲\", fn: () =\> Game.tempStats.luck += 0.5 },

{ name: \"高倍杠杆\", desc: \"暴击伤害 x 1.5\", rarity: \"rare\", icon:
\"🔥\", fn: () =\> Game.tempStats.critDmg \*= 1.5 },

{ name: \"幸运 7\", desc: \"暴击率 +5%\", rarity: \"common\", icon:
\"🍀\", fn: () =\> Game.tempStats.critRate += 0.05 },

{ name: \"磁力场\", desc: \"拾取范围 x 1.25\", rarity: \"common\", icon:
\"🧲\", fn: () =\> Game.perma.magnet = Math.floor(Game.perma.magnet \*
1.25) },

{ name: \"纳米装甲\", desc: \"最大生命 +20\", rarity: \"common\", icon:
\"🛡️\", fn: () =\> { Game.maxHp += 20; Game.hp += 20; } },

{ name: \"紧急修复\", desc: \"恢复 30% 生命\", rarity: \"common\", icon:
\"🔧\", fn: () =\> Game.hp = Math.min(Game.hp+30, Game.maxHp) },

{ name: \"跳弹\", desc: \"子弹弹射 +1\", rarity: \"rare\", icon: \"⤴️\",
fn: () =\> Game.tempStats.ricochet++ },

{ name: \"处决者\", desc: \"秒杀 \<20% 血量\", rarity: \"legendary\",
icon: \"☠️\", fn: () =\> Game.tempStats.execute = 0.2 },

{ name: \"多重施法\", desc: \"多重攻击几率 +15%\", rarity: \"rare\",
icon: \"👯\", fn: () =\> Game.tempStats.multicast += 0.15 },

{ name: \"内幕交易\", desc: \"CRASH 崩溃点乘数 x 1.2\", rarity:
\"common\", icon: \"📈\", fn: () =\> Game.tempStats.crashMult \*= 1.2 },

{ name: \"甚至更贪婪\", desc: \"金币获取 x 1.2\", rarity: \"rare\",
icon: \"💰\", fn: () =\> Game.tempStats.goldMult \*= 1.2 },

{ name: \"冰冻协议\", desc: \"减速效果 +10%\", rarity: \"rare\", icon:
\"❄️\", fn: () =\> Game.tempStats.slow += 0.1 },

{ name: \"狙击镜\", desc: \"射程 x 1.2\", rarity: \"common\", icon:
\"🔭\", fn: () =\> Game.tempStats.range \*= 1.2 },

{ name: \"爆炸黑桃\", desc: \"黑色卡牌获得AOE\", rarity: \"legendary\",
icon: \"💣\", fn: () =\> Game.tempStats.explosiveSpades = true },

{ name: \"赌场老板\", desc: \"每波开始获得 1 层护盾\", rarity:
\"legendary\", icon: \"👔\", fn: () =\> { Game.tempStats.housePerk =
true; Game.tempStats.shield = 1; } },

{ name: \"全员加注\", desc: \"半血，伤害 x 2\", rarity: \"legendary\",
icon: \"🩸\", fn: () =\> { Game.hp = Math.max(1, Game.hp/2);
Game.tempStats.dmg \*= 2; } },

{ name: \"回收利用\", desc: \"建造花费减少\", rarity: \"common\", icon:
\"♻️\", fn: () =\> Game.tempStats.discount = true },

{ name: \"量子纠缠\", desc: \"协同范围大幅增加\", rarity: \"rare\",
icon: \"📡\", fn: () =\> { Game.tempStats.synergyBoost += 2;
checkSynergies(); } },

\],

generate() {

let picks = \[\];

let pool = \[\...this.options\];

for(let i=0; i\<3; i++) {

let idx = Math.floor(Math.random()\*pool.length);

picks.push(pool\[idx\]);

pool.splice(idx, 1);

}

return picks;

}

};

const HandManager = {

cards: \[\],

init() { this.cards=\[\]; this.render(); },

add(card) {

if(this.cards.length \< 5) {

this.cards.push(card);

this.render();

this.check();

// Juice

const slot = document.getElementById(\'c\'+(this.cards.length-1));

slot.style.transform = \"scale(1.5)\";

setTimeout(()=\>slot.style.transform=\"scale(1)\", 200);

} else {

Game.res.gold += 1 \* (Game.tempStats.goldMult\|\|1); // Burn card for
credit

UI.floatText(CONST.W/2, 120, \"+1 CR\", CONST.COLORS.gold);

}

},

discard(idx) {

if(this.cards\[idx\]) {

this.cards.splice(idx, 1);

this.render();

}

},

render() {

const bar = document.getElementById(\'fever-bar\');

bar.style.width = (this.cards.length \* 20) + \'%\';

for(let i=0; i\<5; i++) {

const el = document.getElementById(\'c\'+i);

el.innerHTML = \'\'; el.className = \'card-slot interactive\';

if(this.cards\[i\]) {

const c = this.cards\[i\];

el.classList.add(\'filled\');

const color = (c.suit===\'♥\'\|\|c.suit===\'♦\') ? CONST.COLORS.red :
\'#222\';

el.innerHTML = \`\<span
style=\"color:\${color}\"\>\${c.suit}\</span\>\<span
style=\"font-size:14px\"\>\${c.val}\</span\>\`;

}

}

},

check() {

if(this.cards.length \< 5) return;

const suits = {}, vals = {};

this.cards.forEach(c =\> { suits\[c.suit\] = (suits\[c.suit\]\|\|0)+1;
vals\[c.val\] = (vals\[c.val\]\|\|0)+1; });

let isFlush = Object.values(suits).some(c =\> c\>=5);

let isTrips = Object.values(vals).some(c =\> c\>=3);

if(isFlush) {

UI.toast(\"🔥 同花顺! FEVER MODE! 🔥\", CONST.COLORS.gold);

Game.fever = 900 + (Game.tempStats.feverPitch ? 120 : 0);

Game.entities.push(new Shockwave(CONST.W/2, CONST.H/2,
CONST.COLORS.gold, 500));

this.cards = \[\]; this.render();

Sound.play(\'fever\');

} else if (isTrips) {

UI.toast(\"💣 三条! 全屏轰炸! 💣\", CONST.COLORS.red);

Game.entities.forEach(e =\> { if(e.isEnemy) { e.hit(999);
Game.entities.push(new Explosion(e.x, e.y, 40, CONST.COLORS.red)); } });

Juice.shake(30); Juice.flash(\'#fff\');

this.cards = \[\]; this.render();

}

}

};

const CrashGame = {

active: false, m: 1.0, crashPoint: 0, bet: 0, crashed: false, startTime:
0,

action() {

if(!this.active) {

if(Game.res.gold \< 100) return UI.toast(\"信用点不足 (需100)\",
CONST.COLORS.red);

Game.res.gold -= 100;

this.active = true; this.crashed = false; this.m = 1.0;

this.bet = 100; this.startTime = Date.now();

// Algorithm: Provably Fair simulation (1% instant crash)

this.crashPoint = Math.max(1.0, (0.99 / (1-Math.random())));

this.crashPoint \*= (Game.tempStats.crashMult \|\| 1);

if(this.crashPoint \> 100) this.crashPoint = 100;

document.getElementById(\'crash-btn\').innerText = \"套现 (CASHOUT)\";

document.getElementById(\'crash-btn\').style.background =
CONST.COLORS.gold;

document.getElementById(\'crash-val\').style.color = \'white\';

} else {

let win = Math.floor(this.bet \* this.m);

Game.res.entropy += win;

UI.toast(\`套现成功! +\${win} 熵\`, CONST.COLORS.pink);

Juice.pop(CONST.W/2, CONST.H/2, 20, CONST.COLORS.pink);

this.reset();

}

},

update() {

if(!this.active \|\| this.crashed) return;

let t = (Date.now() - this.startTime) / 1000;

this.m = 1 + t\*t\*0.4; // Exponential growth

let cvs = document.getElementById(\'crash-canvas\');

if(cvs.offsetParent !== null) {

let ctx = cvs.getContext(\'2d\');

ctx.clearRect(0,0,440,180);

// Draw Graph line

let h = Math.min(170, (this.m-1)\*50);

ctx.beginPath(); ctx.moveTo(0, 180);

ctx.quadraticCurveTo(220, 180, 440, 180-h);

ctx.strokeStyle = CONST.COLORS.green; ctx.lineWidth=4; ctx.stroke();

// Draw Rocket

ctx.fillStyle = \'#fff\'; ctx.beginPath(); ctx.arc(440, 180-h, 5, 0,
Math.PI\*2); ctx.fill();

document.getElementById(\'crash-val\').innerText = this.m.toFixed(2) +
\"x\";

}

if(this.m \>= this.crashPoint) {

this.crashed = true;

document.getElementById(\'crash-val\').innerText = \"CRASHED @ \" +
this.crashPoint.toFixed(2) + \"x\";

document.getElementById(\'crash-val\').style.color = CONST.COLORS.red;

Juice.shake(10);

setTimeout(() =\> this.reset(), 2000);

}

},

reset() {

this.active = false;

let btn = document.getElementById(\'crash-btn\');

if(btn) { btn.innerText = \"投入 100 CR\"; btn.style.background =
CONST.COLORS.green; }

}

};

const MetaShop = {

items: \[

{ id:\'ore\', name:\'初始资本 (Start Cap)\', desc:\'开局获得更多矿石\',
cost:100, fn:()=\>Game.perma.startOre+=50 },

{ id:\'mag\', name:\'磁力增强 (Magnet)\', desc:\'资源吸附范围扩大\',
cost:150, fn:()=\>Game.perma.magnet+=50 },

{ id:\'luck\', name:\'幸运因子 (Luck)\', desc:\'高点数/红牌概率提升\',
cost:300, fn:()=\>Game.perma.luck+=0.1 },

{ id:\'dmg\', name:\'贫铀弹药 (DMG)\', desc:\'所有塔伤害提升20%\',
cost:500, fn:()=\>Game.perma.dmgMult\*=1.2 }

\],

render() {

let grid = document.getElementById(\'meta-shop-grid\');

grid.innerHTML = \'\';

this.items.forEach(item =\> {

let el = document.createElement(\'div\');

el.className = \'shop-item\';

el.innerHTML = \`\<div\>\<div
class=\"shop-name\"\>\${item.name}\</div\>\<div
class=\"shop-desc\"\>\${item.desc}\</div\>\</div\>\<div
class=\"shop-cost\"\>\${item.cost} 熵\</div\>\`;

el.onclick = () =\> {

if(Game.perma.totalEntropy \>= item.cost) {

Game.perma.totalEntropy -= item.cost;

item.fn();

item.cost = Math.floor(item.cost \* 1.5);

SaveSystem.save();

this.render();

document.getElementById(\'total-entropy\').innerText =
Game.perma.totalEntropy;

} else {

el.style.borderColor = \'red\';
setTimeout(()=\>el.style.borderColor=\'#333\', 200);

}

};

grid.appendChild(el);

});

document.getElementById(\'total-entropy\').innerText =
Game.perma.totalEntropy;

}

};

// \-\-- Entity Classes \-\--

class Entity {

constructor(x, y) {

this.x = x; this.y = y; this.dead = false; this.z = 10;

this.interactive = false; this.radius = 20;

}

update() {}

draw(ctx) {}

}

class Marble extends Entity {

constructor(x, y, val) {

super(x, y); this.val = val; this.z = 30;

let angle = Math.random() \* Math.PI \* 2;

let speed = 5 + Math.random() \* 8;

this.vx = Math.cos(angle) \* speed;

this.vy = Math.sin(angle) \* speed;

this.radius = 4;

this.life = 1200;

}

update() {

this.vy += 0.2; // Gravity

this.vx \*= 0.95; this.vy \*= 0.95; // Air friction

this.x += this.vx; this.y += this.vy;

if(this.x \< 0 \|\| this.x \> CONST.W) { this.vx \*= -0.8; this.x =
Math.max(0, Math.min(CONST.W, this.x)); }

if(this.y \< 0 \|\| this.y \> CONST.H) { this.vy \*= -0.8; this.y =
Math.max(0, Math.min(CONST.H, this.y)); }

// Magnet

let dx = Game.mouse.x - this.x, dy = Game.mouse.y - this.y;

let dist = Math.hypot(dx, dy);

let range = Game.perma.magnet \* (Game.tempStats.range \|\| 1.0) \*
(Game.fever \> 0 ? 2 : 1);

if(dist \< range) {

let force = (range - dist) / range;

this.vx += (dx/dist) \* force \* 3;

this.vy += (dy/dist) \* force \* 3;

}

if(dist \< 20) {

this.dead = true;

Game.res.ore += this.val;

UI.floatText(this.x, this.y, \`+\${this.val}\`, CONST.COLORS.blue);

}

this.life\--; if(this.life\<=0) this.dead=true;

}

draw(ctx) {

ctx.fillStyle = \'#fff\';

ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI\*2);
ctx.fill();

ctx.shadowBlur=8; ctx.shadowColor=CONST.COLORS.blue; ctx.stroke();
ctx.shadowBlur=0;

}

}

class Particle extends Entity {

constructor(x, y, c) {

super(x, y); this.c = c; this.z = 5;

this.vx = (Math.random()-0.5)\*3; this.vy = (Math.random()-0.5)\*3;

this.life = 60 + Math.random()\*60; this.size = Math.random()\*2+1;

}

update() { this.x += this.vx; this.y += this.vy; this.life\--;
if(this.life\<=0) this.dead=true; }

draw(ctx) { ctx.fillStyle = this.c; ctx.globalAlpha = this.life/100;
ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI\*2);
ctx.fill(); ctx.globalAlpha = 1; }

}

class Shockwave extends Entity {

constructor(x, y, c, maxR=100) { super(x, y); this.c = c; this.r = 1;
this.maxR = maxR; this.z = 2; }

update() { this.r += 5; if(this.r \> this.maxR) this.dead = true; }

draw(ctx) {

ctx.strokeStyle = this.c; ctx.lineWidth = 4 \* (1 - this.r/this.maxR);

ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI\*2);
ctx.stroke();

}

}

class Enemy extends Entity {

constructor(lvl, type, isElite) {

super(0, 0);

let edge = Math.floor(Math.random()\*4);

if(edge===0) { this.x=Math.random()\*CONST.W; this.y=-30; }

else if(edge===1) { this.x=CONST.W+30; this.y=Math.random()\*CONST.H; }

else if(edge===2) { this.x=Math.random()\*CONST.W; this.y=CONST.H+30; }

else { this.x=-30; this.y=Math.random()\*CONST.H; }

this.type = type \|\| \'BASIC\';

this.isElite = isElite;

this.isEnemy = true;

let baseHp = 30;

let speedMult = 1;

if(this.type === \'CHIP\') { baseHp = 80; speedMult = 0.5; }

if(this.type === \'DICE\') { baseHp = 20; speedMult = 1.5; }

if(this.type === \'MAHJONG\') { baseHp = 50; speedMult = 0.8; }

if(this.isElite) { baseHp \*= 5; speedMult \*= 0.8; }

// Math Model: Exponential HP Growth

// HP = Base \* (1.15 \^ (Level-1)) + Linear Growth

let scaling = Math.pow(1.15, (lvl - 1));

this.hp = (baseHp \* scaling) + (lvl \* 5);

this.maxHp = this.hp;

this.speed = (0.5 + Math.random()\*0.4) \* speedMult;

if(this.type === \'DICE\') {

this.val = Math.ceil(Math.random()\*6);

this.speed = this.val \* 0.3;

}

if(this.type === \'MAHJONG\') {

const tiles = \[\'中\', \'發\', \'白\'\];

this.label = tiles\[Math.floor(Math.random()\*3)\];

}

this.angle = 0;

}

update() {

let dx = CONST.W/2 - this.x, dy = CONST.H/2 - this.y;

let dist = Math.hypot(dx, dy);

let slowdown = 1;

if(Game.tempStats.slow) slowdown -= Game.tempStats.slow;

let s = this.speed \* (Game.fever \> 0 ? 0.2 : 1) \* slowdown;

if(this.type === \'DICE\' && Math.random() \< 0.02) {

this.val = Math.ceil(Math.random()\*6);

this.speed = this.val \* 0.3;

}

this.x += (dx/dist)\*s; this.y += (dy/dist)\*s;

if(this.type === \'CHIP\') this.angle = 0;

else this.angle += 0.05;

if(dist \< 45) { Game.damageCore(this.isElite ? 20 : 5); this.dead =
true; }

}

hit(dmg) {

// Execute Logic

if(!this.isElite && Game.tempStats.execute && (this.hp/this.maxHp \<
Game.tempStats.execute)) {

dmg = 9999;

UI.floatText(this.x, this.y, \"斩杀!\", CONST.COLORS.red);

}

this.hp -= dmg;

Game.entities.push(new CanvasFloatText(this.x, this.y, Math.round(dmg),
\'#fff\', 24));

if(this.hp \<= 0) {

this.dead = true;

this.explode();

}

}

explode() {

let count = this.isElite ? 30 : 1;

if(this.type === \'CHIP\') count += 5;

if(Game.fever \> 0) count \*= 2;

Juice.pop(this.x, this.y, 10,
this.isElite?CONST.COLORS.gold:CONST.COLORS.red);

Game.entities.push(new Shockwave(this.x, this.y, \'#fff\', 50));

// Drops scale slightly with level too, but linear

let dropVal = 1 + Math.floor(Game.perma.luck \* 0.5);

for(let i=0; i\<count; i++) Game.entities.push(new Marble(this.x,
this.y, dropVal));

if(this.type === \'DICE\' && this.val === 6) {

Game.entities.push(new Explosion(this.x, this.y, 100,
CONST.COLORS.red));

}

if(this.isElite) UI.toast(\"精英击杀 (ELITE DOWN)\", CONST.COLORS.gold);

}

draw(ctx) {

ctx.save(); ctx.translate(this.x, this.y);

let size = this.isElite ? 25 : 15;

if(this.type === \'BASIC\') {

ctx.rotate(this.angle);

ctx.shadowBlur = 10; ctx.shadowColor = \'red\';

ctx.fillStyle = \'#500\';

ctx.beginPath(); ctx.arc(0,0, size, 0, Math.PI\*2); ctx.fill();

ctx.strokeStyle = \'red\'; ctx.lineWidth = 2;

ctx.moveTo(size,0); ctx.lineTo(-size/2, size/2); ctx.lineTo(-size/2,
-size/2); ctx.closePath();

ctx.stroke();

}

else if (this.type === \'CHIP\') {

ctx.shadowBlur = 5; ctx.shadowColor = CONST.COLORS.blue;

for(let i=0; i\<3; i++) {

ctx.fillStyle = (i%2===0) ? \'#22a\' : \'#fff\';

ctx.beginPath(); ctx.ellipse(0, -i\*4, size, size/2, 0, 0, Math.PI\*2);
ctx.fill();

ctx.strokeStyle = \'#000\'; ctx.stroke();

}

}

else if (this.type === \'DICE\') {

ctx.rotate(this.angle);

ctx.fillStyle = \'#fff\';

ctx.fillRect(-size, -size, size\*2, size\*2);

ctx.fillStyle = \'#000\';

ctx.font = \'bold 16px monospace\'; ctx.textAlign = \'center\';
ctx.textBaseline=\'middle\';

ctx.fillText(this.val, 0, 0);

}

else if (this.type === \'MAHJONG\') {

ctx.fillStyle = \'#eee\';

ctx.fillRect(-size\*0.8, -size\*1.2, size\*1.6, size\*2.4);

ctx.strokeStyle = \'#999\'; ctx.strokeRect(-size\*0.8, -size\*1.2,
size\*1.6, size\*2.4);

ctx.fillStyle = (this.label === \'中\') ? \'#f00\' : \'#0a0\';

ctx.font = \'bold 18px serif\'; ctx.textAlign = \'center\';
ctx.textBaseline=\'middle\';

ctx.fillText(this.label, 0, 0);

}

ctx.restore(); ctx.shadowBlur = 0;

if(this.hp \< this.maxHp) {

let w = 30;

ctx.fillStyle = \'red\'; ctx.fillRect(this.x-w/2, this.y-size-15, w, 4);

ctx.fillStyle = \'#0f0\'; ctx.fillRect(this.x-w/2, this.y-size-15,
w\*(this.hp/this.maxHp), 4);

}

}

}

class Building extends Entity {

constructor(x, y) { super(x, y); this.isBuilding = true; this.z = 20;
this.recoil = 0; this.synergy = 0; }

update() { if(this.recoil\>0) this.recoil\*=0.8; }

drawBase(ctx, color) {

let s = 1 + this.recoil;

ctx.save(); ctx.translate(this.x, this.y); ctx.scale(s, s);

// Synergy Glow

if(this.synergy \> 0) {

ctx.shadowBlur = 20; ctx.shadowColor = CONST.COLORS.green;

ctx.strokeStyle = CONST.COLORS.green; ctx.lineWidth = 2;

ctx.strokeRect(-22, -22, 44, 44);

}

ctx.fillStyle = \'#111\'; ctx.fillRect(-18, -18, 36, 36);

ctx.strokeStyle = color; ctx.lineWidth = 2;

ctx.shadowBlur = 10; ctx.shadowColor = color;

ctx.strokeRect(-18, -18, 36, 36);

ctx.shadowBlur = 0; ctx.restore();

}

}

class DealerTower extends Building {

constructor(x, y) { super(x, y); this.cd=0; this.maxCd=45;
this.card=this.drawCard(); this.interactive = true; this.radius=25;}

drawCard() {

let luck = Game.perma.luck + (Game.tempStats.luck \|\| 0);

let isRed = Math.random() \< (0.5 + luck\*0.1);

let val = Math.floor(Math.random()\*13)+1;

if(Math.random() \< luck\*0.1) val = Math.max(val, 10);

return { suit:
\[\'♠\',\'♥\',\'♣\',\'♦\'\]\[Math.floor(Math.random()\*4)\], val: val,
isRed: isRed };

}

update() {

super.update();

let speedMod = (Game.tempStats.adrenaline && Game.hp \< 50) ? 2 : 1;

speedMod \*= (Game.tempStats.spd\|\|1.0); // Multiplicative Speed

// Synergy now gives multiplicative speed

if(this.synergy \> 0) speedMod \*= 1.2;

if(this.cd \> 0) this.cd -= (Game.fever\>0 ? 3 : 1) \* speedMod;

else {

let range = 350 \* (Game.tempStats.range\|\|1.0);

let t = getNearestEnemy(this.x, this.y, range);

if(t) {

this.fire(t);

UI.floatText(this.x, this.y-30, \"♦ 发牌\", CONST.COLORS.blue, 10);

// Multicast

if(Game.tempStats.multicast && Math.random() \<
Game.tempStats.multicast) {

setTimeout(() =\> this.fire(t), 100);

}

this.card = this.drawCard(); this.cd = this.maxCd; this.recoil = 0.25;

}

}

}

fire(t) {

Game.entities.push(new CardProjectile(this.x, this.y, t, this.card,
(Game.tempStats.ricochet\|\|0)));

}

onClick() {

if(Game.res.ore \>= 5) {

Game.res.ore-=5; this.card=this.drawCard(); this.cd=0;

UI.floatText(this.x, this.y-30, \"换牌!\", CONST.COLORS.blue);

}

}

draw(ctx) {

this.drawBase(ctx, CONST.COLORS.blue);

let s = 1+this.recoil;

ctx.save(); ctx.translate(this.x, this.y); ctx.scale(s,s);

ctx.fillStyle = \'#eee\'; ctx.fillRect(-10,-14,20,28);

ctx.fillStyle = (this.card.isRed)?\'red\':\'black\';

ctx.font=\'16px Arial\'; ctx.textAlign=\'center\';
ctx.fillText(this.card.suit, 0, 6);

ctx.restore();

}

}

class CardProjectile extends Entity {

constructor(x, y, t, c, bounces=0) {

super(x, y); this.card=c; this.target=t;

this.speed = 12;

this.angle = Math.atan2(t.y-y, t.x-x);

this.life = 150;

this.bounces = bounces;

this.z = 200;

this.trail = \[\];

this.age = 0;

}

update() {

this.age++;

if(this.target && !this.target.dead) {

let targetAngle = Math.atan2(this.target.y-this.y,
this.target.x-this.x);

let diff = targetAngle - this.angle;

while (diff \<= -Math.PI) diff += Math.PI\*2;

while (diff \> Math.PI) diff -= Math.PI\*2;

this.angle += diff \* 0.15;

}

let vx = Math.cos(this.angle) \* this.speed;

let vy = Math.sin(this.angle) \* this.speed;

let hit = null;

if (this.target && !this.target.dead) {

let dist = Math.hypot(this.target.x - this.x, this.target.y - this.y);

if (dist \< 40 \|\| dist \< this.speed + 15) hit = this.target;

}

if (!hit) hit = Game.entities.find(e =\> e.isEnemy && !e.dead &&
Math.hypot(e.x-this.x, e.y-this.y) \< 45);

if(hit) { this.onHit(hit); return; }

this.x += vx; this.y += vy;

this.trail.push({x:this.x, y:this.y});

if(this.trail.length \> 8) this.trail.shift();

this.life\--; if(this.life\<=0) this.dead=true;

}

onHit(hit) {

// DAMAGE FORMULA: (Base) \* Multiplier

let mult = (Game.perma.dmgMult \|\| 1.0) \* (Game.tempStats.dmg \|\|
1.0);

let baseDmg = (this.card.val + 2) \* 8; // Nerfed base damage

let dmg = baseDmg \* mult;

Juice.pop(this.x, this.y, 8,
this.card.isRed?CONST.COLORS.red:CONST.COLORS.blue);

if(this.card.isRed \|\| Game.tempStats.explosiveSpades) {

Game.entities.forEach(e =\> { if(e.isEnemy && !e.dead &&
Math.hypot(e.x-this.x, e.y-this.y)\<80) e.hit(dmg); });

Game.entities.push(new Shockwave(this.x, this.y,
this.card.isRed?CONST.COLORS.red:\'#88f\', 60));

} else {

hit.hit(dmg \* 1.5);

Game.entities.push(new Shockwave(this.x, this.y, \'#fff\', 30));

}

if(Math.random() \< 0.3 \|\| Game.fever \> 0)
HandManager.add(this.card);

if(this.bounces \> 0) {

this.bounces\--;

let newT = getNearestEnemy(this.x, this.y, 300);

if(newT && newT !== hit) {

this.target = newT;

this.angle = Math.atan2(newT.y-this.y, newT.x-this.x);

this.life = 60;

return;

}

}

this.dead = true;

}

draw(ctx) {

ctx.beginPath();

ctx.moveTo(this.trail\[0\]?.x\|\|this.x, this.trail\[0\]?.y\|\|this.y);

for(let p of this.trail) ctx.lineTo(p.x, p.y);

if(this.card.isRed) {

ctx.strokeStyle = \'rgba(255, 50, 0, 0.8)\'; ctx.lineWidth = 8;
ctx.lineCap = \'round\';

ctx.shadowBlur = 15; ctx.shadowColor = \'red\'; ctx.stroke();

} else {

ctx.strokeStyle = \'rgba(100, 255, 255, 0.6)\'; ctx.lineWidth = 6;
ctx.lineCap = \'square\';

ctx.shadowBlur = 10; ctx.shadowColor = \'cyan\'; ctx.stroke();

}

ctx.shadowBlur = 0;

ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.angle +
Math.PI/2);

ctx.scale(2.0, 2.0);

ctx.shadowBlur = 10; ctx.shadowColor = this.card.isRed ? \'red\' :
\'cyan\';

ctx.fillStyle=\'#fff\'; ctx.fillRect(-6,-9,12,18);

ctx.fillStyle=this.card.isRed?\'red\':\'black\';

ctx.font=\'10px Arial\'; ctx.textAlign=\'center\';
ctx.textBaseline=\'middle\';

ctx.fillText(this.card.suit, 0, 0);

ctx.restore(); ctx.shadowBlur = 0;

}

}

class DiceTower extends Building {

constructor(x, y) { super(x, y); this.cd=0; this.maxCd=55; this.d1=1;
this.d2=1; this.shake=0; }

update() {

super.update();

if(this.shake\>0) { this.shake\--; return; }

let luckMod = (Game.tempStats.luck \|\| 0);

let speedMod = (Game.tempStats.spd\|\|1.0);

if(this.synergy\>0) speedMod \*= 1.2;

if(this.cd\>0) this.cd -= (Game.fever\>0 ? 2 : 1) \* speedMod;

else {

let t = getNearestEnemy(this.x, this.y, 300 \*
(Game.tempStats.range\|\|1.0));

if(t) {

this.d1=Math.min(6, Math.ceil(Math.random()\*6 + luckMod));

this.d2=Math.min(6, Math.ceil(Math.random()\*6 + luckMod));

this.cd=this.maxCd; this.shake=10; this.recoil=0.3;

Game.entities.push(new DiceProjectile(this.x, this.y, t, this.d1,
this.d2, this.synergy));

}

}

}

draw(ctx) {

this.drawBase(ctx, \'#fff\');

let off = (this.shake\>0)?Math.random()\*4-2 : 0;

let s = 1+this.recoil;

ctx.save(); ctx.translate(this.x, this.y); ctx.scale(s,s);

ctx.fillStyle=\'#eee\'; ctx.fillRect(-14+off,-8,12,12);
ctx.fillRect(2+off,-8,12,12);

ctx.fillStyle=\'#000\'; ctx.font=\'10px monospace\';
ctx.textAlign=\'center\';

ctx.fillText(this.d1, -8+off, 2); ctx.fillText(this.d2, 8+off, 2);

ctx.restore();

}

}

class DiceProjectile extends Entity {

constructor(x, y, t, d1, d2, synergy) {

super(x, y); this.target=t; this.d1=d1; this.d2=d2;
this.synergy=synergy;

this.speed=14; this.z=100;

let angle = Math.atan2(t.y-y, t.x-x);

this.vx = Math.cos(angle)\*this.speed;

this.vy = Math.sin(angle)\*this.speed;

this.rot = Math.random()\*10; this.rotSpeed = 0.2 + Math.random()\*0.2;

this.life=60;

}

update() {

this.x+=this.vx; this.y+=this.vy;

this.rot+=this.rotSpeed;

let hit = Game.entities.find(e =\> e.isEnemy && !e.dead &&
Math.hypot(e.x-this.x, e.y-this.y) \< 30);

if(hit) {

let base = (this.d1+this.d2) \* 8;

// Synergy for Dice: Multiplicative damage

let synergyMult = (1 + this.synergy \* 0.3);

let dmg = base \* (Game.perma.dmgMult\|\|1) \*
(Game.tempStats.dmg\|\|1.0) \* synergyMult;

if(this.d1===1 && this.d2===1) {

Game.entities.forEach(e=\>{if(e.isEnemy) e.speed\*=0.1;});

UI.floatText(this.x, this.y, \"SNAKE EYES\", CONST.COLORS.red);

}

let isCrit = (this.d1===6 && this.d2===6) \|\| (Math.random() \<
(Game.tempStats.critRate\|\|0));

// Synergy Buff: Dice tower gives crit rate

if(this.synergy \> 0) isCrit = isCrit \|\| (Math.random() \< 0.2);

if(isCrit) {

dmg \*= (Game.tempStats.critDmg \|\| 1.5);

UI.floatText(this.x, this.y-20, \"CRIT!\", CONST.COLORS.gold);

Juice.shake(5);

Game.entities.push(new Explosion(this.x, this.y, 60,
CONST.COLORS.gold));

}

hit.hit(dmg);

this.dead = true;

Juice.pop(this.x, this.y, 5, \'#fff\');

}

this.life\--; if(this.life\<=0) this.dead=true;

}

draw(ctx) {

ctx.save(); ctx.translate(this.x, this.y); ctx.rotate(this.rot);

let sz = 12;

ctx.fillStyle = \'#fff\'; ctx.fillRect(-sz, -sz, sz\*2, sz\*2);

ctx.strokeStyle = \'#333\'; ctx.lineWidth=2; ctx.strokeRect(-sz, -sz,
sz\*2, sz\*2);

ctx.fillStyle = \'#000\'; ctx.beginPath();

let val = (Math.floor(this.rot\*2)%2 === 0) ? this.d1 : this.d2;

if(val===1) ctx.arc(0,0,3,0,Math.PI\*2);

else ctx.font=\'bold 14px Arial\'; ctx.textAlign=\'center\';
ctx.textBaseline=\'middle\'; ctx.fillText(val, 0, 1);

ctx.fill();

ctx.restore();

}

}

class RouletteTower extends Building {

constructor(x, y) { super(x, y); this.ang=0; this.cd=0; this.maxCd=120;
}

update() {

super.update(); this.ang+=0.05 + (this.synergy\*0.02);

if(this.cd\>0) this.cd -= (Game.tempStats.spd\|\|1.0);

else {

let range = (400 + (this.synergy\*50)) \* (Game.tempStats.range\|\|1.0);

let t = getNearestEnemy(this.x, this.y, range);

if(t) {

let r = Math.random(); let type = \'BLACK\';

if(r \< 0.48) type = \'RED\'; else if (r \> 0.96) type = \'GREEN\';

this.cd=this.maxCd; this.recoil=0.4;

Game.entities.push(new MortarShell(this.x, this.y, t.x, t.y, type));

}

}

}

draw(ctx) {

this.drawBase(ctx, CONST.COLORS.green);

let s = 1+this.recoil;

ctx.save(); ctx.translate(this.x, this.y); ctx.scale(s,s);
ctx.rotate(this.ang);

ctx.beginPath(); ctx.arc(0,0,14,0,Math.PI\*2); ctx.fillStyle=\'#222\';
ctx.fill();

ctx.strokeStyle=CONST.COLORS.gold; ctx.lineWidth=2; ctx.stroke();

ctx.fillStyle=\'#fff\'; ctx.beginPath(); ctx.arc(10,0,3,0,Math.PI\*2);
ctx.fill();

ctx.restore();

}

}

class MortarShell extends Entity {

constructor(x,y,tx,ty,type) {

super(x,y); this.tx=tx; this.ty=ty; this.type=type;

this.life=40; this.max=40; this.z=120;

}

update() {

this.life\--;

let t = 1 - (this.life/this.max);

this.x += (this.tx-this.x) \* 0.1;

this.y += (this.ty-this.y) \* 0.1;

let height = Math.sin(t \* Math.PI) \* 50;

this.scale = 1 + height/20;

if(this.life\<=0) { this.dead=true; this.explode(); }

}

explode() {

let col=\'#fff\', r=60, dmg=50 \* (Game.perma.dmgMult\|\|1) \*
(Game.tempStats.dmg\|\|1.0);

if(this.type===\'RED\') { col=CONST.COLORS.red; dmg\*=2;
Juice.pop(this.x, this.y, 15, col); }

else if(this.type===\'BLACK\') {

col=\'#88f\'; dmg\*=0.5;

Game.entities.forEach(e=\>{if(e.isEnemy && !e.dead &&
Math.hypot(e.x-this.x, e.y-this.y)\<r) e.speed\*=0.2; });

}

else if(this.type===\'GREEN\') {

col=CONST.COLORS.green; r=300; dmg=9999;

Juice.flash(CONST.COLORS.green); Juice.shake(50); UI.toast(\"JACKPOT!
0!\", CONST.COLORS.green);

}

// Roulette Synergy: Bigger AOE

// We can\'t access \`this.synergy\` here easily, but standard logic
applies

Game.entities.forEach(e=\>{if(e.isEnemy && !e.dead &&
Math.hypot(e.x-this.x, e.y-this.y)\<r) e.hit(dmg);});

Game.entities.push(new Explosion(this.x, this.y, r, col));

Game.entities.push(new Shockwave(this.x, this.y, col, r));

}

draw(ctx) {

ctx.strokeStyle =
(this.type===\'RED\')?\'rgba(255,0,0,0.5)\':\'rgba(255,255,255,0.3)\';

ctx.lineWidth = 2;

ctx.beginPath(); ctx.arc(this.tx, this.ty, 20 \* (1-this.life/this.max),
0, Math.PI\*2); ctx.stroke();

ctx.save(); ctx.translate(this.x, this.y); ctx.scale(this.scale,
this.scale);

ctx.fillStyle =
(this.type===\'RED\')?\'#f00\':(this.type===\'GREEN\')?\'#0f0\':\'#888\';

ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI\*2); ctx.fill();

ctx.strokeStyle = \'#fff\'; ctx.lineWidth=2; ctx.stroke();

ctx.restore();

}

}

class Explosion extends Entity {

constructor(x,y,r,c) { super(x,y); this.r=r; this.c=c; this.life=20;
this.z=110; }

update() { this.life\--; if(this.life\<=0) this.dead=true; }

draw(ctx) {

ctx.fillStyle=this.c; ctx.globalAlpha=this.life/20;

ctx.beginPath(); ctx.arc(this.x, this.y, this.r\*(1-this.life/20), 0,
Math.PI\*2); ctx.fill();

ctx.globalAlpha=1;

}

}

class SlotMachine extends Building {

constructor(x, y) {

super(x, y);

this.reels = \[0,0,0\];

this.spinning = \[false, false, false\];

this.timer = 0;

this.interactive = true;

this.radius = 25;

}

update() {

super.update();

this.timer += (Game.tempStats.spd\|\|1.0);

if(this.timer \> 120 && !this.spinning\[0\]) this.startSpin();

for(let i=0; i\<3; i++) {

if(this.spinning\[i\]) this.reels\[i\] = Math.floor(Math.random()\*4);

}

}

startSpin() {

this.spinning = \[true, true, true\];

setTimeout(() =\> { this.spinning\[0\] = false; }, 500);

setTimeout(() =\> { this.spinning\[1\] = false; }, 1000);

setTimeout(() =\> {

if(this.reels\[0\] === this.reels\[1\]) setTimeout(() =\> {
this.finishSpin(); }, 1000);

else this.finishSpin();

}, 1500);

}

finishSpin() {

this.spinning\[2\] = false;

let luck = Game.perma.luck + (Game.tempStats.luck\|\|0);

let roll = Math.random() + luck\*0.1;

let payout = 0;

if(roll \> 0.9) {

this.reels = \[2,2,2\];

payout = 50;

UI.floatText(this.x, this.y-30, \"JACKPOT!\", CONST.COLORS.gold);

Game.entities.push(new Shockwave(this.x, this.y, CONST.COLORS.gold));

} else if (roll \> 0.6) {

this.reels = \[0,0,0\];

payout = 10;

UI.floatText(this.x, this.y-30, \"+10\", CONST.COLORS.blue);

} else if (roll \> 0.4) {

this.reels = \[2,2,0\];

UI.floatText(this.x, this.y-20, \"So Close!\", \'#aaa\');

} else {

this.reels = \[Math.floor(Math.random()\*4),
Math.floor(Math.random()\*4), Math.floor(Math.random()\*4)\];

}

// Multiplicative Gold

payout \*= (Game.tempStats.goldMult\|\|1.0);

// Synergy: Passive income

if(this.synergy \> 0) payout += (this.synergy \* 5);

Game.res.gold += payout;

this.timer = 0;

}

onClick() {

if(this.timer \< 100) { this.timer += 20; UI.floatText(this.x,
this.y-10, \"\>\>\", \'#fff\'); }

}

draw(ctx) {

this.drawBase(ctx, CONST.COLORS.gold);

ctx.fillStyle=\'#000\'; ctx.font=\'12px monospace\';
ctx.textAlign=\'center\';

let icons=\[\'🍒\',\'🔔\',\'7️⃣\',\'➖\'\];

let txt = icons\[this.reels\[0\]\] + icons\[this.reels\[1\]\] +
icons\[this.reels\[2\]\];

ctx.fillText(txt, this.x, this.y+4);

}

}

// \-\-- Utils \-\--

const UI = {

update() {

document.getElementById(\'ui-hp\').innerText = Math.max(0,
Math.floor(Game.hp)) + \'/\' + Game.maxHp;

document.getElementById(\'hp-bar\').style.width = Math.max(0,
(Game.hp/Game.maxHp)\*100) + \'%\';

document.getElementById(\'ui-ore\').innerText =
Math.floor(Game.res.ore);

document.getElementById(\'ui-gold\').innerText =
Math.floor(Game.res.gold);

document.getElementById(\'ui-entropy\').innerText =
Math.floor(Game.res.entropy);

document.querySelectorAll(\'.build-card\').forEach(btn =\> {

let cost = parseInt(btn.getAttribute(\'data-cost\'));

if(Game.tempStats.discount) cost = Math.floor(cost \* 0.9);

// Show discounted price visually

btn.querySelector(\'.card-cost\').innerText = cost + \" ORE\";

if(Game.res.ore \< cost) btn.classList.add(\'disabled\');

else btn.classList.remove(\'disabled\');

});

},

toast(txt, color) {

const div = document.createElement(\'div\');

div.className = \'toast\'; div.style.borderLeftColor = color \|\|
\'white\'; div.innerText = txt;

document.getElementById(\'toast-container\').appendChild(div);

setTimeout(()=\>div.remove(), 2500);

},

floatText(x, y, txt, color) { Game.entities.push(new CanvasFloatText(x,
y, txt, color)); },

openCrash() {
document.getElementById(\'modal-crash\').style.display=\'block\'; },

closeCrash() {
document.getElementById(\'modal-crash\').style.display=\'none\'; },

openGameOver() {

document.getElementById(\'modal-gameover\').style.display=\'block\';

document.getElementById(\'run-entropy\').innerText = Game.res.entropy;

MetaShop.render();

},

closeGameOver() {
document.getElementById(\'modal-gameover\').style.display=\'none\'; },

openDraft() {

let el = document.getElementById(\'modal-draft\');

el.style.display = \'block\';

let container = document.getElementById(\'draft-container\');

container.innerHTML = \'\';

let cards = DraftSystem.generate();

cards.forEach(card =\> {

let div = document.createElement(\'div\');

div.className = \'draft-card\';

div.innerHTML = \`

\<div class=\"draft-rarity\"
style=\"color:\${getRarityColor(card.rarity)}\"\>\${card.rarity}\</div\>

\<div class=\"draft-icon\"\>\${card.icon}\</div\>

\<div class=\"draft-title\"\>\${card.name}\</div\>

\<div class=\"draft-desc\"\>\${card.desc}\</div\>

\`;

div.onclick = () =\> {

card.fn();

Sound.play(\'powerup\');

UI.toast(\`系统升级: \${card.name}\`, getRarityColor(card.rarity));

WaveManager.nextWave();

el.style.display = \'none\';

};

container.appendChild(div);

});

},

closeDraft() {
document.getElementById(\'modal-draft\').style.display=\'none\'; }

};

function getRarityColor(r) {

if(r===\'legendary\') return CONST.COLORS.gold;

if(r===\'rare\') return CONST.COLORS.pink;

return \'#fff\';

}

function checkSynergies() {

Game.entities.forEach(e =\> { if(e.isBuilding) e.synergy = 0; });

let range = 60 + (Game.tempStats.synergyBoost\|\|0)\*20;

for(let i=0; i\<Game.entities.length; i++) {

for(let j=i+1; j\<Game.entities.length; j++) {

let a = Game.entities\[i\], b = Game.entities\[j\];

if(a.isBuilding && b.isBuilding) {

if(Math.hypot(a.x-b.x, a.y-b.y) \< range) {

a.synergy++;

b.synergy++;

}

}

}

}

}

class CanvasFloatText extends Entity {

constructor(x, y, txt, color, size=24) {

super(x, y); this.txt=txt; this.c=color;

this.life=50; this.z=999; this.size=size; // z=999 ensures on top

}

update() {

this.y-=1.5;

this.x += (Math.random()-0.5) \* 1;

this.life\--; if(this.life\<=0) this.dead=true;

}

draw(ctx) {

ctx.save();

ctx.fillStyle=this.c;

ctx.font=\`900 \${this.size}px Arial\`;

ctx.shadowBlur=4; ctx.shadowColor=\'black\';

ctx.strokeStyle=\'black\'; ctx.lineWidth=3;

ctx.globalAlpha=this.life/50;

ctx.strokeText(this.txt, this.x, this.y);

ctx.fillText(this.txt, this.x, this.y);

ctx.restore();

}

}

const Sound = { play(id) {} };

const Juice = {

shake(amt) {

document.body.style.transform =
\`translate(\${(Math.random()-0.5)\*amt}px,
\${(Math.random()-0.5)\*amt}px)\`;

setTimeout(() =\> document.body.style.transform = \'none\', 50);

},

pop(x, y, n, color) { for(let i=0; i\<n; i++) Game.entities.push(new
Particle(x, y, color)); },

flash(color) {

const el = document.getElementById(\'nuke-flash\');

el.style.backgroundColor = color \|\| \'white\';

el.style.opacity = 0.5;

setTimeout(() =\> el.style.opacity = 0, 100);

}

};

function getNearestEnemy(x, y, range) {

let nearest = null, minDist = range;

for(let e of Game.entities) {

if(e.isEnemy && !e.dead) {

let d = Math.hypot(e.x-x, e.y-y);

if(d \< minDist) { minDist = d; nearest = e; }

}

}

return nearest;

}

window.onload = () =\> Game.init();

\</script\>

\</body\>

\</html\>
