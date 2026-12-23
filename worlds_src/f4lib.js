//META {"id":"lib","ic":"📚","n":"班級圖書館","feed":"書籤","fi":"🔖","mine":"我的書櫃","cls":"全班圖書館","d":"畫書的封面，把還回來的書分到對的書櫃。","group":"learn"}
{
const CAT=[['故事','#ff8787'],['自然','#69db7c'],['歷史','#ffd43b'],['藝術','#b197fc']];
const BOOKS=[['三隻小豬',0],['小紅帽',0],['會說話的貓',0],['昆蟲大圖鑑',1],['天氣的祕密',1],['海洋生物',1],['古代人怎麼生活',2],['台灣老街的故事',2],['古城堡的歷史',2],['水彩入門',3],['摺紙遊戲',3],['認識樂器',3]];
const L_={q:[],cur:null,shelf:[0,0,0,0],ok:0,bad:0,fly:null,msg:''};
function fill(){L_.q=BOOKS.slice().sort(()=>Math.random()-.5);L_.cur=L_.q.pop();L_.shelf=[0,0,0,0];L_.ok=L_.bad=0;L_.msg='';L_.fly=null}
fill();
const cab=i=>{const z=zone(),k=wk(),w=Math.min(96*k,z.w*.22);return{x:z.x0+z.w*(.135+i*.243),w,y:z.F-158*k,h:158*k,k}};
function put(i){if(!L_.cur){fill();return}if(L_.fly)return;if(i===L_.cur[1]){L_.fly={i,u:0};L_.msg='';tone(660,.15,'triangle')}else{L_.bad++;L_.msg='《'+L_.cur[0]+'》不像是'+CAT[i][0]+'書，想想看';tone(180,.2,'square',.07)}}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#f3e9d7','#faf5ea');for(let x=24;x<W;x+=210*k){B(x,F-236*k,80*k,54*k,30,'#a5d8ff',3.5);L(x+40*k,F-236*k,x+40*k,F-182*k,2.5)}land('#b98a5f',0);for(let x=0;x<W;x+=64)L(x,F,x-16,H,2,'#9c7048')}
function over(t,dt){const z=zone(),{F}=z,k=wk(),covers=mine('lib','ocover');
 CAT.forEach(([n,c],i)=>{const s=cab(i),x=s.x-s.w/2;B(x,s.y,s.w,s.h+4,5,'#a87447',4);for(let r=0;r<3;r++){const yy=s.y+(14+r*47)*k;B(x+6,yy,s.w-12,40*k,2,'#7a522f',2);const cnt=Math.max(0,Math.min(4,L_.shelf[i]-r*4));for(let j=0;j<cnt;j++)B(x+10+j*(s.w-20)/4,yy+(6+(j%2)*4)*k,(s.w-20)/4-3,(34-(j%2)*4)*k,2,c,2)}pill(n,s.x,s.y-12*k,13*k,c)});
 let bx=z.x0+z.w*.5,by=F+26*k,bs=1;
 if(L_.fly){const f=L_.fly;f.u+=dt*1.8;const u=Math.min(1,f.u),s=cab(f.i);bx+=(s.x-bx)*u;by+=(s.y+40*k-by)*u-Math.sin(u*Math.PI)*60*k;bs=1-u*.6;if(f.u>=1){L_.shelf[f.i]++;L_.ok++;L_.fly=null;L_.cur=L_.q.pop()||null;if(!L_.cur){L_.msg='全部歸位了！按任一書櫃再玩一次';tone(880,.4,'triangle')}}}
 if(L_.cur){const n=BOOKS.indexOf(L_.cur),w=58*k,h=72*k;tx.save();tx.translate(bx,by-h*.4);tx.scale(bs,bs);B(-w/2,-h/2,w,h,5,'#fff',3.5);B(-w/2,-h/2,9*k,h,3,'#74c0fc',2.5);if(covers.length)paste(covers[n%covers.length],5*k,0,w-18*k,h-18*k);else{txt('📖',5*k,8*k,24*k,INK)}tx.restore();if(!L_.fly)pill('《'+L_.cur[0]+'》',bx,F-192*k-30*k,14*k,'#fff')}
 covers.forEach((o,i)=>{o.x=z.x0+30+(i%2)*(z.w-60);o.y=F+40-(i/2|0)*4;o.w=o.h=34*k;paste(o,o.x,o.y,o.w,o.h)});
 if(L_.msg)pill(L_.msg,z.x0+z.w*.5,F-250*k,12*k,'#ffe066');score('歸位 '+L_.ok+' 本　放錯 '+L_.bad+' 次　剩 '+(L_.q.length+(L_.cur?1:0))+' 本')}
world('lib',{ic:'📚',n:'班級圖書館',feed:'書籤',food:()=>{P([[-6,-11],[6,-11],[6,11],[0,5],[-6,11]],'#ff6b6b',2.5)},
 kinds:[{id:'cover',name:'📕 書的封面',beh:'ocover',hint:'畫封面圖案，會出現在要歸位的書上。',fr:['bauble','fwstar']},
  {id:'reader',name:'🧒 小讀者',beh:'oread',hint:'畫來看書的人。',fr:['kid','legs']},
  {id:'cat',name:'🐈 圖書館貓',beh:'oread',hint:'畫圖書館的貓。',fr:['legs','round']}],
 size:{ocover:34,oread:50},beh:{ocover:()=>{},oread:(o,dt)=>{o.fl=zone().F+48;stroll(o,dt,14)}},
 bg,over,sky:'linear-gradient(#f3e9d7 50%,#b98a5f 50%)',act:(x,y)=>{for(let i=0;i<4;i++){const s=cab(i);if(hit(x,y,s.x,s.y+s.h/2,s.w,s.h)){put(i);return true}}return tap(x,y,['oread'],o=>note('噓，安靜看書',o.x,o.y-o.h/2-8,'#495057'))},
 hint:'看書名，點對的書櫃（或按下面的按鈕）。'});
if(WW==='lib'){const bar=worldBar();CAT.forEach(([n],i)=>barBtn(bar,n,'',()=>put(i)));barBtn(bar,'🔄 再玩一次','green',fill)}
}
