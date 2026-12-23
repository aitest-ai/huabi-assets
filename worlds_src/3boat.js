//META {"id":"boat","ic":"🐉","n":"端午龍舟","feed":"粽子","fi":"🍙","mine":"我的河岸","cls":"全班龍舟賽","d":"畫龍頭和划手，打字越快船划越快。","group":"fest"}
{
const WORDS=['粽子','龍舟','端午節','划船','打鼓','加油','冠軍','香包','艾草','團結','河水','勝利','旗子','夥伴'];
const R={on:false,t:0,me:0,a:0,b:0,word:'',v:0,win:'',combo:0};let ui={};
const next=()=>{let w;do{w=WORDS[Math.random()*WORDS.length|0]}while(w===R.word);R.word=w;if(ui.w)ui.w.textContent='打：'+w};
function start(){Object.assign(R,{on:true,t:0,me:0,a:0,b:0,v:0,win:'',combo:0});next();if(ui.i){ui.i.value='';ui.i.focus()}say('比賽開始！')}
function push(n){if(!R.on)return;R.v+=n}
const lanes=()=>{const z=zone();return[{y:z.F-132*z.k,s:.78},{y:z.F-86*z.k,s:.88},{y:z.F-30*z.k,s:1}]};
const posX=p=>{const z=zone(),a=z.x0+z.w*.18,b=z.x0+z.w*.8;return a+(b-a)*Math.min(100,p)/100};
function boat(x,y,s,hull,name,t,speed,heads,rowers){tx.save();tx.translate(x,y+Math.sin(t*2.4+y)*2);tx.scale(s,s);
 for(let i=0;i<4;i++){const px=-52+i*30,sw=Math.sin(t*(3+speed*2)+i*.5);if(rowers&&rowers.length){const o=rowers[i%rowers.length];paste(o,px+sw*4,-34,34,40)}else{B(px-9+sw*3,-38,18,26,7,['#e03131','#1c7ed6','#2f9e44','#f08c00'][i],3);E(px+sw*5,-46,9,9,'#ffd8a8',3);B(px-9+sw*5,-56,18,6,3,'#fff',2)}}
 tx.beginPath();tx.moveTo(-86,-30);tx.quadraticCurveTo(-72,-14,-56,-16);tx.lineTo(64,-16);tx.quadraticCurveTo(84,-16,90,-32);tx.quadraticCurveTo(86,6,56,12);tx.lineTo(-52,12);tx.quadraticCurveTo(-78,6,-86,-30);tx.fillStyle=hull;tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.lineJoin='round';tx.stroke();
 L(-60,-4,66,-4,4,'#ffd43b');for(let i=0;i<9;i++){tx.beginPath();tx.arc(-52+i*14,5,6,Math.PI,0);tx.lineWidth=2.5;tx.strokeStyle='#ffd43b';tx.stroke()}
 for(let i=0;i<4;i++){const px=-46+i*30,a=Math.sin(t*(3+speed*2)+i*.5)*.55;tx.save();tx.translate(px,-6);tx.rotate(a);L(0,0,0,28,4,'#8a5530');E(0,32,5,10,'#c98a3c',2.5);tx.restore()}
 P([[-84,-28],[-112,-52],[-100,-30],[-114,-26],[-82,-18]],'#2f9e44',3.5);
 if(heads){paste(heads,104,-42,66,62)}else{E(100,-42,22,19,'#2f9e44',3.5);E(116,-36,12,9,'#8ce99a',3);E(98,-48,6,7,'#fff',2.5);E(100,-47,2.6,3,INK);L(92,-58,82,-76,4,'#ffd43b');L(104,-60,106,-80,4,'#ffd43b');tx.beginPath();tx.moveTo(122,-34);tx.quadraticCurveTo(136,-28,130,-18);tx.lineWidth=2.5;tx.strokeStyle='#e03131';tx.stroke()}
 B(-70,-62,4,34,1,'#8a5530',1.5);P([[-66,-62],[-36,-56],[-66,-46]],hull,2.5);
 pill(name,2,-1,13,'#fff');tx.restore()}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,'#7cc7ff'],[.55,'#d8f2ff'],[1,'#eafaff']]);
 const sx=z.x0+z.w*.1,sy=z.cl?F-320*k:52;glow(sx,sy,80*k,'255,240,150',.7);E(sx,sy,26*k,26*k,'#ffd43b');
 for(let i=0;i<W/260+1;i++){const x=(i*260+t*10)%(W+160)-80,y=(z.cl?F-300*k:60)+rnd(i,4)*40*k;tx.fillStyle='#fff';tx.beginPath();tx.arc(x,y,18*k,0,TAU);tx.arc(x+22*k,y+4*k,15*k,0,TAU);tx.arc(x-22*k,y+5*k,13*k,0,TAU);tx.fill()}
 const hill=(off,amp,c,p)=>{tx.fillStyle=c;tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+30;x+=30)tx.lineTo(x,F-off*k-Math.sin(x*.009/k+p)*amp*k);tx.lineTo(W,H);tx.fill()};
 hill(218,30,'#a9d8a0',1);hill(192,20,'#7fc474',3);
 const water=F-168*k;const g=tx.createLinearGradient(0,water,0,F);g.addColorStop(0,'#5cc0ee');g.addColorStop(1,'#1f7fc4');tx.fillStyle=g;tx.fillRect(0,water,W,F-water);L(0,water,W,water,4);
 for(let i=0;i<W/22;i++){const x=(rnd(i,5)*W+t*(14+rnd(i,6)*18))%W,y=water+8+rnd(i,7)*(F-water-16);tx.beginPath();tx.arc(x,y,7*k,.15*Math.PI,.85*Math.PI);tx.lineWidth=2.5;tx.strokeStyle='rgba(255,255,255,.55)';tx.stroke()}
 const fxp=posX(100)+112*k;for(let j=0;j<(F-water)/(12*k);j++)for(let c=0;c<2;c++){tx.fillStyle=(j+c)%2?'#fff':INK;tx.fillRect(fxp+c*9*k,water+j*12*k,9*k,Math.min(12*k,F-water-j*12*k))}pill('終點',fxp+9*k,water-8*k,12*k,'#ffe066');
 tx.fillStyle='#8bd06a';tx.fillRect(0,F,W,H-F);L(0,F,W,F,4);for(let x=0,i=0;x<W;x+=60,i++){L(x,F+30,x+4,F+22,3,'#5fa84a');E(x+30,F+18+rnd(i,8)*20,4,4,i%2?'#fff':'#ff8fab')}
 for(let x=30,i=0;x<W;x+=150*k,i++){L(x,water-2,x,water-44*k,3*k,'#8a5530');P([[x,water-44*k],[x+34*k,water-36*k+Math.sin(t*4+i)*4],[x,water-26*k]],['#e03131','#ffd43b','#9c36b5','#1c7ed6'][i%4],2.5)}}
function over(t,dt){const z=zone(),ls=lanes();R.v*=Math.pow(.25,dt);
 if(R.on){R.t+=dt;R.me+=(1.1+R.v)*dt;R.a+=(2.5+Math.sin(R.t*.7)*.6)*dt;R.b+=(2.15+Math.cos(R.t*.5)*.8)*dt;
  const w=R.me>=100?'我的隊伍':R.a>=100?'小圓隊':R.b>=100?'阿奇隊':'';if(w){R.on=false;R.win=w;burstAt(posX(100),z.F-90*z.k,['#ffd43b','#ff6b6b','#fff'],50,120*z.k);say(w==='我的隊伍'?'我們贏了！':w+'先到了，再比一次！')}}
 const head=mine('boat','bhead').slice(-1)[0],rowers=mine('boat','brow');
 boat(posX(R.a),ls[0].y,ls[0].s*z.k,'#9c36b5','小圓隊',t,1,null,null);
 boat(posX(R.b),ls[1].y,ls[1].s*z.k,'#1c7ed6','阿奇隊',t,1,null,null);
 boat(posX(R.me),ls[2].y,ls[2].s*z.k,'#e8332f','我的隊伍',t,R.v/3,head,rowers);
 if(head){head.x=posX(R.me)+104*z.k;head.y=ls[2].y-42*z.k}
 if(R.win){const x=z.x0+z.w*.5,y=z.F-210*z.k;pill('🏆 '+R.win+'獲勝！',x,y,22*z.k,'#ffe066')}
 else if(!R.on)pill('按「開始比賽」',z.x0+z.w*.5,z.F-205*z.k,16*z.k,'#fff')}
world('boat',{ic:'🐉',n:'端午龍舟',feed:'粽子',food:()=>{P([[0,-10],[10,8],[-10,8]],'#5c940d',2.5);L(-6,2,6,2,2.5,'#ffe066')},
 kinds:[{id:'head',name:'🐲 龍頭',beh:'bhead',hint:'畫一個朝右邊的龍頭，裝到你的船頭。',fr:['dragon','round']},
  {id:'row',name:'🚣 划手',beh:'brow',hint:'畫划船的人，最多四個不同的上船。',fr:['kid','round']},
  {id:'zong',name:'🍙 漂流粽',beh:'bzong',hint:'畫粽子或香包，在河上漂。',fr:['triangle','fwheart']},
  {id:'cheer',name:'📣 加油團',beh:'bcheer',hint:'畫啦啦隊，站在岸上幫忙加油。',fr:['kid','legs']}],
 frames:{dragon:['龍頭',S_(x=>{x.ellipse(220,180,110,90,0,0,TAU);x.moveTo(300,150);x.quadraticCurveTo(430,150,400,230);x.quadraticCurveTo(350,260,290,240);x.moveTo(180,95);x.lineTo(130,30);x.moveTo(240,92);x.lineTo(250,20);x.moveTo(245,150);x.arc(215,150,28,0,TAU)})],triangle:['三角',S_(x=>{x.moveTo(240,50);x.lineTo(370,270);x.lineTo(110,270);x.closePath()})]},
 size:{bhead:80,brow:50,bzong:46,bcheer:76},
 beh:{bhead:()=>{},brow:()=>{},
  bzong:(o,dt,t)=>{const z=zone();o.x+=(16+o.w%12)*dt;if(o.x>z.x1+40)o.x=z.x0-40;const y=z.F-(14+(o.w*7%40))*z.k+Math.sin(t*2+o.ph)*3,s=o.cl?1.5:1;E(o.x,y+o.h*.42*s,o.w*.6*s,5,'rgba(255,255,255,.5)');tx.save();tx.translate(o.x,y);tx.scale(s,s);tx.rotate(Math.sin(t*1.6+o.ph)*.16+(o.jump>0?Math.sin(o.jump*16)*.5:0));if(o.jump>0)o.jump-=dt;tx.drawImage(o.img,-o.w/2,-o.h/2,o.w,o.h);tx.restore();o.y=y},
  bcheer:(o,dt,t)=>{if((R.on&&Math.random()<dt*1.2)||R.win==='我的隊伍'&&!(o.jump>0))o.jump=1;stroll(o,dt,18);if(R.on&&Math.random()<dt*.3)fx.push({t:'加油！',x:o.x,y:o.y-o.h/2-4,a:1.1,c:'#c2255c'})}},
 bg,over,sky:'linear-gradient(#7cc7ff 50%,#8bd06a 50%)',
 act:(x,y)=>{for(const o of curL())if(['bzong','bcheer'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+14,o.h+14)){o.jump=1;return true}return false},
 hint:'按「開始比賽」，照著字打完按 Enter，船就往前衝；也可以一直按「打鼓」。'});
if(WW==='boat'){const bar=worldBar();barBtn(bar,'🚩 開始比賽','green',start);const w=mk('b',{textContent:'打：粽子',css:'font-size:20px'},bar);const i=mk('input',{maxLength:12,placeholder:'打這裡',css:INPUT},bar);ui={w,i};
 const check=()=>{if(R.on&&i.value.trim()===R.word){R.combo++;push(6+Math.min(4,R.combo));note('好！衝啊',posX(R.me),lanes()[2].y-70*zone().k,'#c2255c');i.value='';next()}};
 i.addEventListener('input',e=>{if(!e.isComposing)check()});i.addEventListener('compositionend',check);i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){check();if(i.value){R.combo=0;say('再看一次題目');i.select()}}});
 barBtn(bar,'🥁 打鼓','blue',()=>{if(!R.on){say('先按開始比賽');return}push(.9);note('咚！',posX(R.me)-60,lanes()[2].y-70*zone().k,'#8a1f1f')})}
}
