//META {"id":"clk","ic":"⏰","n":"時鐘小鎮","feed":"齒輪","fi":"⚙️","mine":"我的鐘樓","cls":"全班小鎮","d":"撥動大鐘的時針和分針，撥對時間，小鎮就照著作息動起來。","group":"learn"}
{
const C={m:7*60,goal:0,what:'',ok:0,msg:'',t:0};
const PLAN=[[7,0,'起床'],[7,30,'吃早餐'],[8,0,'到學校'],[10,10,'下課玩'],[12,0,'吃午餐'],[12,40,'午休'],[15,45,'放學'],[18,15,'吃晚餐'],[20,30,'洗澡'],[21,0,'睡覺']];
let gi=0;
const say_=m=>{const h=Math.floor(m/60)%24,mm=m%60,p=h<12?'上午':h<18?'下午':'晚上';return p+' '+((h+11)%12+1)+' 點'+(mm?mm===30?'半':' '+mm+' 分':'')};
function next(){const a=PLAN[gi++%PLAN.length];C.goal=a[0]*60+a[1];C.what=a[2]}
next();
function move(d){C.m=(C.m+d+1440)%1440;C.msg='';tone(600+(C.m%60)*4,.05,'square',.04)}
function check(){if(C.m%720===C.goal%720){C.ok++;C.msg='對了！'+say_(C.goal)+'，'+C.what;C.m=C.goal;C.t=2.2;tone(784,.3,'triangle')}else{const h=Math.floor(C.m/60)%12||12;C.msg='現在指著 '+h+' 點 '+(C.m%60)+' 分，再調調看';tone(180,.2,'square',.07)}}
const face=()=>{const z=zone(),k=wk();return{x:z.x0+z.w*.5,y:z.F-112*k,r:Math.min(72*k,z.w*.23),k}};
function bg(t,dt){const z=zone(),{F,W,H,k}=z,h=C.m/60,night=h<6||h>=19,dusk=h>=17&&h<19;sky2(night?'#141c3d':dusk?'#ff922b':'#8fd0ff',night?'#2b3a6b':dusk?'#ffd8a8':'#e7f5ff');
 if(night){for(let i=0;i<W/22;i++)E(rnd(i,1)*W,rnd(i,2)*F*.6,1.4,1.4,'#fff');E(W*.88,H*.14,18,18,'#fff3bf',3)}else sunny(.08+Math.max(0,Math.min(.84,(h-6)/12*.84)),'#ffd43b');
 for(let x=12,i=0;x<W;x+=112*k,i++){const hh=(56+rnd(i,4)*30)*k;B(x,F-hh,70*k,hh+2,3,['#ffd8a8','#d0ebff','#d3f9d8','#eebefa'][i%4],3);P([[x-8*k,F-hh],[x+35*k,F-hh-26*k],[x+78*k,F-hh]],'#c0392b',3);for(let j=0;j<2;j++)B(x+(12+j*30)*k,F-hh+14*k,16*k,16*k,2,night?'#ffe066':'#e7f5ff',2.5)}
 land(night?'#3d5a47':'#a9d18e',0)}
function over(t,dt){const z=zone(),{F}=z,f=face(),k=f.k;
 if(C.t>0){C.t-=dt;if(C.t<=0){next();C.msg=''}}
 B(f.x-f.r*.8,f.y,f.r*1.6,F-f.y+6,6,'#c98a4b',4);P([[f.x-f.r*1.2,f.y-f.r*.74],[f.x,f.y-f.r*1.56],[f.x+f.r*1.2,f.y-f.r*.74]],'#2b5d8a',4);
 E(f.x,f.y,f.r*1.08,f.r*1.08,'#8a5f38',4);E(f.x,f.y,f.r*.96,f.r*.96,'#fffdf4',3);
 for(let i=0;i<60;i++){const a=i*TAU/60,l=i%5?.04:.09;L(f.x+Math.sin(a)*f.r*(.92-l),f.y-Math.cos(a)*f.r*(.92-l),f.x+Math.sin(a)*f.r*.9,f.y-Math.cos(a)*f.r*.9,i%5?1:2.5,INK)}
 for(let i=1;i<=12;i++){const a=i*TAU/12;txt(String(i),f.x+Math.sin(a)*f.r*.7,f.y-Math.cos(a)*f.r*.7+f.r*.055,f.r*.16,INK,{weight:900})}
 const mm=C.m%60,ha=(C.m%720)/720*TAU,ma=mm/60*TAU;L(f.x,f.y,f.x+Math.sin(ha)*f.r*.44,f.y-Math.cos(ha)*f.r*.44,8*k,'#d9480f');L(f.x,f.y,f.x+Math.sin(ma)*f.r*.72,f.y-Math.cos(ma)*f.r*.72,5*k,'#1864ab');E(f.x,f.y,6*k,6*k,INK);
 pill('請撥到：'+say_(C.goal)+'（'+C.what+'）',f.x,F-240*k,13*k,'#fff');pill(C.msg||'短針是時針，長針是分針',f.x,F+30*k,12*k,'#ffe066');score('撥對 '+C.ok+' 次')}
world('clk',{ic:'⏰',n:'時鐘小鎮',feed:'齒輪',food:()=>{for(let i=0;i<8;i++){const a=i*TAU/8;L(0,0,Math.cos(a)*10,Math.sin(a)*10,4,'#868e96')}E(0,0,6,6,'#adb5bd',2.5)},
 kinds:[{id:'folk',name:'🚶 鎮上的人',beh:'tfolk',hint:'畫住在小鎮的人。',fr:['kid','legs']},
  {id:'pet',name:'🐓 公雞',beh:'tfolk',hint:'畫叫大家起床的公雞或小動物。',fr:['legs','round']},
  {id:'sky',name:'🕊 天上的朋友',beh:'glow',hint:'畫鳥或熱氣球。',fr:['fish','bauble']}],
 size:{tfolk:52},beh:{tfolk:(o,dt)=>{o.fl=zone().F+44;stroll(o,dt,C.m>=21*60||C.m<6*60?3:22)}},
 bg,over,sky:'linear-gradient(#8fd0ff 50%,#a9d18e 50%)',act:(x,y)=>{const f=face();if(Math.hypot(x-f.x,y-f.y)<f.r){if(C.t>0)return true;const m=Math.round((Math.atan2(x-f.x,f.y-y)+TAU)%TAU/TAU*12)*5%60;C.m=C.m-C.m%60+m;C.msg='';tone(700,.06);return true}return tap(x,y,['tfolk'],o=>note(C.m>=21*60||C.m<6*60?'好睏…':'早安！',o.x,o.y-o.h/2-8,'#1864ab'))},
 hint:'點鐘面可以直接放分針；用按鈕加減小時和分鐘，再按「對時」。'});
if(WW==='clk'){const bar=worldBar();[['－1 小時',-60],['＋1 小時',60],['－5 分',-5],['＋5 分',5]].forEach(([n,d])=>barBtn(bar,n,'',()=>{if(C.t<=0)move(d)}));barBtn(bar,'✅ 對時','green',()=>{if(C.t<=0)check()});barBtn(bar,'換一題 ▶','blue',()=>{if(C.t<=0){next();C.msg=''}})}
}
