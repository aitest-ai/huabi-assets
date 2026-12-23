//META {"id":"gdn","ic":"🌱","n":"四季菜園","feed":"肥料","fi":"🟤","mine":"我的菜園","cls":"全班菜園","d":"畫蔬果種下去，澆水看它長大，跳到兩週後收成。","group":"day"}
{
const G={season:0,weeks:0,harvest:0,rain:0};
const SE=[{n:'春',sky:['#a5d8ff','#e7f5ff'],ground:'#94d36a',hill:'#b2e08a',fall:'#ffb3c7'},{n:'夏',sky:['#4dabf7','#d0ebff'],ground:'#6fbf4d',hill:'#86cc63',fall:null},{n:'秋',sky:['#ffd8a8','#fff4e6'],ground:'#d9b45a',hill:'#e8a15a',fall:'#e8590c'},{n:'冬',sky:['#bac8d9','#f1f3f5'],ground:'#e9eef3',hill:'#d0d9e2',fall:'#fff'}];
const gk=()=>{const z=zone();return z.cl?1.5:Math.min(1,TW/640)*1.05};
const plot=i=>{const z=zone(),k=gk(),row=Math.floor(i/4),j=i%4;return{x:z.x0+z.w*(.17+j*.2+(row?0.045:0)),y:z.F-(row?0:58)*k+(row?16:0),k}};
const seed=o=>{if(o.g===undefined){o.g=.12;o.w_=0}return o};
function grow(o,n){if(o.g<1){o.g=Math.min(1,o.g+n);if(o.g>=1){o.ripe=true;const p=o.p;if(p)note('可以收成了！',p.x,p.y-90*p.k,'#ffe066')}}}
function water(o){if(o.ripe)return;const p=o.p;o.drop=1;for(let i=0;i<14;i++)fx.push({p:1,x:p.x+(Math.random()-.5)*50*p.k,y:p.y-(30+Math.random()*40)*p.k,a:.9,r:3.5,c:'#4dabf7'});grow(o,.16)}
function bg(t,dt){const z=zone(),{W,F,H,k}=z,s=SE[G.season];
 skyGrad(W,H,[[0,s.sky[0]],[.7,s.sky[1]],[1,'#fff']]);const sx=z.x0+z.w*.86,sy=z.cl?F-300*k:54;glow(sx,sy,(G.season===1?110:70)*k,'255,230,130',.65);E(sx,sy,25*k,25*k,G.season===3?'#ffe8a1':'#ffd43b');
 for(let i=0;i<W/240+1;i++){const x=(i*240+t*9)%(W+180)-90,y=(z.cl?F-290*k:50)+rnd(i,4)*44*k;tx.fillStyle='#fff';tx.beginPath();tx.arc(x,y,17*k,0,TAU);tx.arc(x+21*k,y+4*k,14*k,0,TAU);tx.arc(x-21*k,y+5*k,12*k,0,TAU);tx.fill()}
 tx.fillStyle=s.hill;tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)tx.lineTo(x,F-150*k-Math.sin(x*.008/k+2)*26*k);tx.lineTo(W,H);tx.fill();
 tx.fillStyle=s.ground;tx.fillRect(0,F-112*k,W,H-F+112*k);L(0,F-112*k,W,F-112*k,3);
 for(let x=4;x<W;x+=30*k){B(x,F-142*k,11*k,36*k,3,'#f3d9b1',2.5)}L(0,F-130*k,W,F-130*k,5*k,'#f3d9b1');
 /* 季節樹 */
 const tx0=z.x0+z.w*.04,ty=F-86*k;B(tx0-9*k,ty-64*k,18*k,66*k,5,'#8a5530',3.5);if(G.season===3){L(tx0,ty-58*k,tx0-34*k,ty-104*k,7*k,'#8a5530');L(tx0,ty-62*k,tx0+32*k,ty-110*k,7*k,'#8a5530');L(tx0,ty-60*k,tx0,ty-128*k,7*k,'#8a5530')}else for(const[a,b,r]of[[0,-108,42],[-34,-80,28],[34,-84,30]])E(tx0+a*k,ty+b*k,r*k,r*.85*k,['#ffb3c7','#40a047','#f08c00'][G.season],3.5);
 /* 田畦 */
 for(let i=0;i<8;i++){const p=plot(i);B(p.x-48*p.k,p.y-8*p.k,96*p.k,22*p.k,10,'#8d5f3c',3.5);for(let j=0;j<3;j++)L(p.x+(-30+j*30)*p.k,p.y-3*p.k,p.x+(-22+j*30)*p.k,p.y+9*p.k,2.5,'#6b4428');if(G.season===3)L(p.x-40*p.k,p.y-8*p.k,p.x+40*p.k,p.y-8*p.k,4*p.k,'#fff')}
 if(s.fall)for(let i=0;i<W/34;i++){const u=(t*(G.season===3?.07:.05)+rnd(i,11))%1;E(rnd(i,12)*W+Math.sin(t+i)*16,F*u,(G.season===3?2.6:4)*k,(G.season===3?2.6:2.6)*k,s.fall,1,G.season===3?'#ced4da':INK)}}
function over(t,dt){const z=zone(),l=mine('gdn','gcrop');G.rain=Math.max(0,G.rain-dt);
 for(let i=0;i<8;i++){const o=l[i];if(!o){const p=plot(i);tx.globalAlpha=.55;pill('空地',p.x,p.y-22*p.k,10*p.k,'#fff');tx.globalAlpha=1;continue}
  seed(o);const p=o.p=plot(i),kk=p.k;if(o.drop>0)o.drop-=dt;
  const g=o.g,h=(16+g*46)*kk,sway=Math.sin(t*1.8+i)*.05;tx.save();tx.translate(p.x,p.y-4*kk);tx.rotate(sway);
  L(0,0,0,-h*.6,4*kk,'#2f9e44');for(const s of[-1,1]){tx.save();tx.translate(s*4*kk,-h*.3);tx.rotate(s*.6);E(s*14*kk,0,(8+g*10)*kk,(4+g*4)*kk,'#51cf66',2.5);tx.restore()}
  if(g<.4)E(0,-h*.66,6*kk,8*kk,'#69db7c',2.5);else{const sz=(20+(g-.4)*70)*kk*(o.ripe?1+Math.sin(t*4+i)*.05:1);if(o.ripe)glow(0,-h*.6-sz*.35,sz,'255,240,150',.6);tx.globalAlpha=g<.7?.75:1;tx.drawImage(o.img,-sz/2,-h*.6-sz*.8,sz,sz*(o.h/o.w||1));tx.globalAlpha=1}
  tx.restore();o.x=p.x;o.y=p.y-34*kk;o.w=88*kk;o.h=80*kk;
  if(o.ripe)pill('收成！',p.x,p.y+20*kk,10*kk,'#ffe066');else{B(p.x-26*kk,p.y+16*kk,52*kk,7*kk,3,'#fff',2);tx.fillStyle='#4dabf7';tx.fillRect(p.x-25*kk,p.y+17*kk,50*kk*g,5*kk)}}
 if(G.rain>0){for(let i=0;i<z.W/12;i++){const u=(t*1.6+rnd(i,13))%1,x=rnd(i,14)*z.W;L(x,u*z.F,x-4,u*z.F+14,2,'rgba(77,171,247,.75)')}}
 pill(SE[G.season].n+'天　第 '+(G.weeks+1)+' 週　收成 '+G.harvest,z.cl?z.x0+150*z.k:104,z.cl?z.F-300*z.k:22,z.cl?22:12,'#ffe066')}
function harvest(o){const p=o.p;G.harvest++;burstAt(p.x,p.y-50*p.k,['#ffd43b','#69db7c','#fff'],24,55*p.k);note('收成 ＋1',p.x,p.y-90*p.k,'#ffe066');o.g=.12;o.ripe=false}
function skip(){G.weeks+=2;const l=mine('gdn','gcrop');l.forEach(o=>{seed(o);grow(o,.55)});G.season=Math.floor(G.weeks/4)%4;const z=zone();note('兩週後…',z.x0+z.w*.5,z.F-220*z.k,'#fff',2);say(l.length?'下次上課回來，長大了':'先畫蔬果種下去')}
world('gdn',{ic:'🌱',n:'四季菜園',feed:'肥料',food:()=>{E(0,0,8,6,'#8d5f3c',2.5);E(-2,-2,2,1.5,'#c9a37a')},
 kinds:[{id:'crop',name:'🍅 蔬果',beh:'gcrop',hint:'畫你想種的蔬菜或水果，最多種八棵。',fr:['bauble','fwheart']},
  {id:'farmer',name:'🧑‍🌾 小農夫',beh:'gfarm',hint:'畫自己，會走去幫忙澆水。朝右邊畫。',fr:['kid','legs']},
  {id:'scare',name:'🌾 稻草人',beh:'gscare',hint:'畫稻草人的臉。',fr:['bauble','round']},
  {id:'bee',name:'🐝 蜜蜂蝴蝶',beh:'gbee',hint:'畫小昆蟲，在菜園飛。朝右邊畫。',fr:['fish','round']}],
 size:{gcrop:56,gfarm:72,gscare:48,gbee:40},
 beh:{gcrop:o=>seed(o),
  gfarm:(o,dt,t)=>{const l=mine('gdn','gcrop').filter(c=>c.p&&!c.ripe);if(!o.goal||!l.includes(o.goal))o.goal=l[Math.random()*l.length|0];
   let gx;if(o.goal&&!(o.rest>0))gx=o.goal.p.x-44*o.goal.p.k;else gx=wander(o,dt);o.rest=(o.rest||0)-dt;const h=stroll(o,dt,34,gx);
   if(o.goal&&!(o.rest>0)&&Math.abs(o.x-gx)<8){water(o.goal);o.rest=4;o.goal=null;o.dir=1}
   const d=o.dir,cx0=o.x+d*(o.w*.5+8),cy0=o.fl-o.h*.34-h;tx.save();tx.translate(cx0,cy0);tx.scale(d,1);tx.rotate(o.rest>2.8?.5:0);B(-9,-8,18,16,4,'#4dabf7',2.5);L(8,-2,19,-10,4,'#4dabf7');L(-9,-4,-13,3,3,'#1c7ed6');tx.restore()},
  gscare:(o,dt,t)=>{const z=zone(),k=gk(),i=mine('gdn','gscare').indexOf(o),x=z.x0+z.w*(i%2?.07+i*.03:.95-i*.03),y=z.F+4;tx.save();tx.translate(x,y);tx.scale(k,k);tx.rotate(o.jump>0?Math.sin(o.jump*14)*.12:Math.sin(t*.9+i)*.02);if(o.jump>0)o.jump-=dt;L(0,0,0,-96,7,'#8a5530');L(-38,-70,38,-70,6,'#8a5530');P([[-24,-76],[24,-76],[18,-30],[-18,-30]],'#e8590c',3.5);for(const s of[-1,1])for(let j=0;j<3;j++)L(s*38,-70,s*(48-j*2),-78+j*9,2.5,'#f2c14e');E(0,-100,24,23,'#ffe8a1',3.5);paste(o,0,-100,38,36);P([[-32,-116],[32,-116],[0,-144]],'#e9b44c',3.5);tx.restore();o.x=x;o.y=y-80*k;o.w=60*k;o.h=150*k},
  gbee:(o,dt,t)=>{const z=zone();o.ph+=dt;o.x+=(Math.sin(o.ph*.7)*46+o.dir*20)*dt;if(o.x>z.x1-30)o.dir=-1;if(o.x<z.x0+30)o.dir=1;const y=z.F-(108+Math.sin(o.ph*1.9)*40)*z.k,s=o.cl?1.4:1;tx.save();tx.translate(o.x,y);tx.scale((Math.sin(o.ph*.7)*46+o.dir*20<0?-1:1)*s,s);for(const a of[-.4,.4])E(-4+a*10,-o.h*.5,8,6+Math.abs(Math.sin(t*22))*7,'rgba(255,255,255,.85)',2);tx.drawImage(o.img,-o.w/2,-o.h/2,o.w,o.h);tx.restore();o.y=y}},
 bg,over,sky:'linear-gradient(#a5d8ff 50%,#94d36a 50%)',
 act:(x,y)=>{for(const o of mine('gdn','gcrop'))if(o.p&&hit(x,y,o.x,o.y,o.w,o.h)){o.ripe?harvest(o):water(o);return true}for(const o of curL())if(['gscare','gfarm'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+8,o.h+8)){o.jump=1;return true}return false},
 hint:'點菜苗澆水，長大後點它收成。「兩週後」可以看下次上課的樣子。'});
if(WW==='gdn'){const bar=worldBar();barBtn(bar,'💧 全部澆水','green',()=>{const l=mine('gdn','gcrop');if(!l.length){say('先畫蔬果種下去');return}if(G.rain>0)return;G.rain=1.6;l.forEach(o=>{if(!o.ripe&&o.p)grow(o,.12)})});barBtn(bar,'📅 兩週後','blue',skip)}
}
