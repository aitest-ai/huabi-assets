//META {"id":"mkt","ic":"🍜","n":"夜市","feed":"糖葫蘆","fi":"🍡","mine":"我的攤位","cls":"全班夜市","d":"畫招牌料理擺攤，客人上門要自己算錢找零。","group":"day"}
{
const M={money:0,served:0,c:null,t:2.5};
const PRICE=[25,35,40,55,60,75];
const price=o=>{if(!o.price)o.price=PRICE[Math.random()*PRICE.length|0];return o.price};
const sk=()=>{const z=zone();return z.cl?1.6:Math.min(1,TW/640)*1.05};
const myStall=()=>{const z=zone();return{x:z.x0+z.w*.34,y:z.F+2,k:sk()}};
function stall(x,y,k,col,name,dishes,t){tx.save();tx.translate(x,y);tx.scale(k,k);E(0,0,104,9,'rgba(0,0,0,.25)');
 for(const s of[-1,1])L(s*84,-4,s*84,-156,6,'#8a5530');
 B(-92,-64,184,62,6,'#c98a4b',4);L(-30,-64,-30,-2,2.5,'#8a5530');L(30,-64,30,-2,2.5,'#8a5530');B(-100,-74,200,14,5,'#e9c46a',3.5);
 for(const s of[-1,1])E(s*66,-6,13,13,'#495057',3.5);
 for(let i=0;i<8;i++){const x0=-104+i*26;B(x0,-176,26,30,1,i%2?'#fff':col,3);tx.beginPath();tx.arc(x0+13,-146,13,0,Math.PI);tx.fillStyle=i%2?'#fff':col;tx.fill();tx.lineWidth=3;tx.strokeStyle=INK;tx.stroke()}
 B(-70,-202,140,26,6,'#ffd43b',3.5);txt(name,0,-183,15,'#8a1f1f',{weight:900});
 for(let i=0;i<12;i++)E(-99+i*18,-134+Math.sin(i*1.3)*3,4,4,['#ff6b6b','#ffd43b','#69db7c','#74c0fc'][(i+Math.floor(t*3))%4],2);
 dishes.forEach((d,i)=>{const px=(i-(dishes.length-1)/2)*58;E(px,-76,28,7,'#fff',3);if(d.o){paste(d.o,px,-98,48,44);d.o.x=x+px*k;d.o.y=y-98*k;d.o.w=50*k;d.o.h=46*k}else txt(d.e,px,-84,30,INK);pill('$'+d.p,px,-44,13,'#fff')});
 tx.restore()}
function person(x,y,k,col,face){tx.save();tx.translate(x,y);tx.scale(k,k);E(0,0,26,6,'rgba(0,0,0,.25)');B(-12,-22,9,22,3,'#364fc7',3);B(3,-22,9,22,3,'#364fc7',3);B(-20,-62,40,44,12,col,3.5);E(0,-82,21,21,'#ffd8a8',3.5);tx.beginPath();tx.arc(0,-86,21,Math.PI,TAU);tx.fillStyle='#5c3b28';tx.fill();E(-7,-80,2.5,3,INK);E(7,-80,2.5,3,INK);tx.beginPath();if(face)tx.arc(0,-74,6,.2,Math.PI-.2);else{tx.moveTo(-5,-71);tx.lineTo(5,-71)}tx.lineWidth=2.5;tx.strokeStyle=INK;tx.stroke();tx.restore()}
const menu=()=>{const l=mine('mkt','mdish').slice(-3);return l.length?l.map(o=>({o,p:price(o)})):[{e:'🍜',p:45},{e:'🍢',p:30}]};
function bg(t,dt){const z=zone(),{W,F,H,k}=z;
 skyGrad(W,H,[[0,'#10163f'],[.6,'#33266b'],[1,'#c25b6a']]);
 for(let i=0;i<W/15;i++){tx.globalAlpha=.3+.6*Math.abs(Math.sin(t+i));E(rnd(i,1)*W,rnd(i,2)*F*.4,1.2,1.2,'#fff')}tx.globalAlpha=1;
 for(let x=0,i=0;x<W;x+=104*k,i++){const hh=(120+rnd(i,3)*90)*k;B(x,F-hh,90*k,hh,3,'#251b4d',0);for(let r=0;r<4;r++)for(let c=0;c<3;c++)if(rnd(i*13+r*3+c,8)>.55){tx.fillStyle='#ffcf75';tx.fillRect(x+(12+c*25)*k,F-hh+(14+r*26)*k,12*k,14*k)}
  if(i%2){const s=['雞排','冰品','滷味','果汁','蚵仔煎'][(i>>1)%5];B(x+66*k,F-hh+8*k,22*k,(s.length*18+10)*k,4,['#e03131','#1c7ed6','#2f9e44'][i%3],2);vtxt(s,x+77*k,F-hh+26*k,14*k,'#fff',18*k)}}
 const yy=x=>(30+Math.sin(x/(170*k)*Math.PI)**2*20)*(F/F0);tx.beginPath();for(let x=0;x<=W;x+=10)x?tx.lineTo(x,yy(x)):tx.moveTo(x,yy(x));tx.lineWidth=2;tx.strokeStyle='#14102e';tx.stroke();for(let x=30,i=0;x<W;x+=44*k,i++){glow(x,yy(x)+7,14*k,'255,220,120',.6);E(x,yy(x)+7,4*k,5*k,'#ffe066',2)}
 tx.fillStyle='#4b4266';tx.fillRect(0,F,W,H-F);L(0,F,W,F,4);for(let x=0,i=0;x<W;x+=58,i++)B(x,F+10+(i%2)*16,44,12,3,'#574d75',1.5,'#362f50');
 /* 鄰居攤位 */
 const h=myStall(),nb=[['小圓剉冰','#1c7ed6',[{e:'🍧',p:40}]],['阿奇雞排','#2f9e44',[{e:'🍗',p:70}]],['米米果汁','#f08c00',[{e:'🧃',p:35}]],['可可車輪餅','#9c36b5',[{e:'🥞',p:15}]]];
 (z.cl?[-250,330,-480,570]:[-330,560,-600,780]).forEach((dx,i)=>{const x=h.x+dx*h.k;if(x>-130*h.k&&x<W+130*h.k)stall(x,h.y-6,h.k*.86,nb[i][1],nb[i][0],nb[i][2],t)});
 stall(h.x,h.y,h.k,'#e03131','我的小攤',menu(),t)}
function over(t,dt){const z=zone(),h=myStall(),front=h.x+170*h.k;
 let c=M.c;
 if(!c){M.t-=dt;if(M.t<=0){const l=menu(),d=l[Math.random()*l.length|0],n=1+(Math.random()*3|0),total=d.p*n;M.c={x:z.x1+60,n,d,total,paid:total<100?100:total<200?200:500,state:'walk',col:['#e64980','#1c7ed6','#2f9e44','#f08c00'][Math.random()*4|0],bye:0}}}
 else{if(c.state==='walk'){c.x-=110*h.k*dt;if(c.x<=front){c.x=front;c.state='wait'}}else if(c.state==='bye'){c.bye+=dt;if(c.bye>1){c.x+=150*h.k*dt}if(c.x>z.x1+80){M.c=null;M.t=1.5+Math.random()*2}}
  if(M.c){person(c.x,z.F+4,h.k*1.05,c.col,c.state==='bye');const by=z.F-140*h.k;
   if(c.state==='wait'){pill('我要 '+c.n+' 份 '+(c.d.o?'招牌菜':c.d.e),c.x,by-30*h.k,14*h.k,'#fff');pill('付 $'+c.paid+'　點我結帳',c.x,by,13*h.k,'#ffe066')}else if(c.state==='bye')pill('謝謝老闆！',c.x,by,14*h.k,'#fff')}}
 pill('今天賺 $'+M.money+'　客人 '+M.served+' 位',z.cl?z.x0+150*z.k:104,z.cl?z.F-300*z.k:22,z.cl?22:12,'#ffe066')}
function checkout(){const c=M.c;if(!c||c.state!=='wait'){say('客人還沒走到');return}
 const right=c.paid-c.total,opts=new Set([right]);for(const d of[5,-5,10,-10,c.d.p,-c.d.p,20].sort(()=>Math.random()-.5)){if(opts.size>=4)break;if(right+d>=0)opts.add(right+d)}
 ask('💰 找多少錢？','每份 $'+c.d.p+'，買 '+c.n+' 份，客人付 $'+c.paid+'。',[...opts].sort((a,b)=>a-b).map(v=>'$'+v),'$'+right,()=>{c.state='bye';M.money+=c.total;M.served++;const h=myStall();burstAt(c.x,zone().F-90*h.k,['#ffd43b','#fab005'],20,50*h.k);note('＋$'+c.total,h.x,zone().F-200*h.k,'#ffe066')})}
function reprice(){const l=mine('mkt','mdish').slice(-3);if(!l.length){say('先畫一道料理');return}head('🏷 改價錢','幫自己的料理定價。');l.forEach((o,i)=>{const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);mk('img',{src:o.img.toDataURL?o.img.toDataURL():o.img.src,css:'width:48px;height:48px;object-fit:contain'},d);for(const p of[15,25,40,55,75]){const b=mk('button',{type:'button',className:'big'+(price(o)===p?' green':''),textContent:'$'+p},d);b.onclick=()=>{o.price=p;d.querySelectorAll('button').forEach(x=>x.classList.remove('green'));b.classList.add('green')}}});openDlg()}
world('mkt',{ic:'🍜',n:'夜市',feed:'糖葫蘆',food:()=>{L(-9,9,9,-9,2,'#8a5530');E(-3,3,5,5,'#e03131',2);E(4,-4,5,5,'#e03131',2)},
 kinds:[{id:'dish',name:'🍱 招牌料理',beh:'mdish',hint:'畫你要賣的東西，擺到攤子上（最多放三樣）。',fr:['bauble','fish']},
  {id:'guest',name:'🚶 逛夜市的人',beh:'mwalk',hint:'畫自己或家人，在夜市逛街。',fr:['kid','round']},
  {id:'pet',name:'🐕 跟來的寵物',beh:'mpet',hint:'畫一隻小狗小貓，朝右邊畫。',fr:['legs','fish']},
  {id:'ball',name:'🎈 氣球',beh:'glow',hint:'畫氣球上的圖案。',fr:['bauble','fwheart']}],
 size:{mdish:62,mwalk:70,mpet:54},
 beh:{mdish:()=>{},mwalk:(o,dt)=>{stroll(o,dt,22);if(Math.random()<dt*.06)fx.push({t:['好香喔！','我要排隊','好好吃！'][Math.random()*3|0],x:o.x,y:o.y-o.h/2-4,a:1.3,c:'#ffe066'})},mpet:(o,dt)=>{stroll(o,dt,34)}},
 bg,over,sky:'linear-gradient(#10163f 50%,#4b4266 50%)',
 act:(x,y)=>{const c=M.c,h=myStall();if(c&&c.state==='wait'&&hit(x,y,c.x,zone().F-100*h.k,150*h.k,200*h.k)){checkout();return true}
  for(const o of curL())if(['mwalk','mpet'].includes(o.beh)&&hit(x,y,o.x,o.y,o.w+10,o.h+10)){o.jump=1;return true}return false},
 hint:'客人走到攤子前，點他結帳；找對錢才收得到。'});
if(WW==='mkt'){const bar=worldBar();barBtn(bar,'💰 結帳找零','green',checkout);barBtn(bar,'🏷 改價錢','blue',reprice)}
}
