//META {"id":"ice","ic":"🍦","n":"冰淇淋車","feed":"糖粒","fi":"🍬","mine":"我的冰淇淋車","cls":"全班冰淇淋","d":"冰淇淋球左右晃，看準時間放下去，疊得越高越厲害。","group":"day"}
{
const S_={on:false,stack:[],t:0,fall:null,over:false,best:0,msg:''};
const COL=['#ff8fab','#fff3bf','#8d5f3c','#96f2d7','#b197fc','#ffa94d'];
const base=()=>{const z=zone(),k=wk();return{x:z.x0+z.w*.5,y:z.F-46*k,k,r:26*k}};
const sx=()=>{const b=base(),n=S_.stack.length,amp=Math.min(zone().w*.34,130*b.k);return b.x+Math.sin(S_.t*(1.8+n*.13))*amp};
const gap=()=>20*base().k;
function start(){document.activeElement&&document.activeElement.blur();S_.on=true;S_.over=false;S_.stack=[];S_.fall=null;S_.msg='';S_.t=1}
function drop(){if(!S_.on){start();return}if(S_.fall)return;const b=base();S_.fall={x:sx(),y:b.y-S_.stack.length*gap()-86*b.k,c:COL[S_.stack.length%COL.length]};tone(420,.08)}
function land_(){const b=base(),n=S_.stack.length,last=n?S_.stack[n-1].dx:0,dx=S_.fall.x-b.x;
 if(Math.abs(dx-last)>b.r*1.25){S_.on=false;S_.over=true;S_.msg='掉下去了！這次疊了 '+n+' 球';S_.fall.drop=true;tone(160,.35,'square',.08);return}
 S_.stack.push({dx,c:S_.fall.c});const perfect=Math.abs(dx-last)<b.r*.22;S_.msg=perfect?'超準！':'';S_.fall=null;S_.best=Math.max(S_.best,n+1);tone(perfect?880:520+n*30,.15,'triangle');if(n+1>=8){S_.on=false;S_.over=true;S_.msg='疊到 8 球，冰淇淋大師！'}}
function scoop(x,y,r,c,mineF){E(x,y,r,r*.72,c,3.5);for(let i=-1;i<2;i++)E(x+i*r*.55,y+r*.5,r*.34,r*.24,c,0);E(x-r*.35,y-r*.3,r*.2,r*.13,'rgba(255,255,255,.7)');if(mineF)paste(mineF,x,y-r*.05,r*1.2,r*1.1)}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#a5d8ff','#e7f5ff');sunny(.1,'#ffd43b');clouds(t,6);hills('#b2f2bb',40*k);
 const x=z.x0+z.w*.5;tx.save();tx.translate(x,F);tx.scale(k,k);B(-160,-132,320,116,18,'#ffc9de',4);B(-160,-60,320,44,10,'#ff8fab',4);for(const s of[-105,105]){E(s,-10,25,25,'#343a40',4);E(s,-10,9,9,'#ced4da',2)}B(-78,-122,156,56,8,'#e7f5ff',3.5);for(let i=0;i<10;i++){const xx=-165+i*33;B(xx,-160,33,24,1,i%2?'#fff':'#ff8fab',3);tx.beginPath();tx.arc(xx+16.5,-137,16.5,0,Math.PI);tx.fillStyle=i%2?'#fff':'#ff8fab';tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}tx.restore();
 land('#ced4da',0);for(let xx=0;xx<W;xx+=80)L(xx,F+34,xx+40,F+34,5,'#fff')}
function over(t,dt){const z=zone(),b=base(),{F}=z,own=mine('ice','iscoop');if(S_.on)S_.t+=dt;
 P([[b.x-24*b.k,b.y+8*b.k],[b.x+24*b.k,b.y+8*b.k],[b.x,b.y+62*b.k]],'#f0b056',3.5);L(b.x-14*b.k,b.y+16*b.k,b.x+8*b.k,b.y+40*b.k,2,'#c9863a');L(b.x+14*b.k,b.y+16*b.k,b.x-8*b.k,b.y+40*b.k,2,'#c9863a');
 S_.stack.forEach((s,i)=>scoop(b.x+s.dx+Math.sin(t*2+i*.4)*i*.5,b.y-i*gap(),b.r,s.c,own.length?own[i%own.length]:null));
 if(S_.fall){const f=S_.fall;f.y+=dt*420*b.k;const ty=b.y-S_.stack.length*gap();if(!f.drop&&f.y>=ty){f.y=ty;land_()}else if(f.drop&&f.y>F+80)S_.fall=null;if(S_.fall)scoop(f.x,f.y,b.r,f.c,own.length?own[S_.stack.length%own.length]:null)}
 else if(S_.on)scoop(sx(),b.y-S_.stack.length*gap()-86*b.k,b.r,COL[S_.stack.length%COL.length],own.length?own[S_.stack.length%own.length]:null);
 own.forEach((o,i)=>{o.x=z.x0+z.w*.06+(i%2)*z.w*.88;o.y=F-(70+(i/2|0)*46)*b.k;o.w=o.h=40*b.k;paste(o,o.x,o.y,o.w,o.h)});
 if(S_.msg||!S_.on)pill(S_.msg||'按「放下」或點畫面開始',b.x,F-200*b.k,13*b.k,S_.msg?'#ffe066':'#fff');
 score('目前 '+S_.stack.length+' 球　最高 '+S_.best+' 球')}
world('ice',{ic:'🍦',n:'冰淇淋車',feed:'糖粒',food:()=>{E(0,0,6,6,'#ff6b6b',2.5)},
 kinds:[{id:'scoop',name:'🍓 口味圖案',beh:'iscoop',hint:'畫水果或圖案，會貼在冰淇淋球上。',fr:['bauble','round']},
  {id:'guest',name:'🙋 客人',beh:'iguest',hint:'畫排隊買冰的人。',fr:['kid','legs']},
  {id:'bird',name:'🐦 小鳥',beh:'glow',hint:'畫飛過的小鳥。',fr:['fish','round']}],
 size:{iscoop:40,iguest:60},beh:{iscoop:()=>{},iguest:(o,dt)=>{o.fl=zone().F+44;stroll(o,dt,22)}},
 bg,over,sky:'linear-gradient(#a5d8ff 50%,#ced4da 50%)',act:(x,y)=>{if(tap(x,y,['iguest'],o=>note('好想吃！',o.x,o.y-o.h/2-8,'#c2255c')))return true;drop();return true},
 hint:'點畫面或按「放下」。偏太多會掉下去，最多疊 8 球。'});
if(WW==='ice'){const bar=worldBar();barBtn(bar,'▶️ 重新開始','green',start);barBtn(bar,'⬇️ 放下','blue',()=>{document.activeElement&&document.activeElement.blur();drop()})}
}
