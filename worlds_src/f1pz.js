//META {"id":"pz","ic":"🍕","n":"分數披薩店","feed":"起司","fi":"🧀","mine":"我的披薩店","cls":"全班美食街","d":"看客人要幾分之幾，切好、點選要加料的片數再出爐。","group":"learn"}
{
const P_={d:2,n:1,cut:4,sel:new Set(),ok:0,msg:'',t:0,bake:0,level:0};
const LV=[[2,4],[2,3,4],[3,4,6,8]];
function next(){const L_=LV[Math.min(2,P_.level)],d=L_[Math.random()*L_.length|0];P_.d=d;P_.n=1+(Math.random()*(d-1)|0);P_.sel.clear();P_.cut=1;P_.msg=''}
next();
const pie=()=>{const z=zone(),k=wk();return{x:z.x0+z.w*.5,y:z.F-62*k,r:Math.min(74*k,z.w*.24),k}};
function cut(c){if(P_.bake>0)return;P_.cut=c;P_.sel.clear();tone(520,.1)}
function serve(){if(P_.bake>0)return;if(P_.cut===1&&!P_.sel.size){P_.msg='先把披薩切開';return}
 const same=P_.sel.size*P_.d===P_.n*P_.cut;
 if(same){P_.bake=2.2;P_.ok++;if(P_.ok%3===0)P_.level++;P_.msg=P_.cut===P_.d?'剛剛好！':'對！'+P_.sel.size+'/'+P_.cut+' 和 '+P_.n+'/'+P_.d+' 一樣大';tone(784,.3,'triangle')}
 else{P_.msg='客人要 '+P_.n+'/'+P_.d+'，你給的是 '+P_.sel.size+'/'+P_.cut;tone(180,.25,'square',.07)}}
function slice(i,c,r,fill){tx.beginPath();if(c>1)tx.moveTo(0,0);tx.arc(0,0,r,i*TAU/c-Math.PI/2,(i+1)*TAU/c-Math.PI/2);tx.closePath();tx.fillStyle=fill;tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#ffe8cc','#fff4e6');for(let y=F-210*k;y<F;y+=30*k)for(let x=(y/30|0)%2*30;x<W;x+=60*k)B(x,y,56*k,26*k,3,'rgba(201,120,70,.18)',0);
 const ox=z.x0+z.w*.87;B(ox-48*k,F-150*k,96*k,150*k,30,'#b5654a',4);B(ox-32*k,F-108*k,64*k,54*k,22,'#3b1f14',3.5);for(let i=0;i<4;i++){const h=(14+Math.sin(t*9+i*2)*6)*k,x=ox+(-22+i*15)*k;P([[x-7*k,F-58*k],[x,F-58*k-h],[x+7*k,F-58*k]],i%2?'#ffd43b':'#ff922b',0)}
 land('#c98a4b',0);for(let x=0;x<W;x+=76)L(x,F,x-14,H,2,'#a86d35')}
function over(t,dt){const z=zone(),{F}=z,p=pie(),k=p.k;
 let ox=0;if(P_.bake>0){P_.bake-=dt;ox=(z.x0+z.w*.87-p.x)*Math.max(0,Math.min(1,(1.4-P_.bake)*1.2));if(P_.bake<=0)next()}
 tx.save();tx.translate(p.x+ox,p.y);const sc=ox?Math.max(.25,1-Math.abs(ox)/(z.w*.6)):1;tx.scale(sc,sc);
 E(0,4*k,p.r*1.14,p.r*1.12,'#adb5bd',3.5);const tops=mine('pz','zfood');
 for(let i=0;i<P_.cut;i++){const on=P_.sel.has(i);slice(i,P_.cut,p.r,'#e8a85a');slice(i,P_.cut,p.r*.84,on?'#e8590c':'#ffe8a3');if(on){const a=(i+.5)*TAU/P_.cut-Math.PI/2,x=Math.cos(a)*p.r*.52,y=Math.sin(a)*p.r*.52;if(tops.length)paste(tops[i%tops.length],x,y,24*k,24*k);else{E(x,y,8*k,8*k,'#c92a2a',2.5);E(x+10*k,y+9*k,4*k,3*k,'#2f9e44',1.5)}}}
 tx.restore();
 const gx=z.x0+z.w*.14;kid(gx,F+10,k*1.5,'#1c7ed6');
 const bx=z.x0+z.w*.5,by=F-206*k;B(bx-112*k,by-30*k,224*k,56*k,12,'#fff',3.5);txt('我要加料的披薩',bx-34*k,by,13*k,INK,{weight:900});txt(String(P_.n),bx+66*k,by-9*k,19*k,'#d9480f',{weight:900});L(bx+54*k,by-1*k,bx+78*k,by-1*k,3,INK);txt(String(P_.d),bx+66*k,by+18*k,19*k,'#d9480f',{weight:900});
 pill(P_.msg||(P_.cut===1?'先切披薩':'點要加料的片（已選 '+P_.sel.size+'／'+P_.cut+'）'),p.x,F+30*k,12*k,'#ffe066');score('做好 '+P_.ok+' 個　第 '+(Math.min(2,P_.level)+1)+' 級')}
world('pz',{ic:'🍕',n:'分數披薩店',feed:'起司',food:()=>{P([[-9,6],[9,6],[0,-9]],'#ffd43b',2.5);E(-2,2,2,2,'#e8a85a')},
 kinds:[{id:'top',name:'🍄 配料',beh:'zfood',hint:'畫自己喜歡的配料。',fr:['bauble','round']},
  {id:'guest',name:'🙋 客人',beh:'zguest',hint:'畫來吃披薩的人。',fr:['kid','legs']},
  {id:'sign',name:'🎈 招牌',beh:'glow',hint:'畫店裡的招牌。',fr:['fwstar','fwheart']}],
 size:{zfood:30,zguest:56},beh:{zfood:(o)=>{const z=zone();o.x=o.x||z.x0+30+Math.random()*60;o.y=z.F+44},zguest:(o,dt)=>{o.fl=zone().F+46;stroll(o,dt,20)}},
 bg,over,sky:'linear-gradient(#ffe8cc 50%,#c98a4b 50%)',act:(x,y)=>{const p=pie(),dx=x-p.x,dy=y-p.y;if(Math.hypot(dx,dy)<=p.r&&P_.bake<=0){if(P_.cut===1){P_.msg='先按「切幾片」';return true}const i=Math.floor(((Math.atan2(dy,dx)+Math.PI/2+TAU)%TAU)/TAU*P_.cut);P_.sel.has(i)?P_.sel.delete(i):P_.sel.add(i);P_.msg='';tone(440+P_.sel.size*50,.1);return true}return tap(x,y,['zguest'],o=>note('好香！',o.x,o.y-o.h/2-8,'#d9480f'))},
 hint:'先選切幾片，再點要加料的片。切法不同、大小一樣也算對喔。'});
if(WW==='pz'){const bar=worldBar();[2,3,4,6,8].forEach(c=>barBtn(bar,'切 '+c+' 片','',()=>cut(c)));barBtn(bar,'🔥 出爐','green',serve);barBtn(bar,'換一位 ▶','blue',()=>{if(P_.bake<=0)next()})}
}
