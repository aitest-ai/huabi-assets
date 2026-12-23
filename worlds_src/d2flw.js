//META {"id":"flw","ic":"💐","n":"母親節花店","feed":"肥料","fi":"🟤","mine":"我的花店","cls":"全班花市","d":"畫花朵、紮成花束，寫一張卡片送給想感謝的人。","group":"fest"}
{
const F={b:[],card:null,sent:0,anim:0};
const COL=['#e03131','#ff8fab','#ffd43b','#b197fc','#ffa94d','#fff'];
function carn(x,y,r,c){for(let i=0;i<10;i++){const a=i*TAU/10;E(x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.6,r*.46,r*.42,c,2.5)}E(x,y,r*.56,r*.5,c,2.5)}
function flower(o,x,y,s,t,i){tx.save();tx.translate(x,y);tx.rotate(Math.sin(t*1.6+i)*.07);for(let j=0;j<7;j++){const a=j*TAU/7;E(Math.cos(a)*s*.42,Math.sin(a)*s*.42,s*.24,s*.24,COL[(i)%COL.length],2.5)}E(0,0,s*.36,s*.36,'#fff9db',3);paste(o,0,0,s*.62,s*.62);tx.restore()}
const vase=()=>{const z=zone();return{x:z.x0+z.w*.5,y:z.F+2,k:wk()}};
function add(i){if(F.b.length>=9){say('花束最多九朵');return}const mineF=mine('flw','vflower');F.b.push(mineF.length&&i<0?{o:mineF[F.b.length%mineF.length]}:{c:COL[i<0?0:i]});tone(440+F.b.length*50,.14,'triangle')}
function card(){head('💌 寫卡片','想感謝誰？寫一句話。');const f=(l,v,max)=>{const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);mk('b',{textContent:l},d);return mk('input',{value:v,maxLength:max,css:INPUT},d)};const a=f('送給',F.card?F.card.to:'親愛的媽媽',8),b=f('想說',F.card?F.card.msg:'謝謝你每天照顧我',18);const g=mk('div',{className:'cards'},box);['謝謝你每天照顧我','你辛苦了，我愛你','謝謝你教我很多事','祝你天天開心'].forEach(s=>{const x=mk('button',{className:'card',type:'button',textContent:s},g);x.onclick=()=>b.value=s});const foot=mk('div',{className:'bar'},box);mk('span',{className:'sp'},foot);barBtn(foot,'放進花束','green',()=>{F.card={to:a.value.trim()||'你',msg:b.value.trim()||'謝謝你'};closeDlg()});openDlg()}
function send(){if(F.b.length<3){say('至少放三朵花');return}if(!F.card){card();return}if(F.anim>0)return;F.anim=4;tone(523,.3,'triangle');setTimeout(()=>tone(784,.4,'triangle'),220)}
function bg(t,dt){const z=zone(),{F:f_,W,H,k}=z,Y=z.F;sky2('#ffdeeb','#fff5f8');sunny(.93,'#ffc078');clouds(t,5);
 const v=vase(),kk=v.k;tx.save();tx.translate(v.x,v.y);tx.scale(kk,kk);B(-190,-196,380,196,6,'#fff0f6',4);for(let i=0;i<14;i++){const x=-203+i*29;B(x,-224,29,32,1,i%2?'#fff':'#f783ac',3);tx.beginPath();tx.arc(x+14.5,-192,14.5,0,Math.PI);tx.fillStyle=i%2?'#fff':'#f783ac';tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}B(-84,-256,168,30,8,'#2f9e44',3.5);txt('花花花店',0,-234,18,'#fff',{weight:900});
 for(const s of[-1,1])for(let j=0;j<3;j++){const x=s*(112+j*30),y=-70-(j%2)*14;L(x,-34,x,y,3,'#2f9e44');carn(x,y,13,COL[(j+(s>0?3:0))%5]);B(x-13,-36,26,30,5,'#adb5bd',2.5)}tx.restore();
 land('#d0a57a',0);for(let x=0;x<W;x+=72)L(x,Y+2,x-16,H,2,'#a87d55')}
function bouquet(x,y,k,t){const n=F.b.length;tx.save();tx.translate(x,y);tx.scale(k,k);const P_=[[0,-92],[-28,-80],[28,-80],[-14,-112],[14,-112],[-46,-100],[46,-100],[0,-134],[-34,-128]];
 P_.slice(0,n).forEach(([a,b])=>L(a*.18,-18,a,b,3.5,'#2f9e44'));F.b.map((f,i)=>i).sort((a,b)=>P_[a][1]-P_[b][1]).forEach(i=>{const f=F.b[i],[a,b]=P_[i];if(f.o)flower(f.o,a,b,34,t,i);else carn(a,b,17,f.c)});
 P([[-44,-56],[44,-56],[12,2],[-12,2]],'#ffd8a8',3.5);L(-22,-28,22,-28,7,'#e03131');E(0,-28,7,6,'#e03131',2.5);tx.restore()}
function over(t,dt){const z=zone(),v=vase(),k=v.k,flowers=mine('flw','vflower');
 flowers.forEach((o,i)=>{const x=z.x0+z.w*(.08+(i%8)*.12),y=z.F-(176+(i%2)*26)*k;flower(o,x,y,40*k,t,i);o.x=x;o.y=y;o.w=o.h=44*k});
 let bx=v.x,by=v.y-6,s=k;
 if(F.anim>0){F.anim-=dt;const u=Math.min(1,(4-F.anim)/1.6),m=z.x0+z.w*.82;bx=v.x+(m-v.x)*u;by=v.y-6-Math.sin(u*Math.PI)*70*k;kid(m+44*k,z.F+6,k*1.35,'#e64980');if(u>=1){for(let i=0;i<10;i++){const a=(t*.6+i/10)%1;txt('♥',m+Math.sin(i*2.3+t)*60*k,z.F-70*k-a*130*k,18*k,'#e8456b')}}if(F.card){B(v.x-150*k,z.F-182*k,230*k,86*k,12,'#fffdf4',3.5);txt(F.card.to+'：',v.x-35*k,z.F-152*k,17*k,'#c2255c',{weight:900});txt(F.card.msg,v.x-35*k,z.F-116*k,Math.min(17,200/Math.max(10,F.card.msg.length))*k,INK)}
   if(F.anim<=0){F.sent++;F.b=[];F.card=null;say('花束送出去了！')}}
 bouquet(bx,by,s,t);if(!F.b.length)pill('按下面的花，紮一束花',v.x,z.F-80*k,13*k,'#fff');else if(F.card&&F.anim<=0){B(v.x+50*k,z.F-52*k,44*k,30*k,3,'#fff',2.5);P([[v.x+50*k,z.F-52*k],[v.x+72*k,z.F-36*k],[v.x+94*k,z.F-52*k]],'#ffc9de',2)}
 score('花束 '+F.b.length+' 朵　已送出 '+F.sent+' 束')}
world('flw',{ic:'💐',n:'母親節花店',feed:'肥料',food:()=>{E(0,0,8,6,'#8d5f3c',2.5)},
 kinds:[{id:'flower',name:'🌸 花心圖案',beh:'vflower',hint:'畫花心的圖案，會變成你的花。',fr:['bauble','fwheart']},
  {id:'guest',name:'🙋 客人',beh:'vguest',hint:'畫來買花的人。',fr:['kid','legs']},
  {id:'fly',name:'🦋 蝴蝶',beh:'glow',hint:'畫蝴蝶。',fr:['fwheart','fish']}],
 size:{vflower:40,vguest:64},beh:{vflower:()=>{},vguest:(o,dt)=>{o.fl=zone().F+34;stroll(o,dt,22)}},
 bg,over,sky:'linear-gradient(#ffdeeb 50%,#d0a57a 50%)',act:(x,y)=>{for(const o of mine('flw','vflower'))if(hit(x,y,o.x,o.y,o.w,o.h)){if(F.b.length<9){F.b.push({o});tone(600,.14,'triangle')}return true}return tap(x,y,['vguest'],o=>note('好漂亮！',o.x,o.y-o.h/2-8,'#c2255c'))},
 hint:'按按鈕或點上面自己畫的花放進花束，寫好卡片再「送出」。'});
if(WW==='flw'){const bar=worldBar();[['紅康乃馨',0],['粉康乃馨',1],['黃花',2],['紫花',3]].forEach(([n,i])=>barBtn(bar,n,'',()=>add(i)));barBtn(bar,'我畫的花','blue',()=>{if(!mine('flw','vflower').length){say('先畫一朵花');return}add(-1)});barBtn(bar,'↩ 拿掉','',()=>F.b.pop());barBtn(bar,'💌 寫卡片','blue',card);barBtn(bar,'🎁 送出','green',send)}
}
