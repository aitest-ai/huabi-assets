//META {"id":"bfy","ic":"🦋","n":"蝴蝶園","feed":"蜜水","fi":"🍯","mine":"我的花園","cls":"全班蝴蝶園","d":"照顧卵、幼蟲、蛹，看著自己畫的蝴蝶羽化飛出來。","group":"day"}
{
const B_={s:0,food:0,t:0,out:0,msg:''};
const ST=['卵','幼蟲','蛹','成蟲'];
function feed(){if(B_.s===0){B_.msg='卵不用吃東西，等它孵化';return}if(B_.s===2){B_.msg='蛹不吃東西，安靜等它';return}if(B_.s===3){B_.msg='蝴蝶吸花蜜，多種一些花';return}B_.food++;tone(330+B_.food*60,.1);B_.msg=B_.food<4?'沙沙沙，長大一點了':'吃飽了，可以化蛹了'}
function wait(){if(B_.s===1&&B_.food<4){B_.msg='幼蟲還太小，多餵幾次葉子';return}if(B_.s===3){B_.s=0;B_.food=0;B_.msg='蝴蝶在葉子上產卵了';tone(523,.2);return}B_.s++;B_.msg=['','卵孵出小幼蟲了','化成蛹了，裡面正在大改造','羽化成蝴蝶！'][B_.s];if(B_.s===3){B_.out++;tone(880,.4,'triangle')}else tone(600,.2,'triangle')}
const stem=()=>{const z=zone(),k=wk();return{x:z.x0+z.w*.5,y:z.F,k}};
function leaf(x,y,a,s,bite){tx.save();tx.translate(x,y);tx.rotate(a);tx.beginPath();tx.moveTo(0,0);tx.quadraticCurveTo(s*.5,-s*.42,s,0);tx.quadraticCurveTo(s*.5,s*.42,0,0);tx.fillStyle='#51cf66';tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke();L(4,0,s*.86,0,2,'#2b8a3e');for(let i=0;i<bite;i++)E(s*(.35+i*.14),-s*.2,s*.07,s*.07,'#cdefff');tx.restore()}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#cdefff','#f1fbff');sunny(.9,'#ffd43b');clouds(t,4);hills('#b2f2bb',46*k);land('#8ce99a',0);
 for(let x=20,i=0;x<W;x+=58*k,i++){const y=F+18+rnd(i,3)*24;L(x,y,x+Math.sin(t+i)*3,y-22*k,3,'#2f9e44');for(let j=0;j<5;j++)E(x+Math.sin(t+i)*3+Math.cos(j*TAU/5)*6*k,y-24*k+Math.sin(j*TAU/5)*6*k,5*k,5*k,['#ff8fab','#ffd43b','#b197fc','#ffa94d'][i%4],2);E(x+Math.sin(t+i)*3,y-24*k,3.5*k,3.5*k,'#fff9db',1.5)}}
function over(t,dt){const z=zone(),{F}=z,p=stem(),k=p.k,x=p.x,own=mine('bfy','ufly');
 L(x,F+8,x,F-150*k,9*k,'#2b8a3e');leaf(x,F-46*k,Math.PI+.25,96*k,0);leaf(x,F-88*k,-.2,110*k,B_.s===1?Math.min(4,B_.food):0);leaf(x,F-138*k,Math.PI+.1,86*k,0);
 const lx=x+62*k,ly=F-101*k;
 if(B_.s===0){for(let i=0;i<3;i++)E(lx+(i-1)*13*k,ly-6*k+Math.sin(t*3+i),6*k,7*k,'#fff9db',2.5)}
 else if(B_.s===1){const n=4+B_.food,r=(6+B_.food*1.2)*k;for(let i=n-1;i>=0;i--){const cx_=lx-30*k+i*r*1.05,cy=ly-r*.8-Math.max(0,Math.sin(t*5-i))*4*k;E(cx_,cy,r,r,i%2?'#94d82d':'#66a80f',3);if(i===n-1){E(cx_+r*.35,cy-r*.25,2.5*k,2.5*k,INK);L(cx_,cy-r,cx_+r*.5,cy-r*1.6,2.5,INK)}}}
 else if(B_.s===2){tx.save();tx.translate(lx,ly+4*k);tx.rotate(Math.sin(t*2.2)*.12);L(0,0,0,10*k,2.5,INK);E(0,32*k,13*k,24*k,'#8d9b4a',3.5);for(let i=0;i<3;i++)L(-11*k,(24+i*10)*k,11*k,(28+i*10)*k,2,'#5c6b2a');tx.restore()}
 else{const bx=x+Math.sin(t*.8)*Math.min(150*k,z.w*.34),by=F-170*k+Math.sin(t*1.9)*26*k,flap=.55+Math.abs(Math.sin(t*9))*.45,o=own[own.length-1];tx.save();tx.translate(bx,by);for(const s of[-1,1]){tx.save();tx.scale(s*flap,1);E(18*k,-10*k,20*k,17*k,'#ffa94d',3.5);E(14*k,15*k,13*k,12*k,'#ff8fab',3.5);if(o)paste(o,20*k,-10*k,24*k,24*k);tx.restore()}E(0,2*k,5*k,20*k,'#343a40',2);for(const s of[-1,1])L(0,-16*k,s*10*k,-30*k,2.5,INK);tx.restore()}
 ST.forEach((n,i)=>{const px=x+(i-1.5)*Math.min(76*k,z.w*.21);pill((i+1)+' '+n,px,F-224*k,12*k,i===B_.s?'#ffe066':'#fff')});
 pill(B_.msg||'蝴蝶的一生：卵 → 幼蟲 → 蛹 → 成蟲',x,F+34*k,12*k,'#fff');score('羽化 '+B_.out+' 隻')}
world('bfy',{ic:'🦋',n:'蝴蝶園',feed:'蜜水',food:()=>{P([[0,-10],[7,3],[-7,3]],'#ffd43b',2.5);E(0,3,7,6,'#ffd43b',2.5)},
 kinds:[{id:'wing',name:'🎨 翅膀花紋',beh:'ufly',hint:'畫花紋，羽化後會出現在翅膀上。',fr:['bauble','fwheart']},
  {id:'bee',name:'🐝 蜜蜂',beh:'glow',hint:'畫花園裡的蜜蜂。',fr:['fish','round']},
  {id:'snail',name:'🐌 花園鄰居',beh:'usnail',hint:'畫蝸牛或瓢蟲。',fr:['round','legs']}],
 size:{ufly:34,usnail:36},beh:{ufly:(o)=>{const z=zone();o.hx=o.hx||z.x0+30+Math.random()*80;o.x=o.hx;o.y=z.F-24},usnail:(o,dt)=>{o.fl=zone().F+48;stroll(o,dt,8)}},
 bg,over,sky:'linear-gradient(#cdefff 50%,#8ce99a 50%)',act:(x,y)=>tap(x,y,['usnail'],o=>note('嗨',o.x,o.y-o.h/2-8,'#2b8a3e')),
 hint:'按「餵葉子」和「過幾天」，看看每個階段要做什麼。'});
if(WW==='bfy'){const bar=worldBar();barBtn(bar,'🍃 餵葉子','green',feed);barBtn(bar,'📅 過幾天','blue',wait)}
}
