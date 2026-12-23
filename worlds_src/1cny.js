//META {"id":"cny","ic":"🧧","n":"過年大街","feed":"糖果","fi":"🍬","mine":"我的家門口","cls":"全班大街","d":"寫春聯貼上門，畫舞獅和鞭炮把年獸嚇跑。","group":"fest"}
{
const C={r:'春回大地萬物新',l:'福到人間四季安',top:'恭賀新禧',topImg:null};
const N={x:null,state:'away',t:6,scared:0,hp:3,dir:-1};let bang=0;
const house=()=>{const z=zone();return{x:z.x0+z.w*.5,y:z.F-6,k:z.cl?1.9:Math.min(1,TW/640)}};
function scare(n){if(N.state==='come'||N.state==='stay'){N.hp-=n;if(N.hp<=0){N.state='flee';N.scared++;note('年獸嚇跑了！',N.x,zone().F-150*zone().k,'#ffe066',2)}else note('哇！',N.x,zone().F-130*zone().k,'#fff')}}
function boom(x,y,big){bang=Math.max(bang,.6);note(['砰！','啪！','碰！'][Math.random()*3|0],x+(Math.random()-.5)*60,y-20,'#ffe066');burstAt(x,y,['#ffd43b','#ff6b6b','#fff'],14,big?50:30);for(let i=0;i<8;i++)fx.push({p:1,x:x+(Math.random()-.5)*60,y:y+Math.random()*30,a:1,r:4,c:'#e03131'})}
function roof(x,y,w,c){ /* 燕尾脊 */
 tx.beginPath();tx.moveTo(x-w/2-22,y-26);tx.quadraticCurveTo(x-w/2+10,y-6,x,y-8);tx.quadraticCurveTo(x+w/2-10,y-6,x+w/2+22,y-26);tx.lineTo(x+w/2+6,y+8);tx.lineTo(x-w/2-6,y+8);tx.closePath();tx.fillStyle=c;tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.lineJoin='round';tx.stroke();
 for(let i=-w/2+8;i<w/2;i+=14)L(x+i,y-4,x+i,y+6,3,'rgba(255,255,255,.25)')}
function building(x,y,w,h,k,name,c1,c2,top){tx.save();tx.translate(x,y);tx.scale(k,k);
 B(-w/2,-h,w,h,3,'#b5533c',4);for(let r=0;r<h/14;r++)for(let c=0;c<w/26;c++)L(-w/2+c*26+(r%2)*13,-h+r*14+7,-w/2+c*26+(r%2)*13+10,-h+r*14+7,2,'rgba(255,220,190,.3)');
 roof(0,-h,w,'#3f5573');
 const dw=w*.34,dh=h*.62;B(-dw/2,-dh,dw,dh,2,'#7a2e22',4);L(0,-dh,0,0,3);E(-7,-dh*.45,3.5,3.5,'#ffd43b',2);E(7,-dh*.45,3.5,3.5,'#ffd43b',2);
 for(const s of[-1,1]){const cx0=s*w*.36;B(cx0-13,-h*.55,26,26,3,'#ffd98a',3.5);L(cx0,-h*.55,cx0,-h*.55+26,2.5);L(cx0-13,-h*.55+13,cx0+13,-h*.55+13,2.5)}
 const cw=Math.min(22,w*.1),n=Math.max(c1.length,1),gap=Math.min(cw*.92,(dh-6)/n);
 for(const[s,t]of[[1,c1],[-1,c2]]){const px=s*(dw/2+cw/2+5);B(px-cw/2,-dh,cw,dh,2,'#e03131',2.5);vtxt(t,px,-dh+gap*.95,Math.min(gap*.9,cw*.8),'#ffe066',gap)}
 B(-dw/2-12,-dh-24,dw+24,21,3,'#e03131',2.5);
 if(top&&top.img)tx.drawImage(top.img,-dw/2-8,-dh-24,dw+16,21);else txt(top&&top.t||'恭賀新禧',0,-dh-8,15,'#ffe066',{weight:900});
 if(name)pill(name,0,-h-44,12,'#fff');
 tx.restore()}
function lanternBall(x,y,r,t,ph,word){tx.save();tx.translate(x,y);tx.rotate(Math.sin(t*1.6+ph)*.1);L(0,-r*1.6,0,-r,2,'#4a2c1a');glow(0,0,r*2.6,'255,120,60',.4);E(0,0,r*1.2,r,'#e8332f',3.5);for(const a of[.35,.75])E(0,0,r*1.2*a,r,null,2,'#ff9d6b');B(-r*.55,-r*1.2,r*1.1,r*.32,3,'#ffd43b',2.5);B(-r*.55,r*.88,r*1.1,r*.32,3,'#ffd43b',2.5);L(0,r*1.2,0,r*1.9,3,'#ffd43b');if(word)txt(word,0,r*.36,r,'#ffe066',{weight:900});tx.restore()}
function nian(t,dt){const z=zone(),k=z.k,h=house();
 if(N.state==='away'){N.t-=dt;if(N.t<=0){N.state='come';N.x=z.x1+80*k;N.hp=3;note('年獸來了！快放鞭炮！',z.x0+z.w*.5,z.F-260*k,'#ffe066',3)}return}
 if(N.state==='come'){N.x-=34*k*dt;if(N.x<h.x+190*h.k)N.state='stay'}
 if(N.state==='flee'){N.x+=330*k*dt;if(N.x>z.x1+200*k){N.state='away';N.t=14+Math.random()*8;return}}
 const flee=N.state==='flee',bob=Math.abs(Math.sin(t*(flee?14:5)))*(flee?14:5);
 tx.save();tx.translate(N.x,z.F+2-bob*k);tx.scale(flee?-k:k,k);
 E(0,bob,52,8,'rgba(0,0,0,.25)');for(const lx of[-30,-8,16,36])B(lx-7,-24+Math.sin(t*9+lx)*3,14,24,6,'#2f6b4f',3.5);
 E(8,-50,48,34,'#3c8f66',4);for(let i=0;i<7;i++)E(-26+i*11,-80+Math.abs(i-3)*4,9,11,'#ff922b',3);
 E(-34,-60,34,31,'#4aa877',4);
 for(const[ex,ey]of[[-48,-70],[-26,-72]]){E(ex,ey,9,10,'#fff',3);E(ex-(flee?-3:2),ey+1,4,5,INK)}
 P([[-58,-86],[-66,-112],[-44,-92]],'#ffd43b',3.5);P([[-24,-90],[-8,-114],[-8,-86]],'#ffd43b',3.5);
 tx.beginPath();tx.ellipse(-40,-44,22,flee?8:13,0,0,TAU);tx.fillStyle='#7a1f1f';tx.fill();tx.lineWidth=3.5;tx.strokeStyle=INK;tx.stroke();for(const fxp of[-54,-46,-36,-28])P([[fxp,-54+(flee?5:0)],[fxp+4,-46],[fxp+8,-54+(flee?5:0)]],'#fff',2);
 E(56,-56+Math.sin(t*6)*6,11,11,'#ff922b',3.5);if(flee){E(-4,-92,4,7,'#a5d8ff',2)}
 tx.restore();
 if(!flee)pill('放鞭炮趕走我！'+'❤'.repeat(N.hp),N.x,z.F-132*k,12*k,'#fff')}
function bg(t,dt){const z=zone(),{W,F,H,k}=z,h=house();
 skyGrad(W,H,[[0,'#2b1b4d'],[.5,'#8a3a5c'],[.85,'#f08a5d'],[1,'#ffc977']]);
 for(let i=0;i<W/16;i++){tx.globalAlpha=.2+.5*Math.abs(Math.sin(t+i));E(rnd(i,1)*W,rnd(i,2)*F*.35,1.4,1.4,'#fff')}tx.globalAlpha=1;
 /* 遠方屋頂 */
 for(let x=0,i=0;x<W;x+=130*k,i++){const hh=(90+rnd(i,3)*50)*k;B(x,F-hh,104*k,hh,3,'#6d3550',0);tx.save();tx.translate(x+52*k,F-hh);tx.scale(k*.9,k*.9);roof(0,0,104,'#45284d');tx.restore()}
 const list=seats().filter(s=>String(s)!==String(SEAT())),CP=[['一帆風順','萬事如意'],['花開富貴','竹報平安'],['年年有餘','歲歲平安'],['迎春接福','吉慶滿堂'],['天增歲月','春滿乾坤']];
 const off=[-430,-255,255,430,605];
 list.forEach((s,i)=>{const x=h.x+off[i]*h.k;if(x>-120*k&&x<W+120*k)building(x,h.y-4,150,150,h.k,NM[s]+'家',CP[i%5][0],CP[i%5][1],{t:'新春大吉'})});
 building(h.x,h.y,240,200,h.k,'我家',C.r,C.l,{t:C.top,img:C.topImg});
 /* 春字斗方與小朋友畫的窗花 */
 mine('cny','doufang').forEach((o,i)=>{const spot=[[0,-70],[-88,-168],[88,-168],[-88,-44],[88,-44],[0,-222]][i%6],x=h.x+spot[0]*h.k,y=h.y+spot[1]*h.k,s=(o.jump>0?1.3:1)*h.k;if(o.jump>0)o.jump-=.03;tx.save();tx.translate(x,y);tx.scale(s,s);tx.rotate(Math.PI/4);B(-21,-21,42,42,4,'#e03131',2.5,'#ffd43b');tx.rotate(-Math.PI/4);paste(o,0,0,34,34);tx.restore();o.x=x;o.y=y;o.w=o.h=44*h.k});
 /* 地面石板 */
 tx.fillStyle='#8d7b74';tx.fillRect(0,F,W,H-F);L(0,F,W,F,4);for(let y=F+4,r=0;y<H;y+=24*Math.min(k,1.4),r++)for(let x=(r%2)*-30;x<W;x+=62)B(x,y,58,20*Math.min(k,1.4),4,(x/62+r)%3<1?'#9d8a82':'#a8968d',1.5,'#6f5f59');
 /* 燈籠串 */
 const yy=(x)=>(34+Math.sin(x/(150*k)*Math.PI)**2*22)*(F/F0);tx.beginPath();for(let x=0;x<=W;x+=10){x?tx.lineTo(x,yy(x)-22*k):tx.moveTo(x,yy(x)-22*k)}tx.lineWidth=2.5;tx.strokeStyle='#3d2430';tx.stroke();
 for(let x=50*k,i=0;x<W;x+=100*k,i++)lanternBall(x,yy(x),15*k,t,i,'春福喜財'[i%4])}
function over(t,dt){bang=Math.max(0,bang-dt*2);nian(t,dt);const z=zone();if(N.scared)pill('趕走年獸 '+N.scared+' 次',z.cl?z.x0+110*z.k:66,z.cl?z.F-300*z.k:20,z.cl?22:12,'#ffe066');
 if(bang>0){tx.fillStyle='rgba(255,220,150,'+(bang*.18).toFixed(3)+')';tx.fillRect(0,0,z.W,z.H)}}
function couplets(){head('🧧 寫春聯','點一組，或自己打字。上聯貼右邊、下聯貼左邊。');
 const g=mk('div',{className:'cards'},box);[['春回大地萬物新','福到人間四季安','恭賀新禧'],['一帆風順年年好','萬事如意步步高','吉星高照'],['平安健康全家福','快樂學習天天強','學業進步']].forEach(([a,b,c])=>{const x=mk('button',{className:'card',type:'button'},g);x.innerHTML='<b>'+c+'</b><small>'+a+'<br>'+b+'</small>';x.onclick=()=>{r.value=a;l.value=b;tp.value=c;draw=false}});
 const row=(label,v)=>{const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);mk('b',{textContent:label},d);return mk('input',{value:v,maxLength:7,css:INPUT},d)};
 const r=row('上聯',C.r),l=row('下聯',C.l),tp=row('橫批',C.top);
 mk('div',{className:'note',textContent:'想手寫橫批，寫在下面紅紙上：'},box);let draw=false;
 const c=mk('canvas',{width:480,height:120,id:'cpad',css:'width:100%;background:#e03131;border:3px solid '+INK+';border-radius:8px;touch-action:none;cursor:crosshair'},box),g2=c.getContext('2d');g2.strokeStyle='#ffe066';g2.lineWidth=11;g2.lineCap=g2.lineJoin='round';let p=null;
 const at=e=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left)*c.width/q.width,(e.clientY-q.top)*c.height/q.height]};const ln=(a,b)=>{g2.beginPath();g2.moveTo(a[0],a[1]);g2.lineTo(b[0]+.1,b[1]);g2.stroke();draw=true};
 c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}p=at(e);ln(p,p)};c.onpointermove=e=>{if(!p)return;const q=at(e);ln(p,q);p=q};c.onpointerup=c.onpointercancel=()=>p=null;
 const foot=mk('div',{className:'bar'},box);barBtn(foot,'🗑 橫批重寫','',()=>{g2.clearRect(0,0,480,120);draw=false});mk('span',{className:'sp'},foot);
 barBtn(foot,'貼上去','green',()=>{C.r=r.value.trim()||C.r;C.l=l.value.trim()||C.l;C.top=tp.value.trim()||C.top;C.topImg=draw?c:null;closeDlg();say('春聯貼好了！');const h=house();burstAt(h.x,h.y-130*h.k,['#ffd43b','#ff6b6b'],30,110*h.k)});openDlg()}
function volley(){const z=zone(),x=N.state!=='away'&&N.state!=='flee'?N.x-70*z.k:z.x0+z.w*.3;for(let i=0;i<6;i++)setTimeout(()=>{boom(x+(Math.random()-.5)*70*z.k,z.F-(20+Math.random()*90)*z.k,true);scare(.5)},i*130)}
world('cny',{ic:'🧧',n:'過年大街',feed:'糖果',food:()=>{P([[-6,0],[-13,-6],[-13,6]],'#ffd43b',2.5);P([[6,0],[13,-6],[13,6]],'#ffd43b',2.5);E(0,0,7.5,7.5,'#ff6b6b',2.5);E(-2,-2,2.5,2,'#fff')},
 kinds:[{id:'lion',name:'🦁 舞獅',beh:'lion',hint:'畫一個獅子頭（朝右邊），牠會帶著身體舞起來。',fr:['lionhead','round']},
  {id:'cracker',name:'🧨 鞭炮',beh:'cracker',hint:'畫鞭炮上面的大花球。點一下就劈哩啪啦！',fr:['fwstar','round']},
  {id:'guest',name:'🙇 拜年的人',beh:'guest',hint:'畫自己，走來走去跟大家說恭喜。',fr:['kid','round']},
  {id:'red',name:'🧧 紅包圖案',beh:'redbag',hint:'畫紅包上的圖。點飄著的紅包會掉金幣。',fr:['fwheart','fwstar']},
  {id:'dou',name:'🔶 窗花',beh:'doufang',hint:'畫窗花或「福」字，會貼到你家牆上。',fr:['bauble','fwheart']}],
 frames:{lionhead:['獅子頭',S_(x=>{x.arc(240,170,120,0,TAU);x.moveTo(215,140);x.arc(190,140,25,0,TAU);x.moveTo(315,140);x.arc(290,140,25,0,TAU);x.moveTo(170,220);x.quadraticCurveTo(240,280,320,220);x.closePath();x.moveTo(240,50);x.lineTo(240,15)})]},
 size:{lion:104,cracker:40,guest:80,redbag:54,doufang:40},snd:{lion:'咚咚鏘！',guest:'恭喜發財！'},
 beh:{
  lion:(o,dt,t)=>{const gx=wander(o,dt);gwalk(o,dt,gx,36);let h=Math.abs(Math.sin(t*4+o.ph))*9;if(o.jump>0){o.jump-=dt*1.4;h+=Math.sin(Math.max(0,1-o.jump)*Math.PI)*44}
   const s=o.cl?1.4:1,d=o.dir,y=o.fl+4;tx.save();tx.translate(o.x,y);E(0,0,o.w*.9*s,7,'rgba(0,0,0,.22)');tx.scale(d*s,s);
   for(const lx of[-66,-48,-18,0]){L(lx,-30-h*.4,lx+Math.sin(t*8+lx)*7,-3,9,'#ffd43b');E(lx+Math.sin(t*8+lx)*7,-3,7,4,'#e03131',2.5)}
   tx.beginPath();tx.moveTo(-74,-28-h);tx.quadraticCurveTo(-48,-84-h*1.6,10,-58-h);tx.quadraticCurveTo(-20,-18-h*.5,-74,-28-h);tx.fillStyle='#e8332f';tx.fill();tx.lineWidth=4;tx.strokeStyle=INK;tx.stroke();
   for(let i=0;i<4;i++)E(-58+i*16,-46-h*1.1-Math.sin(i)*3,7,7,'#ffd43b',2.5);E(-78,-40-h+Math.sin(t*9)*6,9,9,'#fff',3);
   const hx=26,hy=-56-h*1.5,hs=o.w*.9;tx.translate(hx,hy);tx.rotate(Math.sin(t*3+o.ph)*.14);for(let i=0;i<14;i++){const a=i*TAU/14;E(Math.cos(a)*hs*.52,Math.sin(a)*hs*.48,9,9,i%2?'#fff':'#ffd43b',2.5)}E(0,0,hs*.52,hs*.48,'#ff6b4a',4);paste(o,0,0,hs*.9,hs*.85);tx.restore();o.y=y-60;o.h=110},
  cracker:(o,dt,t)=>{const z=zone(),list=mine('cny','cracker'),i=list.indexOf(o),x=z.x0+z.w*(i%2?.86-i*.04:.12+i*.04),y=z.F-150*z.k,k=z.k;o.x=x;o.y=y+60*k;o.w=50*k;o.h=170*k;
   if(o.jump>0){o.jump-=dt*.55;o.cd=(o.cd||0)-dt;if(o.cd<=0){o.cd=.12;boom(x+(Math.random()-.5)*26*k,y+(30+o.jump*110)*k,false);scare(.25)}}
   tx.save();tx.translate(x,y);tx.scale(k,k);tx.rotate(Math.sin(t*1.8+i)*.04);L(0,-40,0,100,3,'#7a4a2a');for(let j=0;j<9;j++){const s=j%2?1:-1;if(o.jump>0&&j>o.jump*9)continue;tx.save();tx.translate(s*9,14+j*10);tx.rotate(s*.5);B(-5,-11,10,22,3,'#e03131',2.5);B(-5,-11,10,4,1,'#ffd43b');tx.restore()}E(0,-6,23,23,'#e03131',3.5);paste(o,0,-6,36,36);tx.restore()},
  guest:(o,dt)=>{stroll(o,dt,24);if(Math.random()<dt*.12)fx.push({t:'恭喜！',x:o.x,y:o.y-o.h/2-6,a:1.3,c:'#ffe066'})},
  redbag:(o,dt,t)=>{const z=zone();o.ph+=dt;o.x+=Math.sin(o.ph*.6)*14*dt;const y=Math.max(70,Math.min(z.F-200*z.k,o.y))+Math.sin(o.ph*1.4)*6,s=o.cl?1.5:1;tx.save();tx.translate(o.x,y);tx.scale(s,s);tx.rotate(Math.sin(o.ph)*.14);glow(0,0,52,'255,210,90',.4);B(-23,-32,46,64,6,'#e03131',3.5);P([[-23,-32],[0,-12],[23,-32]],'#ff6b6b',3);paste(o,0,8,36,36);tx.restore();
   if(o.jump>0){if(!o.paid){o.paid=1;burstAt(o.x,y,['#ffd43b','#fab005'],22,50);note('＋金幣',o.x,y-30,'#ffe066')}o.jump-=dt}else o.paid=0;o.w=50*s;o.h=68*s},
  doufang:()=>{}},
 bg,over,sky:'linear-gradient(#2b1b4d 50%,#8d7b74 50%)',
 act:(x,y)=>{const z=zone();if((N.state==='come'||N.state==='stay')&&hit(x,y,N.x,z.F-55*z.k,130*z.k,130*z.k)){scare(.5);burstAt(x,y,['#fff'],8,20);return true}
  for(const o of curL())if(['lion','cracker','guest','redbag','doufang'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+14,o.h+14)){o.jump=1;if(SND[o.beh])note(SND[o.beh],o.x,o.y-o.h/2-14,'#ffe066');return true}
  const h=house();if(hit(x,y,h.x,h.y-70*h.k,150*h.k,140*h.k)){couplets();return true}return false},
 hint:'年獸來的時候按「放鞭炮」趕走牠；點家門可以換春聯。'});
if(WW==='cny'){const bar=worldBar();barBtn(bar,'🧧 寫春聯','green',couplets);barBtn(bar,'🧨 放鞭炮','blue',volley)}
}
