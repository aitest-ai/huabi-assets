//META {"id":"hal","ic":"🎃","n":"萬聖夜","feed":"糖果","fi":"🍬","mine":"我的鬼屋街","cls":"全班要糖趣","d":"畫怪物和南瓜臉，按門鈴到同學家要糖。","group":"fest"}
{
let candy=0;const open={};
const OFF=[-270,-90,90,270],HC=['#6741d9','#2b8a3e','#a61e4d','#1864ab'],SAY=['不給糖就搗蛋！','好可怕的怪物！','給你糖果～','哇！嚇我一跳','快來拿糖'];
const houseAt=i=>{const z=zone();return{x:z.x0+z.w*.5+OFF[i]*(z.cl?1.9:Math.min(1,TW/700)),y:z.F-4,k:z.cl?1.6:Math.min(1,TW/700)}};
const owners=()=>seats().filter(s=>String(s)!==String(SEAT())).slice(0,4);
function house(i,name,t){const h=houseAt(i),op=open[i]>0;tx.save();tx.translate(h.x,h.y);tx.scale(h.k,h.k);
 B(-68,-128,136,128,4,HC[i],4);P([[-86,-122],[-6+i*4,-208+(i%2)*16],[86,-122]],'#2b2140',4);B(36,-190,18,44,2,'#2b2140',3.5);
 for(const s of[-1,1]){B(s*40-15,-108,30,30,4,op?'#fff3bf':'#ffd43b',3.5);L(s*40,-108,s*40,-78,3);L(s*40-15,-93,s*40+15,-93,3)}
 B(-24,-64,48,64,18,op?'#ffe8a1':'#5c3b28',4);if(op){E(0,-34,12,13,'#ffd8a8',3);E(0,-12,17,14,'#e8590c',3);E(-4,-36,2.2,2.6,INK);E(4,-36,2.2,2.6,INK)}else{E(12,-32,3.5,3.5,'#ffd43b',2);E(-1,-46,5,5,'#adb5bd',2)}
 pill(name+'家',0,-142,12,'#fff');if(!op)txt('🔔',-38,-30,16,'#fff');tx.restore()}
function pumpkin(o,x,y,r,t,lit){tx.save();tx.translate(x,y);glow(0,0,r*2.4,'255,150,40',lit?.7:.35);for(const[a,rx]of[[-.55,.62],[.55,.62],[0,.72]])E(a*r,0,r*rx,r,'#f76707',3.5);B(-4,-r-10,8,13,2,'#2b8a3e',3);tx.drawImage(o.img,-r*.85,-r*.75,r*1.7,r*1.5);tx.restore()}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,'#0d0822'],[.6,'#35175a'],[1,'#8a3b6b']]);
 for(let i=0;i<W/14;i++){tx.globalAlpha=.3+.6*Math.abs(Math.sin(t+i));E(rnd(i,1)*W,rnd(i,2)*F*.5,1.2,1.2,'#fff')}tx.globalAlpha=1;
 const mx=z.x0+z.w*.83,my=z.cl?F-300*k:62;glow(mx,my,100*k,'255,200,90',.45);E(mx,my,38*k,38*k,'#ffc94d',3);E(mx-12*k,my-8*k,8*k,8*k,'#f0a832');E(mx+12*k,my+10*k,10*k,10*k,'#f0a832');
 tx.fillStyle='#1b0f36';tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+30;x+=30)tx.lineTo(x,F-90*k-Math.sin(x*.006/k)*34*k);tx.lineTo(W,H);tx.fill();
 /* 枯樹與墓碑（卡通） */
 for(const u of[.02,.98]){const x=z.x0+z.w*u;tx.save();tx.translate(x,F);tx.scale(k,k);L(0,0,0,-130,12,'#140b26');L(0,-80,-38,-124,7,'#140b26');L(0,-100,34,-146,7,'#140b26');L(-22,-106,-24,-138,4,'#140b26');tx.restore()}
 owners().forEach((s,i)=>house(i,NM[s],t));
 tx.fillStyle='#2f2446';tx.fillRect(0,F,W,H-F);L(0,F,W,F,4);for(let x=0,i=0;x<W;x+=46,i++){B(x,F+12+rnd(i,3)*18,30,12,6,'#43355f',2,'#1d1530')}}
function over(t,dt){const z=zone();for(const i in open)open[i]-=dt;
 for(let i=0;i<5;i++){const x=((t*(26+i*7)+i*310)%(z.W+200))-100,y=(z.cl?z.F-320*z.k:46)+i*17*z.k+Math.sin(t*2+i)*14,w=Math.sin(t*12+i)*7,s=z.k*.8;tx.save();tx.translate(x,y);tx.scale(s,s);tx.fillStyle='#0b0617';tx.beginPath();tx.moveTo(0,0);tx.quadraticCurveTo(-14,-14-w,-30,-2-w);tx.quadraticCurveTo(-20,-2,-16,6);tx.quadraticCurveTo(-8,0,0,7);tx.quadraticCurveTo(8,0,16,6);tx.quadraticCurveTo(20,-2,30,-2-w);tx.quadraticCurveTo(14,-14-w,0,0);tx.fill();E(-3,1,1.6,1.6,'#ffd43b');E(3,1,1.6,1.6,'#ffd43b');tx.restore()}
 pill('🍬 要到 '+candy+' 顆糖',z.cl?z.x0+110*z.k:70,z.cl?z.F-300*z.k:22,z.cl?22:12,'#ffe066')}
function ring(i){const h=houseAt(i);if(open[i]>0)return;const has=mine('hal','hmon').length;open[i]=2.6;const n=has?2+Math.min(3,has):1;candy+=n;note('叮咚！',h.x,h.y-90*h.k,'#fff');
 setTimeout(()=>{note(SAY[Math.random()*SAY.length|0],h.x,h.y-120*h.k,'#ffe066');for(let j=0;j<n*4;j++)fx.push({p:1,x:h.x+(Math.random()-.5)*80*h.k,y:h.y-(10+Math.random()*70)*h.k,a:1,r:6,c:['#ff6b6b','#69db7c','#4dabf7','#f783ac'][j%4]})},350)}
world('hal',{ic:'🎃',n:'萬聖夜',feed:'糖果',food:()=>{P([[-6,0],[-13,-6],[-13,6]],'#ffd43b',2.5);P([[6,0],[13,-6],[13,6]],'#ffd43b',2.5);E(0,0,7.5,7.5,'#ff6b6b',2.5);E(-2,-2,2.5,2,'#fff')},
 kinds:[{id:'mon',name:'👾 小怪物',beh:'hmon',hint:'畫一隻怪物。有怪物陪你，要到的糖更多。',fr:['legs','round']},
  {id:'ghost',name:'👻 幽靈',beh:'hghost',hint:'畫可愛的幽靈，半透明飄來飄去。',fr:['ghost','round']},
  {id:'pump',name:'🎃 南瓜臉',beh:'hpump',hint:'只要畫眼睛和嘴巴，會變成南瓜燈。',fr:['bauble','round']},
  {id:'witch',name:'🧹 掃把巫師',beh:'hwitch',hint:'畫自己，騎掃把飛過月亮。朝右邊畫。',fr:['kid','round']},
  {id:'trick',name:'🍭 變裝小朋友',beh:'hkid',hint:'畫變裝的自己。',fr:['kid','legs']}],
 frames:{ghost:['幽靈',S_(x=>{x.moveTo(140,290);x.lineTo(140,150);x.arc(240,150,100,Math.PI,0);x.lineTo(340,290);x.quadraticCurveTo(315,250,290,290);x.quadraticCurveTo(265,250,240,290);x.quadraticCurveTo(215,250,190,290);x.quadraticCurveTo(165,250,140,290)})]},
 size:{hmon:72,hghost:68,hpump:56,hwitch:66,hkid:74},snd:{hmon:'吼～好餓！',hkid:'不給糖就搗蛋！'},
 beh:{
  hmon:(o,dt)=>{stroll(o,dt,26)},
  hghost:(o,dt,t)=>{const z=zone();o.ph+=dt;o.x+=Math.sin(o.ph*.5)*30*dt;o.x=Math.max(z.x0+40,Math.min(z.x1-40,o.x));const y=z.F-(90+Math.sin(o.ph*.8)*44)*z.k,s=o.cl?1.4:1;tx.save();tx.globalAlpha=o.jump>0?.25:.82;glow(o.x,y,o.w*s,'210,230,255',.5);tx.translate(o.x,y);tx.rotate(Math.sin(o.ph*1.3)*.1);tx.drawImage(o.img,-o.w*s/2,-o.h*s/2,o.w*s,o.h*s);tx.restore();tx.globalAlpha=1;o.y=y;if(o.jump>0)o.jump-=dt*.7},
  hpump:(o,dt,t)=>{const z=zone(),i=mine('hal','hpump').indexOf(o),u=[.14,.86,.32,.68,.5,.05,.95,.41][i%8],r=27*z.k,x=z.x0+z.w*u,y=z.F+6*z.k-r;pumpkin(o,x,y,r*(o.jump>0?1+Math.sin(o.jump*Math.PI)*.3:1),t,o.jump>0);if(o.jump>0)o.jump-=dt*1.5;o.x=x;o.y=y;o.w=o.h=r*2.1},
  hwitch:(o,dt,t)=>{const z=zone(),s=o.cl?1.4:1;o.x+=o.dir*70*dt;if(o.x>z.x1+60)o.dir=-1;if(o.x<z.x0-60)o.dir=1;o.ph+=dt;const y=z.F-(225+Math.sin(o.ph*1.7)*28)*z.k;tx.save();tx.translate(o.x,y);tx.scale(o.dir*s,s);tx.rotate(o.jump>0?Math.sin(o.jump*9)*.18:-.05);if(o.jump>0)o.jump-=dt;L(-o.w*.75,14,o.w*.62,4,6,'#8a5a3b');P([[-o.w*.7,13],[-o.w*1.15,-2],[-o.w*1.05,16],[-o.w*1.15,32]],'#e8a33d',3.5);tx.drawImage(o.img,-o.w*.42,-o.h*.82,o.w*.84,o.h*.9);P([[-18,-o.h*.72],[2,-o.h*1.22],[20,-o.h*.72]],'#3b2a63',3.5);L(-25,-o.h*.72,27,-o.h*.72,6,'#3b2a63');tx.restore();o.y=y-o.h*.35},
  hkid:(o,dt)=>{stroll(o,dt,24)}},
 bg,over,sky:'linear-gradient(#0d0822 50%,#2f2446 50%)',
 act:(x,y)=>{for(const o of curL())if(['hmon','hghost','hpump','hwitch','hkid'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+14,o.h+14)){o.jump=1;if(SND[o.beh])note(SND[o.beh],o.x,o.y-o.h/2-12,'#ffe066');return true}
  for(let i=0;i<owners().length;i++){const h=houseAt(i);if(hit(x,y,h.x,h.y-70*h.k,150*h.k,150*h.k)){ring(i);return true}}return false},
 hint:'點同學家的門鈴要糖果；先畫一隻怪物陪你，糖果更多。'});
}
