//META {"id":"train","ic":"🚂","n":"畫筆列車","feed":"便當","fi":"🍱","mine":"我的列車","cls":"全班列車","d":"每個人畫一節車廂，接成一列開過大家畫的風景。","group":"day"}
{
const T={v:1,go:true,d:0,smoke:[],horn:0,st:0,got:0};
const PAL=['#1c7ed6','#2f9e44','#f08c00','#9c36b5','#e64980','#0c8599'];
const tk=()=>{const z=zone();return z.cl?1.5:Math.min(1,TW/640)*1.05};
function wheel(x,y,r,a){E(x,y,r,r,'#343a40',3.5);E(x,y,r*.4,r*.4,'#adb5bd',2.5);for(let i=0;i<3;i++){const q=a+i*TAU/3;L(x,y,x+Math.cos(q)*r*.85,y+Math.sin(q)*r*.85,2,'#adb5bd')}}
function loco(x,y,k,a){tx.save();tx.translate(x,y);tx.scale(k,k);
 B(-58,-96,52,76,7,'#c92a2a',4);B(-50,-84,36,28,5,'#d0ebff',3.5);E(-32,-66,10,11,'#ffd8a8',3);B(-45,-81,26,8,3,'#1864ab',2.5);E(-36,-67,1.8,2.2,INK);E(-28,-67,1.8,2.2,INK);B(-64,-108,66,14,5,'#2b2f3a',3.5);
 B(-8,-68,74,48,20,'#e8332f',4);L(16,-68,16,-20,3,'#ffd43b');L(40,-68,40,-20,3,'#ffd43b');B(38,-98,18,32,3,'#2b2f3a',3.5);B(33,-108,28,12,4,'#2b2f3a',3.5);E(10,-72,11,10,'#ffd43b',3);
 E(68,-44,8,18,'#ffd43b',3.5);glow(78,-44,30,'255,240,150',.5);B(-60,-24,128,12,4,'#495057',3.5);P([[60,-14],[86,0],[58,0]],'#868e96',3.5);
 wheel(-34,-6,18,a);wheel(8,-4,14,a*1.3);wheel(40,-4,14,a*1.3);L(-34+Math.cos(a)*9,-6+Math.sin(a)*9,40+Math.cos(a*1.3)*7,-4+Math.sin(a*1.3)*7,4,'#ced4da');tx.restore()}
function car(x,y,k,a,col,o,label,pass){tx.save();tx.translate(x,y);tx.scale(k,k);L(48,-24,66,-24,6,'#343a40');
 B(-52,-88,104,72,9,col,4);B(-56,-98,112,14,6,'#495057',3.5);
 for(let i=0;i<3;i++){const wx=-42+i*30;B(wx,-78,24,22,5,'#e7f5ff',3);if(pass&&pass[i]){tx.save();tx.beginPath();tx.rect(wx,-78,24,22);tx.clip();tx.drawImage(pass[i].img,wx-2,-78,28,30);tx.restore();B(wx,-78,24,22,5,null,3)}}
 B(-44,-52,88,32,6,'#fff',3);if(o)paste(o,0,-36,80,28);else txt(label||'',0,-31,15,'#495057');
 L(-52,-18,52,-18,3,'#ffd43b');wheel(-28,-8,12,a*1.5);wheel(28,-8,12,a*1.5);tx.restore();if(label&&o)pill(label,x,y+16*k,11*k,'#fff')}
function scenery(t,F,W,H,k){
 const roll=(sp,gap,fn)=>{const off=(T.d*sp)%gap;for(let x=-off-gap,i=Math.floor(T.d*sp/gap)-1;x<W+gap;x+=gap,i++)fn(x,i)};
 const hill=(sp,base,amp,c,f)=>{tx.fillStyle=c;tx.beginPath();tx.moveTo(0,H);for(let x=0;x<=W+20;x+=20)tx.lineTo(x,F-base*k-Math.sin((x+T.d*sp)*f/k)*amp*k-Math.sin((x+T.d*sp)*f*2.3/k)*amp*.4*k);tx.lineTo(W,H);tx.fill()};
 hill(.1,150,34,'#a5c8e8',.006);hill(.25,104,24,'#8ccb7a',.009);
 roll(.5,190*k,(x,i)=>{const m=((i%6)+6)%6,y=F-52*k;if(m===0||m===3){B(x-4*k,y-20*k,8*k,36*k,3,'#8a5530',2.5);E(x,y-36*k,24*k,26*k,'#2f9e44',3.5)}else if(m===1){B(x-24*k,y-26*k,48*k,40*k,3,'#ffd8a8',3);P([[x-32*k,y-24*k],[x,y-52*k],[x+32*k,y-24*k]],'#e8590c',3);B(x-6*k,y-6*k,13*k,20*k,2,'#8a5530',2)}else if(m===4){L(x,y+14*k,x,y-42*k,5*k,'#868e96');for(let j=0;j<3;j++){const q=t*1.6+j*TAU/3;L(x,y-42*k,x+Math.cos(q)*30*k,y-42*k+Math.sin(q)*30*k,5*k,'#fff')}E(x,y-42*k,5*k,5*k,'#e03131',2)}})}
function bg(t,dt){const z=zone(),{W,F,H,k}=z;T.v+=((T.go?1:0)-T.v)*Math.min(1,dt*1.6);T.d+=T.v*150*k*dt;
 skyGrad(W,H,[[0,'#74c0fc'],[.7,'#d0ebff'],[1,'#fff4e6']]);const sx=z.x0+z.w*.88,sy=z.cl?F-300*k:52;glow(sx,sy,80*k,'255,235,140',.6);E(sx,sy,25*k,25*k,'#ffd43b');
 for(let i=0;i<W/240+1;i++){const x=((i*240-T.d*.06-t*6)%(W+180)+W+180)%(W+180)-90,y=(z.cl?F-290*k:48)+rnd(i,4)*46*k;tx.fillStyle='#fff';tx.beginPath();tx.arc(x,y,17*k,0,TAU);tx.arc(x+21*k,y+4*k,14*k,0,TAU);tx.arc(x-21*k,y+5*k,12*k,0,TAU);tx.fill()}
 scenery(t,F,W,H,k);
 /* 小朋友畫的風景 */
 mine('train','tview').forEach((o,i)=>{const span=W+200,x=((i*230+120-T.d*.5)%span+span)%span-100,s=k*1.5*(o.jump>0?1+Math.sin(o.jump*Math.PI)*.2:1);if(o.jump>0)o.jump-=dt*1.6;const y=F-48*k-o.h*s/2;tx.drawImage(o.img,x-o.w*s/2,y-o.h*s/2,o.w*s,o.h*s);o.x=x;o.y=y});
 tx.fillStyle='#74b85c';tx.fillRect(0,F-42*k,W,H-F+42*k);L(0,F-42*k,W,F-42*k,3);
 const by=F+4;tx.fillStyle='#8d7b6a';tx.fillRect(0,by-4,W,22);for(let x=-(T.d%30);x<W;x+=30)B(x,by-1,12,16,2,'#6b4a33',2);L(0,by,W,by,5,'#495057');L(0,by+10,W,by+10,4,'#495057')}
function over(t,dt){const z=zone(),{F}=z,k=tk(),a=T.d/(18*k),mineCars=mine('train','tcar'),pas=mine('train','tpass');
 T.horn=Math.max(0,T.horn-dt);
 const others=seats().filter(s=>String(s)!==String(SEAT())).slice(0,z.cl?5:2);
 const cars=[...mineCars.map(o=>({o,col:PAL[mineCars.indexOf(o)%6],label:''}))];if(!cars.length)cars.push({o:null,col:'#1c7ed6',label:'畫我的車廂'});
 if(z.cl||mineCars.length<2)others.forEach((s,i)=>cars.push({o:null,col:PAL[(i+1)%6],label:NM[s]+'號車'}));
 const gap=122*k,head=z.cl?z.x0+z.w*.5+Math.min(cars.length,6)*gap*.5:z.W-78*k,y=F+8+(T.v>.2?Math.sin(t*14)*.8:0);
 let pi=0;cars.forEach((c,i)=>{const x=head-118*k-i*gap;const ps=[0,1,2].map(()=>pas[pi++]||null);car(x,y,k,a,c.col,c.o,c.label,ps);if(c.o){c.o.x=x;c.o.y=y-52*k;c.o.w=104*k;c.o.h=72*k}ps.forEach((p,j)=>{if(p){p.x=x+(-30+j*30)*k;p.y=y-67*k;p.w=24*k;p.h=22*k}})});
 loco(head,y,k,a);
 if(Math.random()<dt*(2+T.v*5+T.horn*14))T.smoke.push({x:head+47*k,y:y-112*k,r:7*k,a:.9});
 T.smoke=T.smoke.filter(s=>{s.x-=(20+T.v*90)*k*dt;s.y-=26*k*dt;s.r+=10*k*dt;s.a-=.5*dt;if(s.a<=0)return false;tx.globalAlpha=s.a;E(s.x,s.y,s.r,s.r,'#fff',2,'#ced4da');tx.globalAlpha=1;return true});
 if(T.horn>0)pill('嘟嘟——！',head,y-150*k,18*k,'#ffe066');
 if(!T.go&&T.v<.08){if(!T.st){T.st=1}pill('到站了！上下車',z.x0+z.w*.5,z.cl?F-250*z.k:36,z.cl?22:13,'#fff')}else T.st=0}
function honk(){T.horn=1.4;say('嘟嘟——！')}
world('train',{ic:'🚂',n:'畫筆列車',feed:'便當',food:()=>{B(-10,-7,20,14,3,'#fff',2.5);E(-4,0,3.5,3.5,'#e03131');B(1,-4,6,8,2,'#69db7c')},
 kinds:[{id:'car',name:'🚃 車廂彩繪',beh:'tcar',hint:'畫你那節車廂外面的圖案，橫的畫比較好看。',fr:['fish','round']},
  {id:'pass',name:'🙂 乘客',beh:'tpass',hint:'畫一張臉，坐到窗戶裡。',fr:['bauble','round']},
  {id:'view',name:'🏔 沿路風景',beh:'tview',hint:'畫房子、山、大樹、怪獸…火車會經過它。',fr:['fwstar','round']},
  {id:'bird',name:'🎈 天上飛的',beh:'glow',hint:'畫氣球或小鳥，飛在天上。',fr:['bauble','fwheart']}],
 size:{tcar:70,tpass:44,tview:80},beh:{tcar:()=>{},tpass:()=>{},tview:()=>{}},
 bg,over,sky:'linear-gradient(#74c0fc 50%,#74b85c 50%)',
 act:(x,y)=>{for(const o of curL())if(['tcar','tpass','tview'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+10,o.h+10)){if(o.beh==='tview')o.jump=1;else honk();return true}return false},
 hint:'按「停靠站」讓火車停下來，「鳴笛」叫大家上車。'});
if(WW==='train'){const bar=worldBar();const b=barBtn(bar,'🚉 停靠站','green',()=>{T.go=!T.go;b.textContent=T.go?'🚉 停靠站':'▶️ 出發'});barBtn(bar,'📯 鳴笛','blue',honk)}
}
