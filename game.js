"use strict";

/* ============================================================
   JOM & TERRY – Katz-und-Maus PWA
   ============================================================ */

/* ---------- Skins ---------- */
const CAT_SKINS = {
  male: [
    {name:"Rufus",   body:"#E8843A", belly:"#FFE3C2", accent:"#7A3E14", eye:"#3D6BFF", accessory:"cap"},
    {name:"Schiefer",body:"#8C97A6", belly:"#E8ECEF", accent:"#4A5560", eye:"#4CAF50", accessory:"bandana"},
    {name:"Onyx",    body:"#3A3542", belly:"#6D6478", accent:"#1E1B24", eye:"#FFD54C", accessory:"tuft"}
  ],
  female: [
    {name:"Blume",   body:"#F4A6C1", belly:"#FFE8F0", accent:"#C15F86", eye:"#8E5DB8", accessory:"flower"},
    {name:"Sahne",   body:"#F3E0B8", belly:"#FFF8E8", accent:"#C9A25A", eye:"#3D6BFF", accessory:"bow"},
    {name:"Mango",   body:"#FFB74C", belly:"#FFE9C2", accent:"#C97B1E", eye:"#4CAF50", accessory:"lashes"}
  ]
};
const MOUSE_SKINS = {
  male: [
    {name:"Keks",  body:"#C99B6A", belly:"#F3E2C8", accent:"#8A6238", eye:"#2B2140", accessory:"cap"},
    {name:"Asche", body:"#B7B0C2", belly:"#EDEAF2", accent:"#7A7488", eye:"#2B2140", accessory:"glasses"},
    {name:"Kakao", body:"#7A5A44", belly:"#D8BFA0", accent:"#4E3826", eye:"#2B2140", accessory:"tuft"}
  ],
  female: [
    {name:"Beere",  body:"#E88AA8", belly:"#FFE0EA", accent:"#B9506F", eye:"#2B2140", accessory:"bow"},
    {name:"Vanille",body:"#F3D9A6", belly:"#FFF6E4", accent:"#C9A85E", eye:"#2B2140", accessory:"flower"},
    {name:"Lilie",  body:"#C9A6E8", belly:"#F0E4FF", accent:"#8E5DB8", eye:"#2B2140", accessory:"lashes"}
  ]
};

/* ---------- Zeichnen ---------- */
function drawCat(ctx, cx, cy, s, skin, facing, phase, sitting){
  ctx.save();
  ctx.translate(cx, cy);
  const flip = facing === "left" ? -1 : 1;
  ctx.scale(flip,1);
  const legSwing = sitting ? 0 : Math.sin(phase*2)*0.28*s;
  const tailWag = Math.sin(phase*1.3)*0.35;

  // Schwanz
  ctx.strokeStyle = skin.body; ctx.lineWidth = s*0.22; ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(-s*0.35, s*0.05);
  ctx.quadraticCurveTo(-s*0.95, s*0.15+Math.sin(phase)*s*0.1, -s*0.85+tailWag*s*0.3, -s*0.55-Math.sin(phase)*s*0.1);
  ctx.stroke();

  // Beine hinten
  ctx.fillStyle = skin.accent;
  roundRect(ctx,-s*0.32+legSwing,s*0.55,s*0.22,s*0.42,s*0.1); ctx.fill();
  roundRect(ctx, s*0.10-legSwing,s*0.55,s*0.22,s*0.42,s*0.1); ctx.fill();

  // Körper
  ctx.fillStyle = skin.body;
  roundRect(ctx,-s*0.4,-s*0.05,s*0.8,s*0.7,s*0.3); ctx.fill();
  // Bauch
  ctx.fillStyle = skin.belly;
  ctx.beginPath(); ctx.ellipse(0,s*0.32,s*0.24,s*0.28,0,0,Math.PI*2); ctx.fill();

  // Arme
  ctx.fillStyle = skin.body;
  roundRect(ctx,-s*0.48,s*0.02+ -legSwing*0.6,s*0.16,s*0.4,s*0.08); ctx.fill();
  roundRect(ctx, s*0.32,s*0.02+ legSwing*0.6,s*0.16,s*0.4,s*0.08); ctx.fill();

  // Kopf
  ctx.fillStyle = skin.body;
  ctx.beginPath(); ctx.arc(0,-s*0.42,s*0.42,0,Math.PI*2); ctx.fill();
  // Ohren
  ctx.beginPath();
  ctx.moveTo(-s*0.36,-s*0.66); ctx.lineTo(-s*0.5,-s*1.05); ctx.lineTo(-s*0.14,-s*0.78); ctx.closePath(); ctx.fill();
  ctx.moveTo(s*0.36,-s*0.66); ctx.lineTo(s*0.5,-s*1.05); ctx.lineTo(s*0.14,-s*0.78); ctx.closePath(); ctx.fill();
  ctx.fillStyle = skin.belly;
  ctx.beginPath(); ctx.moveTo(-s*0.33,-s*0.7); ctx.lineTo(-s*0.4,-s*0.92); ctx.lineTo(-s*0.2,-s*0.78); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(s*0.33,-s*0.7); ctx.lineTo(s*0.4,-s*0.92); ctx.lineTo(s*0.2,-s*0.78); ctx.closePath(); ctx.fill();

  // Augen
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.arc(-s*0.15,-s*0.44,s*0.13,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(s*0.15,-s*0.44,s*0.13,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=skin.eye;
  ctx.beginPath(); ctx.arc(-s*0.15,-s*0.44,s*0.07,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(s*0.15,-s*0.44,s*0.07,0,Math.PI*2); ctx.fill();
  // Nase
  ctx.fillStyle=skin.accent;
  ctx.beginPath(); ctx.moveTo(-s*0.05,-s*0.3); ctx.lineTo(s*0.05,-s*0.3); ctx.lineTo(0,-s*0.24); ctx.closePath(); ctx.fill();

  drawAccessory(ctx, skin.accessory, s, skin.accent, "cat");
  ctx.restore();
}

function drawMouse(ctx, cx, cy, s, skin, facing, phase, sitting){
  ctx.save();
  ctx.translate(cx, cy);
  const flip = facing === "left" ? -1 : 1;
  ctx.scale(flip,1);
  const legSwing = sitting ? 0 : Math.sin(phase*2)*0.26*s;
  const tailWag = Math.sin(phase*1.3)*0.3;

  // Schwanz
  ctx.strokeStyle = skin.accent; ctx.lineWidth = s*0.07; ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(-s*0.3, s*0.5);
  ctx.quadraticCurveTo(-s*0.7, s*0.6+tailWag*s*0.2, -s*0.55, s*0.95);
  ctx.stroke();

  // Beine
  ctx.fillStyle = skin.accent;
  ctx.beginPath(); ctx.ellipse(-s*0.18+legSwing, s*0.78, s*0.14, s*0.16,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse( s*0.18-legSwing, s*0.78, s*0.14, s*0.16,0,0,Math.PI*2); ctx.fill();

  // Körper (rundlich)
  ctx.fillStyle = skin.body;
  ctx.beginPath(); ctx.ellipse(0,s*0.32,s*0.4,s*0.46,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = skin.belly;
  ctx.beginPath(); ctx.ellipse(0,s*0.4,s*0.22,s*0.28,0,0,Math.PI*2); ctx.fill();

  // Arme
  ctx.fillStyle = skin.body;
  ctx.beginPath(); ctx.ellipse(-s*0.42,s*0.14-legSwing*0.5,s*0.1,s*0.18,0.3,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse( s*0.42,s*0.14+legSwing*0.5,s*0.1,s*0.18,-0.3,0,Math.PI*2); ctx.fill();

  // Kopf
  ctx.fillStyle = skin.body;
  ctx.beginPath(); ctx.arc(0,-s*0.28,s*0.36,0,Math.PI*2); ctx.fill();
  // Ohren groß & rund
  ctx.fillStyle = skin.body;
  ctx.beginPath(); ctx.arc(-s*0.34,-s*0.56,s*0.22,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc( s*0.34,-s*0.56,s*0.22,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = skin.belly;
  ctx.beginPath(); ctx.arc(-s*0.34,-s*0.56,s*0.12,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc( s*0.34,-s*0.56,s*0.12,0,Math.PI*2); ctx.fill();

  // Augen groß
  ctx.fillStyle="#fff";
  ctx.beginPath(); ctx.arc(-s*0.13,-s*0.3,s*0.13,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(s*0.13,-s*0.3,s*0.13,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=skin.eye;
  ctx.beginPath(); ctx.arc(-s*0.13,-s*0.28,s*0.075,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(s*0.13,-s*0.28,s*0.075,0,Math.PI*2); ctx.fill();
  // Nase
  ctx.fillStyle=skin.accent;
  ctx.beginPath(); ctx.ellipse(0,-s*0.14,s*0.05,s*0.035,0,0,Math.PI*2); ctx.fill();

  drawAccessory(ctx, skin.accessory, s, skin.accent, "mouse");
  ctx.restore();
}

function drawAccessory(ctx, type, s, accentColor, kind){
  const headY = kind==="cat" ? -s*0.42 : -s*0.28;
  ctx.fillStyle = "#FF6B6B";
  if(type==="cap"){
    ctx.fillStyle="#FF6B6B";
    roundRect(ctx,-s*0.32,headY-s*0.55,s*0.64,s*0.16,s*0.08); ctx.fill();
    ctx.beginPath(); ctx.arc(0,headY-s*0.5,s*0.3,Math.PI,0); ctx.fill();
  } else if(type==="bandana"){
    ctx.fillStyle="#6EC6E8";
    ctx.beginPath(); ctx.moveTo(-s*0.3,headY-s*0.1); ctx.lineTo(s*0.3,headY-s*0.1);
    ctx.lineTo(0,headY+s*0.1); ctx.closePath(); ctx.fill();
  } else if(type==="bow"){
    ctx.fillStyle="#FF6B6B";
    ctx.beginPath(); ctx.moveTo(s*0.18,headY-s*0.5);
    ctx.lineTo(s*0.36,headY-s*0.62); ctx.lineTo(s*0.36,headY-s*0.38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(s*0.18,headY-s*0.5);
    ctx.lineTo(0,headY-s*0.62); ctx.lineTo(0,headY-s*0.38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(s*0.18,headY-s*0.5,s*0.06,0,Math.PI*2); ctx.fill();
  } else if(type==="flower"){
    ctx.fillStyle="#FF6B6B";
    for(let i=0;i<5;i++){
      const a=i*(Math.PI*2/5);
      ctx.beginPath(); ctx.ellipse(s*0.22+Math.cos(a)*s*0.08, headY-s*0.55+Math.sin(a)*s*0.08, s*0.06,s*0.045,a,0,Math.PI*2); ctx.fill();
    }
    ctx.fillStyle="#FFD54C";
    ctx.beginPath(); ctx.arc(s*0.22,headY-s*0.55,s*0.045,0,Math.PI*2); ctx.fill();
  } else if(type==="lashes"){
    ctx.strokeStyle="#2B2140"; ctx.lineWidth=s*0.02;
    ctx.beginPath(); ctx.moveTo(-s*0.22,headY-s*0.08); ctx.lineTo(-s*0.28,headY-s*0.14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s*0.22,headY-s*0.08); ctx.lineTo(s*0.28,headY-s*0.14); ctx.stroke();
  } else if(type==="glasses"){
    ctx.strokeStyle="#2B2140"; ctx.lineWidth=s*0.03;
    ctx.beginPath(); ctx.arc(-s*0.13,headY+s*0.02,s*0.13,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(s*0.13,headY+s*0.02,s*0.13,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s*0.01,headY+s*0.02); ctx.lineTo(s*0.01,headY+s*0.02); ctx.stroke();
  } else if(type==="tuft"){
    ctx.fillStyle=accentColor;
    ctx.beginPath(); ctx.moveTo(-s*0.06,headY-s*0.4); ctx.lineTo(0,headY-s*0.62); ctx.lineTo(s*0.06,headY-s*0.4); ctx.closePath(); ctx.fill();
  }
}

function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}

function drawCharacter(ctx,type,cx,cy,s,skin,facing,phase,sitting){
  if(type==="cat") drawCat(ctx,cx,cy,s,skin,facing,phase,sitting);
  else drawMouse(ctx,cx,cy,s,skin,facing,phase,sitting);
}

/* ---------- Menü-Vorschauen ---------- */
function renderPreview(canvas, type, skin){
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawCharacter(ctx,type,canvas.width/2,canvas.height*0.62,canvas.width*0.55,skin,"right",1.3,true);
}

/* ---------- State ---------- */
const State = {
  role: null,          // 'cat' | 'mouse'
  gender: "male",
  skinIndex: 0,
  level: 1,
};

const screens = {};
document.querySelectorAll(".screen").forEach(el=>screens[el.id]=el);
function showScreen(id){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  screens[id].classList.add("active");
}

/* Rollen-Auswahl Vorschauen */
const roleCatCanvas = document.querySelector("#roleCat canvas");
const roleMouseCanvas = document.querySelector("#roleMouse canvas");
renderPreview(roleCatCanvas,"cat",CAT_SKINS.male[0]);
renderPreview(roleMouseCanvas,"mouse",MOUSE_SKINS.male[0]);

document.getElementById("roleCat").addEventListener("click",()=>selectRole("cat"));
document.getElementById("roleMouse").addEventListener("click",()=>selectRole("mouse"));
function selectRole(role){
  State.role = role;
  document.getElementById("roleCat").classList.toggle("selected", role==="cat");
  document.getElementById("roleMouse").classList.toggle("selected", role==="mouse");
}
selectRole("mouse");

document.getElementById("btnPlay").addEventListener("click", ()=>showScreen("screen-role"));
document.getElementById("btnRoleNext").addEventListener("click", ()=>{ buildSkinGrid(); showScreen("screen-skin"); });
document.getElementById("btnSkinBack").addEventListener("click", ()=>showScreen("screen-role"));
document.getElementById("btnSkinNext").addEventListener("click", ()=>{ State.level=1; startGame(); });

document.getElementById("genderMale").addEventListener("click",()=>{ State.gender="male"; State.skinIndex=0; buildSkinGrid(); });
document.getElementById("genderFemale").addEventListener("click",()=>{ State.gender="female"; State.skinIndex=0; buildSkinGrid(); });

function buildSkinGrid(){
  const grid = document.getElementById("skinGrid");
  grid.innerHTML = "";
  const skins = (State.role==="cat"?CAT_SKINS:MOUSE_SKINS)[State.gender];
  skins.forEach((skin,i)=>{
    const btn = document.createElement("div");
    btn.className = "skinbtn" + (i===State.skinIndex?" selected":"");
    const cv = document.createElement("canvas");
    cv.width=140; cv.height=150;
    btn.appendChild(cv);
    const label = document.createElement("div");
    label.style.fontWeight="800"; label.style.color="#2B2140"; label.textContent = skin.name;
    btn.appendChild(label);
    btn.addEventListener("click",()=>{
      State.skinIndex = i;
      [...grid.children].forEach(c=>c.classList.remove("selected"));
      btn.classList.add("selected");
    });
    grid.appendChild(btn);
    renderPreview(cv, State.role, skin);
  });
}

function currentPlayerSkin(){
  return (State.role==="cat"?CAT_SKINS:MOUSE_SKINS)[State.gender][State.skinIndex];
}
function opponentSkin(){
  // KI bekommt eine feste, unterscheidbare Optik
  const oppType = State.role==="cat"?"mouse":"cat";
  const g = State.gender==="male"?"female":"male";
  return (oppType==="cat"?CAT_SKINS:MOUSE_SKINS)[g][1];
}

/* ============================================================
   SPIEL
   ============================================================ */
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
let W=0,H=0;
function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

const WALL = 18; // Wanddicke

let room; // {furniture, hole, dog, tv}
let player, ai; // Entitäten
let running = false;
let lastTime = 0;

function rand(min,max){ return min + Math.random()*(max-min); }

function furnitureShadowSide(f){
  const pad = 44;
  const sides = [
    {x:f.x-pad, y:f.y+f.h/2},
    {x:f.x+f.w+pad, y:f.y+f.h/2},
    {x:f.x+f.w/2, y:f.y-pad},
    {x:f.x+f.w/2, y:f.y+f.h+pad}
  ];
  return sides[Math.floor(rand(0,sides.length))];
}
function rectsOverlap(a,b,pad=0){
  return !(a.x+a.w+pad < b.x || b.x+b.w+pad < a.x || a.y+a.h+pad < b.y || b.y+b.h+pad < a.y);
}

const FURNITURE_TYPES = [
  {type:"tisch",  wMin:65,wMax:100, hMin:65,hMax:100, colors:["#C98A4B","#B9773A"]},
  {type:"sofa",   wMin:110,wMax:160,hMin:55,hMax:75,  colors:["#E8843A","#6EC6E8","#8E5DB8","#FF6B6B"]},
  {type:"schrank",wMin:55,wMax:78, hMin:110,hMax:150, colors:["#8B5A2B","#6E4423"]},
  {type:"kiste",  wMin:38,wMax:56, hMin:38,hMax:56,   colors:["#C98A4B","#B9773A","#8B5A2B"]},
  {type:"regal",  wMin:100,wMax:140,hMin:40,hMax:50,  colors:["#8B5A2B","#6E4423"]}
];

function distRectToPoint(rect, pt){
  const cx = Math.max(rect.x, Math.min(pt.x, rect.x+rect.w));
  const cy = Math.max(rect.y, Math.min(pt.y, rect.y+rect.h));
  return Math.hypot(pt.x-cx, pt.y-cy);
}

function pushOutOfBlockers(pt, blockers, margin, r=22){
  let {x,y} = pt;
  for(let iter=0; iter<8; iter++){
    let moved = false;
    for(const f of blockers){
      const cx = Math.max(f.x, Math.min(x, f.x+f.w));
      const cy = Math.max(f.y, Math.min(y, f.y+f.h));
      const dx = x-cx, dy = y-cy, d = Math.hypot(dx,dy);
      if(d < r){
        moved = true;
        if(d===0){ x += r; } else { x += dx/d*(r-d+3); y += dy/d*(r-d+3); }
      }
    }
    if(!moved) break;
  }
  x = Math.max(margin+18, Math.min(W-margin-18, x));
  y = Math.max(margin+18, Math.min(H-margin-18, y));
  return {x,y};
}

function generateRoom(level){
  const furnCount = Math.min(6 + level, 15);
  const mazeShapeCount = Math.min(5 + Math.floor(level*1.4), 13);
  const furniture = [];
  const margin = WALL + 20;

  // Loch an zufälliger Wand (nicht Ecke) - zuerst bestimmen, damit Wände/Möbel Abstand halten
  const wallSide = Math.floor(rand(0,4));
  let hole;
  if(wallSide===0) hole = {x: rand(margin+40,W-margin-40), y: WALL, side:"top"};
  else if(wallSide===1) hole = {x: rand(margin+40,W-margin-40), y: H-WALL, side:"bottom"};
  else if(wallSide===2) hole = {x: WALL, y: rand(margin+40,H-margin-40), side:"left"};
  else hole = {x: W-WALL, y: rand(margin+40,H-margin-40), side:"right"};

  // Labyrinth-Wandformen: L, P, Kreuz, Schlange, einfache Segmente - zufällig gemischt & gespiegelt
  function shapeSegments(type, U, T){
    switch(type){
      case "L": return {bw:U*1.5, bh:U*2.2, segs:[
        {dx:0,dy:0,w:T,h:U*2.2},
        {dx:0,dy:U*2.2-T,w:U*1.5,h:T}
      ]};
      case "L2": return {bw:U*1.5, bh:U*2.2, segs:[
        {dx:0,dy:0,w:U*1.5,h:T},
        {dx:U*1.5-T,dy:0,w:T,h:U*2.2}
      ]};
      case "P": return {bw:U*1.3, bh:U*2.4, segs:[
        {dx:0,dy:0,w:T,h:U*2.4},
        {dx:0,dy:0,w:U*1.3,h:T},
        {dx:U*1.3-T,dy:0,w:T,h:U*1.1+T},
        {dx:0,dy:U*1.1,w:U*1.3,h:T}
      ]};
      case "cross": return {bw:U*1.6, bh:U*1.6, segs:[
        {dx:U*0.8-T/2,dy:0,w:T,h:U*1.6},
        {dx:0,dy:U*0.8-T/2,w:U*1.6,h:T}
      ]};
      case "snake": return {bw:U*1.2, bh:U*1.2, segs:[
        {dx:0,dy:0,w:U*1.2,h:T},
        {dx:U*1.2-T,dy:0,w:T,h:U*1.2},
        {dx:U*1.2-T,dy:U*1.2-T,w:U*1.2,h:T}
      ]};
      default: {
        const vertical = Math.random()<0.5;
        const len = rand(80,220);
        return vertical ? {bw:T,bh:len,segs:[{dx:0,dy:0,w:T,h:len}]} : {bw:len,bh:T,segs:[{dx:0,dy:0,w:len,h:T}]};
      }
    }
  }
  const SHAPE_TYPES = ["L","L2","P","cross","snake","straight","straight"];
  function tryPlaceShape(){
    const type = SHAPE_TYPES[Math.floor(rand(0,SHAPE_TYPES.length))];
    const U = rand(55,95), T = 14;
    const shape = shapeSegments(type, U, T);
    const mirror = Math.random()<0.5;
    for(let attempt=0; attempt<50; attempt++){
      const fx = rand(margin, W-margin-shape.bw);
      const fy = rand(margin, H-margin-shape.bh);
      const segRects = shape.segs.map(s=>{
        const localDx = mirror ? (shape.bw - s.dx - s.w) : s.dx;
        return {x:fx+localDx, y:fy+s.dy, w:s.w, h:s.h, type:"wand", color:"#8B5A2B"};
      });
      let ok = true;
      for(const seg of segRects){
        if(distRectToPoint(seg, hole) < 100){ ok=false; break; }
        for(const f of furniture){ if(rectsOverlap(seg,f,20)){ ok=false; break; } }
        if(!ok) break;
      }
      if(ok) return segRects;
    }
    return null;
  }
  for(let i=0;i<mazeShapeCount;i++){
    const segs = tryPlaceShape();
    if(segs) furniture.push(...segs);
  }

  function tryPlaceFurniture(){
    const def = FURNITURE_TYPES[Math.floor(rand(0,FURNITURE_TYPES.length))];
    for(let attempt=0; attempt<60; attempt++){
      const fw = rand(def.wMin,def.wMax), fh = rand(def.hMin,def.hMax);
      const fx = rand(margin, W-margin-fw);
      const fy = rand(margin, H-margin-fh);
      const rect = {x:fx,y:fy,w:fw,h:fh, type:def.type, color:def.colors[Math.floor(rand(0,def.colors.length))]};
      if(distRectToPoint(rect, hole) < 60) continue;
      let ok = true;
      for(const f of furniture){ if(rectsOverlap(rect,f,26)){ ok=false; break; } }
      if(ok) return rect;
    }
    return null;
  }
  for(let i=0;i<furnCount;i++){
    const r = tryPlaceFurniture();
    if(r) furniture.push(r);
  }

  // Maus-Startpunkt: weit weg vom Loch, frei von Möbeln/Wänden
  let mouseSpawn = null, bestD = -1;
  for(let attempt=0; attempt<40; attempt++){
    const cand = pushOutOfBlockers(
      {x: rand(margin+20,W-margin-20), y: rand(margin+20,H-margin-20)},
      furniture, margin, 20
    );
    const d = Math.hypot(cand.x-hole.x, cand.y-hole.y);
    if(d > bestD){ bestD = d; mouseSpawn = cand; }
    if(d > 220 && attempt>8) break;
  }
  const mouseHoleDist = Math.hypot(mouseSpawn.x-hole.x, mouseSpawn.y-hole.y);

  // Katzen-Startpunkt: garantiert näher am Loch als die Maus (auf der Verbindungslinie Loch->Maus)
  const t = rand(0.18,0.5);
  let catSpawn = {
    x: hole.x + (mouseSpawn.x-hole.x)*t,
    y: hole.y + (mouseSpawn.y-hole.y)*t
  };
  catSpawn = pushOutOfBlockers(catSpawn, furniture, margin, 20);
  // Sicherheitsnetz: falls das Herausschieben die Distanzregel verletzt hat, näher an t=0.22 ohne Puffer setzen
  if(Math.hypot(catSpawn.x-hole.x,catSpawn.y-hole.y) >= mouseHoleDist*0.95){
    catSpawn = {x: hole.x + (mouseSpawn.x-hole.x)*0.22, y: hole.y + (mouseSpawn.y-hole.y)*0.22};
  }

  // Hund & Fernseher an freien Stellen
  function freeSpot(avoid){
    for(let attempt=0; attempt<80; attempt++){
      const x = rand(margin+30,W-margin-30), y = rand(margin+30,H-margin-30);
      let ok = true;
      for(const f of furniture){ if(x>f.x-30&&x<f.x+f.w+30&&y>f.y-30&&y<f.y+f.h+30){ ok=false; break; } }
      for(const a of avoid){ if(Math.hypot(x-a.x,y-a.y)<120) ok=false; }
      if(ok) return {x,y};
    }
    return {x:W/2,y:H/2};
  }
  const dogSpot = freeSpot([{x:hole.x,y:hole.y},{x:mouseSpawn.x,y:mouseSpawn.y},{x:catSpawn.x,y:catSpawn.y}]);
  const tvSpot = freeSpot([{x:hole.x,y:hole.y},dogSpot,{x:mouseSpawn.x,y:mouseSpawn.y},{x:catSpawn.x,y:catSpawn.y}]);

  return {furniture, hole, mouseSpawn, catSpawn,
    dog:{...dogSpot,awake:false,timer:0,cooldown:0}, tv:{...tvSpot,on:false,timer:0}};
}

function reachable(from, to, furniture){
  // einfache Sichtprüfung über Gitter-BFS
  const cell = 22;
  const cols = Math.ceil(W/cell), rows = Math.ceil(H/cell);
  const blocked = new Array(cols*rows).fill(false);
  for(const f of furniture){
    const x0=Math.max(0,Math.floor(f.x/cell)), x1=Math.min(cols-1,Math.floor((f.x+f.w)/cell));
    const y0=Math.max(0,Math.floor(f.y/cell)), y1=Math.min(rows-1,Math.floor((f.y+f.h)/cell));
    for(let yy=y0;yy<=y1;yy++) for(let xx=x0;xx<=x1;xx++) blocked[yy*cols+xx]=true;
  }
  const start = [Math.floor(from.x/cell), Math.floor(from.y/cell)];
  const goal = [Math.floor(to.x/cell), Math.floor(to.y/cell)];
  const seen = new Array(cols*rows).fill(false);
  const q=[start]; seen[start[1]*cols+start[0]]=true;
  while(q.length){
    const [cx,cy]=q.shift();
    if(cx===goal[0]&&cy===goal[1]) return true;
    const nbrs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(const [dx,dy] of nbrs){
      const nx=cx+dx, ny=cy+dy;
      if(nx<0||ny<0||nx>=cols||ny>=rows) continue;
      const idx=ny*cols+nx;
      if(seen[idx]||blocked[idx]) continue;
      seen[idx]=true; q.push([nx,ny]);
    }
  }
  return false;
}

function setupLevel(level){
  let attempt=0, r;
  do{
    r = generateRoom(level);
    attempt++;
  } while(attempt<12 && !reachable(r.mouseSpawn, r.hole, r.furniture));
  room = r;

  const catEntity = {x: room.catSpawn.x, y: room.catSpawn.y, radius:12, type:"cat", dir:"right", phase:0, frozen:0};
  const mouseEntity= {x: room.mouseSpawn.x, y: room.mouseSpawn.y, radius:9, type:"mouse", dir:"right", phase:0, frozen:0};

  if(State.role==="cat"){
    player = Object.assign(catEntity,{skin:currentPlayerSkin()});
    ai = Object.assign(mouseEntity,{skin:opponentSkin(), campTimer:0, wanderTarget:null, wanderTimer:0, coverTarget:null, hideFurniture:null, peekTimer:0, path:null, pathTarget:null, pathRecalc:0, stuckTimer:0});
  } else {
    player = Object.assign(mouseEntity,{skin:currentPlayerSkin()});
    ai = Object.assign(catEntity,{skin:opponentSkin(), campTimer:0, lastSeenPos:null, searchTarget:null, searchTimer:0, searchDir:null, path:null, pathTarget:null, pathRecalc:0, stuckTimer:0, seeing:false});
  }

  document.getElementById("hudLevel").textContent = "Level " + level;
  document.getElementById("hudRole").textContent = "Du bist: " + (State.role==="cat"?"Katze":"Maus");
}

/* ---------- Geschwindigkeiten ---------- */
const BASE_MOUSE_SPEED = 165; // px/s
function catSpeedFactor(level){
  const t = Math.max(0, Math.min(1, (level-1)/9));
  return 1.0 + t*(1.1-1.0);
}
function speedOf(entity, level){
  if(entity.type==="mouse") return BASE_MOUSE_SPEED;
  return BASE_MOUSE_SPEED * catSpeedFactor(level);
}

/* ---------- Steuerung (virtueller Joystick) ---------- */
const joyBase = document.getElementById("joyBase");
const joyStick = document.getElementById("joyStick");
let joyVec = {x:0,y:0};
let joyActive=false, joyId=null, joyCenter={x:0,y:0};

function joyStart(x,y,id){
  joyActive=true; joyId=id;
  const rect = joyBase.getBoundingClientRect();
  joyCenter = {x:rect.left+rect.width/2, y:rect.top+rect.height/2};
  joyMove(x,y);
}
function joyMove(x,y){
  if(!joyActive) return;
  let dx=x-joyCenter.x, dy=y-joyCenter.y;
  const max=45;
  const dist=Math.hypot(dx,dy);
  if(dist>max){ dx=dx/dist*max; dy=dy/dist*max; }
  joyStick.style.transform = `translate(${dx}px,${dy}px)`;
  joyVec = {x:dx/max, y:dy/max};
}
function joyEnd(){
  joyActive=false; joyId=null; joyVec={x:0,y:0};
  joyStick.style.transform = "translate(0,0)";
}
joyBase.addEventListener("touchstart",e=>{const t=e.changedTouches[0]; joyStart(t.clientX,t.clientY,t.identifier); e.preventDefault();},{passive:false});
joyBase.addEventListener("touchmove",e=>{ for(const t of e.changedTouches){ if(t.identifier===joyId) joyMove(t.clientX,t.clientY);} e.preventDefault();},{passive:false});
joyBase.addEventListener("touchend",e=>{ for(const t of e.changedTouches){ if(t.identifier===joyId) joyEnd();} },{passive:false});
joyBase.addEventListener("mousedown",e=>{ joyStart(e.clientX,e.clientY,"mouse"); });
window.addEventListener("mousemove",e=>{ if(joyId==="mouse") joyMove(e.clientX,e.clientY); });
window.addEventListener("mouseup",e=>{ if(joyId==="mouse") joyEnd(); });

const actionBtn = document.getElementById("actionBtn");
actionBtn.addEventListener("click", onAction);
actionBtn.addEventListener("touchstart", e=>{ onAction(); e.preventDefault(); },{passive:false});

function onAction(){
  if(!running) return;
  if(player.type!=="mouse") return;
  const d = Math.hypot(player.x-room.tv.x, player.y-room.tv.y);
  if(d < 70 && !room.tv.on){
    room.tv.on = true; room.tv.timer = 3.0;
    ai.frozen = Math.max(ai.frozen, 3.0);
  }
}

/* ---------- Kollision mit Möbeln ---------- */
function collideFurniture(entity, nx, ny){
  const r = entity.radius;
  for(const f of room.furniture){
    const cx = Math.max(f.x, Math.min(nx, f.x+f.w));
    const cy = Math.max(f.y, Math.min(ny, f.y+f.h));
    const dx = nx-cx, dy = ny-cy;
    const d = Math.hypot(dx,dy);
    if(d < r){
      const push = (r-d)+0.5;
      if(d===0){ nx += r; }
      else { nx += dx/d*push; ny += dy/d*push; }
    }
  }
  nx = Math.max(WALL+r, Math.min(W-WALL-r, nx));
  ny = Math.max(WALL+r, Math.min(H-WALL-r, ny));
  return {x:nx,y:ny};
}

function lineOfSightBlocked(x1,y1,x2,y2,shadowPad){
  const steps = 20;
  const SHADOW_PAD = shadowPad===undefined ? 32 : shadowPad;
  for(let i=1;i<steps;i++){
    const t=i/steps;
    const px=x1+(x2-x1)*t, py=y1+(y2-y1)*t;
    for(const f of room.furniture){
      const pad = f.type==="wand" ? 0 : SHADOW_PAD;
      if(px>f.x-pad&&px<f.x+f.w+pad&&py>f.y-pad&&py<f.y+f.h+pad) return true;
    }
  }
  return false;
}

/* ---------- KI ---------- */
function updateAI(dt){
  if(ai.frozen>0){ ai.frozen -= dt; return; }
  const speed = speedOf(ai, State.level);
  let tx, ty;

  if(ai.type==="cat"){
    // Katze jagt Maus, meidet Campen am Loch
    const distHole = Math.hypot(ai.x-room.hole.x, ai.y-room.hole.y);
    const mouseDistHole = Math.hypot(player.x-room.hole.x, player.y-room.hole.y);
    if(distHole < 130){
      ai.campTimer += dt;
    } else {
      ai.campTimer = 0;
    }
    if(ai.campTimer > 8){
      // von Loch wegbewegen bis mind. Maus-Abstand erreicht
      const away = Math.atan2(ai.y-room.hole.y, ai.x-room.hole.x);
      tx = room.hole.x + Math.cos(away)*Math.max(mouseDistHole,140);
      ty = room.hole.y + Math.sin(away)*Math.max(mouseDistHole,140);
      if(distHole >= mouseDistHole) ai.campTimer = 0;
      ai.lastSeenPos = null; ai.searchTarget = null;
    } else {
      // Hysterese: um die Sicht wiederzuerlangen braucht es klaren Kontakt (kleiner Schattenpuffer),
      // um sie zu verlieren reicht der normale Schattenradius. Verhindert Zittern genau am Schattenrand.
      const checkPad = ai.seeing ? 32 : 6;
      const canSee = !lineOfSightBlocked(ai.x,ai.y,player.x,player.y,checkPad);
      ai.seeing = canSee;
      if(canSee){
        ai.lastSeenPos = {x:player.x, y:player.y};
        ai.searchTarget = null;
        ai.searchDir = null;
        tx = player.x; ty = player.y;
      } else if(ai.lastSeenPos && Math.hypot(ai.x-ai.lastSeenPos.x, ai.y-ai.lastSeenPos.y) > 28){
        // erstmal zur letzten bekannten Position laufen
        tx = ai.lastSeenPos.x; ty = ai.lastSeenPos.y;
      } else {
        // Maus ist verschwunden: statt zu zittern, in eine feste Richtung ums Hindernis kreisen
        ai.searchTimer = (ai.searchTimer||0) - dt;
        const noSearch = !ai.searchTarget;
        const reachedSearch = ai.searchTarget && Math.hypot(ai.x-ai.searchTarget.x, ai.y-ai.searchTarget.y) < 26;
        if(noSearch || reachedSearch || ai.searchTimer<=0){
          if(!ai.searchDir) ai.searchDir = Math.random()<0.5 ? -1 : 1;
          const baseAngle = ai.lastSeenPos
            ? Math.atan2(ai.lastSeenPos.y-ai.y, ai.lastSeenPos.x-ai.x)
            : (ai.dir==="left" ? Math.PI : 0);
          const angle = baseAngle + ai.searchDir*(Math.PI/2 + rand(-0.15,0.15));
          const dist = rand(120,200);
          ai.searchTarget = {
            x: Math.max(WALL+30, Math.min(W-WALL-30, ai.x+Math.cos(angle)*dist)),
            y: Math.max(WALL+30, Math.min(H-WALL-30, ai.y+Math.sin(angle)*dist))
          };
          ai.searchTimer = rand(1.2,2.0);
        }
        tx = ai.searchTarget.x; ty = ai.searchTarget.y;
      }
    }
  } else {
    // Maus KI: irrt zufällig umher, weicht der Katze aus / versteckt sich,
    // läuft nur direkt zum Loch, wenn sie es aus der Nähe "entdeckt"
    const HOLE_DETECT_RADIUS = 230;
    const catNear = Math.hypot(ai.x-player.x, ai.y-player.y) < 240;
    const seen = catNear && !lineOfSightBlocked(player.x,player.y,ai.x,ai.y);
    const holeDist = Math.hypot(ai.x-room.hole.x, ai.y-room.hole.y);

    if(seen){
      // Deckung nur neu wählen, wenn noch keine gewählt ist oder sie erreicht wurde
      // (verhindert Zittern durch ständigen Zielwechsel bei fast gleich weit entfernten Möbeln)
      const noCover = !ai.coverTarget;
      const reachedCover = ai.coverTarget && Math.hypot(ai.x-ai.coverTarget.x, ai.y-ai.coverTarget.y) < 26;
      if(noCover || reachedCover){
        let bestF=null, bestD=Infinity;
        for(const f of room.furniture){
          if(f.type==="wand") continue;
          const fx=f.x+f.w/2, fy=f.y+f.h/2;
          const d=Math.hypot(ai.x-fx,ai.y-fy);
          if(d<bestD){bestD=d; bestF=f;}
        }
        if(bestF){ ai.hideFurniture=bestF; ai.coverTarget=furnitureShadowSide(bestF); ai.peekTimer=rand(1.0,2.0); }
        else { ai.hideFurniture=null; ai.coverTarget={x:room.hole.x,y:room.hole.y}; }
      }
      tx = ai.coverTarget.x; ty = ai.coverTarget.y;
      // TV nutzen wenn Katze sehr nah
      if(Math.hypot(ai.x-player.x,ai.y-player.y)<150 && !room.tv.on && Math.hypot(ai.x-room.tv.x,ai.y-room.tv.y)<300){
        tx = room.tv.x; ty = room.tv.y;
        if(Math.hypot(ai.x-room.tv.x,ai.y-room.tv.y)<70){
          room.tv.on = true; room.tv.timer = 3.0; player.frozen = Math.max(player.frozen,3.0);
        }
      }
    } else if(catNear && ai.hideFurniture){
      // Verdeckt, aber Katze noch in der Nähe: in der Schattenzone bleiben und
      // zufällig auf die andere Seite des Möbelstücks wechseln
      ai.peekTimer -= dt;
      const reachedCover = ai.coverTarget && Math.hypot(ai.x-ai.coverTarget.x, ai.y-ai.coverTarget.y) < 22;
      if(reachedCover || ai.peekTimer<=0){
        ai.coverTarget = furnitureShadowSide(ai.hideFurniture);
        ai.peekTimer = rand(1.0,2.0);
      }
      tx = ai.coverTarget.x; ty = ai.coverTarget.y;
    } else if(holeDist < HOLE_DETECT_RADIUS){
      // Loch ist nah genug, um es zu "wittern" -> direkt hin
      tx = room.hole.x; ty = room.hole.y;
      ai.wanderTarget = null;
      ai.coverTarget = null;
      ai.hideFurniture = null;
    } else {
      // zufälliges Umherirren
      ai.coverTarget = null;
      ai.hideFurniture = null;
      const wm = WALL+40;
      const noTarget = !ai.wanderTarget;
      const reached = ai.wanderTarget && Math.hypot(ai.x-ai.wanderTarget.x, ai.y-ai.wanderTarget.y) < 30;
      ai.wanderTimer -= dt;
      if(noTarget || reached || ai.wanderTimer<=0){
        ai.wanderTarget = { x: rand(wm, W-wm), y: rand(wm, H-wm) };
        ai.wanderTimer = rand(2.2, 4.2);
      }
      tx = ai.wanderTarget.x; ty = ai.wanderTarget.y;
    }
  }

  const waypoint = updateAiPath(ai, tx, ty, dt);
  let dx=waypoint.x-ai.x, dy=waypoint.y-ai.y;
  const d=Math.hypot(dx,dy)||1;
  dx/=d; dy/=d;

  // Ausweich-Steuerung um Möbel: von der nächsten Kante weg, Stärke proportional zur Nähe
  // (verhindert Hängenbleiben/Zittern an länglichen Wänden, das durch zentrumsbasierte Berechnung entstand)
  let moveX=dx, moveY=dy;
  const influence = 62;
  for(const f of room.furniture){
    const cx = Math.max(f.x, Math.min(ai.x, f.x+f.w));
    const cy = Math.max(f.y, Math.min(ai.y, f.y+f.h));
    const edx = ai.x-cx, edy = ai.y-cy;
    const edd = Math.hypot(edx,edy);
    if(edd < influence){
      const closeness = 1 - edd/influence;
      const rdx = edd>0.001 ? edx/edd : 1, rdy = edd>0.001 ? edy/edd : 0;
      // Wie stark zeigt die Wunschrichtung ins Hindernis hinein?
      const towardObstacle = -(dx*rdx + dy*rdy);
      if(towardObstacle > 0.1){
        // Ziel liegt hinter dem Hindernis: seitlich daran vorbeigleiten statt dagegen zu drücken
        const tanAx=-rdy, tanAy=rdx, tanBx=rdy, tanBy=-rdx;
        const useA = (dx*tanAx+dy*tanAy) > (dx*tanBx+dy*tanBy);
        const tanx = useA?tanAx:tanBx, tany = useA?tanAy:tanBy;
        moveX += tanx*closeness*1.5 + rdx*closeness*0.5;
        moveY += tany*closeness*1.5 + rdy*closeness*0.5;
      } else {
        moveX += rdx*closeness*1.2;
        moveY += rdy*closeness*1.2;
      }
    }
  }
  const mlen=Math.hypot(moveX,moveY)||1;
  moveX/=mlen; moveY/=mlen;

  ai.dir = moveX<0?"left":"right";
  const oldX=ai.x, oldY=ai.y;
  const nx = ai.x + moveX*speed*dt;
  const ny = ai.y + moveY*speed*dt;
  const res = collideFurniture(ai,nx,ny);
  ai.x=res.x; ai.y=res.y;
  ai.phase += dt*6;

  // Sicherheitsnetz: wenn trotz Ausweichsteuerung kaum Bewegung stattfindet, seitlich rausschubsen
  const moved = Math.hypot(ai.x-oldX, ai.y-oldY);
  ai.stuckTimer = (moved < speed*dt*0.2) ? (ai.stuckTimer||0)+dt : 0;
  if(ai.stuckTimer > 0.5){
    const kickAngle = Math.atan2(dy,dx) + (Math.random()<0.5?1:-1)*Math.PI/2;
    const kicked = collideFurniture(ai, ai.x+Math.cos(kickAngle)*10, ai.y+Math.sin(kickAngle)*10);
    ai.x = kicked.x; ai.y = kicked.y;
    ai.stuckTimer = 0;
  }

  // Hund prüfen für Katze
  checkDog(ai);
}

function checkDog(catEntity){
  if(catEntity.type!=="cat") return;
  const d = Math.hypot(catEntity.x-room.dog.x, catEntity.y-room.dog.y);
  if(d < 60 && room.dog.timer<=0 && room.dog.cooldown<=0){
    room.dog.awake = true;
    room.dog.timer = 3.0;
    room.dog.cooldown = 10.0;
    catEntity.frozen = Math.max(catEntity.frozen, 3.0);
  }
}

/* ---------- Update Spieler ---------- */
function updatePlayer(dt){
  if(player.frozen>0){ player.frozen -= dt; return; }
  const speed = speedOf(player, State.level);
  const len = Math.hypot(joyVec.x,joyVec.y);
  if(len > 0.15){
    player.dir = joyVec.x<0?"left":"right";
    const nx = player.x + joyVec.x*speed*dt;
    const ny = player.y + joyVec.y*speed*dt;
    const res = collideFurniture(player,nx,ny);
    player.x=res.x; player.y=res.y;
    player.phase += dt*6;
  }
  checkDog(player);
}

/* ---------- Zeichnen der Szene ---------- */
function darken(hex, amt){
  const n = parseInt(hex.slice(1),16);
  let r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  r=Math.max(0,r-amt); g=Math.max(0,g-amt); b=Math.max(0,b-amt);
  return `rgb(${r},${g},${b})`;
}

function buildNavGrid(furniture){
  const cell = 22;
  const cols = Math.ceil(W/cell), rows = Math.ceil(H/cell);
  const blocked = new Uint8Array(cols*rows);
  const infl = 15;
  for(const f of furniture){
    const x0=Math.max(0,Math.floor((f.x-infl)/cell)), x1=Math.min(cols-1,Math.floor((f.x+f.w+infl)/cell));
    const y0=Math.max(0,Math.floor((f.y-infl)/cell)), y1=Math.min(rows-1,Math.floor((f.y+f.h+infl)/cell));
    for(let yy=y0;yy<=y1;yy++) for(let xx=x0;xx<=x1;xx++) blocked[yy*cols+xx]=1;
  }
  return {cell,cols,rows,blocked};
}

function findNearestFree(grid, gx, gy){
  const {cols,rows,blocked} = grid;
  if(!blocked[gy*cols+gx]) return {gx,gy};
  for(let r=1;r<8;r++){
    for(let ddx=-r;ddx<=r;ddx++){
      for(let ddy=-r;ddy<=r;ddy++){
        const nx=gx+ddx, ny=gy+ddy;
        if(nx<0||ny<0||nx>=cols||ny>=rows) continue;
        if(!blocked[ny*cols+nx]) return {gx:nx,gy:ny};
      }
    }
  }
  return {gx,gy};
}

function bfsPath(grid, fromPt, toPt){
  const {cell,cols,rows,blocked} = grid;
  const start = findNearestFree(grid, Math.max(0,Math.min(cols-1,Math.floor(fromPt.x/cell))), Math.max(0,Math.min(rows-1,Math.floor(fromPt.y/cell))));
  const goal = findNearestFree(grid, Math.max(0,Math.min(cols-1,Math.floor(toPt.x/cell))), Math.max(0,Math.min(rows-1,Math.floor(toPt.y/cell))));
  const startIdx = start.gy*cols+start.gx, goalIdx = goal.gy*cols+goal.gx;
  if(startIdx===goalIdx) return [toPt];
  const prev = new Int32Array(cols*rows).fill(-1);
  const seen = new Uint8Array(cols*rows);
  seen[startIdx]=1;
  const queue=[startIdx];
  let qi=0, found=false;
  while(qi<queue.length){
    const cur=queue[qi++];
    if(cur===goalIdx){ found=true; break; }
    const cx=cur%cols, cy=(cur-cx)/cols;
    const neighbors=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    for(const [ddx,ddy] of neighbors){
      const nx=cx+ddx, ny=cy+ddy;
      if(nx<0||ny<0||nx>=cols||ny>=rows) continue;
      const idx=ny*cols+nx;
      if(seen[idx]||blocked[idx]) continue;
      if(ddx!==0 && ddy!==0){
        // Eckenschneiden verhindern: beide angrenzenden Zellen müssen frei sein
        if(blocked[cy*cols+nx] || blocked[ny*cols+cx]) continue;
      }
      seen[idx]=1; prev[idx]=cur; queue.push(idx);
    }
  }
  if(!found) return null;
  const path=[];
  let cur=goalIdx;
  while(cur!==-1 && cur!==startIdx){
    const cx=cur%cols, cy=(cur-cx)/cols;
    path.push({x:cx*cell+cell/2, y:cy*cell+cell/2});
    cur=prev[cur];
  }
  path.reverse();
  if(path.length) path[path.length-1] = toPt; else path.push(toPt);
  return path;
}

function updateAiPath(ai, tx, ty, dt){
  const targetChanged = !ai.pathTarget || Math.hypot(ai.pathTarget.x-tx, ai.pathTarget.y-ty) > 34;
  ai.pathRecalc = (ai.pathRecalc||0) - dt;
  if(targetChanged || ai.pathRecalc<=0 || !ai.path || ai.path.length===0){
    const grid = buildNavGrid(room.furniture);
    const path = bfsPath(grid, {x:ai.x,y:ai.y}, {x:tx,y:ty});
    ai.path = path || [{x:tx,y:ty}];
    ai.pathTarget = {x:tx,y:ty};
    ai.pathRecalc = 0.45;
  }
  while(ai.path.length>1 && Math.hypot(ai.x-ai.path[0].x, ai.y-ai.path[0].y) < 26){ ai.path.shift(); }
  return ai.path[0];
}

function drawFurnitureShadow(ctx, f){
  const pad = 36;
  ctx.save();
  ctx.fillStyle = "rgba(20,14,8,0.24)";
  roundRect(ctx, f.x-pad, f.y-pad, f.w+pad*2, f.h+pad*2, 16);
  ctx.fill();
  ctx.restore();
}

function drawMazeWall(ctx, f){
  ctx.save();
  ctx.fillStyle = "#8B5A2B";
  ctx.fillRect(f.x,f.y,f.w,f.h);
  ctx.strokeStyle = "#6E4423"; ctx.lineWidth=2;
  ctx.strokeRect(f.x+1,f.y+1,f.w-2,f.h-2);
  // kleine Ziegel-Textur
  ctx.strokeStyle = "rgba(0,0,0,0.15)";
  const vertical = f.h > f.w;
  if(vertical){
    for(let y=f.y+14; y<f.y+f.h; y+=14){
      ctx.beginPath(); ctx.moveTo(f.x,y); ctx.lineTo(f.x+f.w,y); ctx.stroke();
    }
  } else {
    for(let x=f.x+14; x<f.x+f.w; x+=14){
      ctx.beginPath(); ctx.moveTo(x,f.y); ctx.lineTo(x,f.y+f.h); ctx.stroke();
    }
  }
  ctx.restore();
}

function drawFurniturePiece(ctx, f){
  ctx.save();
  ctx.translate(f.x,f.y);
  const w=f.w, h=f.h, dark=darken(f.color,45), darker=darken(f.color,80);
  if(f.type==="tisch"){
    // Tischplatte
    ctx.fillStyle = f.color;
    roundRect(ctx,0,0,w,h,8); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    roundRect(ctx,w*0.08,h*0.08,w*0.84,h*0.28,5); ctx.fill();
    // vier Beine (Ecken)
    ctx.fillStyle = darker;
    const legW = Math.max(5,w*0.08);
    [[2,2],[w-legW-2,2],[2,h-legW-2],[w-legW-2,h-legW-2]].forEach(([lx,ly])=>{
      ctx.fillRect(lx,ly,legW,legW);
    });
  } else if(f.type==="sofa"){
    ctx.fillStyle = dark;
    roundRect(ctx,0,0,w,h,16); ctx.fill();
    ctx.fillStyle = f.color;
    roundRect(ctx,0,h*0.28,w,h*0.72,14); ctx.fill();
    // Armlehnen
    ctx.fillStyle = dark;
    roundRect(ctx,0,h*0.15,w*0.14,h*0.85,10); ctx.fill();
    roundRect(ctx,w-w*0.14,h*0.15,w*0.14,h*0.85,10); ctx.fill();
    // Sitzkissen-Linien
    ctx.strokeStyle="rgba(0,0,0,0.15)"; ctx.lineWidth=2;
    const seg = (w-w*0.28)/3;
    for(let i=1;i<3;i++){
      ctx.beginPath(); ctx.moveTo(w*0.14+seg*i,h*0.35); ctx.lineTo(w*0.14+seg*i,h*0.95); ctx.stroke();
    }
  } else if(f.type==="schrank"){
    ctx.fillStyle = f.color;
    roundRect(ctx,0,0,w,h,6); ctx.fill();
    ctx.strokeStyle = darker; ctx.lineWidth=3; ctx.stroke();
    // Türtrennung
    ctx.beginPath(); ctx.moveTo(w/2,4); ctx.lineTo(w/2,h-4); ctx.stroke();
    // Knäufe
    ctx.fillStyle = "#FFD54C";
    ctx.beginPath(); ctx.arc(w*0.42,h*0.5,3.5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(w*0.58,h*0.5,3.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.12)";
    roundRect(ctx,w*0.08,h*0.06,w*0.34,h*0.35,4); ctx.fill();
    roundRect(ctx,w*0.58,h*0.06,w*0.34,h*0.35,4); ctx.fill();
  } else if(f.type==="regal"){
    ctx.fillStyle = f.color;
    roundRect(ctx,0,0,w,h,6); ctx.fill();
    ctx.strokeStyle = darker; ctx.lineWidth=3; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    const shelves=3, sw=(w-10)/shelves;
    for(let i=0;i<shelves;i++){ roundRect(ctx,5+i*sw+2,6,sw-4,h-12,3); ctx.fill(); }
    ctx.beginPath();
    for(let i=1;i<shelves;i++){ ctx.moveTo(5+i*sw,4); ctx.lineTo(5+i*sw,h-4); }
    ctx.strokeStyle=darker; ctx.lineWidth=2; ctx.stroke();
  } else { // kiste
    ctx.fillStyle = f.color;
    roundRect(ctx,0,0,w,h,6); ctx.fill();
    ctx.strokeStyle = darker; ctx.lineWidth=3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2,2); ctx.lineTo(w-2,h-2); ctx.moveTo(w-2,2); ctx.lineTo(2,h-2); ctx.stroke();
    ctx.strokeStyle = dark; ctx.lineWidth=4;
    ctx.strokeRect(4,4,w-8,h-8);
  }
  ctx.restore();
}

function drawDog(ctx, dog){
  ctx.save();
  ctx.translate(dog.x, dog.y);
  const sleeping = !(dog.awake && dog.timer>0);
  const furColor = "#C9974B", earColor="#A6763A", darkFur="#9C6E33";

  // Schwanz (eingerollt wenn schläft)
  ctx.strokeStyle = furColor; ctx.lineWidth=8; ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(28,4);
  ctx.quadraticCurveTo(42,-6,36,-16);
  ctx.stroke();

  // Körper liegend (Ellipse)
  ctx.fillStyle = furColor;
  ctx.beginPath(); ctx.ellipse(0,4,34,17,0,0,Math.PI*2); ctx.fill();
  // Bauch-Schattierung
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  ctx.beginPath(); ctx.ellipse(2,10,24,8,0,0,Math.PI*2); ctx.fill();

  // Pfoten vorne (kleine Ellipsen)
  ctx.fillStyle = furColor;
  ctx.beginPath(); ctx.ellipse(-30,10,9,6,0.2,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-20,13,9,6,0.2,0,Math.PI*2); ctx.fill();

  // Kopf
  ctx.fillStyle = furColor;
  ctx.beginPath(); ctx.ellipse(-30,-6,15,13,0,0,Math.PI*2); ctx.fill();
  // Schnauze
  ctx.beginPath(); ctx.ellipse(-42,-1,8,6,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = darkFur;
  ctx.beginPath(); ctx.arc(-48,-1,2.5,0,Math.PI*2); ctx.fill();
  // Schlappohr
  ctx.fillStyle = earColor;
  ctx.beginPath();
  ctx.ellipse(-22,-14,7,13,0.5,0,Math.PI*2); ctx.fill();

  if(sleeping){
    // geschlossene Augen (Bögen)
    ctx.strokeStyle="#5C3D1A"; ctx.lineWidth=2; ctx.lineCap="round";
    ctx.beginPath(); ctx.arc(-33,-8,3,0.2,Math.PI-0.2); ctx.stroke();
    // Zzz
    ctx.fillStyle="#5C7CFA"; ctx.font="bold 11px sans-serif";
    const t = (typeof performance!=="undefined") ? performance.now()/500 : 0;
    ctx.fillText("z", -12+Math.sin(t)*2, -20);
    ctx.font="bold 8px sans-serif";
    ctx.fillText("z", -6+Math.sin(t+1)*2, -26);
  } else {
    // wache, alarmierte Augen
    ctx.fillStyle="#fff";
    ctx.beginPath(); ctx.arc(-33,-8,4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#2B2140";
    ctx.beginPath(); ctx.arc(-33,-8,2,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
}

function drawRoom(){
  ctx.fillStyle = "#EADFC2";
  ctx.fillRect(0,0,W,H);
  // Bodenmuster
  ctx.strokeStyle="rgba(139,90,43,0.12)"; ctx.lineWidth=1;
  for(let x=0;x<W;x+=48){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
  for(let y=0;y<H;y+=48){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }

  // Wände
  ctx.fillStyle = "#8B5A2B";
  ctx.fillRect(0,0,W,WALL);
  ctx.fillRect(0,H-WALL,W,WALL);
  ctx.fillRect(0,0,WALL,H);
  ctx.fillRect(W-WALL,0,WALL,H);

  // Loch ausschneiden
  ctx.fillStyle = "#2B2140";
  const hs = 34;
  ctx.beginPath();
  if(room.hole.side==="top"||room.hole.side==="bottom") ctx.ellipse(room.hole.x, room.hole.y, hs*0.6, hs*0.9,0,0,Math.PI*2);
  else ctx.ellipse(room.hole.x, room.hole.y, hs*0.9, hs*0.6,0,0,Math.PI*2);
  ctx.fill();

  // Möbel & Labyrinthwände
  for(const f of room.furniture){
    if(f.type!=="wand") drawFurnitureShadow(ctx, f);
  }
  for(const f of room.furniture){
    if(f.type==="wand") drawMazeWall(ctx, f);
    else drawFurniturePiece(ctx, f);
  }

  // Fernseher
  ctx.save();
  ctx.translate(room.tv.x, room.tv.y);
  ctx.fillStyle = "#3A3542";
  roundRect(ctx,-30,-22,60,44,6); ctx.fill();
  ctx.fillStyle = room.tv.on ? "#7FE0FF" : "#1E1B24";
  roundRect(ctx,-24,-16,48,32,4); ctx.fill();
  ctx.restore();

  // Hund
  drawDog(ctx, room.dog);
}

function drawScene(){
  drawRoom();
  const catE = player.type==="cat"?player:ai;
  const mouseE = player.type==="mouse"?player:ai;
  // Maus zuerst (kleiner, dahinter wirkt ok), dann Katze
  drawCharacter(ctx,"mouse",mouseE.x,mouseE.y,22,mouseE.skin,mouseE.dir,mouseE.phase, mouseE.frozen>0);
  drawCharacter(ctx,"cat",catE.x,catE.y,32,catE.skin,catE.dir,catE.phase, catE.frozen>0);
}

/* ---------- Game Loop ---------- */
function loop(ts){
  if(!running) return;
  const dt = Math.min(0.033, (ts-lastTime)/1000 || 0);
  lastTime = ts;

  if(room.dog.timer>0){ room.dog.timer -= dt; if(room.dog.timer<=0) room.dog.awake=false; }
  if(room.dog.cooldown>0){ room.dog.cooldown -= dt; }
  if(room.tv.timer>0){ room.tv.timer -= dt; if(room.tv.timer<=0) room.tv.on=false; }

  updatePlayer(dt);
  updateAI(dt);

  // Fangen prüfen
  const catE = player.type==="cat"?player:ai;
  const mouseE = player.type==="mouse"?player:ai;
  const caught = Math.hypot(catE.x-mouseE.x, catE.y-mouseE.y) < (catE.radius+mouseE.radius-6);
  const escaped = Math.hypot(mouseE.x-room.hole.x, mouseE.y-room.hole.y) < 36;

  drawScene();

  if(caught){ endRound(State.role==="cat"); return; }
  if(escaped){ endRound(State.role==="mouse"); return; }

  requestAnimationFrame(loop);
}

function endRound(playerWon){
  running = false;
  document.getElementById("controls").classList.remove("active");
  document.getElementById("hud").classList.remove("active");
  const overlay = document.getElementById("msgOverlay");
  const title = document.getElementById("msgTitle");
  const text = document.getElementById("msgText");
  const btn = document.getElementById("msgBtn");
  overlay.classList.add("active");
  if(playerWon){
    title.textContent = "🎉 Gewonnen!";
    text.textContent = State.role==="cat" ? "Du hast die Maus geschnappt!" : "Du hast das Loch erreicht!";
    btn.textContent = State.level<10 ? "Nächstes Level ▶" : "Nochmal von vorn ▶";
    btn.onclick = ()=>{
      overlay.classList.remove("active");
      State.level = State.level<10 ? State.level+1 : 1;
      startGame();
    };
  } else {
    title.textContent = State.role==="cat" ? "😿 Maus entkommen!" : "😿 Gefangen!";
    text.textContent = "Versuch's nochmal!";
    btn.textContent = "Nochmal ▶";
    btn.onclick = ()=>{
      overlay.classList.remove("active");
      startGame();
    };
  }
}

function startGame(){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  resize();
  setupLevel(State.level);
  canvas.classList.add("active");
  document.getElementById("controls").classList.add("active");
  document.getElementById("hud").classList.add("active");
  document.getElementById("hudLevel").textContent = "Level " + State.level;
  running = true;
  lastTime = 0;
  requestAnimationFrame(loop);
}

/* ---------- Service Worker ---------- */
if("serviceWorker" in navigator){
  window.addEventListener("load", ()=>{
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  });
}
