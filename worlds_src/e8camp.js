//META {"id":"camp","ic":"⛺","n":"星空露營","feed":"棉花糖","fi":"🍡","mine":"我的營地","cls":"全班營地","d":"生營火、烤棉花糖，把天上的星星連成自己的星座。","group":"day"}
{
const C={fire:1,cur:[],done:[],roast:-1,msg:''};
const NAMES=['大熊座','小貓座','腳踏車座','雞排座','我的星座'];
const stars=()=>{const z=zone(),k=wk(),out=[];for(let r=0;r<3;r++)for(let i=0;i<6;i++){const n=r*6+i;out.push({x:z.x0+z.w*(.07+i*.172+(rnd(n,31)-.5)*.09),y:z.F-(236-r*44+(rnd(n,32)-.5)*26)*k})}return out};
function save(){if(C.cur.length<3){say('至少連三顆星');return}head('🌟 幫星座取名字','你連了 '+C.cur.length+' 顆星。');const d=mk('div',{className:'bar',css:'border:0;padding:4px 0'},box);const i=mk('input',{maxLength:8,placeholder:'星座名字',css:INPUT},d);const g=mk('div',{className:'cards'},box);NAMES.forEach(n=>{const b=mk('button',{className:'card',type:'button',textContent:n},g);b.onclick=()=>i.value=n});const f=mk('div',{className:'bar'},box);mk('span',{className:'sp'},f);barBtn(f,'完成','green',()=>{C.done.push({p:C.cur.slice(),n:i.value.trim()||'無名座',c:['#ffd43b','#74c0fc','#ff8fab','#63e6be'][C.done.length%4]});if(C.done.length>4)C.done.shift();C.cur=[];tone(880,.3,'triangle');closeDlg()});openDlg()}
function roast(){if(C.fire<=0){say('先添柴生火');return}if(C.roast<0){C.roast=0;say('慢慢烤，看顏色，好了就再按一次');return}const v=C.roast;C.msg=v<2.5?'還沒熟，軟軟的':v<5?'金黃色，剛剛好！':'烤焦了啦';tone(v>=2.5&&v<5?784:250,.25,'triangle');C.roast=-1;C.mt=2.4}
function bg(t,dt){const z=zone(),{F,W,H,k}=z;sky2('#0b1638','#2a3f6e');for(let i=0;i<W/10;i++){tx.globalAlpha=.25+.45*Math.abs(Math.sin(t*.8+i));E(rnd(i,21)*W,rnd(i,22)*F*.8,1.1,1.1,'#fff')}tx.globalAlpha=1;hills('#1b2b45',56*k);land('#24402f',0);
 const x=z.x0+z.w*.18;P([[x-70*k,F+10],[x,F-84*k],[x+70*k,F+10]],'#f08c00',4);P([[x-20*k,F+10],[x,F-44*k],[x+20*k,F+10]],'#5c3d1e',3)}
function over(t,dt){const z=zone(),{F}=z,k=wk(),S=stars();
 const line=(p,c,w)=>{for(let i=1;i<p.length;i++)L(S[p[i-1]].x,S[p[i-1]].y,S[p[i]].x,S[p[i]].y,w,c)};
 C.done.forEach(d=>{line(d.p,d.c,3);const a=d.p.reduce((s,n)=>[s[0]+S[n].x/d.p.length,s[1]+S[n].y/d.p.length],[0,0]);pill(d.n,a[0],a[1]+14*k,11*k,d.c)});line(C.cur,'#fff',2.5);
 S.forEach((s,i)=>{const on=C.cur.includes(i),r=(on?9:6.5)*k*(1+Math.sin(t*3+i)*.12);glow(s.x,s.y,r*2.4,'255,240,170',on?.9:.45);P(starPath(s.x,s.y,r,r*.45,4),on?'#ffd43b':'#fff9db',1.5)});
 const fx_=z.x0+z.w*.56;if(C.fire>0){C.fire=Math.max(0,C.fire-dt*.012);const h=(26+C.fire*40)*k;glow(fx_,F-10,130*k*(.5+C.fire*.5),'255,160,40',.55);for(const[c,s]of[['#ff6b00',1],['#ffa94d',.72],['#ffe066',.45]]){const w=20*k*s,hh=h*s*(1+Math.sin(t*11+s*9)*.12);P([[fx_-w,F+6],[fx_-w*.5,F-hh*.5],[fx_+Math.sin(t*7+s*5)*5,F-hh],[fx_+w*.55,F-hh*.45],[fx_+w,F+6]],c,s===1?3:0)}}
 L(fx_-30*k,F+14,fx_+30*k,F+2,9*k,'#6b4a30');L(fx_-30*k,F+2,fx_+30*k,F+14,9*k,'#8a5f38');for(let i=-2;i<=2;i++)E(fx_+i*17*k,F+17,9*k,7*k,'#868e96',2.5);
 if(C.roast>=0){C.roast+=dt;const v=C.roast,mx=fx_+4*k,my=F-52*k;L(mx+70*k,F-10,mx,my,4,'#b8854d');B(mx-10*k,my-9*k,20*k,18*k,6,v<2.5?'#fff':v<5?'#f0b056':'#4a3322',3)}
 kid(fx_+84*k,F+16,k*1.2,'#1c7ed6');
 if(C.mt>0){C.mt-=dt;pill(C.msg,fx_,F-100*k,13*k,'#ffe066')}
 pill(C.cur.length?'連了 '+C.cur.length+' 顆星，按「完成星座」':'點星星連線，做出自己的星座',z.x0+z.w*.5,F+30*k,12*k,'#fff')}
world('camp',{ic:'⛺',n:'星空露營',feed:'棉花糖',food:()=>{B(-8,-8,16,16,6,'#fff',2.5)},
 kinds:[{id:'camper',name:'🧒 露營的人',beh:'ckid',hint:'畫一起露營的人。',fr:['kid','legs']},
  {id:'animal',name:'🦝 夜裡的動物',beh:'ckid',hint:'畫晚上出來的小動物。',fr:['legs','round']},
  {id:'ufo',name:'🛸 天上的東西',beh:'glow',hint:'畫流星、飛碟或月亮。',fr:['fwstar','bauble']}],
 size:{ckid:52},beh:{ckid:(o,dt)=>{o.fl=zone().F+54;stroll(o,dt,16)}},
 bg,over,sky:'linear-gradient(#0b1638 50%,#24402f 50%)',act:(x,y)=>{const S=stars();for(let i=0;i<S.length;i++)if(Math.hypot(x-S[i].x,y-S[i].y)<22*wk()){if(C.cur[C.cur.length-1]!==i&&C.cur.length<12){C.cur.push(i);tone(440+C.cur.length*60,.15,'sine')}return true}return tap(x,y,['ckid'],o=>note('好多星星！',o.x,o.y-o.h/2-8,'#ffe066'))},
 hint:'點星星連線。營火會慢慢變小，記得添柴。'});
if(WW==='camp'){const bar=worldBar();barBtn(bar,'🌟 完成星座','green',save);barBtn(bar,'↩ 重連','',()=>C.cur=[]);barBtn(bar,'🪵 添柴','',()=>{C.fire=Math.min(1,C.fire+.35);tone(150,.15,'square',.05)});barBtn(bar,'🍡 烤棉花糖','blue',roast);barBtn(bar,'💧 熄火','',()=>{C.fire=0;say('離開前要把火完全熄滅')})}
}
