//META {"id":"def","ic":"🏰","n":"怪獸守城","feed":"飯糰","fi":"🍙","mine":"我的城堡","cls":"全班守城","d":"畫的角色各有能力，全班一起擋住史萊姆。","group":"day"}
{
const D={on:false,wave:0,hp:20,m:[],shots:[],left:0,gap:0,res:'',boost:0,ally:0};
const WAVES=5;
const dk=()=>{const z=zone();return z.cl?1.5:Math.min(1,TW/640)*1.05};
const castle=()=>{const z=zone();return{x:z.x0+Math.max(90*dk(),z.w*.1),y:z.F+2,k:dk()}};
const HERO={darcher:{r:420,cd:.9,dmg:1},dsword:{r:70,cd:.55,dmg:2},dmage:{r:260,cd:2,dmg:2,area:70},ddrake:{r:300,cd:1.5,dmg:2,area:40}};
function start(){if(D.on)return;Object.assign(D,{on:true,wave:0,hp:20,m:[],shots:[],res:''});nextWave();if(!curL().some(o=>HERO[o.beh]))say('先畫幾個英雄，守起來比較輕鬆')}
function nextWave(){D.wave++;D.left=4+D.wave*3;D.gap=.3;const z=zone();note('第 '+D.wave+' 波！',z.x0+z.w*.5,z.F-220*z.k,'#ffe066',2)}
function hurt(s,dmg){s.hp-=dmg;s.flash=.15;if(s.hp<=0&&!s.dead){s.dead=true;burstAt(s.x,s.y-18*s.r/20,[s.c,'#fff'],10,30);note('啵！',s.x,s.y-40,'#fff')}}
function slime(s,t){const sq=1+Math.sin(t*7+s.ph)*.12,r=s.r;tx.save();tx.translate(s.x,s.y);E(0,2,r*1.1,5,'rgba(0,0,0,.2)');tx.scale(2-sq,sq);tx.beginPath();tx.moveTo(-r,0);tx.bezierCurveTo(-r*1.1,-r*1.3,-r*.3,-r*1.7,0,-r*1.7);tx.bezierCurveTo(r*.3,-r*1.7,r*1.1,-r*1.3,r,0);tx.closePath();tx.fillStyle=s.flash>0?'#fff':s.c;tx.fill();tx.lineWidth=3.5;tx.strokeStyle=INK;tx.stroke();
 if(s.boss)P([[-r*.55,-r*1.5],[-r*.55,-r*2.05],[-r*.2,-r*1.75],[0,-r*2.2],[r*.2,-r*1.75],[r*.55,-r*2.05],[r*.55,-r*1.5]],'#ffd43b',3);
 for(const e of[-.34,.34]){E(e*r-r*.15,-r*.85,r*.2,r*.24,'#fff',2);E(e*r-r*.2,-r*.83,r*.1,r*.13,INK)}tx.beginPath();tx.arc(-r*.15,-r*.45,r*.18,.1,Math.PI-.1);tx.lineWidth=2.5;tx.stroke();tx.restore();
 if(s.hp<s.max){B(s.x-r,s.y-r*2.5-4,r*2,6,3,'#fff',2);tx.fillStyle='#e03131';tx.fillRect(s.x-r+1,s.y-r*2.5-3,(r*2-2)*Math.max(0,s.hp/s.max),4)}}
function castleDraw(t){const c=castle(),flags=mine('def','dflag').slice(-2);tx.save();tx.translate(c.x,c.y);tx.scale(c.k,c.k);E(0,0,84,9,'rgba(0,0,0,.2)');
 B(-56,-120,112,120,4,'#adb5bd',4);for(let i=0;i<5;i++)B(-58+i*25,-138,16,22,2,'#adb5bd',3.5);
 for(const s of[-1,1]){B(s*56-20,-168,40,168,3,'#ced4da',4);P([[s*56-28,-166],[s*56,-216],[s*56+28,-166]],s<0?'#e8590c':'#1c7ed6',4);B(s*56-7,-140,14,20,7,'#495057',3)}
 B(-22,-56,44,56,18,'#8a5530',4);L(0,-56,0,0,3);for(let r=0;r<5;r++)for(let i=0;i<4;i++)L(-44+i*28+(r%2)*10,-104+r*22,-32+i*28+(r%2)*10,-104+r*22,2,'#868e96');
 flags.forEach((o,i)=>{const x=i?56:-56;L(x,-216,x,-252,3,'#495057');tx.save();tx.translate(x+22,-240);tx.rotate(Math.sin(t*3+i)*.06);B(-21,-14,42,30,3,'#fff',2.5);paste(o,0,1,36,26);tx.restore();o.x=c.x+(x+22)*c.k;o.y=c.y-240*c.k;o.w=42*c.k;o.h=30*c.k});
 tx.restore();pill('城堡 ❤ '+D.hp,c.x+8*c.k,c.y-268*c.k,12*c.k,D.hp<7?'#ffc9c9':'#fff')}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,D.on?'#5f6caf':'#74c0fc'],[.7,D.on?'#f3b6a0':'#e7f5ff'],[1,'#fff4e6']]);const sx=z.x0+z.w*.86,sy=z.cl?F-300*k:56;glow(sx,sy,80*k,'255,225,130',.6);E(sx,sy,24*k,24*k,'#ffd43b');
 for(let i=0;i<W/250+1;i++){const x=(i*250+t*8)%(W+180)-90,y=(z.cl?F-285*k:50)+rnd(i,4)*44*k;tx.fillStyle='#fff';tx.beginPath();tx.arc(x,y,17*k,0,TAU);tx.arc(x+21*k,y+4*k,14*k,0,TAU);tx.arc(x-21*k,y+5*k,12*k,0,TAU);tx.fill()}
 const hill=(base,amp,c,f,p)=>{tx.fillStyle=c;tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)tx.lineTo(x,F-base*k-Math.sin(x*f/k+p)*amp*k);tx.lineTo(W,H);tx.fill()};
 hill(120,30,'#a9d18e',.008,1);hill(62,22,'#7fbf63',.011,4);
 for(let x=60,i=0;x<W;x+=170*k,i++){const y=F-(62+rnd(i,6)*20)*k;B(x-3*k,y-14*k,6*k,22*k,2,'#8a5530',2);P([[x-18*k,y-10*k],[x,y-52*k],[x+18*k,y-10*k]],'#2b8a3e',3)}
 tx.fillStyle='#8ccf68';tx.fillRect(0,F-12,W,H-F+12);L(0,F-12,W,F-12,3);tx.fillStyle='#e0c08a';tx.fillRect(0,F-6,W,24);L(0,F+18,W,F+18,2,'#b89766');
 for(let x=15,i=0;x<W;x+=64,i++){E(x+rnd(i,3)*30,F+5+rnd(i,7)*8,5,2.5,'#c9a873');L(x,F+38,x+3,F+30,3,'#5f9e45')}}
function over(t,dt){const z=zone(),c=castle(),k=c.k;castleDraw(t);D.boost=Math.max(0,D.boost-dt);
 if(D.on){D.gap-=dt;if(D.left>0&&D.gap<=0){D.left--;D.gap=Math.max(.45,1.5-D.wave*.22);const boss=D.wave===WAVES&&D.left===0,r=(boss?38:15+Math.random()*6)*k,hp=boss?30:1+D.wave+(Math.random()<.3?1:0);D.m.push({x:z.x1+40,y:z.F+8,r,hp,max:hp,boss,sp:(boss?16:30+Math.random()*16+D.wave*2)*k,c:boss?'#7048e8':['#40c057','#4dabf7','#f783ac','#ffa94d'][Math.random()*4|0],ph:Math.random()*6,flash:0,hit:0})}}
 for(const s of D.m){s.flash-=dt;const stop=c.x+80*k;if(s.x>stop)s.x-=s.sp*dt;else{s.hit-=dt;if(s.hit<=0&&D.on){s.hit=1.3;D.hp=Math.max(0,D.hp-(s.boss?3:1));note('咚！',c.x+70*k,z.F-70*k,'#ffc9c9')}}if(!s.dead)slime(s,t)}
 D.shots=D.shots.filter(p=>{p.t+=dt*p.sp;const u=Math.min(1,p.t),tg=p.tg,x=p.x0+(tg.x-p.x0)*u,y=p.y0+(tg.y-tg.r*.8-p.y0)*u-Math.sin(u*Math.PI)*p.arc;
  if(p.type==='darcher'){const a=Math.atan2(tg.y-p.y0,tg.x-p.x0)+(u-.5)*1.2;L(x-Math.cos(a)*14,y-Math.sin(a)*14,x+Math.cos(a)*8,y+Math.sin(a)*8,3,'#6b4a33');E(x+Math.cos(a)*9,y+Math.sin(a)*9,3,3,'#868e96',2)}else if(p.type==='dmage'){glow(x,y,20,'180,140,255',.8);E(x,y,7,7,'#b197fc',2.5)}else{glow(x,y,22,'255,160,60',.8);E(x,y,9,8,'#ff922b',2.5)}
  if(u>=1){const h=HERO[p.type];if(h.area){for(const s of D.m)if(!s.dead&&Math.abs(s.x-tg.x)<h.area*k)hurt(s,h.dmg);burstAt(tg.x,tg.y-tg.r,p.type==='dmage'?['#b197fc','#fff']:['#ff922b','#ffd43b'],12,h.area*k*.6)}else hurt(tg,h.dmg);return false}return true});
 D.m=D.m.filter(s=>!s.dead);
 if(D.on){if(D.hp<=0){D.on=false;D.res='城門要修一下，再來一次！';D.m=[];D.shots=[]}else if(D.left===0&&!D.m.length){if(D.wave>=WAVES){D.on=false;D.res='🏆 守城成功！';for(let i=0;i<6;i++)burstAt(c.x+Math.random()*z.w*.8,z.F-(80+Math.random()*140)*k,['#ffd43b','#ff6b6b','#69db7c','#4dabf7'],18,50*k)}else nextWave()}}
 /* 全班模式：同學的小幫手 */
 if(z.cl){D.ally-=dt;const names=seats().filter(s=>String(s)!==String(SEAT())).slice(0,3);names.forEach((s,i)=>{const x=c.x+(300+i*62)*k,y=z.F+6;E(x,y,18*k,5*k,'rgba(0,0,0,.2)');E(x,y-24*k,17*k,20*k,['#ffa94d','#74c0fc','#b197fc'][i],3);E(x+3*k,y-28*k,2.5,3,INK);E(x+11*k,y-28*k,2.5,3,INK);L(x+16*k,y-40*k,x+16*k,y-8*k,3,'#8a5530');pill(NM[s],x,y+22*k,10*k,'#fff')});
  if(D.on&&D.ally<=0&&D.m.length){D.ally=.9;const i=Math.random()*3|0;D.shots.push({type:'darcher',x0:c.x+(300+i*62)*k,y0:z.F-32*k,tg:D.m[0],t:0,sp:2.4,arc:40*k})}}
 const msg=D.res||(D.on?'第 '+D.wave+'／'+WAVES+' 波':'按「開始守城」');pill(msg,z.x0+z.w*.55,z.cl?z.F-270*z.k:26,(z.cl?22:13),D.res?'#ffe066':'#fff')}
function hero(o,dt,t,type){const z=zone(),k=dk(),c=castle(),h=HERO[type],list=mine('def',type),i=list.indexOf(o),idx=Object.keys(HERO).indexOf(type);
 const tg=D.m.filter(s=>s.x<z.x1+10).sort((a,b)=>a.x-b.x)[0];
 let home=c.x+({darcher:104,dsword:210,dmage:156,ddrake:250}[type]+i*46)*k;
 o.fire=(o.fire||0)-dt*(D.boost>0?2:1);
 if(o.jump>0)o.jump-=dt*1.6;
 const hop=o.jump>0?Math.sin(Math.max(0,1-o.jump)*Math.PI)*26:0;
 if(type==='dsword'){const goal=tg&&D.on?Math.min(tg.x-tg.r-o.w*.4,z.x1-60):home;gwalk(o,dt,goal,90);const y=drawGround(o,dt,o.fire>.35?.22:0,hop+Math.abs(Math.sin(o.hop))*(Math.abs(o.vx)>5?5:0));o.dir=1;tx.save();tx.translate(o.x+o.w*.55,o.y);tx.rotate(o.fire>.35?1.5:.4);B(-3,-30*k,6,32*k,2,'#e9ecef',2.5);L(-9,2,9,2,5,'#ffd43b');tx.restore();if(tg&&o.fire<=0&&tg.x-o.x<h.r*k){o.fire=h.cd;hurt(tg,h.dmg)}return}
 let x,y;
 if(type==='ddrake'){x=home+Math.sin(t*1.3+o.ph)*24*k;y=z.F-(150+Math.sin(t*2+o.ph)*14)*k-hop;const w=Math.sin(t*9)*12;for(const s of[-1,1]){P([[x+s*o.w*.3,y],[x+s*(o.w*.9),y-22-w],[x+s*(o.w*.8),y+10-w*.4]],'#a9e34b',3)}tx.drawImage(o.img,x-o.w/2,y-o.h/2,o.w,o.h)}
 else{x=home;const lift=type==='darcher'?(i%2?0:0)+118*k:0;y=z.F-lift-o.h/2-hop+Math.sin(t*3+o.ph)*1.5;if(!lift)E(x,z.F+4,o.w*.4,5,'rgba(0,0,0,.2)');else B(x-o.w*.5,z.F-lift+2,o.w,8,3,'#8a5530',3);if(lift){L(x-o.w*.35,z.F-lift+8,x-o.w*.35,z.F,4,'#8a5530');L(x+o.w*.35,z.F-lift+8,x+o.w*.35,z.F,4,'#8a5530')}
  tx.drawImage(o.img,x-o.w/2,y-o.h/2,o.w,o.h);if(type==='darcher'){tx.beginPath();tx.arc(x+o.w*.45,y,13*k,-1.3,1.3);tx.lineWidth=3.5;tx.strokeStyle='#8a5530';tx.stroke();L(x+o.w*.45+3*k,y-12*k,x+o.w*.45+3*k,y+12*k,1.5)}else{L(x+o.w*.55,y+o.h*.4,x+o.w*.55,y-o.h*.5,4,'#8a5530');glow(x+o.w*.55,y-o.h*.55,18,'180,140,255',o.fire>1.4?.9:.4);E(x+o.w*.55,y-o.h*.55,6,6,'#b197fc',2.5)}}
 o.x=x;o.y=y;
 if(tg&&D.on&&o.fire<=0&&tg.x-x<h.r*k){o.fire=h.cd;D.shots.push({type,x0:x+o.w*.4,y0:y-(type==='dmage'?o.h*.5:0),tg,t:0,sp:type==='darcher'?2.6:1.6,arc:(type==='darcher'?50:20)*k})}}
world('def',{ic:'🏰',n:'怪獸守城',feed:'飯糰',food:()=>{P([[0,-10],[11,8],[-11,8]],'#fff',2.5);B(-4,1,8,7,1,'#2b3a2b')},
 kinds:[{id:'arch',name:'🏹 弓箭手',beh:'darcher',hint:'射得最遠。站在木台上。朝右邊畫。',fr:['kid','round']},
  {id:'sword',name:'⚔️ 劍士',beh:'dsword',hint:'衝上前近戰，打得快又重。',fr:['kid','legs']},
  {id:'mage',name:'🔮 法師',beh:'dmage',hint:'魔法球一次打到一群。',fr:['kid','round']},
  {id:'drake',name:'🐉 飛龍',beh:'ddrake',hint:'在天上噴火球。朝右邊畫。',fr:['fish','round']},
  {id:'flag',name:'🚩 城堡旗子',beh:'dflag',hint:'畫你們的隊徽，插在城堡上。',fr:['bauble','fwstar']}],
 size:{darcher:52,dsword:66,dmage:58,ddrake:72,dflag:40},
 beh:{darcher:(o,dt,t)=>hero(o,dt,t,'darcher'),dsword:(o,dt,t)=>hero(o,dt,t,'dsword'),dmage:(o,dt,t)=>hero(o,dt,t,'dmage'),ddrake:(o,dt,t)=>hero(o,dt,t,'ddrake'),dflag:()=>{}},
 bg,over,sky:'linear-gradient(#74c0fc 50%,#8ccf68 50%)',
 act:(x,y)=>{for(const s of D.m)if(hit(x,y,s.x,s.y-s.r*.8,s.r*2.6,s.r*2.6)){hurt(s,1);return true}for(const o of curL())if(HERO[o.beh]&&hit(x,y,o.x,o.y,o.w+10,o.h+10)){o.jump=1;return true}return false},
 hint:'先畫幾個英雄再按「開始守城」。也可以直接點史萊姆幫忙打。'});
if(WW==='def'){const bar=worldBar();barBtn(bar,'⚔️ 開始守城','green',start);barBtn(bar,'📣 大家加油','blue',()=>{if(!D.on){say('開始守城後才能用');return}if(D.used===D.wave){say('每一波只能喊一次');return}D.used=D.wave;D.boost=4;const z=zone();note('攻擊加快！',z.x0+z.w*.4,z.F-200*z.k,'#ffe066',2)})}
}
