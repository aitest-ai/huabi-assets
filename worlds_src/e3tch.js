//META {"id":"tch","ic":"🍎","n":"教師節","feed":"粉筆","fi":"🖍","mine":"我的教室","cls":"全班教室","d":"畫老師和同學，在黑板寫下想對老師說的話，送上小禮物。","group":"fest"}
{
const C={lines:[],gifts:[],bow:0};
const GIFT=[['🍎 蘋果',0],['💌 卡片',1],['🌻 向日葵',2],['🥤 熱茶',3]];
function drawGift(i,x,y,s){tx.save();tx.translate(x,y);tx.scale(s,s);if(i===0){E(0,0,13,12,'#e03131',3);L(0,-11,3,-18,3,'#5c3d1e');E(8,-16,6,3,'#51cf66',2)}else if(i===1){B(-15,-10,30,21,3,'#fff',3);P([[-15,-10],[0,3],[15,-10]],'#ffc9de',2.5);E(0,3,3,3,'#e03131',1.5)}else if(i===2){L(0,6,0,-8,3,'#2f9e44');for(let j=0;j<8;j++)E(Math.cos(j*TAU/8)*10,-12+Math.sin(j*TAU/8)*10,5,5,'#ffd43b',2);E(0,-12,7,7,'#8d5f3c',2.5)}else{B(-11,-12,22,24,4,'#fff',3);E(13,0,5,7,'rgba(0,0,0,0)',3);B(-11,-3,22,8,0,'#74c0fc',0);for(const a of[-5,4])L(a,-17,a+3,-25,2,'#adb5bd')}tx.restore()}
function write(){head('✏️ 寫在黑板上','想對老師說什麼？');const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);const i=mk('input',{maxLength:16,placeholder:'老師，謝謝你',css:INPUT},d);const g=mk('div',{className:'cards'},box);['老師，教師節快樂','謝謝老師教我們','老師辛苦了','我喜歡上你的課'].forEach(s=>{const x=mk('button',{className:'card',type:'button',textContent:s},g);x.onclick=()=>i.value=s});const f=mk('div',{className:'bar'},box);mk('span',{className:'sp'},f);barBtn(f,'寫上去','green',()=>{C.lines.push(i.value.trim()||'老師，謝謝你');if(C.lines.length>4)C.lines.shift();tone(880,.1);closeDlg()});openDlg()}
function give(i){C.gifts.push({i,t:0});if(C.gifts.length>12)C.gifts.shift();C.bow=1.6;tone(523+i*80,.2,'triangle')}
const board=()=>{const z=zone(),k=wk(),w=Math.min(330*k,z.w*.82);return{x:z.x0+z.w*.5-w/2,y:z.F-214*k,w,h:136*k,k}};
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#fff3bf','#fff9db');const b=board();B(b.x-9,b.y-9,b.w+18,b.h+18,8,'#c98a4b',4);B(b.x,b.y,b.w,b.h,3,'#2b5d46',3);B(b.x+b.w*.1,b.y+b.h+9,b.w*.8,7,2,'#a87447',2);
 land('#d9a86c',0);for(let x=0;x<W;x+=70)L(x,F,x-18,H,2,'#b8854d')}
function over(t,dt){const z=zone(),b=board(),k=b.k,{F}=z;
 txt('教師節快樂',b.x+b.w/2,b.y+22*k,17*k,'#ffe066',{weight:900});(C.lines.length?C.lines:['按「寫黑板」留言']).forEach((s,i)=>txt(s,b.x+b.w/2,b.y+(48+i*23)*k,14*k,['#fff','#c5f6fa','#ffdeeb','#d8f5a2'][i%4]));
 const dx=z.x0+z.w*.5;B(dx-78*k,F-34*k,156*k,16*k,4,'#a87447',3.5);L(dx-64*k,F-18*k,dx-64*k,F+12,7,'#8a5f38');L(dx+64*k,F-18*k,dx+64*k,F+12,7,'#8a5f38');
 C.gifts.forEach((g,n)=>{g.t=Math.min(1,g.t+dt*2);const x=dx+(-62+(n%6)*25)*k,y=F-48*k-(n/6|0)*24*k;drawGift(g.i,x,y-(1-g.t)*90*k,k*.85)});
 if(C.bow>0){C.bow-=dt;for(let i=0;i<8;i++){const u=(t*.7+i/8)%1;txt('♥',dx+Math.sin(i*2+t)*80*k,F-50*k-u*120*k,15*k,'#e8456b')}}
 if(!mine('tch','kteach').length){kid(z.x0+z.w*.88,F+14,k*1.6,'#7048e8');pill('老師',z.x0+z.w*.88,F-122*k,11*k,'#fff')}
 score('收到 '+C.gifts.length+' 份心意')}
world('tch',{ic:'🍎',n:'教師節',feed:'粉筆',food:()=>{B(-3,-10,6,20,2,'#fff',2.5)},
 kinds:[{id:'teacher',name:'🧑‍🏫 老師',beh:'kteach',hint:'畫你想感謝的老師。',fr:['kid','legs']},
  {id:'pupil',name:'🙋 同學',beh:'kpupil',hint:'畫自己和同學。',fr:['kid','legs']},
  {id:'deco',name:'🎈 佈置',beh:'glow',hint:'畫教室的佈置。',fr:['bauble','fwheart']}],
 size:{kteach:96,kpupil:58},beh:{kteach:(o,dt)=>{const z=zone();o.fl=z.F+20;stroll(o,dt,10,z.x0+z.w*.86)},kpupil:(o,dt)=>{o.fl=zone().F+42;if(C.bow>0&&o.jump<=0&&Math.random()<dt*2)o.jump=1;stroll(o,dt,24)}},
 bg,over,sky:'linear-gradient(#fff3bf 50%,#d9a86c 50%)',act:(x,y)=>tap(x,y,['kteach','kpupil'],o=>note(o.beh==='kteach'?'謝謝你們！':'老師好！',o.x,o.y-o.h/2-8,'#c2255c')),
 hint:'寫黑板、送禮物。畫一位老師，他會站到講台旁。'});
if(WW==='tch'){const bar=worldBar();barBtn(bar,'✏️ 寫黑板','blue',write);GIFT.forEach(([n,i])=>barBtn(bar,n,'',()=>give(i)));barBtn(bar,'🧽 擦黑板','',()=>C.lines=[])}
}
