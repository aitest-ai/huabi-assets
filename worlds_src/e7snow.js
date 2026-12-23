//META {"id":"snow","ic":"⛄","n":"雪人公園","feed":"雪花","fi":"❄️","mine":"我的雪地","cls":"全班雪地","d":"滾雪球疊雪人，幫它戴帽子、圍圍巾，再打一場雪仗。","group":"day"}
{
const S_={r:[0,0,0],hat:0,scarf:0,nose:false,balls:[],hit:0,flake:1};
const HC=['#e03131','#1c7ed6','#2f9e44'];
const FULL=[46,34,25];
const man=()=>{const z=zone(),k=wk();return{x:z.x0+z.w*.5,y:z.F+14,k}};
function roll(){const i=S_.r.findIndex((v,j)=>v<FULL[j]);if(i<0){say('雪人疊好了，幫它打扮吧');return}S_.r[i]=Math.min(FULL[i],S_.r[i]+FULL[i]/4+.01);tone(220+S_.r[i]*6,.09,'sine')}
function throw_(x,y){const z=zone();S_.balls.push({x0:x<z.x0+z.w/2?z.x1-20:z.x0+20,y0:z.F-20,x,y,u:0});tone(600,.07)}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#74a7d6','#d0ebff');hills('#e7f5ff',70*k);for(let x=20,i=0;x<W+40;x+=120*k,i++){const s=k*(.8+rnd(i,2)*.4);B(x-5*s,F-22*s,10*s,24*s,2,'#6b4a30',2.5);for(let j=0;j<3;j++){P([[x-(34-j*7)*s,F-(20+j*26)*s],[x,F-(62+j*26)*s],[x+(34-j*7)*s,F-(20+j*26)*s]],'#2f7d5a',3);P([[x-(12-j*2)*s,F-(48+j*26)*s],[x,F-(62+j*26)*s],[x+(12-j*2)*s,F-(48+j*26)*s]],'#fff',0)}}land('#f8f9fa',0)}
function over(t,dt){const z=zone(),{F,W}=z,m=man(),k=m.k;
 let y=m.y;const pos=[];S_.r.forEach((r,i)=>{if(r<=0)return;const R=r*k;y-=R*(i?1.55:1);pos[i]={y,R};E(m.x,y,R,R,'#fff',4);E(m.x+R*.35,y+R*.3,R*.3,R*.22,'#e7f5ff');y-=i?R*.0:0});
 const b=pos[1],h=pos[2];
 if(b){for(const d of[-.3,.1,.5])E(m.x,b.y+b.R*d,3*k,3*k,INK);L(m.x-b.R*.9,b.y-4*k,m.x-b.R*1.9,b.y-26*k,4*k,'#6b4a30');L(m.x+b.R*.9,b.y-4*k,m.x+b.R*1.9,b.y-26*k,4*k,'#6b4a30')}
 if(h){E(m.x-h.R*.35,h.y-h.R*.15,3*k,3*k,INK);E(m.x+h.R*.35,h.y-h.R*.15,3*k,3*k,INK);if(S_.nose)P([[m.x,h.y],[m.x+h.R*.95,h.y+h.R*.2],[m.x,h.y+h.R*.28]],'#f08c00',2.5);for(let i=-2;i<=2;i++)E(m.x+i*h.R*.17,h.y+h.R*(.55-Math.abs(i)*.07),2*k,2*k,INK);
  if(S_.scarf){const c=HC[S_.scarf-1];B(m.x-h.R*.85,h.y+h.R*.7,h.R*1.7,9*k,4,c,3);B(m.x+h.R*.3,h.y+h.R*.8,10*k,26*k,4,c,3)}
  if(S_.hat){const c=HC[S_.hat-1];B(m.x-h.R*.75,h.y-h.R*1.55,h.R*1.5,h.R*.75,5,c,3.5);B(m.x-h.R*1.1,h.y-h.R*.9,h.R*2.2,7*k,3,c,3)}}
 const own=mine('snow','sdeco');own.forEach((o,i)=>{const p=pos[(i+1)%2]||pos[0];const x=p?m.x+[0,-.4,.4][i%3]*p.R:z.x0+z.w*(.15+i*.1),yy=p?p.y+[.1,.45,-.2][i%3]*p.R:F-20;paste(o,x,yy,26*k,26*k);o.x=x;o.y=yy;o.w=o.h=26*k});
 S_.balls=S_.balls.filter(q=>{q.u+=dt*1.8;const u=Math.min(1,q.u),x=q.x0+(q.x-q.x0)*u,yy=q.y0+(q.y-q.y0)*u-Math.sin(u*Math.PI)*60*k;if(q.u>=1){const v=1-(q.u-1)*3;if(v<=0)return false;tx.globalAlpha=v;for(let i=0;i<8;i++)E(q.x+Math.cos(i*TAU/8)*(q.u-1)*90,q.y+Math.sin(i*TAU/8)*(q.u-1)*90,4,4,'#fff',1.5);tx.globalAlpha=1}else E(x,yy,9*k,9*k,'#fff',3);return true});
 for(let i=0;i<70*S_.flake;i++){const yy=(rnd(i,1)*z.H+t*(22+rnd(i,3)*30))%z.H;E((rnd(i,2)*W+Math.sin(t+i)*14+W)%W,yy,2.2,2.2,'#fff')}
 const full=S_.r.every((v,i)=>v>=FULL[i]);pill(full?'雪人完成！打扮它吧':S_.r[0]?'繼續滾雪球':'按「滾雪球」堆雪人',m.x,F-214*k,13*k,'#fff')}
world('snow',{ic:'⛄',n:'雪人公園',feed:'雪花',food:()=>{for(let i=0;i<3;i++){const a=i*Math.PI/3;L(-Math.cos(a)*9,-Math.sin(a)*9,Math.cos(a)*9,Math.sin(a)*9,3,'#74c0fc')}},
 kinds:[{id:'deco',name:'🧵 雪人裝飾',beh:'sdeco',hint:'畫鈕扣、徽章，貼在雪人身上。',fr:['bauble','fwstar']},
  {id:'kid',name:'🧒 玩雪的人',beh:'skid',hint:'畫在雪地玩的人。點他丟雪球。',fr:['kid','legs']},
  {id:'peng',name:'🐧 企鵝',beh:'skid',hint:'畫企鵝或雪地動物。',fr:['round','legs']}],
 size:{sdeco:26,skid:54},beh:{sdeco:()=>{},skid:(o,dt)=>{o.fl=zone().F+46;stroll(o,dt,24)}},
 bg,over,sky:'linear-gradient(#74a7d6 50%,#f8f9fa 50%)',act:(x,y)=>{if(tap(x,y,['skid'],o=>{throw_(o.x,o.y);note('哇！',o.x,o.y-o.h/2-12,'#1864ab')}))return true;throw_(x,y);return true},
 hint:'滾雪球堆雪人；點畫面任何地方可以丟雪球。'});
if(WW==='snow'){const bar=worldBar();barBtn(bar,'⚪ 滾雪球','blue',roll);barBtn(bar,'🎩 帽子','',()=>S_.hat=(S_.hat+1)%4);barBtn(bar,'🧣 圍巾','',()=>S_.scarf=(S_.scarf+1)%4);barBtn(bar,'🥕 鼻子','',()=>S_.nose=!S_.nose);barBtn(bar,'重新堆','',()=>{S_.r=[0,0,0];S_.hat=S_.scarf=0;S_.nose=false})}
}
