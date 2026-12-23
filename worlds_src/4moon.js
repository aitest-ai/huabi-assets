//META {"id":"moon","ic":"🌕","n":"中秋月宮","feed":"月餅","fi":"🥮","mine":"我的月宮","cls":"全班賞月","d":"畫玉兔和月餅，在月球上搗麻糬、烤肉。","group":"fest"}
{
let mochi=0,pound=0,sparks=0,full=0;
const Gm=()=>{const z=zone();return{mx:z.x0+z.w*.2,bx:z.x0+z.w*.8,y:z.F,k:z.cl?1.7:Math.min(1,TW/640)*1.05}};
const MEATS=[0,1,2,3].map(i=>({c:0,dx:-36+i*24}));
function palace(x,y,k){tx.save();tx.translate(x,y);tx.scale(k,k);
 for(const[w,h,yy]of[[230,70,0],[150,58,-92]]){B(-w/2,yy-h,w,h,4,'#f3e3c3',4);for(let i=-w/2+14;i<w/2-10;i+=34){B(i,yy-h+14,20,h-18,9,'#c9563f',3)}
  tx.beginPath();tx.moveTo(-w/2-34,yy-h-24);tx.quadraticCurveTo(-w/2,yy-h+2,0,yy-h-6);tx.quadraticCurveTo(w/2,yy-h+2,w/2+34,yy-h-24);tx.lineTo(w/2-4,yy-h-20);tx.lineTo(w/4,yy-h-30);tx.lineTo(-w/4,yy-h-30);tx.lineTo(-w/2+4,yy-h-20);tx.closePath();tx.fillStyle='#4c6ea8';tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.stroke()}
 E(0,-186,9,9,'#ffd43b',3);B(-34,-86,68,18,4,'#8a2f22',3);txt('廣寒宮',0,-72,13,'#ffe066',{weight:900});tx.restore()}
function osmanthus(x,y,k,t){tx.save();tx.translate(x,y);tx.scale(k,k);B(-13,-92,26,94,8,'#8a5a3b',4);for(const[a,b,r]of[[0,-130,48],[-42,-100,34],[44,-104,36],[-18,-166,30],[26,-158,30]])E(a,b,r,r*.85,'#3f8f6b',4);for(let i=0;i<34;i++){const a=rnd(i,21)*TAU,r=rnd(i,22)*58;E(Math.cos(a)*r,-128+Math.sin(a)*r*.75,3.5,3.5,'#ffd43b')}
 for(let i=0;i<5;i++){const u=(t*.12+i*.2)%1;E(-60+i*32+Math.sin(t*2+i)*8,-130+u*130,3,3,'#ffd43b')}tx.restore()}
function mortar(t,dt){const g=Gm();pound=Math.max(0,pound-dt*3.5);tx.save();tx.translate(g.mx,g.y+4);tx.scale(g.k,g.k);E(0,0,52,9,'rgba(0,0,0,.25)');
 tx.beginPath();tx.moveTo(-42,-52);tx.lineTo(42,-52);tx.quadraticCurveTo(40,-6,24,0);tx.lineTo(-24,0);tx.quadraticCurveTo(-40,-6,-42,-52);tx.fillStyle='#b5793f';tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.stroke();L(-36,-30,36,-30,3,'#8a5530');E(0,-52,42,11,'#d59a5c',3.5);E(0,-54+pound*3,30+pound*6,9-pound*3,'#fffdf4',3);
 tx.save();tx.translate(26,-92+pound*34);tx.rotate(-.55);L(0,-34,0,26,9,'#8a5530');B(-15,20,30,22,7,'#c98a4b',3.5);tx.restore();tx.restore();pill('點我搗麻糬 '+mochi+' 顆',g.mx,g.y-138*g.k,11*g.k,'#fff')}
function bbq(t,dt){const g=Gm();tx.save();tx.translate(g.bx,g.y+4);tx.scale(g.k,g.k);E(0,0,66,9,'rgba(0,0,0,.25)');L(-40,-40,-52,0,6,'#495057');L(40,-40,52,0,6,'#495057');B(-56,-58,112,26,10,'#495057',4);
 for(let i=0;i<7;i++){const x=-42+i*14;E(x,-52,5,4+Math.abs(Math.sin(t*6+i))*3,i%2?'#ff922b':'#ff6b6b')}L(-56,-60,56,-60,3,'#adb5bd');
 MEATS.forEach((m,i)=>{m.c=Math.min(1.5,m.c+dt*.07);const col=m.c<.6?'#f6a5a5':m.c<1.15?'#b5652f':'#4a3428';B(m.dx-10,-74,20,14,5,col,3);if(m.c>=.6&&m.c<1.15){txt('✓',m.dx,-78,13,'#2f9e44',{stroke:'#fff',lw:3,weight:900})}});
 for(let i=0;i<3;i++){const u=(t*.5+i*.33)%1;tx.globalAlpha=.35*(1-u);E(-20+i*22+Math.sin(u*6)*6,-84-u*50,9+u*10,9+u*10,'#e9ecef');tx.globalAlpha=1}tx.restore();pill('烤好打勾就點來吃',g.bx,g.y-120*g.k,11*g.k,'#fff')}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,'#070a24'],[.7,'#1d2a63'],[1,'#3d4c8f']]);
 for(let i=0;i<W/7;i++){tx.globalAlpha=.3+.7*Math.abs(Math.sin(t*.6+i*1.7));E(rnd(i,1)*W,rnd(i,2)*F*.8,1.3,1.3,'#fff')}tx.globalAlpha=1;
 /* 地球 */
 const ex=z.x0+z.w*.13,ey=z.cl?F-300*k:64,er=30*k;glow(ex,ey,er*2.4,'120,190,255',.45);E(ex,ey,er,er,'#4dabf7',3.5);tx.save();tx.beginPath();tx.arc(ex,ey,er,0,TAU);tx.clip();for(const[a,b,r]of[[-10,-8,12],[9,6,14],[-4,17,8]])E(ex+a*k,ey+b*k,r*k,r*k*.7,'#69db7c');tx.restore();
 palace(z.x0+z.w*.52,F-18*k,k*(z.cl?1:.95));osmanthus(z.x0+z.w*.87,F-8,k*.9,t);
 /* 月球地面 */
 tx.fillStyle='#e9e2c4';tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)tx.lineTo(x,F-10-Math.sin(x*.012/k)*6);tx.lineTo(W,H);tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.beginPath();for(let x=0;x<=W+20;x+=20)x?tx.lineTo(x,F-10-Math.sin(x*.012/k)*6):tx.moveTo(x,F-10);tx.stroke();
 for(let x=20,i=0;x<W;x+=88,i++)E(x+rnd(i,4)*40,F+10+rnd(i,5)*(H-F-22),12+rnd(i,6)*16,4+rnd(i,7)*4,'#d3caa6',2,'#b3a982')}
function over(t,dt){const z=zone();mortar(t,dt);bbq(t,dt);
 if(full>0){full-=dt;for(let i=0;i<40;i++){const u=(t*.14+rnd(i,9))%1;tx.globalAlpha=1-u;E(z.x0+rnd(i,10)*z.w+Math.sin(t*2+i)*14,z.F*(1-u),3.5,3.5,'#ffe066');tx.globalAlpha=1}}}
world('moon',{ic:'🌕',n:'中秋月宮',feed:'月餅',food:()=>{E(0,0,9,8,'#e8a13c',2.5);E(0,0,4,3.5,'#ffd98a')},
 kinds:[{id:'bunny',name:'🐰 玉兔',beh:'mbunny',hint:'畫一隻兔子，牠會在月球上蹦蹦跳。朝右邊畫。',fr:['legs','round']},
  {id:'cake',name:'🥮 月餅花紋',beh:'mcake',hint:'畫月餅上面的圖案，疊到盤子上。',fr:['bauble','fwheart']},
  {id:'fairy',name:'🧚 月宮仙子',beh:'mfairy',hint:'畫一個仙子，在天上飄。',fr:['kid','round']},
  {id:'guest',name:'🙋 賞月的人',beh:'mkid',hint:'畫自己和家人，到月球上賞月。',fr:['kid','round']},
  {id:'lamp',name:'🏮 兔子燈',beh:'glow',hint:'會發光飄來飄去。',fr:['bauble','fwstar']}],
 size:{mbunny:70,mcake:42,mfairy:82,mkid:78},
 beh:{
  mbunny:(o,dt,t)=>{const gx=wander(o,dt);gwalk(o,dt,gx,30);let h=Math.abs(Math.sin(o.hop*.8+t*2+o.ph))*26;if(o.jump>0){o.jump-=dt;h+=Math.sin(Math.max(0,1-o.jump)*Math.PI)*70}drawGround(o,dt,0,h)},
  mcake:(o,dt)=>{const z=zone(),g=Gm(),list=mine('moon','mcake'),i=list.indexOf(o),x=z.x0+z.w*.66+((i%4)-1.5)*34*g.k,y=g.y-(14+Math.floor(i/4)*26)*g.k,s=g.k*(o.jump>0?1+Math.sin(o.jump*Math.PI)*.35:1);if(o.jump>0)o.jump-=dt*2;
   if(i===0)E(z.x0+z.w*.66,g.y+2,88*g.k,10*g.k,'#c92a2a',3.5);tx.save();tx.translate(x,y);tx.scale(s,s);for(let j=0;j<12;j++){const a=j*TAU/12;E(Math.cos(a)*17,Math.sin(a)*13,6,5,'#d9913f',2.5)}E(0,0,19,15,'#f0b45c',2.5);paste(o,0,0,27,21);tx.restore();o.x=x;o.y=y;o.w=36*g.k;o.h=30*g.k},
  mfairy:(o,dt,t)=>{const z=zone();o.ph+=dt;o.x+=o.dir*18*dt;if(o.x>z.x1-30)o.dir=-1;if(o.x<z.x0+30)o.dir=1;const y=z.F-(150+Math.sin(o.ph)*26)*z.k,s=o.cl?1.4:1;
   tx.lineCap='round';for(const[c,d]of[['rgba(255,170,210,.75)',0],['rgba(160,220,255,.7)',1.6]]){tx.beginPath();for(let i=0;i<=10;i++){const px=o.x-o.dir*(i*9*s),py=y+Math.sin(t*3+i*.6+d)*(4+i*1.6)+d*5;i?tx.lineTo(px,py):tx.moveTo(px,py)}tx.lineWidth=6*s;tx.strokeStyle=c;tx.stroke()}
   glow(o.x,y,o.w*s,'255,240,200',.45);tx.drawImage(o.img,o.x-o.w*s/2,y-o.h*s/2,o.w*s,o.h*s);o.y=y;if(o.jump>0){o.jump-=dt;for(let i=0;i<3;i++)fx.push({p:1,x:o.x+(Math.random()-.5)*60,y:y+(Math.random()-.5)*60,a:1,r:3,c:'#ffe066'})}},
  mkid:(o,dt)=>{stroll(o,dt,18);if(Math.random()<dt*.07)fx.push({t:'月亮好圓！',x:o.x,y:o.y-o.h/2-4,a:1.3,c:'#ffe066'})}},
 bg,over,sky:'linear-gradient(#070a24 50%,#e9e2c4 50%)',
 act:(x,y)=>{const g=Gm();
  if(hit(x,y,g.mx,g.y-60*g.k,120*g.k,140*g.k)){pound=1;sparks++;note('咚！',g.mx-20,g.y-100*g.k,'#fff');if(sparks>=5){sparks=0;mochi++;burstAt(g.mx,g.y-60*g.k,['#fff','#ffe066'],18,40*g.k);note('麻糬做好了！',g.mx,g.y-170*g.k,'#ffe066');if(mochi%3===0){full=7;say('月宮大豐收！')}}return true}
  for(const m of MEATS){const mx=g.bx+m.dx*g.k,my=g.y-62*g.k;if(hit(x,y,mx,my,22*g.k,40*g.k)){const ok=m.c>=.6&&m.c<1.15;note(ok?'好好吃！':m.c<.6?'還沒熟':'烤焦了',mx,my-30,ok?'#8ce99a':'#ffc9c9');if(m.c>=.6){m.c=0;if(ok)burstAt(mx,my,['#ffe066'],10,30)}return true}}
  for(const o of curL())if(['mbunny','mcake','mfairy','mkid'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+14,o.h+14)){o.jump=1;return true}return false},
 hint:'點石臼連敲五下做一顆麻糬；烤肉出現打勾時點來吃。'});
}
