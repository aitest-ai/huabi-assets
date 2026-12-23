//META {"id":"bot","ic":"🤖","n":"指令機器人","feed":"電池","fi":"🔋","mine":"我的練習場","cls":"全班機器人","d":"畫自己的機器人，排好指令讓它走到星星。","group":"learn"}
{
const COLS=7,ROWS=4;
/* #=牆 S=起點 G=星星 */
const LV=[['.......','S....G.','.......','.......'],['....G..','.......','.......','.S.....'],['..#....','S.#..G.','..#....','.......'],['.....G.','.###...','...#...','S..#...'],['S..#...','.#.#.#.','.#...#.','.#####G'],['...#..G','.#.#.#.','.#...#.','S#####.']];
const B_={lv:0,x:0,y:0,px:0,py:0,face:1,prog:[],run:false,i:0,t:0,msg:'',stars:0,best:{}};
const find=ch=>{for(let y=0;y<ROWS;y++){const x=LV[B_.lv][y].indexOf(ch);if(x>=0)return{x,y}}return{x:0,y:0}};
function reset(){const s=find('S');B_.x=B_.px=s.x;B_.y=B_.py=s.y;B_.run=false;B_.i=0;B_.msg=''}
reset();
const D={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]};
const grid=()=>{const z=zone(),k=wk(),c=Math.min(62*k,z.w*.84/COLS);return{c,x:z.x0+z.w*.5-c*COLS/2,y:z.F+34-c*ROWS,k}};
let listEl=null;
function draw(){if(!listEl)return;listEl.textContent=B_.prog.length?B_.prog.join(' '):'（還沒有指令）'}
function push(a){if(B_.run)return;if(B_.prog.length>=20){say('最多 20 個指令');return}B_.prog.push(a);draw();tone(500,.08)}
function go(){if(B_.run)return;if(!B_.prog.length){say('先排指令');return}const p=B_.prog;reset();B_.prog=p;B_.run=true;B_.t=.3}
function step(){const d=D[B_.prog[B_.i]],nx=B_.x+d[0],ny=B_.y+d[1];if(d[0])B_.face=d[0];if(nx<0||ny<0||nx>=COLS||ny>=ROWS||LV[B_.lv][ny][nx]==='#'){B_.run=false;B_.msg='第 '+(B_.i+1)+' 步撞到了，改改看';tone(160,.3,'square',.08);return}B_.x=nx;B_.y=ny;B_.i++;tone(330+B_.i*25,.1,'triangle');const g=find('G');
 if(nx===g.x&&ny===g.y){B_.run=false;B_.msg='🌟 成功！用了 '+B_.i+' 個指令';B_.stars++;B_.win=2.5;tone(784,.4,'triangle')}else if(B_.i>=B_.prog.length){B_.run=false;B_.msg='指令走完了，還沒到星星'}}
function level(d){B_.lv=(B_.lv+d+LV.length)%LV.length;B_.prog=[];reset();draw()}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#1b2a4a','#3b5b8c');for(let i=0;i<W/14;i++){tx.globalAlpha=.3+.5*Math.abs(Math.sin(t+i));E(rnd(i,1)*W,rnd(i,2)*F*.5,1.2,1.2,'#fff')}tx.globalAlpha=1;
 for(let x=0,i=0;x<W;x+=130*k,i++){const hh=(60+rnd(i,3)*90)*k;B(x,F-hh,112*k,hh+20,6,'#2b4470',0);for(let j=0;j<3;j++){const on=Math.sin(t*2+i+j)>0;E(x+(24+j*30)*k,F-hh+20*k,5*k,5*k,on?'#63e6be':'#495d85')}}
 land('#2f3e5c',2)}
function over(t,dt){const g=grid(),{c}=g,L_=LV[B_.lv];
 if(B_.run){B_.t-=dt;if(B_.t<=0){B_.t=.45;step()}}
 B_.px+=(B_.x-B_.px)*Math.min(1,dt*12);B_.py+=(B_.y-B_.py)*Math.min(1,dt*12);
 B(g.x-8,g.y-8,c*COLS+16,c*ROWS+16,12,'#adb5bd',4);
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const px=g.x+x*c,py=g.y+y*c,ch=L_[y][x];B(px+2,py+2,c-4,c-4,7,(x+y)%2?'#f8f9fa':'#e9ecef',1.5,'#868e96');if(ch==='#'){B(px+4,py+4,c-8,c-8,6,'#b5654a',3);L(px+8,py+c*.5,px+c-8,py+c*.5,2,'#8a4a35');L(px+c*.5,py+6,px+c*.5,py+c*.5,2,'#8a4a35')}else if(ch==='S'){B(px+c*.15,py+c*.15,c*.7,c*.7,8,'#d3f9d8',2,'#2f9e44')}else if(ch==='G'){tx.save();tx.translate(px+c/2,py+c/2);tx.rotate(Math.sin(t*2)*.2);glow(0,0,c*.6,'255,220,80',.8);P(starPath(0,0,c*.36,c*.16,5),'#ffd43b',3);tx.restore()}}
 const bots=mine('bot','zbot'),o=bots[bots.length-1],x=g.x+(B_.px+.5)*c,y=g.y+(B_.py+.5)*c-(B_.run?Math.abs(Math.sin(t*14))*4:0),s=c*.9;
 E(x,g.y+(B_.py+.92)*c,c*.3,c*.08,'rgba(0,0,0,.25)');if(o){tx.save();tx.translate(x,y);tx.scale(B_.face,1);tx.drawImage(o.img,-s/2,-s/2,s,s);tx.restore();o.x=x;o.y=y;o.w=o.h=s}else{B(x-s*.3,y-s*.22,s*.6,s*.55,8,'#74c0fc',3);B(x-s*.24,y-s*.48,s*.48,s*.3,8,'#d0ebff',3);E(x-s*.09,y-s*.34,3,3,INK);E(x+s*.09,y-s*.34,3,3,INK);L(x,y-s*.48,x,y-s*.58,2.5);E(x,y-s*.6,3.5,3.5,'#e03131',2)}
 const top=g.y-22*g.k;pill(B_.msg||'第 '+(B_.lv+1)+'／'+LV.length+' 關：走到星星',g.x+c*COLS/2,top,12*g.k,B_.msg?'#ffe066':'#fff');
 if(B_.win>0){B_.win-=dt;for(let i=0;i<20;i++){const u=(t*.9+rnd(i,9))%1;E(x+Math.cos(i*TAU/20)*u*c*2,y+Math.sin(i*TAU/20)*u*c*2,4*(1-u),4*(1-u),['#ffd43b','#ff6b6b','#63e6be'][i%3],1)}}}
world('bot',{ic:'🤖',n:'指令機器人',feed:'電池',floor:372,food:()=>{B(-6,-9,12,18,2,'#69db7c',2.5);B(-3,-12,6,4,1,'#495057',1.5)},
 kinds:[{id:'bot',name:'🤖 機器人',beh:'zbot',hint:'畫你的機器人（面向右邊），最後畫的那隻上場。',fr:['kid','legs']},
  {id:'ball',name:'🛰 小衛星',beh:'glow',hint:'畫在天上飛的裝置。',fr:['bauble','fwstar']}],
 size:{zbot:54},beh:{zbot:()=>{}},bg,over,sky:'linear-gradient(#1b2a4a 50%,#2f3e5c 50%)',
 act:(x,y)=>{const g=grid(),cx0=Math.floor((x-g.x)/g.c),cy0=Math.floor((y-g.y)/g.c);if(cx0<0||cy0<0||cx0>=COLS||cy0>=ROWS)return false;if(cx0===B_.x&&cy0===B_.y)say('嗶！請給我指令');else if(LV[B_.lv][cy0][cx0]==='#')say('這是牆，要繞過去');return true},
 hint:'按方向鍵排指令，再按「執行」。走不到就改指令。'});
if(WW==='bot'){const bar=worldBar();listEl=mk('b',{css:'flex-basis:100%;min-height:26px;font-size:20px;letter-spacing:2px;word-break:break-all'},bar);draw();['←','↑','↓','→'].forEach(a=>barBtn(bar,a,'',()=>push(a)));barBtn(bar,'⌫ 刪一步','blue',()=>{if(!B_.run){B_.prog.pop();draw()}});barBtn(bar,'▶️ 執行','green',go);barBtn(bar,'🗑 清除','',()=>{B_.prog=[];reset();draw()});barBtn(bar,'◀ 上一關','',()=>level(-1));barBtn(bar,'下一關 ▶','blue',()=>level(1))}
}
