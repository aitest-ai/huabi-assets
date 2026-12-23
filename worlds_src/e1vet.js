//META {"id":"vet","ic":"🩺","n":"動物醫院","feed":"點心","fi":"🦴","mine":"我的診所","cls":"全班動物醫院","d":"畫生病的小動物，看牠哪裡不舒服，選對方法照顧牠。","group":"learn"}
{
const V={who:null,need:0,t:0,cured:0,msg:'',heal:0,i:0,hist:[]};
const ILL=[['我覺得好熱，頭暈暈的',0],['我的腳擦破皮了',1],['我口好渴',2],['我好睏、沒有力氣',3],['我的毛打結了',4],['我流鼻水、一直打噴嚏',0],['我被樹枝刮到了',1]];
const CARE=[['🌡 量體溫','體溫量好了，多休息就會退燒','#ff8787'],['🩹 包紮','傷口清乾淨、包好了','#ffd8a8'],['💧 喝水','咕嚕咕嚕，好舒服','#74c0fc'],['🛏 睡覺','呼呼大睡，精神回來了','#b197fc'],['🪮 梳毛','梳得亮晶晶','#8ce99a']];
const bed=()=>{const z=zone();return{x:z.x0+z.w*.5,y:z.F-8,k:wk()}};
const pets=()=>mine('vet','ppet');
function next(){const l=pets();if(!l.length){V.who=null;return}V.i++;V.who=l[V.i%l.length];const c=ILL[Math.random()*ILL.length|0];V.say=c[0];V.need=c[1];V.msg=''}
function care(i){if(!V.who){if(!pets().length){say('先畫一隻小動物');return}next();return}if(V.heal>0)return;if(i===V.need){V.heal=2.6;V.msg=CARE[i][1];V.cured++;tone(660,.15,'triangle');setTimeout(()=>tone(880,.25,'triangle'),140)}else{V.msg='好像不是這個，再聽聽牠說什麼';tone(200,.2,'square',.07)}}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#d3f9d8','#f4fce3');for(let x=40;x<W;x+=190*k){B(x,F-200*k,80*k,70*k,6,'#a5d8ff',3.5);L(x+40*k,F-200*k,x+40*k,F-130*k,2.5);L(x,F-165*k,x+80*k,F-165*k,2.5)}
 land('#e7f5ff',0);for(let x=0;x<W;x+=60)L(x,F,x-20,H,1.5,'#a5d8ff');const b=bed(),s=b.k;B(b.x-110*s,F-44*s,220*s,30*s,10,'#fff',3.5);B(b.x-110*s,F-70*s,44*s,30*s,9,'#d0ebff',3);L(b.x-100*s,F-14*s,b.x-100*s,F+6,7,'#868e96');L(b.x+100*s,F-14*s,b.x+100*s,F+6,7,'#868e96');
 const cx_=z.x0+z.w*.84;B(cx_-36*s,F-150*s,72*s,90*s,8,'#fff',3.5);B(cx_-8*s,F-136*s,16*s,46*s,2,'#e03131',0);B(cx_-23*s,F-121*s,46*s,16*s,2,'#e03131',0);L(cx_-28*s,F-60*s,cx_-28*s,F+4,5,'#868e96');L(cx_+28*s,F-60*s,cx_+28*s,F+4,5,'#868e96')}
function over(t,dt){const z=zone(),b=bed(),s=b.k;kid(z.x0+z.w*.16,z.F+10,s*1.5,'#fff');const dx=z.x0+z.w*.16;B(dx-13*s,z.F-108*s,26*s,12*s,3,'#fff',2.5);B(dx-2*s,z.F-106*s,4*s,8*s,1,'#e03131',0);B(dx-6*s,z.F-104*s,12*s,4*s,1,'#e03131',0);
 if(!V.who&&pets().length)next();const o=V.who;
 if(o){const sz=78*s,x=b.x,y=b.y-36*s-sz/2;tx.save();tx.translate(x,y+(V.heal>0?-Math.abs(Math.sin(t*9))*14*s:Math.sin(t*2)*1.5));paste(o,0,0,sz,sz);tx.restore();o.x=x;o.y=y;o.w=o.h=sz;
  if(V.heal<=0){pill(V.say,x,y-sz/2-22*s,13*s,'#fff');if(V.need===0){E(x+sz*.3,y-sz*.1,4*s,6*s,'#74c0fc',2)}}else{const c=CARE[V.need][2];for(let i=0;i<14;i++){const u=(t*.8+rnd(i,4))%1;txt('+',x+Math.sin(i*2.4)*sz*.7,y+sz*.4-u*sz*1.3,(10+rnd(i,2)*10)*s,c,{weight:900})}pill('謝謝你！',x,y-sz/2-22*s,14*s,'#d3f9d8');V.heal-=dt;if(V.heal<=0)next()}
  if(V.msg)pill(V.msg,x,z.F+24*s,12*s,'#ffe066')}else pill('候診室沒有病人，畫一隻小動物吧',b.x,z.F-110*s,14*s,'#fff');
 score('照顧好 '+V.cured+' 隻')}
world('vet',{ic:'🩺',n:'動物醫院',feed:'點心',food:()=>{L(-7,0,7,0,6,'#fff3bf');for(const x of[-8,8]){E(x,-3,3.5,3.5,'#fff3bf',1.5);E(x,3,3.5,3.5,'#fff3bf',1.5)}},
 kinds:[{id:'pet',name:'🐶 小動物',beh:'ppet',hint:'畫需要照顧的小動物。',fr:['legs','round']},
  {id:'friend',name:'🙋 探病的人',beh:'pfriend',hint:'畫來探病的人。',fr:['kid','legs']},
  {id:'ball',name:'🎈 氣球',beh:'glow',hint:'畫祝牠康復的氣球。',fr:['bauble','fwheart']}],
 size:{ppet:56,pfriend:60},beh:{ppet:(o,dt)=>{o.fl=zone().F+40;if(o!==V.who)stroll(o,dt,16)},pfriend:(o,dt)=>{o.fl=zone().F+44;stroll(o,dt,20)}},
 bg,over,sky:'linear-gradient(#d3f9d8 50%,#e7f5ff 50%)',act:(x,y)=>{const o=V.who;if(o&&hit(x,y,o.x,o.y,o.w,o.h)){note(V.say,o.x,o.y-o.h/2-40,'#2b8a3e',1.8);return true}return tap(x,y,['pfriend','ppet'],p=>note('早日康復',p.x,p.y-p.h/2-8,'#2b8a3e'))},
 hint:'聽聽牠哪裡不舒服，按下面的按鈕照顧牠。真的動物生病要找獸醫。'});
if(WW==='vet'){const bar=worldBar();CARE.forEach((c,i)=>barBtn(bar,c[0],'',()=>care(i)));barBtn(bar,'下一位 ▶','blue',()=>{if(!pets().length){say('先畫一隻小動物');return}next()})}
}
