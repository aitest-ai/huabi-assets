//META {"id":"dino","ic":"🦕","n":"恐龍樂園","feed":"樹葉","fi":"🌿","mine":"我的恐龍谷","cls":"全班恐龍谷","d":"畫恐龍和恐龍蛋花紋，孵蛋、挖化石。","group":"day"}
{
const FOSSIL=['頭骨','肋骨','腳骨','尾巴骨','牙齒','爪子'];
const Dn={found:[],dig:0,spot:0,erupt:0};
const nest=()=>{const z=zone();return{x:z.x0+z.w*.2,y:z.F,k:wk()}};
const site=()=>{const z=zone();return{x:z.x0+z.w*.8,y:z.F+4,k:wk()}};
function volcano(x,F,k,t){P([[x-150*k,F-40*k],[x-34*k,F-206*k],[x+34*k,F-206*k],[x+150*k,F-40*k]],'#8d6e63',4);P([[x-34*k,F-206*k],[x-20*k,F-180*k],[x-6*k,F-194*k],[x+10*k,F-172*k],[x+22*k,F-190*k],[x+34*k,F-206*k]],'#ff7043',3);for(let i=0;i<3;i++){const u=(t*.25+i/3)%1;tx.globalAlpha=.5*(1-u);E(x+Math.sin(u*5+i)*14*k,F-(214+u*70)*k,(12+u*20)*k,(10+u*16)*k,'#e9ecef');tx.globalAlpha=1}
 if(Dn.erupt>0)for(let i=0;i<26;i++){const u=(t*1.1+rnd(i,31))%1,a=(rnd(i,32)-.5)*220*k;E(x+a*u,F-206*k-Math.sin(u*Math.PI)*(60+rnd(i,33)*60)*k,4*k,4*k,i%2?'#ff922b':'#ffd43b',2)}}
function palm(x,y,k,t){L(x,y,x+8*k,y-78*k,9*k,'#8a5530');for(let i=0;i<6;i++){const a=i*TAU/6+Math.sin(t)*.05;tx.save();tx.translate(x+8*k,y-78*k);tx.rotate(a);E(26*k,0,28*k,8*k,'#2f9e44',3);tx.restore()}}
function bg(t,dt){const z=zone(),{F,k}=z;sky2('#ffb077','#ffe8cc');sunny(.1,'#ff8787');clouds(t,5);Dn.erupt=Math.max(0,Dn.erupt-dt);volcano(z.x0+z.w*.55,F,k*(z.cl?1.1:.9),t);hills(56,18,'#8bbf5a',.01,2);land('#c8a15a');palm(z.x0+z.w*.04,F-6,k,t);palm(z.x0+z.w*.95,F-14,k*1.15,t+2);
 for(let x=20,i=0;x<z.W;x+=74,i++){L(x,F+26+rnd(i,3)*18,x-4,F+14+rnd(i,3)*18,3,'#6a8f3a');L(x,F+26+rnd(i,3)*18,x+5,F+15+rnd(i,3)*18,3,'#6a8f3a')}}
function egg(o,x,y,k,t){const q=o.q||0,sh=q>0&&q<3?Math.sin(t*16)*.04*q:0;tx.save();tx.translate(x,y);tx.rotate(sh);tx.scale(k,k);E(0,-24,21,27,'#fff8e1',3.5);paste(o,0,-22,28,30);if(q>0){tx.beginPath();tx.moveTo(-19,-30);tx.lineTo(-8,-24);tx.lineTo(-2,-34);tx.lineTo(8,-25);if(q>1)tx.lineTo(18,-32);tx.lineWidth=2.5;tx.strokeStyle=INK;tx.stroke()}tx.restore()}
function over(t,dt){const g=nest(),s=site(),k=g.k,eggs=mine('dino','degg');
 E(g.x,g.y+2,86*k,14*k,'#a1743f',3.5);for(let i=0;i<16;i++)L(g.x+(rnd(i,41)-.5)*160*k,g.y-4*k+rnd(i,42)*10*k,g.x+(rnd(i,43)-.5)*160*k,g.y+rnd(i,44)*8*k,2.5,'#8a5530');
 eggs.slice(0,4).forEach((o,i)=>{const x=g.x+(i-1.5)*40*k,y=g.y-2*k;if(o.q>=3){const gr=o.gr=Math.min(1,(o.gr||0)+dt*.8),s2=k*(.5+gr*.5);tx.drawImage(o.img,x-22*s2,y-50*s2-Math.abs(Math.sin(t*5+i))*5,44*s2,44*s2);P([[x-20*k,y],[x-20*k,y-16*k],[x-10*k,y-8*k],[x,y-18*k],[x+10*k,y-8*k],[x+20*k,y-16*k],[x+20*k,y]],'#fff8e1',3)}else egg(o,x,y,k,t);o.x=x;o.y=y-26*k;o.w=44*k;o.h=56*k});
 pill(eggs.length?'點蛋三下就會孵化':'畫蛋的花紋放進巢裡',g.x,g.y+24*k,11*k,'#fff');
 E(s.x,s.y,80*s.k,14*s.k,'#9c7a45',3.5);for(let i=0;i<5;i++)E(s.x+(i-2)*28*s.k,s.y-2*s.k-Math.abs(i-2)*-2,16*s.k,9*s.k,'#b8935a',2.5);
 if(Dn.spot>0){Dn.spot-=dt;const x=s.x,y=s.y-60*s.k;glow(x,y,46*s.k,'255,240,160',.8);tx.save();tx.translate(x,y);tx.scale(s.k,s.k);L(-18,8,18,-8,8,'#fff8e1');for(const[a,b]of[[-20,5],[-16,13],[20,-5],[16,-13]])E(a,b,6,6,'#fff8e1',2.5);tx.restore();pill(Dn.found[Dn.found.length-1],x,y-32*s.k,13*s.k,'#ffe066')}
 pill('點這裡挖化石 '+Dn.found.length+'／6',s.x,s.y+22*s.k,11*s.k,'#fff')}
function dig(){const s=site();for(let i=0;i<7;i++)fx.push({p:1,x:s.x+(Math.random()-.5)*90*s.k,y:s.y-Math.random()*30*s.k,a:1,r:4,c:'#8a5530'});tone(90+Math.random()*40,.12,'square',.07);if(++Dn.dig>=4){Dn.dig=0;if(Dn.found.length<6){Dn.found.push(FOSSIL[Dn.found.length]);Dn.spot=3;tone(660,.4,'triangle');if(Dn.found.length===6){say('整副化石挖齊了！');Dn.erupt=4}}else say('化石都挖到了')}}
function walker(sp,lift){return(o,dt,t)=>{gwalk(o,dt,wander(o,dt),sp);let h=Math.abs(Math.sin(o.hop))*(Math.abs(o.vx)>5?lift:0);if(o.jump>0){o.jump-=dt*1.4;h+=Math.sin(Math.max(0,1-o.jump)*Math.PI)*34}drawGround(o,dt,Math.sin(o.hop)*.06,h);if(Math.random()<dt*.03)note('吼～',o.x,o.y-o.h/2-8,'#fff')}}
world('dino',{ic:'🦕',n:'恐龍樂園',feed:'樹葉',food:()=>{E(0,0,11,6,'#40c057',2.5);L(-8,0,8,0,1.5,'#2b8a3e')},
 kinds:[{id:'rex',name:'🦖 恐龍',beh:'drex',hint:'畫一隻恐龍，頭朝右邊。',fr:['legs','dragon']},
  {id:'baby',name:'🐣 小恐龍',beh:'dbaby',hint:'畫恐龍寶寶。',fr:['legs','round']},
  {id:'ptero',name:'🪽 翼龍',beh:'dptero',hint:'畫會飛的恐龍，朝右邊。',fr:['fish','round']},
  {id:'egg',name:'🥚 蛋的花紋',beh:'degg',hint:'畫蛋殼花紋，點三下孵出你畫的圖案。',fr:['bauble','round']},
  {id:'ex',name:'🤠 探險家',beh:'dexp',hint:'畫自己，一起去挖化石。',fr:['kid','legs']}],
 size:{drex:112,dbaby:60,dptero:76,degg:44,dexp:70},
 beh:{drex:walker(22,7),dbaby:walker(34,14),dexp:(o,dt)=>{stroll(o,dt,24)},degg:()=>{},
  dptero:(o,dt,t)=>{const z=zone(),s=o.cl?1.4:1;o.ph+=dt;o.x+=o.dir*46*dt;if(o.x>z.x1+50)o.dir=-1;if(o.x<z.x0-50)o.dir=1;const y=z.F-(186+Math.sin(o.ph*1.4)*30)*z.k,w=Math.sin(t*7+o.ph)*16;tx.save();tx.translate(o.x,y);tx.scale(o.dir*s,s);for(const d of[-1,1])P([[d*o.w*.2,-4],[d*o.w*.95,-18-w],[d*o.w*.66,10-w*.4],[d*o.w*.3,12]],'#c0a16b',3);tx.drawImage(o.img,-o.w/2,-o.h/2,o.w,o.h);tx.restore();o.y=y}},
 bg,over,sky:'linear-gradient(#ffb077 50%,#c8a15a 50%)',
 act:(x,y)=>{const s=site();if(hit(x,y,s.x,s.y-10*s.k,170*s.k,60*s.k)){dig();return true}for(const o of mine('dino','degg'))if(hit(x,y,o.x,o.y,o.w,o.h)){o.q=(o.q||0)+1;tone(400+o.q*120,.15,'triangle');if(o.q===3){note('孵出來了！',o.x,o.y-40,'#ffe066');burstAt(o.x,o.y,['#fff8e1','#ffd43b'],16,36)}return true}return tap(x,y,['drex','dbaby','dptero','dexp'],o=>{note('吼！',o.x,o.y-o.h/2-10,'#fff');tone(o.beh==='drex'?80:220,.35,'sawtooth',.08)})},
 hint:'點蛋孵化；點右邊土堆挖化石，挖齊六塊會有驚喜。'});
}
