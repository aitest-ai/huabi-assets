//META {"id":"bkf","ic":"🥪","n":"早餐店","feed":"豆漿","fi":"🥛","mine":"我的早餐店","cls":"全班早餐街","d":"看清楚點單，照順序把餐點做出來。","group":"learn"}
{
const F_=[['蛋餅','#ffd43b'],['蘿蔔糕','#f1e3c3'],['飯糰','#fff'],['三明治','#ffa94d'],['豆漿','#fff9db'],['紅茶','#c0562a']];
const S={orders:0,served:0,miss:0,c:null,t:1.5,tray:[],level:2};
const k_=()=>wk();
const shop=()=>{const z=zone();return{x:z.x0+z.w*.36,y:z.F+2}};
function food(i,x,y,s){tx.save();tx.translate(x,y);tx.scale(s,s);const c=F_[i][1];if(i===0){for(let j=0;j<3;j++)B(-18+j*12,-9,11,18,4,c,2.5)}else if(i===1){B(-15,-10,30,20,3,c,2.5);for(const[a,b]of[[-7,-3],[4,4],[8,-4]])E(a,b,2,2,'#e8a13c')}else if(i===2){P([[0,-16],[18,13],[-18,13]],c,3);B(-7,4,14,10,2,'#2b3a2b',2)}else if(i===3){P([[-18,12],[18,12],[18,-12]],'#ffe8cc',3);L(-12,9,16,-7,4,'#69db7c');L(-6,11,17,-3,3,'#e03131')}else{B(-10,-15,20,30,5,c,2.5);B(-12,-18,24,6,2,i===4?'#4dabf7':'#e03131',2);L(3,-17,9,-28,3,'#e64980')}tx.restore()}
function order(){const n=S.level,l=[];for(let i=0;i<n;i++)l.push(Math.random()*F_.length|0);S.c={x:zone().x1+60,list:l,state:'walk',col:['#e64980','#1c7ed6','#2f9e44','#f08c00'][Math.random()*4|0],bye:0};S.tray=[]}
function add(i){const c=S.c;if(!c||c.state!=='wait'){say('客人還沒點餐');return}if(S.tray.length>=c.list.length)return;S.tray.push(i);tone(420+i*60,.1,'triangle')}
function serve(){const c=S.c;if(!c||c.state!=='wait'){say('客人還沒點餐');return}if(S.tray.length<c.list.length){say('還少 '+(c.list.length-S.tray.length)+' 樣');return}const ok=c.list.every((v,i)=>S.tray[i]===v);
 if(ok){S.served++;c.state='bye';c.ok=true;const h=shop();burstAt(c.x,zone().F-100*k_(),['#ffd43b','#69db7c'],18,46*k_());tone(784,.25,'triangle');if(S.served%3===0&&S.level<5){S.level++;say('生意變好了，點單變長囉')}}else{S.miss++;S.tray=[];say('順序或餐點不對，再看一次');tone(170,.3,'square',.07)}}
function bg(t,dt){const z=zone(),{F,W,H,k}=z,h=shop(),kk=k_();sky2('#ffd8a8','#fff4e6');sunny(.93,'#ff922b');clouds(t,6);
 for(let x=0,i=0;x<W;x+=150*k,i++){const hh=(110+rnd(i,3)*60)*k;B(x,F-hh,136*k,hh,4,['#e9d8c3','#d9e2ec','#e7d3e8'][i%3],3);for(let r=0;r<2;r++)for(let c=0;c<3;c++)B(x+(14+c*42)*k,F-hh+(16+r*34)*k,24*k,20*k,2,'#a5d8ff',2)}
 land('#adb5bd',2);for(let x=0;x<W;x+=60)L(x,F+2,x-24,H,2,'#868e96');
 tx.save();tx.translate(h.x,h.y);tx.scale(kk,kk);B(-128,-172,256,172,5,'#fff9db',4);for(let i=0;i<10;i++){const x=-140+i*28;B(x,-196,28,30,1,i%2?'#fff':'#2f9e44',3);tx.beginPath();tx.arc(x+14,-166,14,0,Math.PI);tx.fillStyle=i%2?'#fff':'#2f9e44';tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}B(-92,-228,184,30,6,'#ff922b',3.5);txt('朝陽早餐店',0,-206,18,'#fff',{weight:900});B(-118,-60,236,60,6,'#c98a4b',4);B(-124,-70,248,14,5,'#e9c46a',3.5);tx.restore()}
function over(t,dt){const z=zone(),{F}=z,k=k_(),h=shop(),front=h.x+186*k;
 const chefs=mine('bkf','kchef');if(!chefs.length){kid(h.x-60*k,h.y-54*k,k*.9,'#ff922b')}else chefs.slice(0,3).forEach((o,i)=>{const s=62*k,x=h.x+(-72+i*64)*k,y=h.y-70*k-Math.abs(Math.sin(t*5+i))*4;tx.drawImage(o.img,x-s/2,y-s,s,s);B(x-s*.3,y-s-10*k,s*.6,12*k,5,'#fff',2.5);o.x=x;o.y=y-s/2;o.w=s;o.h=s});
 B(h.x-124*k,h.y-70*k,248*k,14*k,5,'#e9c46a',3);
 const c=S.c;if(!c){S.t-=dt;if(S.t<=0)order()}else{if(c.state==='walk'){c.x-=130*k*dt;if(c.x<=front){c.x=front;c.state='wait'}}else if(c.state==='bye'){c.bye+=dt;if(c.bye>.8)c.x+=170*k*dt;if(c.x>z.x1+80){S.c=null;S.t=1+Math.random()}}
  if(S.c){kid(c.x,F+6,k*1.25,c.col);const by=F-150*k;if(c.state==='wait'){const n=c.list.length,w=n*44*k+16*k;B(c.x-w/2,by-30*k,w,58*k,14,'#fff',3);c.list.forEach((v,i)=>{const x=c.x+(i-(n-1)/2)*44*k;food(v,x,by-6*k,k*.9);txt(F_[v][0],x,by+22*k,10*k,INK)})}else pill('好吃！謝謝',c.x,by,14*k,'#fff')}}
 S.tray.forEach((v,i)=>{const x=h.x+(-80+i*42)*k,y=h.y-82*k;E(x,y+12*k,20*k,5*k,'#fff',2.5);food(v,x,y,k)});
 score('做好 '+S.served+' 份　做錯 '+S.miss+'　目前每單 '+S.level+' 樣')}
world('bkf',{ic:'🥪',n:'早餐店',feed:'豆漿',food:()=>{B(-6,-9,12,18,3,'#fff9db',2.5);L(2,-9,5,-15,2.5,'#e64980')},
 kinds:[{id:'chef',name:'👨‍🍳 店員',beh:'kchef',hint:'畫自己當店員，站在櫃台後面。',fr:['kid','round']},
  {id:'guest',name:'🚶 路人',beh:'kwalk',hint:'畫走在路上的人。',fr:['kid','legs']},
  {id:'cat',name:'🐈 店貓',beh:'kcat',hint:'畫一隻貓，朝右邊。',fr:['legs','round']}],
 size:{kchef:62,kwalk:60,kcat:42},beh:{kchef:()=>{},kwalk:(o,dt)=>{o.fl=zone().F+36;stroll(o,dt,26)},kcat:(o,dt)=>{o.fl=zone().F+30;stroll(o,dt,14)}},
 bg,over,sky:'linear-gradient(#ffd8a8 50%,#adb5bd 50%)',act:(x,y)=>tap(x,y,['kwalk','kcat'],o=>note(o.beh==='kcat'?'喵～':'早安！',o.x,o.y-o.h/2-8,'#1f2a44')),
 hint:'照客人點單的順序按餐點，再按「出餐」。'});
if(WW==='bkf'){const bar=worldBar();F_.forEach(([n],i)=>barBtn(bar,n,'',()=>add(i)));barBtn(bar,'↩ 拿掉','blue',()=>S.tray.pop());barBtn(bar,'🛎 出餐','green',serve)}
}
