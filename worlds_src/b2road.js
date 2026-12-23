//META {"id":"road","ic":"🚦","n":"交通小鎮","feed":"汽油","fi":"⛽","mine":"我的路口","cls":"全班小鎮","d":"畫車子和行人，自己當指揮控制紅綠燈。","group":"learn"}
{
const R={light:'car',yel:0,auto:false,at:0,safe:0,oops:0,npc:[],nt:1};
const cross=()=>{const z=zone();return{x:z.x0+z.w*.5,w:96*wk()}};
function set(v){if(R.light===v||R.yel>0)return;if(v==='walk'){R.yel=1.4;tone(440,.2)}else{R.light='car';tone(330,.2)}}
function house(x,y,k,c,name){B(x-42*k,y-84*k,84*k,84*k,4,c,3.5);P([[x-52*k,y-82*k],[x,y-124*k],[x+52*k,y-82*k]],'#c0392b',3.5);B(x-12*k,y-36*k,24*k,36*k,3,'#8a5530',2.5);for(const s of[-1,1])B(x+s*27*k-9*k,y-66*k,18*k,18*k,2,'#d0ebff',2.5);if(name)pill(name,x,y-134*k,10*k,'#fff')}
function bg(t,dt){const z=zone(),{F,W,H,k}=z,c=cross();sky2('#8ecdf7','#e7f5ff');sunny(.92);clouds(t,6);
 pals().slice(0,5).forEach((s,i)=>house(z.x0+z.w*[.08,.27,.73,.92,1.15][i],F-78*k,wk()*.9,['#ffd8a8','#d0ebff','#d3f9d8','#fff3bf','#eebefa'][i],NM[s]+'家'));
 land('#adb5bd',80);for(let x=0;x<W;x+=40)L(x,F-64*k,x,F-80*k,1.5,'#868e96');B(-10,F-64*k,W+20,58*k,0,'#495057',3);for(let x=6;x<W;x+=56*k)B(x,F-37*k,30*k,5*k,2,'#ffe066');
 land('#ced4da',6);
 for(let i=0;i<5;i++)B(c.x-c.w/2,F-62*k+i*11*k,c.w,6*k,1,'#fff')}
function light(t){const z=zone(),{F}=z,k=wk(),c=cross(),x=c.x+c.w*.5+22*k,y=F-176*k;L(x,F-64*k,x,y+70*k,6*k,'#495057');B(x-17*k,y,34*k,78*k,9,'#212529',3);
 const car=R.yel>0?'y':R.light==='car'?'g':'r';[['r','#ff6b6b'],['y','#ffd43b'],['g','#69db7c']].forEach(([n,col],i)=>E(x,y+(14+i*25)*k,10*k,10*k,car===n?col:'#495057',2));
 const x2=c.x-c.w*.5-22*k;L(x2,F-64*k,x2,F-116*k,5*k,'#495057');B(x2-17*k,F-150*k,34*k,36*k,6,'#212529',3);const walk=R.light==='walk';txt(walk?'🚶':'✋',x2,F-125*k,21*k,walk?'#69db7c':'#ff6b6b')}
function moveCar(o,dt,lane){const z=zone(),k=wk(),c=cross(),w=o.w_||70*k,d=lane?-1:1;if(o.cx===undefined){o.cx=lane?z.x1+80:z.x0-80;}
 const stopX=c.x-d*(c.w/2+w*.55),green=R.light==='car'&&R.yel<=0,before=(stopX-o.cx)*d;let v=(o.sp||95)*k;if(!green&&before>-6&&before<120*k)v=Math.max(0,Math.min(v,before*3));
 const ahead=o.ahead;if(ahead!==undefined&&(ahead-o.cx)*d<w*1.25&&(ahead-o.cx)*d>0)v=0;o.cx+=d*v*dt;o.v=v;if((o.cx-(lane?z.x0-100:z.x1+100))*d>0){o.cx=lane?z.x1+90:z.x0-90;if(o.mine)R.safe++}}
function wheels(x,y,w,t,v){for(const s of[-.32,.32]){E(x+s*w,y,9*wk(),9*wk(),'#343a40',3);E(x+s*w,y,3.5*wk(),3.5*wk(),'#ced4da')}}
function over(t,dt){const z=zone(),{F}=z,k=wk(),c=cross();if(R.yel>0){R.yel-=dt;if(R.yel<=0)R.light='walk'}if(R.auto){R.at+=dt;if(R.at>(R.light==='car'?6:4.5)){R.at=0;set(R.light==='car'?'walk':'car')}}
 R.nt-=dt;if(R.nt<=0&&R.npc.length<3){R.nt=2.5+Math.random()*2;R.npc.push({lane:Math.random()<.5?0:1,col:['#4dabf7','#ffa94d','#b197fc','#63e6be'][Math.random()*4|0],w:68*k,sp:80+Math.random()*40})}
 const mc=mine('road','rcar');mc.forEach((o,i)=>{o.mine=1;o.lane=i%2;o.w_=78*k});R.npc.forEach(n=>n.w_=n.w);
 for(const lane of[0,1]){const d=lane?-1:1,l=[...R.npc.filter(n=>n.lane===lane),...mc.filter(o=>o.lane===lane)].sort((a,b)=>((b.cx??-1e9*d)-(a.cx??-1e9*d))*d);let prev;for(const o of l){o.ahead=prev;moveCar(o,dt,lane);prev=o.cx}
  const y=F-(lane?44:12)*k;for(const o of l){if(o.mine){const s=78*k;wheels(o.cx,y,s,t,o.v);tx.save();tx.translate(o.cx,y-s*.42);tx.scale(d,1);tx.drawImage(o.img,-s/2,-s/2,s,s*.82);tx.restore();o.x=o.cx;o.y=y-s*.42;o.w=s;o.h=s}else{B(o.cx-o.w/2,y-30*k,o.w,24*k,10,o.col,3);B(o.cx-o.w*.28,y-50*k,o.w*.56,24*k,10,o.col,3);B(o.cx-o.w*.2,y-45*k,o.w*.4,14*k,4,'#e7f5ff',2);wheels(o.cx,y-5*k,o.w)}}}
 light(t);
 /* 行人 */
 mine('road','rman').forEach((o,i)=>{const s=56*k,top=F-84*k,bot=F+22*k;if(o.py===undefined){o.py=bot;o.go=0;o.px=c.x-c.w*.3+(i%4)*c.w*.2}
  if(o.go){const ny=o.py+o.go*46*k*dt;o.py=Math.max(top,Math.min(bot,ny));if(o.py===top||o.py===bot){o.go=0;R.safe++;note('安全通過！',o.px,o.py-s,'#d3f9d8')}}
  const h=o.go?Math.abs(Math.sin(t*9+i))*6:0;E(o.px,o.py,s*.3,4,'rgba(0,0,0,.25)');tx.drawImage(o.img,o.px-s/2,o.py-s-h,s,s);o.x=o.px;o.y=o.py-s/2;o.w=s;o.h=s;if(!o.go)pill('點我過馬路',o.px,o.py-s-9*k,9*k,'#fff')});
 score('安全通行 '+R.safe+'　闖紅燈 '+R.oops)}
function walk(o){if(o.go)return;const z=zone();if(R.light!=='walk'){R.oops++;note('紅燈不能走！',o.x,o.y-40,'#ffc9c9');tone(160,.35,'square',.08);return}o.go=o.py>z.F-20?-1:1;tone(880,.12)}
world('road',{ic:'🚦',n:'交通小鎮',feed:'汽油',food:()=>{B(-7,-8,14,16,3,'#e03131',2.5);L(7,-4,11,-8,2.5)},
 kinds:[{id:'car',name:'🚗 車子',beh:'rcar',hint:'畫車身，車頭朝右邊。',fr:['fish','round']},
  {id:'man',name:'🚶 行人',beh:'rman',hint:'畫自己，看到小綠人才能過馬路。',fr:['kid','legs']},
  {id:'sky',name:'🚁 天上飛的',beh:'glow',hint:'畫直升機或氣球。',fr:['fish','bauble']}],
 size:{rcar:74,rman:56},beh:{rcar:()=>{},rman:()=>{}},
 bg,over,sky:'linear-gradient(#8ecdf7 50%,#ced4da 50%)',
 act:(x,y)=>{for(const o of mine('road','rman'))if(hit(x,y,o.x,o.y,o.w+10,o.h+10)){walk(o);return true}return tap(x,y,['rcar'],o=>{note('叭叭！',o.x,o.y-40,'#fff');tone(350,.25,'square',.08)})},
 hint:'先按燈號讓行人變綠燈，再點行人過馬路；車子看到紅燈會自己停。'});
if(WW==='road'){const bar=worldBar();barBtn(bar,'🚶 行人綠燈','green',()=>set('walk'));barBtn(bar,'🚗 車子綠燈','blue',()=>set('car'));const a=barBtn(bar,'⏱ 自動號誌','',()=>{R.auto=!R.auto;R.at=0;a.textContent=R.auto?'✋ 手動號誌':'⏱ 自動號誌'})}
}
