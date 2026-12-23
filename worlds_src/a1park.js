//META {"id":"park","ic":"🎡","n":"兒童節遊樂園","feed":"爆米花","fi":"🍿","mine":"我的樂園","cls":"全班遊樂園","d":"畫自己坐摩天輪、雲霄飛車和旋轉木馬。","group":"fest"}
{
const P0={ride:1,a:0,u:0,c:0};
const geo=()=>{const z=zone(),k=wk();return{z,k,fx:z.x0+z.w*.24,fy:z.F-132*k,R:98*k,cx:z.x0+z.w*.8,cy:z.F,x0:z.x0+z.w*.36,x1:z.x0+z.w*.68}};
const track=u=>{const g=geo(),x=g.x0+(g.x1-g.x0)*u;return{x,y:g.z.F-(70+Math.sin(u*Math.PI*3)*44+Math.sin(u*Math.PI)*60)*g.k}};
function bg(t,dt){const z=zone(),{F,k,W}=z,g=geo();sky2('#74c0fc','#fff0f6');sunny(.93);clouds(t);hills(70,26,'#b2e08a',.008,1);land('#f8d9a0');for(let x=0,i=0;x<W;x+=44,i++)B(x,F+12+(i%2)*14,30,10,3,['#ffc9c9','#d0ebff','#d3f9d8'][i%3],1.5);
 P0.a+=dt*.35*P0.ride;P0.u=(P0.u+dt*.11*P0.ride)%2;P0.c+=dt*1.6*P0.ride;
 /* 摩天輪 */
 L(g.fx-52*k,F,g.fx,g.fy,9*k,'#868e96');L(g.fx+52*k,F,g.fx,g.fy,9*k,'#868e96');tx.beginPath();tx.arc(g.fx,g.fy,g.R,0,TAU);tx.lineWidth=7*k;tx.strokeStyle='#e64980';tx.stroke();for(let i=0;i<8;i++){const a=P0.a+i*TAU/8;L(g.fx,g.fy,g.fx+Math.cos(a)*g.R,g.fy+Math.sin(a)*g.R,3,'#f783ac')}E(g.fx,g.fy,12*k,12*k,'#ffd43b',3);
 /* 軌道 */
 for(let i=0;i<=12;i++){const p=track(i/12);L(p.x,p.y,p.x,F,3,'#adb5bd')}tx.beginPath();for(let i=0;i<=80;i++){const p=track(i/80);i?tx.lineTo(p.x,p.y):tx.moveTo(p.x,p.y)}tx.lineWidth=8*k;tx.strokeStyle=INK;tx.stroke();tx.lineWidth=4*k;tx.strokeStyle='#4dabf7';tx.stroke();
 /* 旋轉木馬 */
 tx.save();tx.translate(g.cx,g.cy);tx.scale(k,k);B(-92,-14,184,14,5,'#c98a4b',3.5);L(0,-14,0,-150,10,'#ffd43b');for(let i=0;i<8;i++)P([[-104+i*26,-146],[-78+i*26,-146],[0,-206]],i%2?'#fff':'#ff6b6b',2.5);B(-104,-150,208,12,4,'#ffd43b',3);E(0,-210,7,7,'#e03131',2.5);tx.restore()}
function over(t,dt){const g=geo(),{z,k}=g,riders=mine('park','prider'),horses=mine('park','phorse'),names=pals();
 for(let i=0;i<8;i++){const a=P0.a+i*TAU/8,x=g.fx+Math.cos(a)*g.R,y=g.fy+Math.sin(a)*g.R,o=riders[i];L(x,y,x,y+8*k,3,'#495057');if(o){paste(o,x,y+16*k,30*k,30*k);o.x=x;o.y=y+20*k;o.w=36*k;o.h=36*k}else if(i%2){E(x,y+14*k,9*k,9*k,'#ffd8a8',2.5)}B(x-18*k,y+22*k,36*k,18*k,7,['#ff6b6b','#ffd43b','#69db7c','#4dabf7'][i%4],3)}
 /* 雲霄飛車 */
 const cars=mine('park','pcoast');for(let i=0;i<3;i++){let u=P0.u-i*.075;u=((u%2)+2)%2;const v=u>1?2-u:u,p=track(v),q=track(Math.min(1,v+.01)),p0=track(Math.max(0,v-.01)),a=Math.atan2(q.y-p0.y,q.x-p0.x),o=cars[i];tx.save();tx.translate(p.x,p.y);tx.rotate(a);if(o){tx.drawImage(o.img,-15*k,-42*k,30*k,32*k)}else{E(0,-22*k,9*k,9*k,'#ffd8a8',2.5)}B(-19*k,-18*k,38*k,16*k,6,['#e03131','#7048e8','#2f9e44'][i],3);E(-10*k,0,4*k,4*k,'#343a40',2);E(10*k,0,4*k,4*k,'#343a40',2);tx.restore();if(o){o.x=p.x;o.y=p.y-26*k;o.w=34*k;o.h=34*k}}
 /* 木馬 */
 const hs=[0,1,2,3].map(i=>{const a=P0.c*.6+i*TAU/4;return{i,a,d:Math.sin(a)}}).sort((a,b)=>a.d-b.d);
 for(const h of hs){const x=g.cx+Math.cos(h.a)*68*k,y=g.cy-(46+Math.sin(P0.c*2+h.i*2)*14)*k,s=k*(.82+h.d*.18),o=horses[h.i];L(x,g.cy-148*k,x,g.cy-14*k,3,'#adb5bd');if(o)tx.drawImage(o.img,x-26*s,y-30*s,52*s,52*s),o.x=x,o.y=y,o.w=52*s,o.h=52*s;else{E(x,y,20*s,12*s,'#fff',3);E(x+(Math.sin(h.a)>0?-16:16)*s,y-12*s,9*s,11*s,'#fff',3);for(const d of[-10,10])L(x+d*s,y+9*s,x+d*s,y+22*s,4*s,'#adb5bd')}}
 score(P0.ride?'遊樂設施開動中':'暫停上下車')}
world('park',{ic:'🎡',n:'兒童節遊樂園',feed:'爆米花',food:()=>{for(const[a,b]of[[-4,0],[4,0],[0,-5]])E(a,b,5,5,'#fff3bf',2)},
 kinds:[{id:'ride',name:'🎡 摩天輪乘客',beh:'prider',hint:'畫自己的臉，坐進摩天輪。',fr:['bauble','round']},
  {id:'coast',name:'🎢 飛車乘客',beh:'pcoast',hint:'畫坐雲霄飛車的人。',fr:['bauble','kid']},
  {id:'horse',name:'🎠 旋轉木馬',beh:'phorse',hint:'畫你想騎的動物，朝右邊。',fr:['legs','fish']},
  {id:'walk',name:'🚶 遊客',beh:'pwalk',hint:'畫在樂園裡逛的人。',fr:['kid','legs']},
  {id:'ball',name:'🎈 氣球',beh:'glow',hint:'畫氣球上的圖案。',fr:['bauble','fwheart']}],
 size:{prider:46,pcoast:44,phorse:60,pwalk:64},beh:{prider:()=>{},pcoast:()=>{},phorse:()=>{},pwalk:(o,dt)=>{stroll(o,dt,28);if(Math.random()<dt*.06)fx.push({t:['好好玩！','再坐一次','哇～'][Math.random()*3|0],x:o.x,y:o.y-o.h/2-4,a:1.2,c:'#c2255c'})}},
 bg,over,sky:'linear-gradient(#74c0fc 50%,#f8d9a0 50%)',act:(x,y)=>tap(x,y,['prider','pcoast','phorse','pwalk'],o=>note('耶～',o.x,o.y-30,'#c2255c')),hint:'按「暫停／開動」讓設施停下或轉動，「放煙火」慶祝兒童節。'});
if(WW==='park'){const bar=worldBar();barBtn(bar,'⏯ 暫停／開動','green',()=>P0.ride=P0.ride?0:1);barBtn(bar,'🎆 慶祝','blue',()=>{const z=zone();for(let i=0;i<5;i++)setTimeout(()=>{burstAt(z.x0+z.w*(.15+Math.random()*.7),z.F-(150+Math.random()*130)*z.k,['#ff6b6b','#ffd43b','#69db7c','#4dabf7','#f783ac'],30,70*z.k);tone(300+Math.random()*400,.2,'triangle')},i*220)})}
}
