//META {"id":"wx","ic":"🌦","n":"天氣實驗室","feed":"陽光","fi":"☀️","mine":"我的天空","cls":"全班氣象台","d":"自己控制太陽、雨、雪和風，看彩虹怎麼出現。","group":"learn"}
{
const W0={m:'sun',wind:0,temp:28,wet:0,snow:0,bow:0,flash:0,seen:new Set(['sun'])};
const NAME={sun:'晴天',cloud:'陰天',rain:'下雨',storm:'雷雨',snow:'下雪'};
function setW(m){const prev=W0.m;W0.m=m;W0.seen.add(m);if(m!=='sun'&&m!=='cloud')W0.bow=0;if((prev==='rain'||prev==='storm')&&m==='sun'){W0.bow=14;say('雨停出太陽，彩虹出現了！')}if(m==='storm')W0.flash=.3}
function cloudShape(x,y,s,c){tx.fillStyle=c;tx.beginPath();tx.arc(x,y,22*s,0,TAU);tx.arc(x+28*s,y+6*s,18*s,0,TAU);tx.arc(x-28*s,y+7*s,16*s,0,TAU);tx.arc(x+8*s,y-12*s,18*s,0,TAU);tx.fill()}
function bg(t,dt){const z=zone(),{W,F,H,k}=z,m=W0.m,dark=m==='storm'?2:m==='rain'||m==='cloud'||m==='snow'?1:0;
 const goal={sun:30,cloud:24,rain:21,storm:19,snow:-2}[m];W0.temp+=(goal-W0.temp)*Math.min(1,dt*.7);
 W0.wet=Math.max(0,Math.min(1,W0.wet+(m==='rain'||m==='storm'?dt*.14:-dt*.05)));W0.snow=Math.max(0,Math.min(1,W0.snow+(m==='snow'?dt*.12:-dt*(W0.temp>10?.2:.03))));
 sky2(['#74c0fc','#8a9bb3','#3d4663'][dark],['#e7f5ff','#cfd8e3','#7c859c'][dark]);
 if(!dark){sunny(.87);const sx=z.x0+z.w*.87,sy=z.cl?F-300*k:54;for(let i=0;i<10;i++){const a=i*TAU/10+t*.3;L(sx+Math.cos(a)*32*k,sy+Math.sin(a)*32*k,sx+Math.cos(a)*44*k,sy+Math.sin(a)*44*k,4,'#ffd43b')}}
 if(W0.bow>0){W0.bow-=dt;const cx=z.x0+z.w*.5,cy=F-40*k;tx.globalAlpha=Math.min(.8,W0.bow/3);['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#748ffc','#b197fc'].forEach((c,i)=>{tx.beginPath();tx.arc(cx,cy,(230-i*11)*k,Math.PI,TAU);tx.lineWidth=11*k;tx.strokeStyle=c;tx.stroke()});tx.globalAlpha=1}
 const n=dark?Math.ceil(W/120)+2:Math.ceil(W/300);for(let i=0;i<n;i++){const x=((i*(W+200)/n+t*(12+W0.wind*120))%(W+200)+W+200)%(W+200)-100,y=(z.cl?F-300*k:50)+rnd(i,4)*34*k;cloudShape(x,y,k*(dark?1.3:1),['#fff','#adb8c9','#5c657e'][dark])}
 hills(62,22,W0.snow>.5?'#e9eef3':'#8fcb6b',.009,1);land(W0.snow>.5?'#f8f9fa':'#7fbf5a',6);
 const hx=z.x0+z.w*.14;tx.save();tx.translate(hx,F);tx.scale(k,k);B(-40,-74,80,74,3,'#ffd8a8',4);P([[-52,-72],[0,-112],[52,-72]],W0.snow>.4?'#f1f3f5':'#c0392b',4);B(-11,-34,22,34,2,'#8a5530',2.5);for(const s of[-1,1])B(s*26-8,-58,16,16,2,dark?'#ffe066':'#d0ebff',2.5);tx.restore();
 const tx1=z.x0+z.w*.9,bend=W0.wind*26+Math.sin(t*(2+W0.wind*7))*(2+W0.wind*7);L(tx1,F,tx1+bend*.3,F-70*k,13*k,'#8a5530');for(const[a,b,r]of[[0,-100,38],[-30,-78,24],[30,-80,26]])E(tx1+a*k+bend*k*.6,F+b*k,r*k,r*.85*k,W0.snow>.5?'#d9e8dc':'#40a047',3.5);
 if(W0.wet>.05){tx.globalAlpha=Math.min(1,W0.wet*1.2);for(const[u,r]of[[.36,44],[.66,60]]){E(z.x0+z.w*u,F+24,r*k*W0.wet,8*k*W0.wet,'#74c0fc',2,'#4dabf7')}tx.globalAlpha=1}
 if(W0.snow>.3){const x=z.x0+z.w*.74,s=k*Math.min(1,W0.snow);E(x,F-16*s,22*s,20*s,'#fff',3.5);E(x,F-46*s,15*s,14*s,'#fff',3.5);E(x-5*s,F-49*s,2,2.5,INK);E(x+5*s,F-49*s,2,2.5,INK);P([[x,F-44*s],[x+14*s,F-42*s],[x,F-40*s]],'#ff922b',2)}}
function over(t,dt){const z=zone(),{W,F,k}=z,m=W0.m,wd=W0.wind;
 if(m==='rain'||m==='storm'){const n=(m==='storm'?1.8:1)*W/9;for(let i=0;i<n;i++){const u=(t*1.7+rnd(i,13))%1,x=(rnd(i,14)*W+u*wd*160)%W;L(x,u*(F+20),x-4-wd*10,u*(F+20)+13,2,'rgba(60,140,220,.75)')}}
 if(m==='snow')for(let i=0;i<W/8;i++){const u=(t*.14+rnd(i,15))%1,x=((rnd(i,16)*W+Math.sin(t+i)*20+u*wd*300)%W+W)%W;E(x,u*(F+16),3,3,'#fff',1,'#adb5bd')}
 if(wd>0)for(let i=0;i<8;i++){const x=(t*420+rnd(i,17)*W*2)%(W+100)-50,y=F*(.2+rnd(i,18)*.6);tx.globalAlpha=.6;L(x,y,x+46,y,3,'#fff');tx.globalAlpha=1}
 if(m==='storm'){W0.flash-=dt;if(W0.flash<-3-Math.random()*3){W0.flash=.3;W0.bx=z.x0+z.w*(.2+Math.random()*.6);tone(60,.7,'sawtooth',.12)}if(W0.flash>0){const x=W0.bx||z.x0+z.w*.5,y=(z.cl?F-290*k:60);P([[x,y],[x-22*k,y+60*k],[x-4*k,y+60*k],[x-28*k,y+130*k],[x+22*k,y+44*k],[x+4*k,y+44*k],[x+18*k,y]],'#ffe066',3);tx.fillStyle='rgba(255,255,255,'+(W0.flash*.9).toFixed(2)+')';tx.fillRect(0,0,W,z.H)}}
 score(NAME[m]+'　'+Math.round(W0.temp)+'°C'+(wd?'　有風':''))}
const person=(o,dt,t)=>{const z=zone(),m=W0.m,wet=m==='rain'||m==='storm';stroll(o,dt,wet?40:22);if(wet){const x=o.x,y=o.y-o.h*.62;L(x+4,y,x+4,y+o.h*.55,3,'#495057');tx.beginPath();tx.arc(x+4,y,o.w*.66,Math.PI,TAU);tx.closePath();tx.fillStyle=['#e03131','#1c7ed6','#f08c00','#9c36b5'][(o.w*7|0)%4];tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}
 if(Math.random()<dt*.05)fx.push({t:{sun:'好熱喔',cloud:'涼涼的',rain:'下雨了',storm:'快躲雨',snow:'好冷喔'}[m],x:o.x,y:o.y-o.h/2-14,a:1.3,c:'#1f2a44'})};
world('wx',{ic:'🌦',n:'天氣實驗室',feed:'陽光',food:()=>{E(0,0,6,6,'#ffd43b',2.5);for(let i=0;i<6;i++){const a=i*TAU/6;L(Math.cos(a)*8,Math.sin(a)*8,Math.cos(a)*12,Math.sin(a)*12,2,'#f08c00')}},
 kinds:[{id:'man',name:'🚶 小朋友',beh:'xman',hint:'畫自己，下雨會撐傘。',fr:['kid','legs']},
  {id:'frog',name:'🐸 雨天朋友',beh:'xfrog',hint:'畫青蛙或蝸牛，下雨時最開心。',fr:['legs','round']},
  {id:'kite',name:'🪁 風箏',beh:'xkite',hint:'畫風箏圖案，有風就飛很高。',fr:['fwstar','bauble']}],
 size:{xman:68,xfrog:44,xkite:54},
 beh:{xman:person,xfrog:(o,dt,t)=>{const wet=W0.m==='rain'||W0.m==='storm';gwalk(o,dt,wander(o,dt),wet?40:8);let h=wet?Math.abs(Math.sin(t*6+o.ph))*18:0;if(o.jump>0){o.jump-=dt*1.6;h+=Math.sin(Math.max(0,1-o.jump)*Math.PI)*34}drawGround(o,dt,0,h)},
  xkite:(o,dt,t)=>{const z=zone(),i=mine('wx','xkite').indexOf(o),k=wk(),ax=z.x0+z.w*(.34+(i%4)*.13),up=W0.wind?1:0;o.up=(o.up||0)+(up-(o.up||0))*Math.min(1,dt);const x=ax+o.up*90*k+Math.sin(t*2+i)*12*o.up,y=z.F-26*k-o.up*(150+(i%2)*30)*k+Math.sin(t*3+i)*6*o.up,s=54*k;L(ax,z.F+6,x,y+s*.4,1.5,'#495057');tx.save();tx.translate(x,y);tx.rotate(Math.sin(t*2.6+i)*.14*o.up+(1-o.up)*1.1);P([[0,-s*.7],[s*.55,0],[0,s*.7],[-s*.55,0]],'#fff3bf',3);tx.drawImage(o.img,-s*.38,-s*.4,s*.76,s*.76);for(let j=1;j<4;j++)E(Math.sin(t*5+j)*5,s*.7+j*11,4,3,['#ff6b6b','#4dabf7','#69db7c'][j-1],2);tx.restore();o.x=x;o.y=y;o.w=o.h=s}},
 bg,over,sky:'linear-gradient(#74c0fc 50%,#7fbf5a 50%)',act:(x,y)=>tap(x,y,['xman','xfrog'],o=>note(o.beh==='xfrog'?'呱！':'哈囉',o.x,o.y-o.h/2-8,'#1f2a44')),
 hint:'試試看：先下雨，再按晴天，會發生什麼事？'});
if(WW==='wx'){const bar=worldBar();[['☀️ 晴天','sun'],['☁️ 陰天','cloud'],['🌧 下雨','rain'],['⛈ 雷雨','storm'],['❄️ 下雪','snow']].forEach(([n,m],i)=>barBtn(bar,n,i%2?'blue':'green',()=>setW(m)));const b=barBtn(bar,'🌬 吹風','',()=>{W0.wind=W0.wind?0:1;b.textContent=W0.wind?'🍃 停風':'🌬 吹風'})}
}
