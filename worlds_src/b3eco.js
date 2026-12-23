//META {"id":"eco","ic":"♻️","n":"淨灘回收","feed":"飲用水","fi":"💧","mine":"我的海灘","cls":"全班淨灘","d":"把海灘上的垃圾分對類，海洋生物就會回來。","group":"learn"}
{
/* 依一般資源回收分類：紙類、塑膠、鐵鋁、玻璃、一般垃圾 */
const BIN=[['紙類','#1c7ed6'],['塑膠','#f08c00'],['鐵鋁罐','#868e96'],['玻璃','#2f9e44'],['一般垃圾','#495057']];
const ITEM=[['舊報紙',0],['紙箱',0],['寶特瓶',1],['洗髮精空瓶',1],['鋁罐',2],['鐵罐頭',2],['玻璃瓶',3],['玻璃果醬罐',3],['用過的衛生紙',4],['口香糖',4]];
const Ec={score:0,miss:0,trash:[],t:0,left:12,clean:0,done:false};
const binX=i=>{const z=zone();return z.x0+z.w*(.12+i*.19)};
const spawn=()=>{const z=zone(),it=ITEM[Math.random()*ITEM.length|0];Ec.trash.push({n:it[0],b:it[1],u:.08+Math.random()*.84,v:Math.random()});Ec.left--};
function reset(){Object.assign(Ec,{score:0,miss:0,trash:[],t:0,left:12,done:false})}
function item(n,x,y,s){tx.save();tx.translate(x,y);tx.scale(s,s);if(n==='舊報紙'){B(-17,-12,34,24,2,'#f1f3f5',2.5);for(let i=0;i<4;i++)L(-12,-6+i*5,12,-6+i*5,2,'#868e96')}else if(n==='紙箱'){B(-16,-12,32,24,2,'#c98a4b',2.5);L(0,-12,0,12,3,'#8a5530')}else if(n==='寶特瓶'||n==='洗髮精空瓶'){const c=n==='寶特瓶'?'#a5d8ff':'#f783ac';B(-8,-14,16,30,6,c,2.5);B(-4,-20,8,7,2,'#1c7ed6',2);B(-8,-4,16,9,1,'#fff',1.5)}else if(n==='鋁罐'||n==='鐵罐頭'){const w=n==='鋁罐'?18:26;B(-w/2,-13,w,26,4,'#ced4da',2.5);B(-w/2,-5,w,11,1,n==='鋁罐'?'#e03131':'#ffd43b',1.5)}else if(n==='玻璃瓶'||n==='玻璃果醬罐'){const j=n!=='玻璃瓶';B(j?-12:-8,j?-9:-10,j?24:16,j?22:26,6,'rgba(105,219,124,.75)',2.5);B(j?-9:-3,j?-15:-22,j?18:6,j?7:13,2,j?'#e03131':'#69db7c',2)}else if(n==='口香糖'){E(0,4,13,8,'#f783ac',2.5);E(-4,1,4,3,'#ffc9de')}else{E(0,0,14,11,'#f8f9fa',2.5);L(-8,-3,2,4,1.5,'#adb5bd');L(-2,-7,8,2,1.5,'#adb5bd')}tx.restore()}
function bg(t,dt){const z=zone(),{F,W,k}=z,clean=Ec.done?1:Math.min(1,Ec.score/12);sky2('#74c0fc','#e7f5ff');sunny(.9);clouds(t,7);
 const sea=F-150*k;tx.fillStyle=clean>.6?'#22b8cf':clean>.3?'#4a9db0':'#6f8f8a';tx.fillRect(0,sea,W,F-sea);L(0,sea,W,sea,3);for(let i=0;i<6;i++){const y=sea+12+i*15*k;tx.beginPath();for(let x=0;x<=W;x+=12){const yy=y+Math.sin(x*.04+t*2+i)*3;x?tx.lineTo(x,yy):tx.moveTo(x,yy)}tx.lineWidth=2;tx.strokeStyle='rgba(255,255,255,.4)';tx.stroke()}
 if(clean>.45){const u=(t*.14)%2,x=z.x0+z.w*(u>1?2-u:u),j=Math.max(0,Math.sin(t*1.5))*40*k;tx.save();tx.translate(x,sea+34*k-j);tx.scale(k*(u>1?-1:1),k);E(0,0,30,13,'#748ffc',3);P([[-28,0],[-44,-12],[-40,2],[-44,12]],'#748ffc',3);P([[-4,-11],[4,-24],[12,-10]],'#748ffc',3);E(18,-3,2.5,3,INK);tx.restore()}
 land('#ffe3a3',54);for(let i=0;i<W/40;i++)E(rnd(i,3)*W,F-40*k+rnd(i,4)*(z.H-F+40*k),3,2,'#e6c176')}
function over(t,dt){const z=zone(),{F}=z,k=wk();
 if(!Ec.done){Ec.t-=dt;if(Ec.t<=0&&Ec.left>0&&Ec.trash.length<4){Ec.t=1;spawn()}if(!Ec.left&&!Ec.trash.length){Ec.done=true;say('海灘乾淨了！');for(let i=0;i<5;i++)burstAt(z.x0+Math.random()*z.w,F-(90+Math.random()*120)*k,['#ffd43b','#69db7c','#4dabf7'],20,50*k)}}
 Ec.trash.forEach(o=>{o.x=z.x0+z.w*o.u;o.y=F-(62-o.v*24)*k;const s=k*(o.pick?1.35:1),y=o.y-(o.pick?10*k+Math.sin(t*8)*3:0);if(o.pick)glow(o.x,y,40*k,'255,230,80',.9);item(o.n,o.x,y,s);if(o.pick)pill(o.n+'，丟哪一桶？',o.x,y-34*k,12*k,'#ffe066')});
 BIN.forEach(([n,c],i)=>{const x=binX(i),y=F+26*Math.min(1,z.k);B(x-26*k,y-44*k,52*k,48*k,7,c,3.5);B(x-30*k,y-52*k,60*k,11*k,4,c,3);txt('♻',x,y-20*k,18*k,'#fff');if(i===4){B(x-12*k,y-34*k,24*k,22*k,3,c,0);txt('垃圾',x,y-18*k,11*k,'#fff')}pill(n,x,y+14*k,11*k,'#fff')});
 mine('eco','ecrab').forEach(o=>{});
 score(Ec.done?'🏖 完成！分對 '+Ec.score+'　分錯 '+Ec.miss:'分對 '+Ec.score+'　分錯 '+Ec.miss+'　剩 '+(Ec.left+Ec.trash.length))}
function choose(i){const o=Ec.trash.find(x=>x.pick);if(!o){say('先點一個垃圾');return}const x=binX(i),y=zone().F-40*wk();if(o.b===i){Ec.score++;Ec.trash.splice(Ec.trash.indexOf(o),1);note('答對了！',x,y-20,'#2b8a3e');burstAt(x,y,['#69db7c','#fff'],10,30);tone(700,.18,'triangle')}else{Ec.miss++;note('再想想',x,y-20,'#c92a2a');tone(180,.25,'square',.07)}}
const beach=(sp,side)=>(o,dt,t)=>{const z=zone();o.fl=z.F-(34)*wk();stroll(o,dt,sp)};
world('eco',{ic:'♻️',n:'淨灘回收',feed:'飲用水',food:()=>{P([[0,-11],[7,2],[0,9],[-7,2]],'#4dabf7',2.5)},
 kinds:[{id:'vol',name:'🧤 淨灘志工',beh:'evol',hint:'畫自己，一起來撿垃圾。',fr:['kid','legs']},
  {id:'crab',name:'🦀 海灘動物',beh:'ecrab',hint:'畫螃蟹、海龜…',fr:['legs','round']},
  {id:'bird',name:'🕊 海鳥',beh:'glow',hint:'畫在天上飛的鳥。',fr:['fish','round']}],
 size:{evol:66,ecrab:46},beh:{evol:beach(26),ecrab:beach(44)},
 bg,over,sky:'linear-gradient(#74c0fc 50%,#ffe3a3 50%)',
 act:(x,y)=>{const z=zone(),k=wk();for(let i=0;i<5;i++)if(hit(x,y,binX(i),z.F+6,70*k,80*k)){choose(i);return true}for(const o of Ec.trash)if(hit(x,y,o.x,o.y,46*k,50*k)){Ec.trash.forEach(q=>q.pick=false);o.pick=true;tone(520,.1);return true}return tap(x,y,['evol','ecrab'])},
 hint:'先點垃圾，再點要丟的桶子。分對越多，海水越乾淨。'});
if(WW==='eco'){const bar=worldBar();barBtn(bar,'🔄 再玩一次','green',reset);BIN.forEach(([n],i)=>barBtn(bar,n,'',()=>choose(i)))}
}
