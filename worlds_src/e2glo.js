//META {"id":"glo","ic":"✨","n":"螢火蟲森林","feed":"露水","fi":"💧","mine":"我的森林","cls":"全班森林","d":"畫螢火蟲和森林朋友。燈一亮牠們就躲起來，關燈才看得到。","group":"day"}
{
const G_={lamp:false,dark:1,rain:0,seen:0};
function set(v){G_.lamp=v;say(v?'路燈太亮，螢火蟲看不到彼此的光':'關燈了，等一下牠們就出來')}
function tree(x,y,s,c){B(x-7*s,y-60*s,14*s,62*s,4,'#4a3322',3);for(const[a,b,r]of[[0,-108,40],[-30,-78,32],[30,-78,32]])E(x+a*s,y+b*s,r*s,r*s*.9,c,3)}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;G_.dark+=((G_.lamp?0:1)-G_.dark)*Math.min(1,dt*1.5);sky2('#0b1d35','#173b3f');for(let i=0;i<W/18;i++){tx.globalAlpha=(.3+.5*Math.abs(Math.sin(t+i)))*G_.dark;E(rnd(i,1)*W,rnd(i,2)*F*.55,1.3,1.3,'#fff')}tx.globalAlpha=1;
 glow(W*.84,H*.14,70,'255,245,200',.4);E(W*.84,H*.14,22,22,'#fff3bf',3);
 for(let x=10,i=0;x<W+80;x+=96*k,i++)tree(x,F+4,k*(1+rnd(i,5)*.5),i%2?'#153d33':'#1b4a39');
 land('#1c4636',0);tx.beginPath();tx.moveTo(0,H);tx.lineTo(0,F+34);for(let x=0;x<=W;x+=20)tx.lineTo(x,F+34+Math.sin(x*.05+t*1.6)*3);tx.lineTo(W,H);tx.fillStyle='#1d5f7a';tx.fill();for(let i=0;i<14;i++){const x=(rnd(i,7)*W+t*14)%W;L(x,F+48+rnd(i,8)*28,x+22,F+48+rnd(i,8)*28,2,'rgba(255,255,255,.3)')}
 for(let x=4;x<W;x+=26)L(x,F+30,x+Math.sin(t+x)*4,F+12,3,'#40916c')}
function over(t,dt){const z=zone(),{F,W,H,k}=z,d=G_.dark;
 for(let i=0;i<34;i++){const x=(rnd(i,11)*W+Math.sin(t*.4+i)*50+W)%W,y=F-20-rnd(i,12)*F*.45+Math.cos(t*.6+i*2)*24,a=Math.max(0,Math.sin(t*2+i*1.7))*d*d;if(a>.03){glow(x,y,13,'200,255,90',a*.8);E(x,y,2.4,2.4,'rgba(240,255,170,'+a+')')}}
 mine('glo','gfly').forEach((o,i)=>{const a=(.35+.65*Math.max(0,Math.sin(t*2.4+i)))*d;if(a>.05){glow(o.x,o.y+o.h*.3,o.w*.8,'200,255,90',a*.85);E(o.x,o.y+o.h*.34,5,5,'#efffa0',1.5)}});
 const lx=z.x0+z.w*.1;L(lx,F+14,lx,F-150*k,7,'#868e96');E(lx+8*k,F-154*k,16*k,11*k,G_.lamp?'#fff3bf':'#495057',3);if(d<.98)glow(lx+8*k,F-150*k,230*k,'255,240,170',(1-d)*.75);
 pill(G_.lamp?'燈開著：螢火蟲躲起來了':'燈關著：螢火蟲出來了',z.x0+z.w*.5,F-190*k,13*k,G_.lamp?'#ffe066':'#d8f5a2')}
world('glo',{ic:'✨',n:'螢火蟲森林',feed:'露水',food:()=>{P([[0,-10],[7,3],[-7,3]],'#a5d8ff',2.5);E(0,3,7,6,'#a5d8ff',2.5)},
 kinds:[{id:'fly',name:'✨ 螢火蟲',beh:'gfly',hint:'畫螢火蟲（面向右邊），尾巴會發光。',fr:['fish','round']},
  {id:'frog',name:'🐸 青蛙',beh:'gfrog',hint:'畫住在水邊的青蛙或小動物。',fr:['round','legs']},
  {id:'owl',name:'🦉 貓頭鷹',beh:'gowl',hint:'畫樹上的貓頭鷹。',fr:['round','bauble']}],
 size:{gfly:34,gfrog:42,gowl:46},
 beh:{gfly:(o,dt,t)=>{const z=zone();if(o.hx===undefined){o.hx=o.x||z.x0+Math.random()*z.w;o.p=Math.random()*9}o.hx+=dt*(G_.lamp?0:Math.sin(t*.3+o.p)*26);o.hx=Math.max(z.x0+30,Math.min(z.x1-30,o.hx));const ty=G_.lamp?z.F-6:z.F-90-Math.sin(t*.9+o.p)*60;o.x=o.hx+Math.cos(t*1.3+o.p)*24;o.y=(o.y||ty)+(ty-(o.y||ty))*Math.min(1,dt*2)},
  gfrog:(o,dt)=>{o.fl=zone().F+32;stroll(o,dt,12)},gowl:(o)=>{const z=zone();if(o.hx===undefined)o.hx=z.x0+z.w*(.25+Math.random()*.65);o.x=o.hx;o.y=z.F-78*z.k}},
 bg,over,sky:'linear-gradient(#0b1d35 50%,#1c4636 50%)',act:(x,y)=>{if(tap(x,y,['gfrog','gowl'],o=>note(o.beh==='gowl'?'咕咕':'呱呱',o.x,o.y-o.h/2-8,'#d8f5a2')))return true;return tap(x,y,['gfly'],o=>note('一閃一閃',o.x,o.y-20,'#efffa0'))},
 hint:'看螢火蟲要安靜、關燈、不抓牠。按開燈看看會發生什麼事。'});
if(WW==='glo'){const bar=worldBar();barBtn(bar,'💡 開路燈','',()=>set(true));barBtn(bar,'🌙 關路燈','green',()=>set(false))}
}
