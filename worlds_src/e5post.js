//META {"id":"post","ic":"📮","n":"郵差送信","feed":"郵票","fi":"📮","mine":"我的街道","cls":"全班社區","d":"看清楚信封上的路名和門牌，把信送到對的那一戶。","group":"learn"}
{
const P_={want:null,x:0,goal:null,ok:0,msg:'',msgT:0,wave:-1,waveT:0};
const ROADS=['彩虹路','星星路'],NUM=[1,3,5,7],ROOF=['#e03131','#1c7ed6','#2f9e44','#f08c00'];
const doors=()=>{const z=zone(),k=wk(),out=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++)out.push({r,n:NUM[i],i,x:z.x0+z.w*(.14+i*.24),y:r?z.F+8:z.F-126*k,s:k*Math.min(.92,z.w/430)});return out};
const WHO=['阿明','小美','阿公','林老師','小寶','安安'];
function next(){const a={r:Math.random()*2|0,i:Math.random()*4|0};if(P_.want&&a.r===P_.want.r&&a.i===P_.want.i)a.i=(a.i+1)%4;a.who=WHO[Math.random()*WHO.length|0];P_.want=a}
function deliver(d){if(!P_.want)next();if(P_.goal)return;P_.goal={d,u:0};tone(500,.1)}
function house(d,t){const{x,y,s}=d;tx.save();tx.translate(x,y);tx.scale(s,s);B(-34,-52,68,52,3,'#fff9db',3.5);P([[-42,-52],[0,-84],[42,-52]],ROOF[(d.i+d.r*2)%4],3.5);B(-10,-30,20,30,3,'#a87447',3);E(5,-15,2,2,'#ffd43b');B(14,-40,15,14,2,'#a5d8ff',2.5);B(-29,-40,15,14,2,'#a5d8ff',2.5);B(-12,-50,24,15,3,'#fff',2.5);txt(d.n+'號',0,-42,10,INK,{weight:900});tx.restore()}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#bde8ff','#eaf7ff');sunny(.92,'#ffd43b');clouds(t,4);land('#8ce99a',0);
 for(const[y,i]of[[F-126*k,0],[F+8,1]]){B(-10,y,W+20,24*k,0,'#adb5bd',3);for(let x=0;x<W;x+=60)L(x,y+12*k,x+28,y+12*k,3,'#fff')}}
function over(t,dt){const z=zone(),{F}=z,ds=doors(),k=wk();if(!P_.want)next();
 ds.forEach(d=>house(d,t));for(let r=0;r<2;r++){const y=r?F+8:F-126*k;pill(ROADS[r],z.x0+z.w*.5,y+12*k,10*k,'#d3f9d8')}
 const own=mine('post','mail'),home={x:z.x0+z.w*.02+22,y:F-48*k};let px=home.x,py=home.y;
 const g=P_.goal;if(g){g.u+=dt*1.1;const u=Math.min(1,g.u),d=ds[g.d];px=home.x+(d.x-home.x)*u;py=home.y+(d.y+6-home.y)*u-Math.sin(u*Math.PI)*20;if(g.u>=1.15){if(d.r===P_.want.r&&d.i===P_.want.i){P_.ok++;P_.msg='送到了！'+P_.want.who+'謝謝你';P_.wave=g.d;P_.waveT=1.8;tone(784,.25,'triangle');next()}else{P_.msg='這裡是'+ROADS[d.r]+d.n+'號，再看一次信封';tone(170,.25,'square',.07)}P_.msgT=2.6;P_.goal=null}}
 if(own.length){const o=own[own.length-1];paste(o,px,py-6*k,42*k,42*k);o.x=px;o.y=py;o.w=o.h=42*k}else kid(px,py+22*k,k*.9,'#2f9e44');B(px+8*k,py-6*k,20*k,14*k,2,'#fff',2);
 if(P_.waveT>0){P_.waveT-=dt;const d=ds[P_.wave];kid(d.x+28*d.s,d.y+4,d.s*.8,'#e64980');txt('♥',d.x,d.y-96*d.s-Math.sin(t*5)*4,20*k,'#e8456b')}
 /* 信封 */
 const w=Math.min(230*k,z.w*.62),ex=z.x0+z.w*.5-w/2,ey=F-286*k;B(ex,ey,w,58*k,6,'#fffdf4',3.5);B(ex+w-34*k,ey+8*k,24*k,20*k,2,'#ff8787',2);txt(ROADS[P_.want.r]+' '+NUM[P_.want.i]+' 號',ex+w*.45,ey+22*k,17*k,INK,{weight:900});txt(P_.want.who+' 收',ex+w*.45,ey+44*k,13*k,'#495057');
 if(P_.msgT>0){P_.msgT-=dt;pill(P_.msg,z.x0+z.w*.5,F+30*k,12*k,'#ffe066')}score('送到 '+P_.ok+' 封')}
world('post',{ic:'📮',n:'郵差送信',feed:'郵票',food:()=>{B(-9,-8,18,16,1,'#ff8787',2.5);E(0,0,4,4,'#fff')},
 kinds:[{id:'man',name:'🚴 郵差',beh:'mail',hint:'畫你的郵差，最後畫的那位出任務。',fr:['kid','legs']},
  {id:'pet',name:'🐕 街上的狗',beh:'mdog',hint:'畫街上的小狗。',fr:['legs','round']},
  {id:'bird',name:'🕊 信鴿',beh:'glow',hint:'畫天上的鴿子。',fr:['fish','fwheart']}],
 size:{mail:54,mdog:40},beh:{mail:()=>{},mdog:(o,dt)=>{o.fl=zone().F+54;stroll(o,dt,28)}},
 bg,over,sky:'linear-gradient(#bde8ff 50%,#8ce99a 50%)',act:(x,y)=>{const ds=doors();for(let n=0;n<ds.length;n++){const d=ds[n];if(hit(x,y,d.x,d.y-42*d.s,84*d.s,90*d.s)){deliver(n);return true}}return tap(x,y,['mdog'],o=>note('汪！',o.x,o.y-o.h/2-8,'#495057'))},
 hint:'看信封上的路名和門牌，點那一戶房子。'});
if(WW==='post'){const bar=worldBar();barBtn(bar,'✉️ 換一封信','blue',()=>{if(!P_.goal)next()})}
}
