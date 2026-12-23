//META {"id":"lan","ic":"🏮","n":"元宵燈會","feed":"湯圓","fi":"⚪","mine":"我的燈區","cls":"全班燈會","d":"畫花燈掛上街，猜燈謎，也能自己出題。","group":"fest"}
{
const Q=[['一口咬掉牛尾巴','（猜一個字）','告',['告','午','生']],['千里相逢','（猜一個字）','重',['重','里','逢']],['十五天','（猜一個字）','胖',['胖','明','朝']],['人在草木中','（猜一個字）','茶',['茶','休','花']],['大口吃小口','（猜一個字）','回',['回','呂','品']],['兩個月','（猜一個字）','朋',['朋','明','肚']],['身穿綠衣裳，肚裡水汪汪，生的子兒多，個個黑臉膛','（猜一種水果）','西瓜',['西瓜','芭樂','奇異果']],['千條線、萬條線，掉到水裡看不見','（猜一種天氣現象）','雨',['雨','風','霧']]].map(a=>({q:a[0],k:a[1],a:a[2],o:a[3],done:false}));
let party=0;
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const slot=i=>{const z=zone(),n=Q.length,per=Math.ceil(n/2),row=Math.floor(i/per),j=i%per;return{x:z.x0+z.w*((j+.5+(row?.25:0))/(per+.25)),y:z.F-(row?150:230)*z.k,r:19*z.k}};
function lamp(x,y,r,shape,c,t,ph,lit){tx.save();tx.translate(x,y);tx.rotate(Math.sin(t*1.5+ph)*.09);L(0,-r*2.4,0,-r,2,'#d9c38a');glow(0,0,r*2.6,lit?'255,230,120':'255,150,90',lit?.75:.35);
 if(shape===1)P([[-r*.6,-r],[r*.6,-r],[r*1.1,0],[r*.6,r],[-r*.6,r],[-r*1.1,0]],c,3.5);else if(shape===2)B(-r*.95,-r,r*1.9,r*2,6,c,3.5);else E(0,0,r*1.12,r,c,3.5);
 B(-r*.55,-r*1.22,r*1.1,r*.3,3,'#ffd43b',2.5);B(-r*.55,r*.92,r*1.1,r*.3,3,'#ffd43b',2.5);for(const a of[-.3,0,.3])L(a*r,r*1.25,a*r*1.3,r*1.9+Math.sin(t*3+a*9)*2,2.5,'#ffd43b');tx.restore()}
function gate(x,y,k){tx.save();tx.translate(x,y);tx.scale(k,k);for(const s of[-1,1]){B(s*250-12,-250,24,250,4,'#a8322b',4);B(s*250-20,-14,40,16,3,'#8d99ae',3.5)}B(-285,-264,570,28,4,'#c9402f',4);
 tx.beginPath();tx.moveTo(-305,-292);tx.quadraticCurveTo(0,-262,305,-292);tx.lineTo(280,-262);tx.lineTo(-280,-262);tx.closePath();tx.fillStyle='#2f5d50';tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.stroke();
 L(-60,-292,-60,-304,4);L(60,-292,60,-304,4);B(-92,-338,184,36,6,'#ffd43b',3.5);txt('元宵燈會',0,-312,24,'#8a1f1f',{weight:900});tx.restore()}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,'#090b2b'],[.6,'#2d1f5e'],[1,'#6b3a78']]);
 for(let i=0;i<W/9;i++){tx.globalAlpha=.3+.6*Math.abs(Math.sin(t*.7+i));E(rnd(i,1)*W,rnd(i,2)*F*.6,1.2,1.2,'#fff')}tx.globalAlpha=1;
 const mx=z.x0+z.w*.88,my=z.cl?F-300*k:56;glow(mx,my,95*k,'255,240,190',.45);E(mx,my,34*k,34*k,'#fff3c0',3,'#c9a94f');E(mx-10*k,my-6*k,7*k,7*k,'#f2df9c');E(mx+11*k,my+9*k,9*k,9*k,'#f2df9c');
 for(let x=0,i=0;x<W;x+=96*k,i++){const hh=(70+rnd(i,3)*60)*k;B(x,F-hh,80*k,hh,3,'#241a48',0);P([[x-8*k,F-hh],[x+40*k,F-hh-28*k],[x+88*k,F-hh]],'#1b1338');for(let j=0;j<3;j++)if(rnd(i*3+j,8)>.4){tx.fillStyle='#ffcf75';tx.fillRect(x+(12+j*22)*k,F-hh+18*k,10*k,13*k)}}
 gate(z.x0+z.w*.5,F-4,z.cl?1.9:Math.min(1,TW/640));
 Q.forEach((q,i)=>{const s=slot(i);L(s.x-52*k,s.y-48*k,s.x+52*k,s.y-48*k,2,'rgba(217,195,138,.6)');lamp(s.x,s.y,s.r,i%3,q.done?'#ffd43b':['#e8332f','#ff922b','#e64980'][i%3],t,i,q.done);txt(q.done?q.a:'謎',s.x,s.y+s.r*.36,q.done&&q.a.length>1?s.r*.62:s.r,q.done?'#8a1f1f':'#fff3b0',{weight:900})});
 tx.fillStyle='#4a3b63';tx.fillRect(0,F,W,H-F);L(0,F,W,F,4);for(let x=0;x<W;x+=70)B(x,F+8,64,18,5,'#584775',1.5,'#32264a');
 pill('猜中 '+Q.filter(q=>q.done).length+'／'+Q.length+' 個燈謎',z.cl?z.x0+120*k:78,z.cl?F-300*k:22,z.cl?22:12,'#ffe066');
 if(party>0){party-=dt;for(let i=0;i<60;i++){const u=(t*.3+rnd(i,9))%1;tx.fillStyle=['#ff6b6b','#ffd43b','#4dabf7','#69db7c'][i%4];tx.fillRect(z.x0+rnd(i,10)*z.w+Math.sin(t*3+i)*10,F*u,6*k,4*k)}}}
function solve(i){const q=Q[i];if(q.done){note('猜過了：'+q.a,slot(i).x,slot(i).y-30,'#ffe066');return}
 ask('🏮 燈謎',q.q+q.k,shuffle([...q.o]),q.a,()=>{q.done=true;const s=slot(i);burstAt(s.x,s.y,['#ffd43b','#fff','#ff922b'],30,60*zone().k);note('答對了！',s.x,s.y-40,'#ffe066',2);if(Q.every(x=>x.done)){party=8;say('燈謎全部猜中！')}})}
function make(){head('🏮 出燈謎給同學猜','寫題目、正確答案和兩個錯的答案。');const f=(ph,max)=>{const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);return mk('input',{placeholder:ph,maxLength:max,css:INPUT},d)};
 const q=f('題目',40),a=f('正確答案',6),b=f('錯的答案 1',6),c=f('錯的答案 2',6),foot=mk('div',{className:'bar'},box);mk('span',{className:'sp'},foot);
 barBtn(foot,'掛上去','green',()=>{const v=[q,a,b,c].map(e=>e.value.trim());if(v.some(x=>!x)){say('四格都要寫');return}if(new Set(v.slice(1)).size<3){say('三個答案要不一樣');return}
  Q[7]={q:v[0],k:'（小米出的題目）',a:v[1],o:v.slice(1),done:false};closeDlg();const s=slot(7);burstAt(s.x,s.y,['#ffd43b','#fff'],24,50);say('你的燈謎掛好了')});openDlg()}
world('lan',{ic:'🏮',n:'元宵燈會',feed:'湯圓',
 kinds:[{id:'lamp',name:'🏮 花燈',beh:'flamp',hint:'畫花燈上的圖案，掛到燈會裡。',fr:['bauble','fwheart']},
  {id:'kid',name:'🚶 提燈小朋友',beh:'fkid',hint:'畫自己，提著燈籠逛燈會。',fr:['kid','round']},
  {id:'cart',name:'🐰 拖拉花燈',beh:'fcart',hint:'畫小兔子、小魚…裝上輪子在地上滾。朝右邊畫。',fr:['legs','fish']},
  {id:'fly',name:'✨ 螢光精靈',beh:'glow',hint:'會發光飄來飄去。',fr:['fwstar','round']}],
 size:{flamp:62,fkid:80,fcart:80},snd:{fkid:'元宵快樂！'},
 beh:{
  flamp:(o,dt,t)=>{const z=zone(),i=mine('lan','flamp').indexOf(o),x=z.x0+z.w*(.08+(i%8)*.12),y=z.F-(62+(i%2)*14)*z.k,r=30*z.k;L(x,y-r*2.4,x,y-r,2,'#d9c38a');lamp(x,y,r,i%3,'#fff3d6',t,o.ph+i,o.jump>0);tx.save();tx.translate(x,y);tx.rotate(Math.sin(t*1.5+o.ph+i)*.09);paste(o,0,0,r*1.6,r*1.55);tx.restore();if(o.jump>0)o.jump-=dt;o.x=x;o.y=y;o.w=o.h=r*2.2},
  fkid:(o,dt,t)=>{const h=stroll(o,dt,22),d=o.dir,lx=o.x+d*(o.w*.5+14),ly=o.fl-o.h*.5-h;L(o.x+d*o.w*.3,ly-8,lx,ly-18,3,'#8a5530');lamp(lx,ly,10*(o.cl?1.4:1),0,'#e8332f',t,o.ph,false)},
  fcart:(o,dt,t)=>{const z=zone();gwalk(o,dt,wander(o,dt),30);const y=o.fl+4;let h=0;if(o.jump>0){o.jump-=dt*1.6;h=Math.sin(Math.max(0,1-o.jump)*Math.PI)*28}o.y=y-o.h/2-12-h;tx.save();tx.translate(o.x,y-h);glow(0,-o.h/2-12,o.w,'255,210,110',.55);tx.scale(o.dir,1);L(o.w*.5,-14,o.w*.8,-30,2,'#d9c38a');B(-o.w*.42,-16,o.w*.84,9,4,'#c9402f',3);for(const a of[-.28,.28]){E(a*o.w,-5,8,8,'#ffd43b',3);L(a*o.w,-5,a*o.w+Math.cos(t*9)*6,-5+Math.sin(t*9)*6,2)}tx.drawImage(o.img,-o.w/2,-o.h-14,o.w,o.h);tx.restore()}},
 bg,sky:'linear-gradient(#090b2b 50%,#4a3b63 50%)',
 act:(x,y)=>{for(let i=0;i<Q.length;i++){const s=slot(i);if(hit(x,y,s.x,s.y,s.r*2.6,s.r*2.6)){solve(i);return true}}return false},
 hint:'點寫著「謎」的燈籠猜燈謎。猜中會亮起來。'});
if(WW==='lan'){const bar=worldBar();barBtn(bar,'✏️ 我要出燈謎','green',make)}
}
