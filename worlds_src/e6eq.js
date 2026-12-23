//META {"id":"eq","ic":"⛑","n":"防災小隊","feed":"口糧","fi":"🍘","mine":"我的教室","cls":"全班演練","d":"地震來了！練習趴下、掩護、穩住，再收好緊急避難包。","group":"learn"}
{
const Q={quake:0,pose:0,score:0,done:false,msg:'',t:0};
const STEP=['🙇 趴下','🛡 掩護','✊ 穩住'];
const BAG=[['飲用水',1],['手電筒',1],['口哨',1],['急救包',1],['乾糧',1],['遊戲機',0],['大金魚缸',0],['保齡球',0]];
function start(){Q.quake=9;Q.pose=0;Q.done=false;Q.msg='地震！先做第一個動作';tone(880,.5,'square',.06)}
function act_(i){if(Q.quake<=0){say('先按「地震演練」');return}if(i===Q.pose){Q.pose++;tone(440+i*120,.15,'triangle');Q.msg=['很好，趴低身體','躲到桌子下，保護頭頸部','抓緊桌腳，等搖晃停止'][i];if(Q.pose===3){Q.done=true;Q.score++}}else Q.msg='順序：趴下 → 掩護 → 穩住'}
function bag(){const pick=new Set();head('🎒 緊急避難包','哪些東西要放進去？選好按「檢查」。');const g=mk('div',{className:'cards'},box);BAG.map((b,i)=>i).sort(()=>Math.random()-.5).forEach(i=>{const x=mk('button',{className:'card',type:'button',textContent:BAG[i][0]},g);x.onclick=()=>{pick.has(i)?pick.delete(i):pick.add(i);x.style.background=pick.has(i)?'#d3f9d8':'';x.textContent=(pick.has(i)?'✓ ':'')+BAG[i][0]}});const f=mk('div',{className:'bar'},box);const r=mk('b',{},f);mk('span',{className:'sp'},f);barBtn(f,'檢查','green',()=>{const miss=BAG.filter((b,i)=>b[1]&&!pick.has(i)).length,bad=BAG.filter((b,i)=>!b[1]&&pick.has(i)).length;if(!miss&&!bad){r.textContent='全部正確！';tone(784,.3,'triangle');setTimeout(closeDlg,900)}else r.textContent=(miss?'還少 '+miss+' 樣':'')+(miss&&bad?'，':'')+(bad?'有 '+bad+' 樣太重或用不到':'')});openDlg()}
const shake=t=>Q.quake>2?Math.sin(t*34)*7:0;
function bg(t,dt){const z=zone(),{F,W,H,k}=z;Q.t+=dt;const s=shake(t);sky2('#fff4e6','#fff9f0');tx.save();tx.translate(s,0);for(let x=30;x<W;x+=200*k){B(x,F-198*k,96*k,70*k,4,'#a5d8ff',3.5);L(x+48*k,F-198*k,x+48*k,F-128*k,2.5)}
 const bx=z.x0+z.w*.86;B(bx-30*k,F-130*k,60*k,130*k,3,'#c98a4b',3.5);for(let r=0;r<3;r++){L(bx-28*k,F-(92-r*38)*k,bx+28*k,F-(92-r*38)*k,3);for(let j=0;j<4;j++)B(bx-24*k+j*12*k,F-(122-r*38)*k,9*k,28*k,1,['#ff8787','#74c0fc','#8ce99a','#ffd43b'][(j+r)%4],2)}
 E(z.x0+z.w*.5,F-190*k,18*k,18*k,'#fff',3.5);L(z.x0+z.w*.5,F-190*k,z.x0+z.w*.5,F-202*k,3);L(z.x0+z.w*.5,F-190*k,z.x0+z.w*.5+8*k,F-190*k,3);tx.restore();land('#d9b38c',0);for(let x=0;x<W;x+=70)L(x,F,x-18,H,2,'#b8936c')}
function over(t,dt){const z=zone(),{F}=z,k=wk(),s=shake(t),dx=z.x0+z.w*.42+s;
 if(Q.quake>0){Q.quake-=dt;if(Q.quake<=0){Q.msg=Q.done?'搖晃停了，做得很好！聽指示到空曠處':'搖晃停了，再練一次';Q.pose=0}}
 const own=mine('eq','ekid'),o=own[own.length-1],p=Q.quake>0?Q.pose:0;
 const cx_=p>=2?dx:dx-(p?100:130)*k,cy=F+(p?-6:-8)*k;
 tx.save();tx.translate(cx_,cy);tx.scale(1,p?.66:1);if(o){paste(o,0,-32*k,64*k,64*k);o.x=cx_;o.y=cy-32*k;o.w=o.h=64*k}else kid(0,8*k,k*1.3,'#f08c00');tx.restore();
 B(dx-70*k,F-68*k,140*k,16*k,4,'#a87447',3.5);L(dx-56*k,F-52*k,dx-58*k,F+6,8,'#8a5f38');L(dx+56*k,F-52*k,dx+58*k,F+6,8,'#8a5f38');
 if(p>=3){E(dx+52*k,F-28*k,7*k,7*k,'#ffd8a8',2.5)}
 if(Q.quake>2)for(let i=0;i<10;i++){const u=(Q.t*.9+rnd(i,6))%1,x=z.x0+rnd(i,3)*z.w;B(x,F-230*k+u*230*k,9*k,9*k,2,['#ff8787','#74c0fc','#ffd43b'][i%3],2)}
 if(Q.quake>0){pill('地震中 '+Math.ceil(Q.quake),z.x0+z.w*.5,F-226*k,15*k,'#ffa8a8')}
 pill(Q.msg||'按「地震演練」開始',z.x0+z.w*.5,F+36*k,13*k,'#ffe066');score('完成演練 '+Q.score+' 次')}
world('eq',{ic:'⛑',n:'防災小隊',feed:'口糧',food:()=>{E(0,0,10,8,'#f4c27a',2.5);E(0,0,3,3,'#8d5f3c')},
 kinds:[{id:'me',name:'🙋 我自己',beh:'ekid',hint:'畫自己，最後畫的那位練習。',fr:['kid','legs']},
  {id:'mate',name:'🧑‍🤝‍🧑 同學',beh:'emate',hint:'畫同學。',fr:['kid','legs']},
  {id:'dog',name:'🐕 搜救犬',beh:'emate',hint:'畫搜救犬。',fr:['legs','round']}],
 size:{ekid:64,emate:52},beh:{ekid:()=>{},emate:(o,dt)=>{const z=zone();o.fl=z.F+52;if(Q.quake<=0)stroll(o,dt,20)}},
 bg,over,sky:'linear-gradient(#fff4e6 50%,#d9b38c 50%)',act:(x,y)=>tap(x,y,['emate'],o=>note(Q.quake>0?'保護好頭！':'演練要認真喔',o.x,o.y-o.h/2-8,'#d9480f')),
 hint:'地震時依序：趴下、掩護、穩住。搖晃停了再聽指示移動。'});
if(WW==='eq'){const bar=worldBar();barBtn(bar,'🔔 地震演練','blue',start);STEP.forEach((n,i)=>barBtn(bar,n,'',()=>act_(i)));barBtn(bar,'🎒 整理避難包','green',bag)}
}
