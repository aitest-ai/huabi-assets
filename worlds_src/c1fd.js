//META {"id":"fd","ic":"🚒","n":"消防救援隊","feed":"飲用水","fi":"💧","mine":"我的街區","cls":"全班救援","d":"畫消防車和隊員，火警響了就趕去滅火。","group":"day"}
{
const Q=[['聞到濃煙、看到失火要打哪支電話？','119',['119','110','104']],['火場有濃煙時，移動的時候身體要？','壓低姿勢',['壓低姿勢','站直快跑','跳起來']],['身上的衣服著火了要怎麼辦？','停、躺、滾',['停、躺、滾','快速奔跑','用手拍打']],['地震或火災逃生時可以搭電梯嗎？','不可以',['不可以','可以','人少就可以']],['滅火器的口訣是？','拉、瞄、壓、掃',['拉、瞄、壓、掃','搖、丟、跑、叫','推、拉、轉、按']]];
const S={fires:[],t:3,saved:0,target:null,q:0};
const bx=i=>{const z=zone();return{x:z.x0+z.w*(.3+i*.2),y:z.F-4,k:wk()}};
const WIN=[[-24,-118],[24,-118],[-24,-74],[24,-74]];
const firePos=f=>{const b=bx(f.b),w=WIN[f.w];return{x:b.x+w[0]*b.k,y:b.y+w[1]*b.k}};
function alarm(){if(S.fires.length>=3)return;const free=[];for(let b=0;b<4;b++)for(let w=0;w<4;w++)if(!S.fires.some(f=>f.b===b&&f.w===w))free.push({b,w});const f=free[Math.random()*free.length|0];f.hp=1;S.fires.push(f);tone(880,.25,'square',.07);setTimeout(()=>tone(660,.25,'square',.07),260);note('失火了！',firePos(f).x,firePos(f).y-30,'#ffe066')}
function flame(x,y,s,t){for(let i=0;i<3;i++){const c=['#e8590c','#ff922b','#ffd43b'][i],r=s*(1-i*.27),w=Math.sin(t*11+i*2)*r*.2;tx.beginPath();tx.moveTo(x-r*.7,y+r*.5);tx.quadraticCurveTo(x-r*.8,y-r*.4,x+w,y-r*1.4);tx.quadraticCurveTo(x+r*.8,y-r*.4,x+r*.7,y+r*.5);tx.quadraticCurveTo(x,y+r,x-r*.7,y+r*.5);tx.fillStyle=c;tx.fill();if(!i){tx.lineWidth=2.5;tx.strokeStyle=INK;tx.stroke()}}}
function bg(t,dt){const z=zone(),{F,k}=z;sky2('#8ecdf7','#fff4e6');sunny(.94);clouds(t,7);
 for(let i=0;i<4;i++){const b=bx(i);tx.save();tx.translate(b.x,b.y);tx.scale(b.k,b.k);B(-52,-150,104,150,4,['#ffd8a8','#d0ebff','#d3f9d8','#eebefa'][i],4);B(-58,-160,116,14,4,'#495057',3);for(const[wx,wy]of WIN){B(wx-15,wy-15,30,30,3,'#e7f5ff',3);L(wx,wy-15,wx,wy+15,2)}B(-13,-36,26,36,3,'#8a5530',3);pill(NM[pals()[i]]+'家',0,-172,11,'#fff');tx.restore()}
 land('#ced4da',2);B(-10,F+14,z.W+20,30,0,'#495057',3);for(let x=6;x<z.W;x+=56)B(x,F+28,28,4,2,'#ffe066')}
function station(t){const z=zone(),k=wk(),x=z.x0+z.w*.09,y=z.F-4;tx.save();tx.translate(x,y);tx.scale(k,k);B(-50,-96,100,96,4,'#e03131',4);P([[-58,-94],[0,-130],[58,-94]],'#c92a2a',4);B(-34,-58,68,58,18,'#343a40',3.5);txt('消防隊',0,-72,15,'#fff',{weight:900});E(0,-106,8,8,S.fires.length&&Math.sin(t*10)>0?'#ffd43b':'#adb5bd',2.5);tx.restore()}
function over(t,dt){const z=zone(),{F}=z,k=wk();station(t);
 S.t-=dt;if(S.t<=0){S.t=6+Math.random()*4;alarm()}
 for(const f of S.fires){f.hp=Math.min(1.3,f.hp+dt*.02);const p=firePos(f);glow(p.x,p.y,40*k*f.hp,'255,140,40',.6);flame(p.x,p.y+4,18*k*(.5+f.hp*.5),t+f.b);for(let i=0;i<2;i++){const u=(t*.4+i*.5+f.w*.2)%1;tx.globalAlpha=.4*(1-u);E(p.x+Math.sin(u*6)*10,p.y-30*k-u*60*k,(7+u*12)*k,(7+u*10)*k,'#868e96');tx.globalAlpha=1}}
 const tg=S.fires.includes(S.target)?S.target:S.fires[0];
 const trucks=mine('fd','ftruck'),men=mine('fd','fman');
 const truckList=trucks.length?trucks:[S.dummy||(S.dummy={})];
 truckList.slice(0,2).forEach((o,i)=>{const home=z.x0+z.w*(.12+i*.1),goal=tg?firePos(tg).x-(96+i*60)*k:home;if(o.tx===undefined)o.tx=home;const d=goal-o.tx;o.tx+=Math.sign(d)*Math.min(Math.abs(d),190*k*dt);const s=92*k,y=F+30;
  if(o.img){tx.drawImage(o.img,o.tx-s/2,y-s*.82,s,s*.72);o.x=o.tx;o.y=y-s*.45;o.w=s;o.h=s*.7}else{B(o.tx-s/2,y-s*.55,s,s*.42,8,'#e03131',3.5);B(o.tx+s*.12,y-s*.78,s*.34,s*.3,8,'#e03131',3.5);B(o.tx+s*.18,y-s*.72,s*.22,s*.18,4,'#d0ebff',2)}
  for(const q of[-.3,.3]){E(o.tx+q*s,y-6*k,11*k,11*k,'#343a40',3);E(o.tx+q*s,y-6*k,4*k,4*k,'#ced4da')}L(o.tx-s*.4,y-s*.84,o.tx+s*.02,y-s*.92,4*k,'#ced4da');E(o.tx+s*.28,y-s*.82,5*k,5*k,Math.sin(t*12+i)>0?'#4dabf7':'#ff6b6b',2);
  if(tg&&Math.abs(d)<6){const p=firePos(tg),x0=o.tx+s*.1,y0=y-s*.86;for(let j=0;j<14;j++){const u=(t*2.2+j/14)%1;E(x0+(p.x-x0)*u,y0+(p.y-y0)*u-Math.sin(u*Math.PI)*50*k,4.5*k,4.5*k,'#4dabf7',1.5,'#1c7ed6')}tg.hp-=dt*.3}})
 men.forEach((o,i)=>{const goal=tg?firePos(tg).x-(36+i*26)*k:z.x0+z.w*(.2+i*.07);o.fl=F+6;gwalk(o,dt,goal,110);const h=Math.abs(Math.sin(o.hop))*(Math.abs(o.vx)>5?6:0);drawGround(o,dt,0,h);tx.beginPath();tx.arc(o.x,o.y-o.h*.42-h*0,o.w*.34,Math.PI,TAU);tx.fillStyle='#ffd43b';tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke();L(o.x-o.w*.4,o.y-o.h*.42,o.x+o.w*.4,o.y-o.h*.42,4,'#e8a300');if(tg&&Math.abs(goal-o.x)<10)tg.hp-=dt*.08});
 for(let i=S.fires.length-1;i>=0;i--){const f=S.fires[i];if(f.hp<=0){const p=firePos(f);S.fires.splice(i,1);S.saved++;note('撲滅了！',p.x,p.y-20,'#d0ebff');burstAt(p.x,p.y,['#fff','#a5d8ff'],14,36*k);tone(523,.2,'triangle')}}
 score('撲滅 '+S.saved+' 場火'+(S.fires.length?'　燃燒中 '+S.fires.length:''))}
function quiz(){const q=Q[S.q%Q.length];ask('🧯 防災小知識',q[0],[...q[2]].sort(()=>Math.random()-.5),q[1],()=>{S.q++;S.fires.forEach(f=>f.hp-=.5);say('答對了！水壓加強');const z=zone();burstAt(z.x0+z.w*.5,z.F-150*z.k,['#4dabf7','#fff'],30,90*z.k)})}
world('fd',{ic:'🚒',n:'消防救援隊',feed:'飲用水',food:()=>{P([[0,-11],[7,2],[0,9],[-7,2]],'#4dabf7',2.5)},
 kinds:[{id:'truck',name:'🚒 消防車',beh:'ftruck',hint:'畫消防車車身，車頭朝右邊。',fr:['fish','round']},
  {id:'man',name:'🧑‍🚒 消防員',beh:'fman',hint:'畫自己，會自動戴上消防帽。',fr:['kid','legs']},
  {id:'dog',name:'🐕 搜救犬',beh:'fdog',hint:'畫一隻狗，朝右邊。',fr:['legs','round']},
  {id:'heli',name:'🚁 直升機',beh:'glow',hint:'畫直升機。',fr:['fish','bauble']}],
 size:{ftruck:92,fman:58,fdog:46},beh:{ftruck:()=>{},fman:()=>{},fdog:(o,dt)=>{o.fl=zone().F+30;stroll(o,dt,44)}},
 bg,over,sky:'linear-gradient(#8ecdf7 50%,#495057 50%)',
 act:(x,y)=>{const k=wk();for(const f of S.fires){const p=firePos(f);if(hit(x,y,p.x,p.y,44*k,50*k)){S.target=f;f.hp-=.12;for(let i=0;i<8;i++)fx.push({p:1,x:p.x+(Math.random()-.5)*30,y:p.y+(Math.random()-.5)*30,a:1,r:4,c:'#4dabf7'});return true}}return tap(x,y,['fdog'],o=>note('汪！',o.x,o.y-30,'#fff'))},
 hint:'火警時點失火的窗戶，消防車會趕過去；答對防災題可以加強水壓。'});
if(WW==='fd'){const bar=worldBar();barBtn(bar,'🚨 火警演習','green',alarm);barBtn(bar,'🧯 防災問答','blue',quiz)}
}
