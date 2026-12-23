//META {"id":"art","ic":"🖼","n":"畫筆美術館","feed":"貼紙","fi":"⭐","mine":"我的展間","cls":"全班美術館","d":"畫作裱框上牆、取名字，觀眾會停下來欣賞。","group":"day"}
{
const A={page:0,theme:0,lit:-1,likes:0};
const TH_=[['#f4ead5','#8a5a3b'],['#dbe4ee','#495057'],['#3b2f4a','#d4af37']];
const NAMES=['晴天','我的朋友','夢裡的怪獸','下課時間','第一名','秘密基地'];
const PER=4;
const slot=i=>{const z=zone(),k=wk();return{x:z.x0+z.w*(.14+i*.24),y:z.F-(128+(i%2)*8)*k,w:Math.min(112*k,z.w*.21),k}};
const works=()=>mine('art','qwork');
function name(o){head('🏷 作品名稱','幫你的作品取個名字。');const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);const i=mk('input',{value:o.title||'',maxLength:10,placeholder:'作品名稱',css:INPUT},d);const g=mk('div',{className:'cards'},box);NAMES.forEach(n=>{const b=mk('button',{className:'card',type:'button',textContent:n},g);b.onclick=()=>i.value=n});const f=mk('div',{className:'bar'},box);mk('span',{className:'sp'},f);barBtn(f,'掛上去','green',()=>{o.title=i.value.trim()||'無題';closeDlg()});openDlg()}
function bg(t,dt){const z=zone(),{F,W,H,k}=z,th=TH_[A.theme];skyGrad(W,H,[[0,th[0]],[1,th[0]]]);for(let x=0;x<W;x+=58)L(x,0,x,F,1,'rgba(127,127,127,.14)');
 B(-10,F-30*k,W+20,30*k,0,th[1],3);land('#b98a5f',0);for(let y=F+14;y<H;y+=16)L(0,y,W,y,2,'#9c7048');for(let x=0,i=0;x<W;x+=80,i++)L(x,F+(i%2)*16,x,F+(i%2)*16+16,2,'#9c7048')}
function over(t,dt){const z=zone(),{F}=z,list=works(),pages=Math.max(1,Math.ceil(list.length/PER)),th=TH_[A.theme];if(A.page>=pages)A.page=0;
 for(let i=0;i<PER;i++){const s=slot(i),o=list[A.page*PER+i],w=s.w,h=w*.92;
  const g=tx.createLinearGradient(0,s.y-h,0,s.y+h*.6);g.addColorStop(0,'rgba(255,245,200,'+(A.theme===2?.34:.6)+')');g.addColorStop(1,'rgba(255,245,200,0)');tx.fillStyle=g;tx.beginPath();tx.moveTo(s.x-8,s.y-h*.95);tx.lineTo(s.x+8,s.y-h*.95);tx.lineTo(s.x+w*.66,s.y+h*.55);tx.lineTo(s.x-w*.66,s.y+h*.55);tx.fill();B(s.x-14,s.y-h*.95,28,9,4,'#343a40',2);
  L(s.x,s.y-h*.74,s.x-w*.3,s.y-h*.5,1.5,'#868e96');L(s.x,s.y-h*.74,s.x+w*.3,s.y-h*.5,1.5,'#868e96');E(s.x,s.y-h*.74,3,3,'#495057');
  B(s.x-w/2,s.y-h/2,w,h,4,o&&A.lit===o?'#ffd43b':'#c98a4b',4);B(s.x-w/2+8,s.y-h/2+8,w-16,h-16,2,'#fffdf4',2.5);
  if(o){paste(o,s.x,s.y,w-22,h-22);o.x=s.x;o.y=s.y;o.w=w;o.h=h;pill('《'+(o.title||'無題')+'》',s.x,s.y+h/2+16*s.k,10*s.k,'#fff')}else txt('等你的畫',s.x,s.y+5,12*s.k,'#868e96')}
 /* 紅龍 */
 for(let i=0;i<5;i++){const x=z.x0+z.w*(.02+i*.24);L(x,F+18,x,F-20*z.k,5,'#d4af37');E(x,F-22*z.k,6,6,'#d4af37',2);if(i<4){const x2=z.x0+z.w*(.02+(i+1)*.24);tx.beginPath();tx.moveTo(x,F-18*z.k);tx.quadraticCurveTo((x+x2)/2,F+2,x2,F-18*z.k);tx.lineWidth=5;tx.strokeStyle='#c92a2a';tx.stroke()}}
 score('第 '+(A.page+1)+'／'+pages+' 展區　共 '+list.length+' 件　收到 '+A.likes+' 個讚')}
const visitor=(o,dt,t)=>{const z=zone(),n=Math.min(PER,works().length-A.page*PER);o.fl=z.F+36;o.wait=(o.wait||0)-dt;if(n>0){if(o.goal===undefined||o.wait<-6){o.goal=Math.random()*n|0;o.wait=0}const s=slot(o.goal),gx=s.x+((o.w*3)%40-20);stroll(o,dt,30,gx);if(Math.abs(o.x-gx)<6&&o.wait<=0){o.wait=3;o.goal=undefined;const w=works()[A.page*PER+Math.round((s.x-slot(0).x)/(slot(1).x-slot(0).x))];A.likes++;fx.push({t:['好厲害！','我喜歡','顏色好美','♥'][Math.random()*4|0],x:o.x,y:o.y-o.h/2-6,a:1.6,c:'#c2255c'})}}else stroll(o,dt,24)};
world('art',{ic:'🖼',n:'畫筆美術館',feed:'貼紙',food:()=>{P(starPath(0,0,10,4.5,5),'#ffd43b',2)},
 kinds:[{id:'work',name:'🖼 我的作品',beh:'qwork',hint:'想畫什麼都可以，畫好會裱框掛起來。',fr:['fwheart','round']},
  {id:'vis',name:'🚶 觀眾',beh:'qvis',hint:'畫自己或家人，來看展覽。',fr:['kid','legs']},
  {id:'guard',name:'🐈 館貓',beh:'qcat',hint:'畫美術館裡的貓。',fr:['legs','round']}],
 size:{qwork:90,qvis:64,qcat:40},beh:{qwork:()=>{},qvis:visitor,qcat:(o,dt)=>{o.fl=zone().F+40;stroll(o,dt,14)}},
 bg,over,sky:'linear-gradient(#f4ead5 50%,#b98a5f 50%)',act:(x,y)=>{for(const o of works().slice(A.page*PER,A.page*PER+PER))if(hit(x,y,o.x,o.y,o.w,o.h)){A.lit=o;name(o);return true}return tap(x,y,['qvis','qcat'],o=>note(o.beh==='qcat'?'喵':'噓～',o.x,o.y-o.h/2-8,'#c2255c'))},
 hint:'點畫框可以幫作品取名字。畫超過四件會多一個展區。'});
if(WW==='art'){const bar=worldBar();barBtn(bar,'◀ 上一區','',()=>A.page=Math.max(0,A.page-1));barBtn(bar,'下一區 ▶','blue',()=>{const p=Math.ceil(works().length/PER);if(A.page+1<p)A.page++;else say('已經是最後一區')});barBtn(bar,'🎨 換牆面','green',()=>A.theme=(A.theme+1)%3)}
}
