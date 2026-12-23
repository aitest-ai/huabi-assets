//META {"id":"tug","ic":"🚩","n":"運動會拔河","feed":"運動飲料","fi":"🧃","mine":"我的隊伍","cls":"全班拔河賽","d":"畫隊員上場，跟著鼓聲節奏拉繩子。","group":"day"}
{
const G={on:false,pos:0,v:0,beat:0,combo:0,win:'',wins:0,lose:0,hitAt:-9,lastBeat:-1};
const PERIOD=.95;
function start(){document.activeElement&&document.activeElement.blur();Object.assign(G,{on:true,pos:0,v:0,beat:0,combo:0,win:'',lastBeat:-1,hitAt:-9});say('跟著鼓聲，圈圈縮到最小時按「拉！」');tone(520,.25,'square',.08)}
function pull(){if(!G.on){say('先按開始比賽');return}const ph=(G.beat%PERIOD)/PERIOD,d=Math.min(ph,1-ph),n=Math.round(G.beat/PERIOD);if(n===G.lastBeat){note('一拍拉一次',zone().x0+zone().w*.5,zone().F-200*zone().k,'#fff');return}G.lastBeat=n;const z=zone(),x=z.x0+z.w*.5,y=z.F-190*z.k;
 if(d<.13){G.combo++;G.v-=13+Math.min(6,G.combo);note('超棒！x'+G.combo,x,y,'#ffe066')}else if(d<.27){G.combo=0;G.v-=8;note('不錯',x,y,'#d3f9d8')}else{G.combo=0;G.v-=2;note('太早或太晚',x,y,'#ffc9c9')}}
function bg(t,dt){const z=zone(),{W,F,k}=z;sky2('#66b2ff','#e7f5ff');sunny();clouds(t);
 for(let x=0,i=0;x<W;x+=34*k,i++){B(x,F-150*k-(i%3)*5,26*k,70*k,6,['#ffc9c9','#d0ebff','#fff3bf','#d3f9d8'][i%4],2.5);E(x+13*k,F-156*k-(i%3)*5-(G.on?Math.abs(Math.sin(t*6+i))*5:0),10*k,10*k,'#ffd8a8',2.5)}
 B(-10,F-92*k,W+20,20*k,0,'#e9ecef',3);for(let x=10,i=0;x<W;x+=60*k,i++)P([[x,F-92*k],[x+14*k,F-92*k],[x+7*k,F-74*k]],['#e03131','#1c7ed6','#ffd43b'][i%3],2);
 land('#d9824f',54);for(let y=F-24*k;y<z.H;y+=30)L(0,y,W,y,2,'rgba(255,255,255,.6)');const cx=z.x0+z.w*.5;L(cx,F-52*k,cx,z.H,5,'#fff');for(const s of[-1,1])L(cx+s*z.w*.16,F-52*k,cx+s*z.w*.16,z.H,4,'#ffe066')}
function over(t,dt){const z=zone(),{F}=z,k=wk(),cx=z.x0+z.w*.5;
 if(G.on){G.beat+=dt;const n=Math.floor(G.beat/PERIOD);if(n!==G._n){G._n=n;tone(110,.18,'sine',.3)}
  G.v+=(7.5+Math.sin(G.beat*.8)*3)*dt;G.pos+=G.v*dt;G.v*=Math.pow(.3,dt);const lim=z.w*.16;
  if(Math.abs(G.pos)>=lim){G.on=false;G.win=G.pos<0?'我的隊伍贏了！':'阿奇隊贏了，再來一次！';G.pos<0?G.wins++:G.lose++;G.pos=Math.sign(G.pos)*lim;if(G.pos<0)for(let i=0;i<5;i++)burstAt(z.x0+Math.random()*z.w*.5,F-(80+Math.random()*120)*k,['#ffd43b','#ff6b6b','#69db7c'],20,50*k)}}
 const off=G.pos,ry=F-34*k,mine_=mine('tug','tmate'),strain=G.on?Math.sin(t*9)*2:0;
 L(cx+off-z.w*.42,ry,cx+off+z.w*.42,ry,9*k,'#c98a4b');L(cx+off-z.w*.42,ry,cx+off+z.w*.42,ry,2,'#8a5530');P([[cx+off-9*k,ry],[cx+off+9*k,ry],[cx+off,ry+30*k]],'#e03131',3);
 for(let i=0;i<4;i++){const x=cx+off-(74+i*52)*k+strain,o=mine_[i];if(o){tx.save();tx.translate(x,F+2);tx.rotate(G.on?-.22:G.win.startsWith('我')?0:-.02);const s=56*k,j=G.win.startsWith('我')?Math.abs(Math.sin(t*7+i))*14:0;E(0,0,s*.45,5,'rgba(0,0,0,.22)');tx.drawImage(o.img,-s/2,-s-j,s,s);tx.restore();o.x=x;o.y=F-28*k;o.w=56*k;o.h=56*k}else{tx.save();tx.translate(x,F+2);tx.rotate(G.on?-.22:0);kid(0,0,k*.95,'#e03131');tx.restore()}
  const x2=cx+off+(74+i*52)*k-strain;tx.save();tx.translate(x2,F+2);tx.rotate(G.on?.22:0);kid(0,0,k*.95,'#1c7ed6');tx.restore()}
 if(G.on){const ph=(G.beat%PERIOD)/PERIOD,x=cx,y=F-160*k;E(x,y,24*k,24*k,'#e8590c',4);txt('拉',x,y+8*k,22*k,'#fff',{weight:900});tx.beginPath();tx.arc(x,y,(24+(1-ph)*34)*k,0,TAU);tx.lineWidth=5;tx.strokeStyle=ph>.8||ph<.15?'#2f9e44':'#fff';tx.stroke()}
 else pill(G.win||'按「開始比賽」',cx,F-170*k,(z.cl?24:16),G.win?'#ffe066':'#fff');
 score('我隊 '+G.wins+' 勝　阿奇隊 '+G.lose+' 勝')}
world('tug',{ic:'🚩',n:'運動會拔河',feed:'運動飲料',food:()=>{B(-6,-9,12,18,3,'#4dabf7',2.5);B(-3,-13,6,5,1,'#fff',2)},
 kinds:[{id:'mate',name:'💪 隊員',beh:'tmate',hint:'畫你的隊員，最多四位上場拉繩子。',fr:['kid','legs']},
  {id:'cheer',name:'📣 啦啦隊',beh:'tcheer',hint:'畫幫忙加油的人。',fr:['kid','round']},
  {id:'ball',name:'🎈 加油氣球',beh:'glow',hint:'畫氣球，寫不寫字都可以。',fr:['bauble','fwheart']}],
 size:{tmate:56,tcheer:52},beh:{tmate:()=>{},tcheer:(o,dt)=>{const z=zone();o.fl=z.F+40*z.k;if(G.on&&!(o.jump>0)&&Math.random()<dt*1.5)o.jump=1;stroll(o,dt,20)}},
 bg,over,sky:'linear-gradient(#66b2ff 50%,#d9824f 50%)',act:(x,y)=>tap(x,y,['tcheer']),hint:'按「開始比賽」，看準圈圈縮到最小的時候按「拉！」。'});
if(WW==='tug'){const bar=worldBar();barBtn(bar,'🚩 開始比賽','green',start);barBtn(bar,'💪 拉！','blue',pull);addEventListener('keydown',e=>{if(e.code==='Space'&&G.on){e.preventDefault();pull()}})}
}
