/* 裝骨頭：把孩子畫的圖切成網格，跟著關節彎曲。RIG 只用到瀏覽器本身的功能，可單獨測試。 */
const RIG=(()=>{
const BI={bones:[['body','hip','neck',-1],['head','neck','head',0],['ua1','sL','eL',0],['la1','eL','hL',2],['ua2','sR','eR',0],['la2','eR','hR',4],['th1','lL','kL',-1],['sh1','kL','fL',6],['th2','lR','kR',-1],['sh2','kR','fR',8]],order:{6:0,7:0,8:0,9:0,0:1,1:2,2:3,3:3,4:3,5:3}};
const QD={bones:[['body','rump','chest',-1],['head','chest','nose',0],['tail','rump','tail',0],['l1','a1','b1',0],['l2','a2','b2',0],['l3','a3','b3',0],['l4','a4','b4',0]],order:{3:0,5:0,2:0,0:1,4:2,6:2,1:3}};
/* ---------- 更多骨架：關節位置照著畫畫用的身體範本比例 ---------- */
const S_=Math.sin,A_=Math.abs;
const SPEC={
 /* 魚：脊椎一節一節傳過去 */
 fish:{j:{mid:[.56,.5],nose:[.96,.5],m1:[.38,.5],m2:[.2,.5],end:[.03,.5]},bones:[['body','mid','nose',-1],['s1','mid','m1',-1],['s2','m1','m2',1],['tail','m2','end',2]],order:[3,2,0,1],
  pose(a,t,ph,r,s,o,h){const f=a==='walk'?ph*1.3:a==='dance'?t*11:a==='wave'?t*9:a==='jump'?t*13:t*3.2,k=a==='idle'?.55:a==='jump'?1.5:1;r[1]=S_(f)*.12*k;r[2]=S_(f-1)*.2*k;r[3]=S_(f-2)*.34*k;r[0]=-S_(f)*.04*k;o.y=S_(t*2)*h*.02;if(a==='jump'){o.a=-A_(S_(t*4))*.4;o.y=-A_(S_(t*4))*h*.08}if(a==='dance'){o.a=S_(t*5.5)*.3}}},
 /* 蝴蝶：左右翅膀開合 */
 wing:{j:{top:[.5,.2],bot:[.5,.95],lr:[.47,.45],lt:[.04,.15],rr:[.53,.45],rt:[.96,.15]},bones:[['core','bot','top',-1],['w1','lr','lt',0],['w2','rr','rt',0]],order:[1,2,0],
  pose(a,t,ph,r,s,o,h){const f=a==='idle'?t*5:a==='walk'?t*13:t*16,c=(S_(f)+1)/2;s[1]=s[2]=.3+.7*c;r[1]=(1-c)*.18;r[2]=-(1-c)*.18;o.y=S_(f)*h*.025;if(a==='dance'){o.a=S_(t*4)*.35;o.x=S_(t*3)*h*.06}if(a==='wave'){o.a=S_(t*8)*.18}if(a==='jump'){o.y=-A_(S_(t*4))*h*.1}}},
 /* 蜜蜂：翅膀快速拍、身體點頭 */
 bee:{j:{mid:[.5,.68],nose:[.95,.68],butt:[.1,.68],lr:[.42,.45],lt:[.2,.05],rr:[.58,.45],rt:[.82,.05]},bones:[['body','butt','nose',-1],['w1','lr','lt',0],['w2','rr','rt',0]],order:[0,1,2],
  pose(a,t,ph,r,s,o,h){const f=S_(t*(a==='idle'?22:34));r[1]=f*.3;r[2]=-f*.3;o.y=S_(t*5)*h*.03;r[0]=S_(t*2.4)*.05;if(a==='dance'){o.x=S_(t*7)*h*.08;o.y=S_(t*14)*h*.05;o.a=S_(t*7)*.25}if(a==='wave')o.a=S_(t*9)*.2;if(a==='jump'){o.y=-A_(S_(t*4.5))*h*.1;o.a=-.15}}},
 /* 小鳥：啄米、走路、翹尾巴 */
 bird:{j:{mid:[.45,.55],neck:[.66,.45],beak:[.97,.2],rump:[.24,.52],end:[.03,.4],l1:[.4,.72],f1:[.38,.97],l2:[.53,.72],f2:[.55,.97]},bones:[['body','mid','neck',-1],['head','neck','beak',0],['tail','rump','end',0],['th1','l1','f1',-1],['th2','l2','f2',-1]],order:[3,4,2,0,1],
  pose(a,t,ph,r,s,o,h){r[2]=S_(t*3)*.14;if(a==='walk'){r[3]=S_(ph)*.5;r[4]=-S_(ph)*.5;r[1]=S_(ph*2)*.16;o.y=-A_(S_(ph))*h*.035}else if(a==='wave'){r[1]=A_(S_(t*7))*.75;r[0]=A_(S_(t*7))*.16;r[2]=-A_(S_(t*7))*.25}else if(a==='jump'){const u=A_(S_(t*4.5));o.y=-u*h*.09;r[3]=u*.5;r[4]=u*.3;r[2]=S_(t*26)*.35;o.a=-u*.14}else if(a==='dance'){r[1]=S_(t*9)*.3;r[3]=S_(t*9)*.45;r[4]=-S_(t*9)*.45;r[2]=S_(t*13)*.5;o.a=S_(t*4.5)*.14;o.y=-A_(S_(t*9))*h*.05}else{r[1]=S_(t*1.7)*.09;o.sy=1+S_(t*2.2)*.012}}},
 /* 兔子：耳朵會彈 */
 bunny:{j:{mid:[.4,.7],chest:[.62,.68],crown:[.76,.44],nose:[.97,.55],e1:[.72,.4],e1t:[.66,.03],e2:[.82,.4],e2t:[.86,.03],rump:[.2,.66],end:[.03,.66],l1:[.34,.82],f1:[.34,.98],l2:[.58,.82],f2:[.6,.98]},bones:[['body','mid','chest',-1],['head','chest','nose',0],['ear1','e1','e1t',1],['ear2','e2','e2t',1],['tail','rump','end',0],['l1','l1','f1',-1],['l2','l2','f2',-1]],order:[5,6,4,0,1,2,3],
  pose(a,t,ph,r,s,o,h){const tw=Math.max(0,S_(t*1.9))**8;r[2]=S_(t*2)*.05-tw*.25;r[3]=S_(t*2+1)*.05;if(a==='walk'||a==='jump'){const u=A_(S_(a==='jump'?t*4:ph*.6));o.y=-u*h*.12;o.a=-u*.1;r[5]=u*.7;r[6]=-u*.6;r[2]=-u*.45;r[3]=-u*.35}else if(a==='wave'){r[2]=S_(t*10)*.35;r[3]=-S_(t*10)*.35;r[1]=-.1}else if(a==='dance'){r[1]=S_(t*5)*.2;r[2]=S_(t*10)*.4;r[3]=S_(t*10+2)*.4;r[4]=S_(t*14)*.4;o.a=S_(t*5)*.12;o.y=-A_(S_(t*10))*h*.07}else{r[1]=S_(t*1.5)*.04;o.sy=1+S_(t*2.4)*.015}}},
 /* 章魚水母：三條觸手各自扭 */
 tent:{j:{mid:[.5,.45],top:[.5,.03],x1:[.2,.5],y1:[.16,.74],z1:[.2,.98],x2:[.5,.52],y2:[.5,.75],z2:[.5,.98],x3:[.8,.5],y3:[.84,.74],z3:[.8,.98]},bones:[['head','mid','top',-1],['t1','x1','y1',0],['u1','y1','z1',1],['t2','x2','y2',0],['u2','y2','z2',3],['t3','x3','y3',0],['u3','y3','z3',5]],order:[1,2,3,4,5,6,0],
  pose(a,t,ph,r,s,o,h){const f=a==='idle'?t*2.6:a==='walk'?t*6:t*10,k=a==='idle'?.7:1;[1,3,5].forEach((b,i)=>{r[b]=S_(f+i*2.1)*.25*k;r[b+1]=S_(f+i*2.1-1.2)*.45*k});const q=S_(f);s[0]=1+q*.05;o.sy=1-q*.035;o.y=-q*h*.03;if(a==='wave'){r[5]=-1.5+S_(t*9)*.25;r[6]=-.5+S_(t*9-1)*.6}if(a==='dance'){o.a=S_(t*5)*.22;r[1]=1+S_(t*10)*.4;r[5]=-1-S_(t*10)*.4}if(a==='jump'){const u=A_(S_(t*4));o.y=-u*h*.12;r[1]=u*.5;r[5]=-u*.5}}},
 /* 花草大樹：根固定，上面隨風擺 */
 plant:{j:{root:[.5,.99],p1:[.5,.68],p2:[.5,.38],tip:[.5,.02]},bones:[['body','root','p1',-1],['s1','p1','p2',0],['head','p2','tip',1]],order:[0,1,2],
  pose(a,t,ph,r,s,o,h){const f=a==='dance'?t*7:a==='wave'?t*8:t*1.6,k=a==='dance'?.17:a==='wave'?.11:a==='jump'?.02:.045;r[0]=S_(f)*k*.6;r[1]=S_(f-.8)*k;r[2]=S_(f-1.6)*k*1.4;if(a==='jump'){const u=S_(t*9);o.sy=1+u*.07}}},
 /* 星星：五個角像手腳一樣動 */
 star:{j:{mid:[.5,.55],p0:[.5,.03],p1:[.97,.39],p2:[.79,.97],p3:[.21,.97],p4:[.03,.39]},bones:[['r0','mid','p0',-1],['r1','mid','p1',-1],['r2','mid','p2',-1],['r3','mid','p3',-1],['r4','mid','p4',-1]],order:[0,1,2,3,4],
  pose(a,t,ph,r,s,o,h){const f=a==='idle'?t*2:a==='walk'?ph:t*9,k=a==='idle'?.07:.2;for(let i=0;i<5;i++)r[i]=S_(f+i*1.9)*k;if(a==='walk'){r[2]=S_(ph)*.35;r[3]=-S_(ph)*.35;o.y=-A_(S_(ph))*h*.03}if(a==='wave'){r[1]=-.35+S_(t*10)*.35}if(a==='jump'){const u=A_(S_(t*4));o.y=-u*h*.09;r[1]=-u*.4;r[4]=u*.4;r[2]=u*.25;r[3]=-u*.25}if(a==='dance'){o.a=S_(t*4.5)*.35;o.y=-A_(S_(t*9))*h*.05}}},
 /* 幽靈：飄、裙襬波浪 */
 ghost:{j:{mid:[.5,.55],top:[.5,.03],x1:[.24,.62],z1:[.14,.97],x2:[.5,.65],z2:[.5,.98],x3:[.76,.62],z3:[.86,.97]},bones:[['head','mid','top',-1],['t1','x1','z1',0],['t2','x2','z2',0],['t3','x3','z3',0]],order:[1,2,3,0],
  pose(a,t,ph,r,s,o,h){const f=a==='idle'?t*3:t*8;[1,2,3].forEach(i=>r[i]=S_(f+i*1.6)*.28);o.y=S_(t*2.2)*h*.05;r[0]=S_(t*1.4)*.08;if(a==='dance'){o.a=S_(t*5)*.3;o.x=S_(t*3)*h*.08}if(a==='wave'){r[0]=S_(t*9)*.22}if(a==='jump'){const u=A_(S_(t*4));o.y=-u*h*.13;o.sy=1+u*.08}}}
};
for(const k in SPEC)SPEC[k].order=Object.fromEntries(SPEC[k].order.map((b,i)=>[b,i]));
const BONES={bi:BI,quad:QD,...SPEC};
const NAMES={mid:'身體',top:'頭頂',bot:'尾端',lr:'翅膀根',lt:'翅膀尖',rr:'翅膀根',rt:'翅膀尖',butt:'屁股',beak:'嘴巴',m1:'身體',m2:'尾巴根',end:'尾巴',l1:'腿根',l2:'腿根',f1:'腳',f2:'腳',crown:'頭',e1:'耳朵根',e2:'耳朵根',e1t:'耳朵',e2t:'耳朵',root:'根',p0:'尖角',p1:'中段',p2:'上段',p3:'尖角',p4:'尖角',tip:'頂端',x1:'觸手根',x2:'觸手根',x3:'觸手根',y1:'彎曲處',y2:'彎曲處',y3:'彎曲處',z1:'末端',z2:'末端',z3:'末端',head:'頭頂',neck:'脖子',hip:'屁股',sL:'肩膀',sR:'肩膀',eL:'手肘',eR:'手肘',hL:'手',hR:'手',lL:'大腿',lR:'大腿',kL:'膝蓋',kR:'膝蓋',fL:'腳',fR:'腳',chest:'胸口',rump:'屁股',nose:'鼻子',tail:'尾巴',a1:'腿根',a2:'腿根',a3:'腿根',a4:'腿根',b1:'腳',b2:'腳',b3:'腳',b4:'腳'};
/* ---------- 看懂圖形 ---------- */
function mask(img){const W=img.width,H=img.height,cell=Math.max(W,H)/56,gw=Math.ceil(W/cell),gh=Math.ceil(H/cell);const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const d=x.getImageData(0,0,W,H).data;
 const raw=new Uint8Array(gw*gh);for(let y=0;y<H;y++)for(let i=0;i<W;i++)if(d[(y*W+i)*4+3]>40)raw[(y/cell|0)*gw+(i/cell|0)]=1;
 /* 只畫輪廓的圖：從外面灌水，灌不到的地方算身體裡面 */
 const out=new Uint8Array(gw*gh),q=[];const push=(i,j)=>{if(i<0||j<0||i>=gw||j>=gh)return;const p=j*gw+i;if(out[p]||raw[p])return;out[p]=1;q.push(p)};
 for(let i=0;i<gw;i++){push(i,0);push(i,gh-1)}for(let j=0;j<gh;j++){push(0,j);push(gw-1,j)}
 while(q.length){const p=q.pop(),i=p%gw,j=p/gw|0;push(i+1,j);push(i-1,j);push(i,j+1);push(i,j-1)}
 const m=new Uint8Array(gw*gh);for(let p=0;p<m.length;p++)m[p]=out[p]?0:1;
 return{m,raw,gw,gh,cell,W,H}}
const runs=(M,j)=>{const r=[];let s=-1;for(let i=0;i<=M.gw;i++){const on=i<M.gw&&M.m[j*M.gw+i];if(on&&s<0)s=i;if(!on&&s>=0){r.push([s,i-1]);s=-1}}return r};
function detect(img,type){if(SPEC[type]){const J={};for(const n in SPEC[type].j){const[x,y]=SPEC[type].j[n];J[n]=[x*img.width,y*img.height]}return J}
 const M=mask(img),{gw,gh}=M,W=M.W,H=M.H,J={},px=i=>(i+.5)*M.cell,row=f=>Math.max(0,Math.min(gh-1,Math.round(f*(gh-1))));
 const set=(n,x,y)=>J[n]=[Math.max(2,Math.min(W-2,x)),Math.max(2,Math.min(H-2,y))];
 let lo=gh-1;while(lo>0&&!runs(M,lo).length)lo--;
 if(type==='quad'){const bottom=[];for(let i=0;i<gw;i++){let j=gh-1;while(j>=0&&!M.m[j*gw+i])j--;bottom.push(j)}
  let cl=[],s=-1;for(let i=0;i<=gw;i++){const on=i<gw&&bottom[i]>=gh*.82;if(on&&s<0)s=i;if(!on&&s>=0){cl.push([s,i-1]);s=-1}}
  let xs=cl.map(c=>px((c[0]+c[1])/2));if(xs.length<4)xs=[.24,.4,.62,.78].map(f=>f*W);else if(xs.length>4)xs=[xs[0],xs[1],xs[xs.length-2],xs[xs.length-1]];
  xs.forEach((x,i)=>{set('a'+(i+1),x,H*.64);set('b'+(i+1),x,H*.96)});set('rump',W*.24,H*.48);set('chest',W*.72,H*.46);set('nose',W*.94,H*.3);set('tail',W*.04,H*.36);return J}
 /* 脖子：上半部最窄的一列 */
 const mid=j=>{const r=runs(M,j);if(!r.length)return null;return r.reduce((a,b)=>Math.abs((b[0]+b[1])/2-gw/2)<Math.abs((a[0]+a[1])/2-gw/2)?b:a)};
 let nk=row(.38),best=1e9;for(let j=row(.24);j<=row(.52);j++){const r=mid(j);if(!r)continue;const w=r[1]-r[0]+Math.abs(j/gh-.38)*gw*.25;if(w<best){best=w;nk=j}}
 /* 胯下：往下找，腳分成兩邊的第一列 */
 let hp=row(.72);for(let j=Math.max(nk+3,row(.5));j<=row(.92);j++){const r=runs(M,j).filter(a=>a[1]>gw*.2&&a[0]<gw*.8);if(r.length>=2){const gapL=r.some(a=>(a[0]+a[1])/2<gw/2),gapR=r.some(a=>(a[0]+a[1])/2>=gw/2);if(gapL&&gapR){hp=j;break}}}
 hp=Math.max(hp,nk+4);
 const tr=mid(Math.min(gh-1,nk+Math.max(2,(hp-nk)*.45|0)))||[gw*.35,gw*.65],cx=px((mid(nk)?(mid(nk)[0]+mid(nk)[1])/2:gw/2));
 const half=Math.max(W*.09,Math.min(W*.2,(tr[1]-tr[0]+1)*M.cell/2));
 const ny=px(nk),hy=Math.min(H*.86,px(hp));set('neck',cx,ny);set('head',cx,H*.03);set('hip',cx,hy-(hy-ny)*.08);
 let headHalf=0;for(let j=0;j<nk-1;j++){const r=mid(j);if(r)headHalf=Math.max(headHalf,(r[1]-r[0]+1)*M.cell/2)}
 const sy=ny+(hy-ny)*.18;set('sL',cx-half*.8,sy);set('sR',cx+half*.8,sy);
 for(const[side,sg]of[['L',-1],['R',1]]){let bx=null,by=0,bd=0;for(let j=row(.08);j<=Math.min(gh-1,Math.round(nk+(hp-nk)*.72));j++)for(let i=0;i<gw;i++){if(!M.m[j*gw+i])continue;const x=px(i),y=px(j);const dx=(x-cx)*sg;if(dx<half*1.15)continue;if(y<ny+M.cell&&dx<headHalf*1.18)continue;const d=Math.hypot(dx,(y-sy)*.6);if(d>bd){bd=d;bx=x;by=y}}
  if(bx===null){bx=cx+sg*half*1.1;by=sy+(hy-sy)*.8}const s=J['s'+side];set('h'+side,bx,by);set('e'+side,(s[0]+bx)/2,(s[1]+by)/2)}
 for(const[side,sg]of[['L',-1],['R',1]]){let bx=null,by=0;for(let j=lo;j>hp&&bx===null;j--){const c=runs(M,j).map(a=>(a[0]+a[1])/2).filter(a=>(px(a)-cx)*sg>0);if(c.length){bx=px(sg<0?Math.max(...c):Math.min(...c));by=px(j)}}
  if(bx===null){bx=cx+sg*half*.6;by=H*.97}const lx=cx+sg*half*.45;set('l'+side,lx,J.hip[1]);set('f'+side,bx,by);set('k'+side,(lx+bx)/2,(J.hip[1]+by)/2)}
 return J}
/* ---------- 網格與權重 ---------- */
function build(img,type,J){const M=mask(img),{gw,gh,cell}=M,sk=BONES[type],B=sk.bones;
 const d=M.m.slice();for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)if(M.m[j*gw+i])for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<gw&&y<gh)d[y*gw+x]=1}
 const cells=[];for(let p=0;p<d.length;p++)if(d[p])cells.push(p);
 /* 沿著圖形內部量距離，左腳不會拉到右腳 */
 const near=(x,y)=>{let b=cells[0],bd=1e18;for(const p of cells){const dx=(p%gw+.5)*cell-x,dy=((p/gw|0)+.5)*cell-y,q=dx*dx+dy*dy;if(q<bd){bd=q;b=p}}return b};
 const dist=B.map(([n,a,b])=>{const out=new Float32Array(gw*gh).fill(1e6),A=J[a],Z=J[b],q=[];for(let s=0;s<=14;s++){const t=.06+s/14*.94,p=near(A[0]+(Z[0]-A[0])*t,A[1]+(Z[1]-A[1])*t);if(out[p]){out[p]=0;q.push(p)}}
  for(let h=0;h<q.length;h++){const p=q[h],i=p%gw,j=p/gw|0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const x=i+dx,y=j+dy;if(x<0||y<0||x>=gw||y>=gh||!d[y*gw+x])continue;const v=out[p]+(dx&&dy?1.414:1);if(v<out[y*gw+x]){out[y*gw+x]=v;q.push(y*gw+x)}}}
  for(const p of cells)if(out[p]>1e5){const x=(p%gw+.5)*cell,y=((p/gw|0)+.5)*cell,vx=Z[0]-A[0],vy=Z[1]-A[1],t=Math.max(0,Math.min(1,((x-A[0])*vx+(y-A[1])*vy)/(vx*vx+vy*vy||1)));out[p]=Math.hypot(x-A[0]-vx*t,y-A[1]-vy*t)/cell*1.6+4}
  return out});
 /* 每個骨頭有自己的粗細，頭和身體比手腳胖 */
 const fat=B.map(([n,a,b])=>{const len=Math.hypot(J[b][0]-J[a][0],J[b][1]-J[a][1])/cell;return n==='head'?Math.max(2,len*.75):n==='body'?Math.max(2,len*.45):1.2});
 const vid=new Map(),V=[],W=[],tri=[];
 const vert=(i,j)=>{const k=j*(gw+1)+i;if(vid.has(k))return vid.get(k);const acc=new Float32Array(B.length);let n=0;for(const[a,b]of[[0,0],[-1,0],[0,-1],[-1,-1]]){const x=i+a,y=j+b;if(x<0||y<0||x>=gw||y>=gh||!d[y*gw+x])continue;const p=y*gw+x;let s=0;const w=dist.map((o,bi)=>{const v=Math.pow(1/(Math.max(0,o[p]-fat[bi])+.9),5);s+=v;return v});w.forEach((v,bi)=>acc[bi]+=v/s);n++}
  for(let b=0;b<B.length;b++)acc[b]/=n||1;const id=V.length;V.push([Math.min(M.W,i*cell),Math.min(M.H,j*cell)]);W.push(acc);vid.set(k,id);return id};
 const quads=cells.map(p=>{const i=p%gw,j=p/gw|0,v=[vert(i,j),vert(i+1,j),vert(i+1,j+1),vert(i,j+1)];const s=new Float32Array(B.length);v.forEach(k=>W[k].forEach((w,b)=>s[b]+=w));let top=0;s.forEach((w,b)=>{if(w>s[top])top=b});return{o:sk.order[top],v}});
 quads.sort((a,b)=>a.o-b.o);for(const{v}of quads)tri.push(v[0],v[1],v[2],v[0],v[2],v[3]);
 return{type,J,B,V,W,tri:new Uint16Array(tri),iw:M.W,ih:M.H}}
/* ---------- 動作 ---------- */
const ang=(J,a,b)=>Math.atan2(J[b][1]-J[a][1],J[b][0]-J[a][0]);
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
function pose(R,act,t,ph){const J=R.J,n=R.B.length,r=new Array(n).fill(0),root={x:0,y:0,a:0,sy:1},h=R.ih,w=Math.sin;
 if(SPEC[R.type]){const s=new Array(n).fill(1);SPEC[R.type].pose(act,t,ph,r,s,root,h);const d=root.d;delete root.d;return{r,s,d,root}}
 if(R.type==='quad'){const leg=[3,4,5,6];
  if(act==='walk'){[0,1,1,0].forEach((o,i)=>r[leg[i]]=w(ph+o*Math.PI)*.45);r[1]=w(ph*2)*.07;r[2]=w(ph*1.3)*.35;root.y=-Math.abs(w(ph))*h*.025}
  else if(act==='jump'){const u=Math.abs(w(t*4));r[3]=r[4]=.7*u;r[5]=r[6]=-.7*u;r[1]=-.2*u;r[2]=.5*u;root.y=-u*h*.07;root.a=-.12*u}
  else if(act==='dance'){r[3]=w(t*9)*.5;r[6]=-w(t*9)*.5;r[4]=-w(t*9)*.3;r[5]=w(t*9)*.3;r[1]=w(t*4.5)*.25;r[2]=w(t*13)*.6;root.a=w(t*4.5)*.12;root.y=-Math.abs(w(t*9))*h*.05}
  else if(act==='wave'){r[1]=-.22+w(t*7)*.14;r[2]=w(t*11)*.7}
  else{r[1]=w(t*1.6)*.06;r[2]=w(t*2.4)*.25;root.sy=1+w(t*2.2)*.012}
  return{r,root}}
 /* 兩足：手要舉到哪裡用絕對角度算，不管孩子原本畫的手朝哪 */
 const aim=(bone,target,parentDelta=0)=>{const b=R.B[bone];return norm(target-ang(J,b[1],b[2]))-parentDelta};
 const arm=(u,sg,up,fore)=>{const tu=sg<0?Math.PI-up:up,tf=sg<0?Math.PI-fore:fore;r[u]=aim(u,tu);r[u+1]=aim(u+1,tf,r[u])};
 if(act==='walk'){r[6]=w(ph)*.42;r[7]=Math.max(0,w(ph+1.7))*.5;r[8]=-w(ph)*.42;r[9]=Math.max(0,w(ph+1.7+Math.PI))*.5;r[2]=-w(ph)*.35;r[3]=-.15;r[4]=w(ph)*.35;r[5]=-.15;r[1]=w(ph*2)*.05;r[0]=w(ph)*.04;root.y=-Math.abs(w(ph))*h*.028}
 else if(act==='wave'){arm(4,1,-.55,-1.55+w(t*9)*.5);r[2]=w(t*2)*.06;r[1]=.1+w(t*4)*.05;r[0]=w(t*2)*.03}
 else if(act==='jump'){const u=Math.abs(w(t*4.2));arm(2,-1,-.9*u+.6*(1-u),-1.3*u+.8*(1-u));arm(4,1,-.9*u+.6*(1-u),-1.3*u+.8*(1-u));r[6]=.35*(1-u);r[7]=-.5*(1-u);r[8]=-.35*(1-u);r[9]=.5*(1-u);root.sy=1-.08*(1-u);root.y=-u*h*.06}
 else if(act==='dance'){const s=w(t*7),c=w(t*3.5);arm(2,-1,-.4-s*.9,-1-s*1.1);arm(4,1,-.4+s*.9,-1+s*1.1);r[0]=c*.16;r[1]=-c*.2;const k=Math.max(0,s),m=Math.max(0,-s);r[6]=k*.55;r[7]=-k*.4;r[8]=-m*.55;r[9]=m*.4;root.x=c*h*.035;root.y=-Math.abs(s)*h*.035}
 else{r[0]=w(t*1.3)*.015;r[1]=w(t*.9)*.06;r[2]=w(t*2.2)*.06;r[4]=-w(t*2.2)*.06;root.sy=1+w(t*2.2)*.012}
 return{r,root}}
/* 依父子順序算出每根骨頭的位置 */
function solve(R,P){const J=R.J,M=[],[hx,hy]=J[R.type==='quad'?'chest':R.B[0][1]];const ground=R.ih;
 const mul=(A,B)=>[A[0]*B[0]+A[2]*B[1],A[1]*B[0]+A[3]*B[1],A[0]*B[2]+A[2]*B[3],A[1]*B[2]+A[3]*B[3],A[0]*B[4]+A[2]*B[5]+A[4],A[1]*B[4]+A[3]*B[5]+A[5]];
 const about=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,-s,c,x-c*x+s*y,y-s*x-c*y]};
 let root=mul([1,0,0,1,P.root.x,P.root.y],about(hx,hy,P.root.a));root=mul([1,0,0,P.root.sy,0,ground*(1-P.root.sy)],root);
 R.B.forEach(([n,a,b,p],i)=>{M[i]=mul(p<0?root:M[p],P.s&&P.s[i]!==1?mul(about(J[a][0],J[a][1],P.r[i]),[P.s[i],0,0,1,J[a][0]*(1-P.s[i]),0]):about(J[a][0],J[a][1],P.r[i]));if(P.d&&P.d[i])M[i]=mul([1,0,0,1,...P.d[i]],M[i])});return M}
function deform(R,M,out){const{V,W}=R;for(let i=0;i<V.length;i++){const[x,y]=V[i],w=W[i];let X=0,Y=0;for(let b=0;b<M.length;b++){const k=w[b];if(k<.004)continue;const m=M[b];X+=k*(m[0]*x+m[2]*y+m[4]);Y+=k*(m[1]*x+m[3]*y+m[5])}let s=0;for(let b=0;b<M.length;b++)if(w[b]>=.004)s+=w[b];out[i*2]=X/s;out[i*2+1]=Y/s}return out}
/* ---------- 畫面 ---------- */
let G=null;
function gl(){if(G!==null)return G;const c=document.createElement('canvas'),g=c.getContext('webgl',{premultipliedAlpha:true,antialias:true});if(!g)return G=false;
 const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};const p=g.createProgram();
 g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a,u;uniform vec2 s;varying vec2 v;void main(){v=u;gl_Position=vec4(a.x/s.x*2.-1.,1.-a.y/s.y*2.,0,1);}'));
 g.attachShader(p,sh(g.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}'));g.linkProgram(p);g.useProgram(p);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 return G={c,g,a:g.getAttribLocation(p,'a'),u:g.getAttribLocation(p,'u'),s:g.getUniformLocation(p,'s')}}
function make(img,type,J){const E=gl(),R=build(img,type,J||detect(img,type));R.img=img;R.padX=Math.round(R.iw*(SPEC[type]?.24:.14));R.padY=Math.round(R.ih*(SPEC[type]?.24:.12));
 const c=document.createElement('canvas');c.width=R.iw+R.padX*2;c.height=R.ih+R.padY*(/^(fish|wing|bee|tent|star|ghost)$/.test(type)||SPEC[type]?.float?2:1);R.out=c;R.x=c.getContext('2d');R.pos=new Float32Array(R.V.length*2);R.cur=null;
 if(E){const g=E.g;R.pb=g.createBuffer();R.ub=g.createBuffer();R.ib=g.createBuffer();R.tex=g.createTexture();
  g.bindTexture(g.TEXTURE_2D,R.tex);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
  const uv=new Float32Array(R.V.length*2);R.V.forEach(([x,y],i)=>{uv[i*2]=x/R.iw;uv[i*2+1]=y/R.ih});g.bindBuffer(g.ARRAY_BUFFER,R.ub);g.bufferData(g.ARRAY_BUFFER,uv,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,R.ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,R.tri,g.STATIC_DRAW)}
 draw(R,'idle',0,0,1);return R}
/* act 換動作時慢慢混過去，不會突然跳一下 */
function draw(R,act,t,ph,blend){let P=pose(R,act,t,ph);if(R.cur&&blend<1){P.r=P.r.map((v,i)=>R.cur.r[i]+norm(v-R.cur.r[i])*blend);for(const k in P.root)P.root[k]=R.cur.root[k]+(P.root[k]-R.cur.root[k])*blend}R.cur=P;
 const M=solve(R,P);R.M=M;deform(R,M,R.pos);const c=R.out,x=R.x,E=gl();x.clearRect(0,0,c.width,c.height);
 for(let i=0;i<R.pos.length;i+=2){R.pos[i]+=R.padX;R.pos[i+1]+=R.padY}
 if(!E){x.drawImage(R.img,R.padX,R.padY);return}
 const g=E.g;if(E.c.width<c.width||E.c.height<c.height){E.c.width=Math.max(E.c.width,c.width);E.c.height=Math.max(E.c.height,c.height)}
 g.viewport(0,E.c.height-c.height,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(E.s,c.width,c.height);
 g.bindTexture(g.TEXTURE_2D,R.tex);g.bindBuffer(g.ARRAY_BUFFER,R.pb);g.bufferData(g.ARRAY_BUFFER,R.pos,g.DYNAMIC_DRAW);g.enableVertexAttribArray(E.a);g.vertexAttribPointer(E.a,2,g.FLOAT,false,0,0);
 g.bindBuffer(g.ARRAY_BUFFER,R.ub);g.enableVertexAttribArray(E.u);g.vertexAttribPointer(E.u,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,R.ib);g.drawElements(g.TRIANGLES,R.tri.length,g.UNSIGNED_SHORT,0);
 x.drawImage(E.c,0,0,c.width,c.height,0,0,c.width,c.height)}
return{detect,make,draw,NAMES,BI,QD,SPEC,BONES}})();

/* 機械類：不彎曲身體，而是「裝零件」——噴火、輪胎、螺旋槳、燈光……剛性轉動 */
(()=>{
const TAU_=Math.PI*2,S=Math.sin,C=Math.cos,A=Math.abs,frac=v=>v-Math.floor(v);
const INK_='#14264a';
const blob=(x,px,py,r,c,a=1)=>{if(r<=0)return;x.globalAlpha=Math.max(0,a);x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,TAU_);x.fill();x.globalAlpha=1};
const spark=(x,px,py,r,c,a=1)=>{x.globalAlpha=Math.max(0,a);x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.35:r;x.lineTo(px+C(i*Math.PI/4)*q,py+S(i*Math.PI/4)*q)}x.fill();x.globalAlpha=1};
/* 火焰：從噴口往外，越用力越長 */
function flame(x,px,py,ang,len,wid,t){x.save();x.translate(px,py);x.rotate(ang);[[1,1,'#f03e3e'],[.74,.7,'#ff922b'],[.45,.4,'#ffe066']].forEach(([l,w,c],i)=>{const L=len*l*(1+.16*S(t*31+i*2)+.08*S(t*53+i)),W=wid*w;x.fillStyle=c;x.beginPath();x.moveTo(0,-W);x.quadraticCurveTo(L*.55,-W*1.1,L,S(t*40+i)*W*.35);x.quadraticCurveTo(L*.55,W*1.1,0,W);x.closePath();x.fill()});x.restore()}
function smoke(x,px,py,ang,dist,r,t,n=9){for(let i=0;i<n;i++){const u=frac(t*1.4+i/n),j=S(i*7.3)*r*1.6;blob(x,px+C(ang)*dist*u-S(ang)*j*u,py+S(ang)*dist*u+C(ang)*j*u,r*(.4+u*1.2),i%2?'#e9ecef':'#ced4da',(1-u)*.85)}}
/* 整張圖（可裁一塊）繞著某點轉、縮 */
function part(x,img,clip,px,py,rot,sx=1,sy=1,dx=0,dy=0){x.save();x.translate(px+dx,py+dy);x.rotate(rot);x.scale(sx,sy);x.translate(-px,-py);if(clip){x.beginPath();clip(x);x.clip()}x.drawImage(img,0,0);x.restore()}
/* 找孩子畫的圓輪子：圓周上大多有線條才算 */
function findWheels(img){const k=Math.min(1,150/Math.max(img.width,img.height)),W=Math.round(img.width*k),H=Math.round(img.height*k),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,W,H);const d=g.getImageData(0,0,W,H).data;
 const ink=(px,py)=>{px|=0;py|=0;if(px<0||py<0||px>=W||py>=H)return 0;const p=(py*W+px)*4;return d[p+3]>60&&d[p]+d[p+1]+d[p+2]<200?1:0};
 const found=[null,null];for(const side of[0,1]){let best=.8;for(let r=Math.max(7,H*.09|0);r<=H*.3&&r<=W*.2;r++)for(let cy=H*.55|0;cy<=H-r+1;cy+=2)for(let cx=side?W*.5|0:r-1;cx<=(side?W-r+1:W*.5);cx+=2){let n=0,m=0;for(let i=0;i<32;i++){const a=i*TAU_/32,px=cx+C(a)*r,py=cy+S(a)*r;n+=ink(px,py)|ink(px+1,py)|ink(px,py+1)|ink(px-1,py)|ink(px,py-1);m+=ink(cx+C(a)*r*1.3,cy+S(a)*r*1.3)}if(n<26)continue;const score=n/32+r/H*.12-m/32*.35;if(score>best){best=score;found[side]=[cx/k,cy/k,(r+1.5)/k]}}}
 return found}
function cartoonWheel(x,px,py,r,a){blob(x,px,py,r,INK_);blob(x,px,py,r*.68,'#adb5bd');x.strokeStyle='#495057';x.lineWidth=Math.max(2,r*.16);for(let i=0;i<3;i++){const q=a+i*Math.PI/3;x.beginPath();x.moveTo(px-C(q)*r*.62,py-S(q)*r*.62);x.lineTo(px+C(q)*r*.62,py+S(q)*r*.62);x.stroke()}blob(x,px,py,r*.2,'#ffd43b')}

const M={
 /* 橫的火箭（朝右） */
 rocket:{j:{nose:[.95,.5],tail:[.03,.5]},links:[['火箭','nose','tail']],float:1,acts:['🚀 飛行','🔥 加速','💨 衝刺','🌀 翻滾'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[nx,ny]=J.nose,[tx,ty]=J.tail,ang=Math.atan2(ty-ny,tx-nx),pow=a==='idle'?.5:a==='walk'?1:a==='jump'?1.9:1.3;let dx=S(t*23)*h*.008*pow,dy=S(t*3)*h*.04,rot=0;
   if(a==='jump'){const u=A(S(t*3));dx-=C(ang)*u*w*.16;dy-=S(ang)*u*w*.16}if(a==='dance'){rot=t*5;dy=0}if(a==='wave'){rot=S(t*6)*.18}
   x.save();x.translate(w/2+dx,h/2+dy);x.rotate(rot);x.translate(-w/2,-h/2);if(a!=='idle')smoke(x,tx+C(ang)*h*.2,ty+S(ang)*h*.2,ang,w*.22,h*.07,t);flame(x,tx,ty,ang,w*.24*pow,h*.18*(.7+pow*.2),t);x.drawImage(img,0,0);x.restore()}},
 /* 直的火箭 */
 rocketUp:{j:{nose:[.5,.04],tail:[.5,.86]},links:[['火箭','nose','tail']],float:1,acts:['🚀 飛行','🔥 點火','🎇 發射','🌀 翻滾'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[nx,ny]=J.nose,[tx,ty]=J.tail,ang=Math.atan2(ty-ny,tx-nx),pow=a==='idle'?.35:a==='walk'?.9:a==='jump'?1.8:1.3;let dx=0,dy=0,rot=0,num='';
   if(a==='idle')dy=S(t*2.4)*h*.01;if(a==='walk'){dy=S(t*3)*h*.03;rot=S(t*1.7)*.05}
   if(a==='jump'){const p=frac(t/2.4);if(p<.45){num=String(3-Math.min(2,p/.15|0));dx=S(t*60)*w*.025}else{const u=S((p-.45)/.55*Math.PI);dy=-u*h*.2}}
   if(a==='wave'){dx=S(t*50)*w*.012}if(a==='dance'){rot=t*4.5}
   x.save();x.translate(w/2+dx,h/2+dy);x.rotate(rot);x.translate(-w/2,-h/2);if(a==='jump'||a==='wave'){smoke(x,tx-w*.12,ty+h*.08,Math.PI*.9,w*.5,h*.055,t,7);smoke(x,tx+w*.12,ty+h*.08,Math.PI*.1,w*.5,h*.055,t+.4,7)}if(!num)flame(x,tx,ty,ang,h*.22*pow,w*.18*(.7+pow*.2),t);else flame(x,tx,ty,ang,h*.05,w*.1,t);x.drawImage(img,0,0);x.restore();
   if(num){x.font='900 '+Math.round(h*.24)+'px system-ui,sans-serif';x.textAlign='center';x.lineWidth=h*.035;x.strokeStyle='#fff';x.strokeText(num,w*.12,h*.3);x.fillStyle='#e8590c';x.fillText(num,w*.12,h*.3)}}},
 /* 飛碟 */
 ufo:{j:{lrim:[.04,.68],rrim:[.96,.68]},links:[['燈','lrim','rrim']],float:1,acts:['🛸 飄浮','💡 閃燈','🔦 放光束','🌀 旋轉'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[lx,ly]=J.lrim,[rx,ry]=J.rrim,cx=(lx+rx)/2,cy=(ly+ry)/2,dy=S(t*2.6)*h*.05,rot=a==='dance'?S(t*7)*.32:S(t*1.3)*.05,sx=a==='dance'?.82+.18*C(t*14):1;
   x.save();x.translate(cx,cy+dy);x.rotate(rot);x.scale(sx,1);x.translate(-cx,-cy);
   if(a==='jump'){const g=x.createLinearGradient(0,cy,0,h*1.3);g.addColorStop(0,'rgba(255,240,120,.85)');g.addColorStop(1,'rgba(255,240,120,0)');x.fillStyle=g;x.beginPath();x.moveTo(cx-w*.13,cy);x.lineTo(cx+w*.13,cy);x.lineTo(cx+w*.34,h*1.32);x.lineTo(cx-w*.34,h*1.32);x.fill();for(let i=0;i<7;i++){const u=frac(t*.8+i/7);spark(x,cx+S(i*5.1)*w*.18*(1-u),h*1.28-(h*1.28-cy)*u,w*.022,'#fff',1-u*.3)}}
   x.drawImage(img,0,0);const n=6,sp=a==='wave'||a==='dance'?9:3;for(let i=0;i<n;i++){const u=(i+.5)/n,px=lx+(rx-lx)*u,py=ly+(ry-ly)*u+S(u*Math.PI)*h*.1,on=(Math.floor(t*sp)+i)%3;blob(x,px,py,w*.045,['#ff6b6b','#ffd43b','#63e6be'][on],.3);blob(x,px,py,w*.024,['#ff6b6b','#ffd43b','#63e6be'][on])}x.restore()}},
 /* 行星：小衛星繞著轉 */
 planet:{j:{core:[.5,.5],rim:[.92,.5]},links:[['軌道','core','rim']],float:1,acts:['🪐 自轉','✨ 閃亮','☄️ 衛星加速','🌀 翻轉'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.core,r=Math.max(20,Math.hypot(J.rim[0]-cx,J.rim[1]-cy)),sp=a==='jump'?5:a==='idle'?.9:1.8;const moon=(i,front)=>{const q=t*sp+i*2.4,py=S(q);if((py>0)!==front)return;const px=cx+C(q)*r*1.18,yy=cy+py*r*.36-C(q)*r*.14,z=w*.045*(1+py*.35);for(let k=1;k<5;k++){const b=q-k*.14;blob(x,cx+C(b)*r*1.18,cy+S(b)*r*.36-C(b)*r*.14,z*(1-k*.18),'#fff',.45-k*.08)}blob(x,px,yy,z,['#ffd43b','#74c0fc','#ff8fab'][i]);x.strokeStyle=INK_;x.lineWidth=Math.max(1.5,w*.008);x.stroke()};
   [0,1,2].forEach(i=>moon(i,false));part(x,img,null,cx,cy,a==='dance'?S(t*3)*.4:S(t*.9)*.08,a==='dance'?.75+.25*C(t*6):1);[0,1,2].forEach(i=>moon(i,true));
   if(a==='wave'||a==='dance')for(let i=0;i<9;i++){const u=frac(t*1.2+i*.37);spark(x,cx+C(i*2.1)*r*(1+u*.5),cy+S(i*2.1)*r*(1+u*.5),w*.035*S(u*Math.PI),'#fff3bf')}}},
 /* 人造衛星：太陽能板開合、發訊號 */
 sat:{j:{lh:[.33,.6],rh:[.67,.6],ant:[.5,.04]},links:[['板','lh','rh'],['天線','lh','ant']],float:1,acts:['🛰️ 飄浮','📡 發訊號','🔆 展開板子','🌀 旋轉'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,L=J.lh[0],Rr=J.rh[0],y=(J.lh[1]+J.rh[1])/2,dy=S(t*2)*h*.03,sy=a==='jump'?A(C(t*4)):a==='walk'||a==='dance'?.55+.45*A(C(t*3)):1;
   x.save();x.translate(w/2,h/2+dy);x.rotate(a==='dance'?t*3:S(t*1.1)*.08);x.translate(-w/2,-h/2);
   part(x,img,c=>c.rect(0,0,L,h),L,y,0,1,sy);part(x,img,c=>c.rect(Rr,0,w-Rr,h),Rr,y,0,1,sy);part(x,img,c=>c.rect(L,0,Rr-L,h),0,0,0);
   if(a!=='idle'){x.strokeStyle='#ffd43b';x.lineWidth=Math.max(2,w*.014);for(let i=0;i<3;i++){const u=frac(t*1.3+i/3);x.globalAlpha=1-u;x.beginPath();x.arc(J.ant[0],J.ant[1],w*.05+u*w*.2,-Math.PI*.85,-Math.PI*.15);x.stroke()}x.globalAlpha=1}x.restore()}},
 /* 彗星：拖著星塵尾巴 */
 comet:{j:{head:[.88,.5],tail:[.08,.5]},links:[['彗星','head','tail']],float:1,acts:['☄️ 飛過','✨ 灑星星','💨 衝刺','🌀 繞圈'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[hx,hy]=J.head,[tx,ty]=J.tail,n=a==='idle'?14:30,dy=S(t*3)*h*.05,dx=a==='jump'?A(S(t*3))*w*.14:0;x.save();x.translate(dx+(a==='dance'?C(t*5)*w*.1:0),a==='dance'?S(t*5)*h*.18:dy);
   for(let i=0;i<n;i++){const u=frac(t*(a==='jump'?2.2:1.1)+i*.137),spread=S(i*9.7)*h*.42*u;const px=hx+(tx-hx)*u*1.18,py=hy+(ty-hy)*u*1.18+spread;(i%3?blob:spark)(x,px,py,h*(.07-.045*u)*(i%3?1:1.7),['#ffd43b','#ff922b','#74c0fc','#fff'][i%4],1-u)}
   const g=x.createRadialGradient(hx,hy,2,hx,hy,h*.55);g.addColorStop(0,'rgba(255,236,150,.8)');g.addColorStop(1,'rgba(255,236,150,0)');x.fillStyle=g;x.beginPath();x.arc(hx,hy,h*.55,0,TAU_);x.fill();x.drawImage(img,0,0);x.restore()}},
 /* 車子：畫了圓輪子就讓它轉，沒畫就幫它裝上 */
 car:{j:{w1:[.24,.84],r1:[.38,.84],w2:[.76,.84],r2:[.9,.84]},links:[['後輪','w1','r1'],['前輪','w2','r2']],float:0,acts:['🚗 開車','📯 按喇叭','🦘 跳過去','💃 甩尾'],
  find(img){const W=findWheels(img),J={},w=img.width,h=img.height,own=[];['1','2'].forEach((n,i)=>{const f=W[i];if(f){J['w'+n]=[f[0],f[1]];J['r'+n]=[f[0]+f[2],f[1]];own[i]=[f[0],f[1]]}else{const r=Math.min(h*.2,w*.12),cx=w*(i?.76:.24);J['w'+n]=[cx,h-r*.7];J['r'+n]=[cx+r,h-r*.7]}});return{J,own}},
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,run=a==='idle'?0:a==='walk'?7:12,ang=t*(run||.6);let dy=a==='idle'?S(t*14)*h*.004:-A(S(t*(a==='walk'?9:12)))*h*.018,rot=0;if(a==='jump'){const u=A(S(t*4));dy=-u*h*.22;rot=-u*.14}if(a==='dance')rot=S(t*6)*.14;
   const wheels=[['w1','r1'],['w2','r2']].map(([c,r],i)=>({x:J[c][0],y:J[c][1],r:Math.max(8,Math.hypot(J[r][0]-J[c][0],J[r][1]-J[c][1])),own:R.own&&R.own[i]&&Math.hypot(R.own[i][0]-J[c][0],R.own[i][1]-J[c][1])<8}));
   if(run)smoke(x,0,h*.82,Math.PI,w*.2,h*.07,t,7);
   x.save();x.translate(w/2,h*.8+dy);x.rotate(rot);x.translate(-w/2,-h*.8);x.drawImage(img,0,0);for(const q of wheels){if(q.own)part(x,img,c=>c.arc(q.x,q.y,q.r,0,TAU_),q.x,q.y,ang);else cartoonWheel(x,q.x,q.y,q.r,ang)}
   if(a==='wave'){x.font='900 '+Math.round(h*.17)+'px system-ui,sans-serif';x.textAlign='center';const k=1+.2*A(S(t*10));x.save();x.translate(w*.8,h*.08);x.scale(k,k);x.lineWidth=h*.03;x.strokeStyle='#fff';x.strokeText('叭叭！',0,0);x.fillStyle='#e8590c';x.fillText('叭叭！',0,0);x.restore()}x.restore();
   if(run)for(let i=0;i<4;i++){const u=frac(t*2.5+i*.27);x.globalAlpha=(1-u)*.7;x.strokeStyle=INK_;x.lineWidth=Math.max(2,h*.014);x.beginPath();const yy=h*(.2+i*.17);x.moveTo(-u*w*.15,yy);x.lineTo(-u*w*.15-w*.1,yy);x.stroke();x.globalAlpha=1}}},
 /* 直升機：裝上螺旋槳 */
 heli:{j:{hub:[.55,.06],tip:[1,.06],deck:[.55,.26]},links:[['主軸','deck','hub'],['螺旋槳','hub','tip']],float:1,acts:['🚁 飛行','💨 轉超快','⬆️ 拉高','🌀 盤旋'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[hx,hy]=J.hub,len=Math.max(w*.25,A(J.tip[0]-hx)),sp=a==='idle'?14:a==='wave'?44:28,dy=a==='jump'?-A(S(t*3))*h*.2:S(t*4)*h*.035,dx=a==='dance'?S(t*3)*w*.12:0,rot=a==='walk'?.08:a==='dance'?C(t*3)*.16:0;
   x.save();x.translate(w/2+dx,h/2+dy);x.rotate(rot);x.translate(-w/2,-h/2);x.strokeStyle=INK_;x.lineWidth=Math.max(3,w*.018);x.beginPath();x.moveTo(J.deck[0],J.deck[1]);x.lineTo(hx,hy);x.stroke();x.drawImage(img,0,0);
   for(let k=0;k<2;k++){const c=C(t*sp+k*Math.PI/2),L=len*c;x.fillStyle=k?'#868e96':'#495057';x.beginPath();x.ellipse(hx,hy,Math.max(3,A(L)),Math.max(3,h*.028),0,0,TAU_);x.fill()}
   x.globalAlpha=.22;x.fillStyle='#868e96';x.beginPath();x.ellipse(hx,hy,len,h*.06,0,0,TAU_);x.fill();x.globalAlpha=1;blob(x,hx,hy,w*.028,'#ffd43b');x.restore()}},
 /* 旗子布條：固定一邊，像被風吹 */
 flag:{j:{pole:[.03,.5],end:[.97,.5]},links:[['布','pole','end']],float:1,acts:['🚩 飄揚','🌬 吹大風','⬆️ 升旗','💃 跳舞'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,p=J.pole[0],e=J.end[0],amp=h*(a==='idle'?.07:a==='wave'?.2:.12),sp=a==='wave'?13:a==='idle'?4:8,dy=a==='jump'?-A(S(t*3))*h*.2:0,n=40;
   for(let i=0;i<n;i++){const sx=i*w/n,u=Math.max(0,Math.min(1,(sx-p)/((e-p)||1))),o=S(u*7-t*sp)*amp*u;x.drawImage(img,sx,0,w/n+1,h,sx,o+dy,w/n+1,h);if(a!=='idle'){const s=C(u*7-t*sp);x.globalCompositeOperation='source-atop';x.fillStyle=s>0?'rgba(255,255,255,'+s*.22*u+')':'rgba(0,0,0,'+-s*.18*u+')';x.fillRect(sx,o+dy,w/n+1,h);x.globalCompositeOperation='source-over'}}
   x.strokeStyle='#8d5524';x.lineWidth=Math.max(4,w*.022);x.lineCap='round';x.beginPath();x.moveTo(p,dy-h*.12);x.lineTo(p,h*1.18+dy);x.stroke();blob(x,p,dy-h*.14,w*.022,'#ffd43b')}},
 /* 禮物盒：蓋子打開，彩帶噴出來 */
 present:{j:{hinge:[.04,.34],lidr:[.96,.34]},links:[['蓋子','hinge','lidr']],float:0,acts:['🎁 搖一搖','🎉 打開','🦘 跳','💃 跳舞'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[lx,ly]=J.hinge,y=(ly+J.lidr[1])/2,open=a==='wave'?Math.min(1,A(S(t*2.2))*1.6):0,dy=a==='jump'?-A(S(t*4))*h*.2:a==='dance'?-A(S(t*8))*h*.08:0,rot=a==='walk'?S(t*16)*.07:a==='dance'?S(t*4)*.18:S(t*2)*.012;
   x.save();x.translate(w/2,h+dy);x.rotate(rot);x.translate(-w/2,-h);
   if(open>.15){x.fillStyle='#5c3b1e';x.fillRect(w*.1,y-h*.03,w*.8,h*.07)}
   part(x,img,c=>c.rect(0,y,w,h-y),0,0,0);
   if(open>.2){for(let i=0;i<22;i++){const u=frac(t*1.1+i*.29),px=w*.5+S(i*4.7)*w*.6*u,py=y-u*h*.75+u*u*h*.45;(i%3?spark:blob)(x,px,py,w*.035,['#ff6b6b','#ffd43b','#63e6be','#74c0fc','#da77f2'][i%5],1-u*.6)}}
   part(x,img,c=>c.rect(0,0,w,y),lx,y,-open*.85,1,1,0,-open*h*.04);x.restore()}},
 /* 燈籠：吊著晃、裡面發光 */
 lamp:{j:{hook:[.5,.02],glow:[.5,.55]},links:[['吊繩','hook','glow']],float:1,acts:['🏮 搖晃','💡 點亮','🎈 升空','💃 轉圈'],
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[hx,hy]=J.hook,[gx,gy]=J.glow,sw=S(t*(a==='walk'?3.4:2))*(a==='idle'?.07:.18),dy=a==='jump'?-A(S(t*2.5))*h*.2:0,sx=a==='dance'?C(t*4):1,lit=a==='wave'||a==='jump'?1:.55+.12*S(t*9)+.08*S(t*23);
   x.save();x.translate(hx,hy+dy);x.rotate(sw);x.translate(-hx,-hy);x.strokeStyle=INK_;x.lineWidth=Math.max(2,w*.012);x.beginPath();x.moveTo(hx,hy-h*.22);x.lineTo(hx,hy+h*.04);x.stroke();
   const g=x.createRadialGradient(gx,gy,2,gx,gy,Math.max(w,h)*.68);g.addColorStop(0,'rgba(255,214,90,'+.85*lit+')');g.addColorStop(1,'rgba(255,214,90,0)');x.fillStyle=g;x.beginPath();x.arc(gx,gy,Math.max(w,h)*.68,0,TAU_);x.fill();
   part(x,img,null,w/2,h/2,0,Math.abs(sx)<.12?.12:sx);if(a==='wave')for(let i=0;i<8;i++){const u=frac(t+i*.31);spark(x,gx+C(i*2.4)*w*(.35+u*.3),gy+S(i*2.4)*h*(.35+u*.3),w*.04*S(u*Math.PI),'#fff3bf')}x.restore()}}
};
const make0=RIG.make,draw0=RIG.draw;
RIG.MECH=M;
RIG.make=function(img,type,J){const m=M[type];if(!m)return make0(img,type,J);
 let own=null;if(m.find){const f=m.find(img);own=f.own;J=J||f.J}
 if(!J){J={};for(const n in m.j)J[n]=[m.j[n][0]*img.width,m.j[n][1]*img.height]}
 const R={mech:m,type,J,own,B:m.links,img,iw:img.width,ih:img.height};R.padX=Math.round(R.iw*.26);R.padY=Math.round(R.ih*(m.float?.34:.26));
 const c=document.createElement('canvas');c.width=R.iw+R.padX*2;c.height=R.ih+R.padY*(m.float?2:1);R.out=c;R.x=c.getContext('2d');RIG.draw(R,'idle',0,0,1);return R};
RIG.draw=function(R,act,t,ph,blend){if(!R.mech)return draw0(R,act,t,ph,blend);const x=R.x;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,R.out.width,R.out.height);x.save();x.translate(R.padX,R.padY);x.lineJoin=x.lineCap='round';R.mech.draw(x,R,act,t,R.img);x.restore()};
Object.assign(RIG.NAMES,{nose:'機頭',tail:'噴火口',lrim:'左邊燈',rrim:'右邊燈',core:'中心',rim:'軌道大小',lh:'左板子',rh:'右板子',ant:'天線',head:'彗星頭',w1:'後輪中心',r1:'後輪大小',w2:'前輪中心',r2:'前輪大小',hub:'螺旋槳中心',tip:'螺旋槳長度',deck:'主軸底部',pole:'旗桿',end:'布尾',hinge:'蓋子左邊',lidr:'蓋子右邊',hook:'吊掛點',glow:'發光中心'});
})();

/* 骨架怎麼放：每個點的名稱、顏色、說明，和範例圖 */
(()=>{
const RED='#e03131',BLUE='#1c7ed6',GRN='#2b8a3e',ORG='#e8590c',PUR='#7048e8';
const T={};
const def=(t,tip,list)=>{const j={};for(const[n,l,c,d]of list)j[n]=[l,c,d];T[t]={tip,j}};
const pair=(a,b,la,lb,c,d)=>[[a,'左'+la,c,'左邊的'+d],[b,'右'+lb,c,'右邊的'+d]];
def('bi','紅色是頭、藍色是手、綠色是腳。每個點放到畫裡一樣的部位。',[['head','頭頂',RED,'頭的上半部'],['neck','脖子',RED,'頭和身體連接的地方'],['hip','屁股',ORG,'身體和腳連接的地方'],
 ...pair('sL','sR','肩','肩',BLUE,'手臂從身體長出來的地方'),...pair('eL','eR','手肘','手肘',BLUE,'手臂中間，會彎的地方'),...pair('hL','hR','手','手',BLUE,'手的最末端'),
 ...pair('lL','lR','腿根','腿根',GRN,'腿的最上面'),...pair('kL','kR','膝蓋','膝蓋',GRN,'腿中間，會彎的地方'),...pair('fL','fR','腳','腳',GRN,'腳的最末端')]);
def('quad','橘色是身體、紅色是頭、綠色是四條腿。',[['rump','屁股',ORG,'身體的後端'],['chest','胸口',ORG,'身體的前端'],['nose','鼻子',RED,'頭的最前面'],['tail','尾巴尖',PUR,'尾巴的末端'],
 ['a1','腿根1',GRN,'第 1 條腿的最上面'],['b1','腳1',GRN,'第 1 條腿的最下面'],['a2','腿根2',GRN,'第 2 條腿的最上面'],['b2','腳2',GRN,'第 2 條腿的最下面'],['a3','腿根3',GRN,'第 3 條腿的最上面'],['b3','腳3',GRN,'第 3 條腿的最下面'],['a4','腿根4',GRN,'第 4 條腿的最上面'],['b4','腳4',GRN,'第 4 條腿的最下面']]);
def('fish','魚頭朝右。從嘴巴到尾巴排成一直線。',[['nose','嘴巴',RED,'魚的最前面'],['mid','身體',ORG,'身體中間'],['m1','後身',ORG,'身體後半段'],['m2','尾巴根',PUR,'尾巴開始變細的地方'],['end','尾巴尖',PUR,'尾巴的末端']]);
def('wing','藍點放左右翅膀，橘色是身體。',[['top','頭頂',RED,'身體最上面'],['bot','身體下端',ORG,'身體最下面'],['lr','左翅根',BLUE,'左翅膀連到身體的地方'],['lt','左翅尖',BLUE,'左翅膀最遠的角'],['rr','右翅根',BLUE,'右翅膀連到身體的地方'],['rt','右翅尖',BLUE,'右翅膀最遠的角']]);
def('bee','頭朝右。翅膀的點放到翅膀上。',[['nose','頭',RED,'最前面'],['butt','屁股',ORG,'最後面'],['lr','左翅根',BLUE,'左翅膀連到身體的地方'],['lt','左翅尖',BLUE,'左翅膀的末端'],['rr','右翅根',BLUE,'右翅膀連到身體的地方'],['rt','右翅尖',BLUE,'右翅膀的末端']]);
def('bird','嘴巴朝右。',[['beak','嘴尖',RED,'嘴巴最前面'],['neck','脖子',RED,'頭和身體連接的地方'],['mid','身體',ORG,'身體中間'],['rump','屁股',ORG,'身體後端'],['end','尾巴尖',PUR,'尾巴的末端'],['l1','腿根1',GRN,'第 1 隻腳的最上面'],['f1','腳1',GRN,'第 1 隻腳掌'],['l2','腿根2',GRN,'第 2 隻腳的最上面'],['f2','腳2',GRN,'第 2 隻腳掌']]);
def('bunny','耳朵的點放到兩隻長耳朵上。',[['nose','鼻子',RED,'臉的最前面'],['chest','胸口',ORG,'身體和頭連接的地方'],['mid','身體',ORG,'身體中間'],['rump','屁股',ORG,'身體後端'],['end','尾巴',PUR,'圓尾巴'],['e1','耳根1',BLUE,'第 1 隻耳朵的底部'],['e1t','耳尖1',BLUE,'第 1 隻耳朵的頂端'],['e2','耳根2',BLUE,'第 2 隻耳朵的底部'],['e2t','耳尖2',BLUE,'第 2 隻耳朵的頂端'],['l1','腿根1',GRN,'前面那隻腳的最上面'],['f1','腳1',GRN,'前面那隻腳掌'],['l2','腿根2',GRN,'後面那隻腳的最上面'],['f2','腳2',GRN,'後面那隻腳掌']]);
const trip=(i,c)=>[['x'+i,'根'+i,c,'第 '+i+' 條觸手的開頭'],['y'+i,'彎'+i,c,'第 '+i+' 條觸手的中間'],['z'+i,'尖'+i,c,'第 '+i+' 條觸手的末端']];
def('tent','每條觸手放三個點：開頭、中間、末端。',[['top','頭頂',RED,'身體最上面'],['mid','身體',ORG,'身體中間'],...trip(1,BLUE),...trip(2,GRN),...trip(3,PUR)]);
def('plant','從土裡往上排。',[['root','根',ORG,'最下面，插在土裡的地方'],['p1','下段',GRN,'莖的下半段'],['p2','上段',GRN,'莖的上半段'],['tip','花頂',RED,'花或樹的最上面']]);
def('star','中間一點，五個角各一點。',[['mid','中心',ORG,'正中間'],...[0,1,2,3,4].map(i=>['p'+i,'角'+(i+1),i?BLUE:RED,'第 '+(i+1)+' 個尖角'])]);
def('ghost','下面三個尾巴會飄。',[['top','頭頂',RED,'最上面'],['mid','身體',ORG,'身體中間'],...[1,2,3].flatMap(i=>[['x'+i,'擺根'+i,PUR,'第 '+i+' 個裙擺的開頭'],['z'+i,'擺尖'+i,PUR,'第 '+i+' 個裙擺的末端']])]);
def('rocket','火頭朝右。噴火口決定火從哪裡噴。',[['nose','火箭頭',RED,'最尖的前端'],['tail','噴火口',ORG,'火噴出來的地方']]);
def('rocketUp','火箭頭朝上。噴火口決定火從哪裡噴。',[['nose','火箭頭',RED,'最尖的頂端'],['tail','噴火口',ORG,'火噴出來的地方']]);
def('ufo','兩個點之間會裝一排燈。',[['lrim','左燈',BLUE,'盤子最左邊'],['rrim','右燈',BLUE,'盤子最右邊']]);
def('planet','第二個點決定小衛星繞多大圈。',[['core','中心',ORG,'星球正中間'],['rim','軌道大小',PUR,'拉遠一點，圈就大一點']]);
def('sat','兩邊的板子會開合，天線會發訊號。',[['lh','左板接點',BLUE,'左邊板子和身體連接的地方'],['rh','右板接點',BLUE,'右邊板子和身體連接的地方'],['ant','天線頂',RED,'天線的末端']]);
def('comet','彗星頭朝右。',[['head','彗星頭',RED,'圓圓的前端'],['tail','尾巴尖',PUR,'尾巴的末端']]);
def('car','中心放在輪子正中間，大小點放在輪子邊邊。',[['w1','後輪中心',BLUE,'後面輪子的正中間'],['r1','後輪邊邊',BLUE,'後面輪子的邊邊，拉遠輪子就變大'],['w2','前輪中心',GRN,'前面輪子的正中間'],['r2','前輪邊邊',GRN,'前面輪子的邊邊，拉遠輪子就變大']]);
def('heli','螺旋槳裝在機身上方。',[['deck','軸底',ORG,'機身頂端'],['hub','螺旋槳中心',RED,'螺旋槳轉動的中心'],['tip','螺旋槳末端',BLUE,'拉遠，螺旋槳就變長']]);
def('flag','左邊是旗桿，右邊是布的末端。',[['pole','旗桿邊',ORG,'布綁在旗桿的那一邊'],['end','布尾',BLUE,'布最遠的那一邊']]);
def('present','兩個點之間是蓋子打開的位置。',[['hinge','蓋子左',ORG,'蓋子和盒子交界的左邊'],['lidr','蓋子右',BLUE,'蓋子和盒子交界的右邊']]);
def('lamp','上面吊掛，下面發光。',[['hook','吊掛點',ORG,'燈籠最上面'],['glow','發光點',RED,'燈籠中間']]);
const info=(type,n)=>(T[type]&&T[type].j[n])||[n,ORG,''];
/* 畫骨頭、點和名稱。o:{R,k,ox,oy,count,active,W,H} */
function paint(x,o){const{R,k,ox,oy,W,H}=o,n=o.count===undefined?R.B.length:o.count,P=q=>[ox+R.J[q][0]*k,oy+R.J[q][1]*k],u=W/100;
 x.lineCap='round';const names=[];for(let i=0;i<Math.min(n,R.B.length);i++){const[,a,b]=R.B[i],p=P(a),q=P(b);x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=u*1.9;x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();x.strokeStyle=info(R.type,b)[1];x.lineWidth=u*.9;x.stroke();for(const m of[a,b])names.includes(m)||names.push(m)}
 const rr=u*1.6,boxes=names.map(m=>{const[px,py]=P(m);return[px-rr,py-rr,px+rr,py+rr]});
 for(const m of names){const[px,py]=P(m),on=o.active===m;x.beginPath();x.arc(px,py,on?rr*1.8:rr,0,7);x.fillStyle=on?'#ffd43b':info(R.type,m)[1];x.fill();x.lineWidth=u*.55;x.strokeStyle='#fff';x.stroke()}
 const fs=Math.round(u*3.4);x.font='800 '+fs+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
 const cx=names.reduce((s,m)=>s+P(m)[0],0)/(names.length||1),hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 for(const m of[...names].sort((a,b)=>(b===o.active)-(a===o.active))){const[label,col]=info(R.type,m),[px,py]=P(m),w=x.measureText(label).width+fs*.6,h=fs*1.35,side=px<cx-2?-1:1,d=rr+w/2+2,v=rr+h/2+2;
  const C=[[side*d,0],[-side*d,0],[0,-v],[0,v],[side*d,-v],[side*d,v],[-side*d,-v],[-side*d,v],[side*(d+w*.6),0],[0,-v*2],[0,v*2]];let best=null,score=1e9;
  for(let i=0;i<C.length;i++){const bx=Math.max(w/2+2,Math.min(W-w/2-2,px+C[i][0])),by=Math.max(h/2+2,Math.min(H-h/2-2,py+C[i][1])),B=[bx-w/2,by-h/2,bx+w/2,by+h/2];const s=boxes.filter(q=>hit(B,q)).length*100+i;if(s<score){score=s;best=[bx,by,B]}if(s<100)break}
  const[bx,by,B]=best;boxes.push(B);if(Math.hypot(bx-px,by-py)>d+6){x.strokeStyle=col;x.lineWidth=u*.35;x.beginPath();x.moveTo(px,py);x.lineTo(bx,by);x.stroke()}
  x.fillStyle=m===o.active?'#ffd43b':'rgba(255,255,255,.93)';x.strokeStyle=col;x.lineWidth=u*.4;x.beginPath();x.roundRect?x.roundRect(B[0],B[1],w,h,h/2):x.rect(B[0],B[1],w,h);x.fill();x.stroke();x.fillStyle='#14264a';x.fillText(label,bx,by+1)}
 x.textBaseline='alphabetic'}
/* 說明列 */
const say=(type,n)=>n?'👉 「'+info(type,n)[0]+'」：放在'+info(type,n)[2]:'💡 '+(T[type]?T[type].tip:'拖動點點調整位置。')+'點一下圓點看說明。';
/* 範例圖：小人和四隻腳的點比較多，給一張放好的給孩子對照 */
function example(type){if(type!=='bi'&&type!=='quad')return null;const bi=type==='bi',c=document.createElement('canvas');c.width=bi?300:420;c.height=bi?420:300;const x=c.getContext('2d');x.lineCap=x.lineJoin='round';x.strokeStyle='#adb5bd';
 const L=(p,w)=>{x.lineWidth=w;x.beginPath();p.forEach(q=>x.lineTo(...q));x.stroke()},O=(a,b,rx,ry)=>{x.fillStyle='#dee2e6';x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
 let J;if(bi){O(150,80,58,58);O(150,210,48,80);J={head:[150,45],neck:[150,138],hip:[150,270],sL:[115,165],sR:[185,165],eL:[75,205],eR:[225,205],hL:[42,248],hR:[258,248],lL:[126,278],lR:[174,278],kL:[118,335],kR:[182,335],fL:[112,395],fR:[188,395]};for(const s of['L','R']){L([J['s'+s],J['e'+s],J['h'+s]],26);L([J['l'+s],J['k'+s],J['f'+s]],30)}}
 else{J={rump:[105,140],chest:[275,140],nose:[390,80],tail:[25,75],a1:[105,170],b1:[80,275],a2:[145,170],b2:[150,275],a3:[255,170],b3:[245,275],a4:[295,170],b4:[320,275]};for(const i of[1,2,3,4])L([J['a'+i],J['b'+i]],28);L([J.rump,J.tail],18);L([J.chest,[345,100]],44);O(190,142,120,62);O(345,100,55,48)}
 const R={type,J,B:bi?[['','hip','neck'],['','neck','head'],['','sL','eL'],['','eL','hL'],['','sR','eR'],['','eR','hR'],['','lL','kL'],['','kL','fL'],['','lR','kR'],['','kR','fR']]:[['','rump','chest'],['','chest','nose'],['','rump','tail'],['','a1','b1'],['','a2','b2'],['','a3','b3'],['','a4','b4']]};
 const q=document.createElement('canvas');q.width=c.width*2;q.height=c.height*2;const y=q.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,q.width,q.height);y.drawImage(c,0,0,q.width,q.height);paint(y,{R,k:2,ox:0,oy:0,W:q.width,H:q.height});q.style.cssText='display:block;margin:4px auto;width:100%;max-width:'+(bi?240:340)+'px;border:3px solid #14264a;border-radius:12px';return q}
RIG.GUIDE={paint,say,example,info,T};
})();

/* 第二批骨架：8 種生物（跟著關節彎）＋ 6 種機械（裝零件） */
(()=>{
const S=Math.sin,C=Math.cos,A=Math.abs,TAU_=Math.PI*2,frac=v=>v-Math.floor(v),mx=Math.max;
const add=(k,def)=>{def.order=Object.fromEntries(def.order.map((b,i)=>[b,i]));RIG.SPEC[k]=RIG.BONES[k]=def};
/* ---------- 生物 ---------- */
add('snake',{acts:['🐛 蠕動','👋 抬頭','🦘 彈起來','💃 扭扭舞'],
 j:{m:[.45,.62],n:[.65,.62],k:[.82,.55],nose:[.97,.46],b:[.25,.62],end:[.03,.62]},
 bones:[['body','m','n',-1],['s1','m','b',0],['tail','b','end',1],['s2','n','k',0],['head','k','nose',3]],order:[2,1,0,3,4],
 pose(a,t,ph,r,s,o,h){const f=a==='walk'?ph*1.2:a==='dance'?t*9:t*2.2,k=a==='walk'?1:a==='dance'?1.5:.4;r[1]=S(f)*.28*k;r[2]=S(f-1.3)*.42*k;r[3]=-S(f+1.3)*.28*k;r[4]=S(f+.3)*.22*k;r[0]=S(f-.4)*.06*k;o.y=-A(S(f))*h*.025*k;
  if(a==='wave'){r[3]=-.55;r[4]=-.25+S(t*9)*.25}if(a==='jump'){const u=A(S(t*4));o.y=-u*h*.16;r[1]=-u*.5;r[2]=-u*.4;r[3]=-u*.35}}});
add('crab',{acts:['🦀 橫著走','✂️ 夾夾','🦘 跳','💃 跳舞'],
 j:{mid:[.5,.66],top:[.5,.36],a1:[.3,.52],c1:[.1,.16],a2:[.7,.52],c2:[.9,.16],l1:[.28,.68],f1:[.06,.92],l2:[.4,.74],f2:[.28,.98],l3:[.6,.74],f3:[.72,.98],l4:[.72,.68],f4:[.94,.92]},
 bones:[['body','mid','top',-1],['w1','a1','c1',0],['w2','a2','c2',0],['t1','l1','f1',0],['t2','l2','f2',0],['t3','l3','f3',0],['t4','l4','f4',0]],order:[3,4,5,6,0,1,2],
 pose(a,t,ph,r,s,o,h){r[1]=S(t*2)*.07;r[2]=-S(t*2+1)*.07;const legs=(f,k)=>[3,4,5,6].forEach((b,i)=>r[b]=S(f+i*Math.PI)*k);
  if(a==='walk'){legs(ph*1.8,.3);o.x=S(ph*.45)*h*.14;o.y=-A(S(ph*1.8))*h*.025}else if(a==='wave'){const u=S(t*14);r[1]=-.25+u*.3;r[2]=.25-u*.3}else if(a==='jump'){const u=A(S(t*4));o.y=-u*h*.16;legs(0,0);r[3]=r[4]=u*.4;r[5]=r[6]=-u*.4;r[1]=u*.45;r[2]=-u*.45}else if(a==='dance'){legs(t*11,.25);r[1]=S(t*6)*.55;r[2]=S(t*6)*.55;o.x=S(t*3)*h*.1;o.a=S(t*6)*.1}else o.sy=1+S(t*2.4)*.012}});
add('frog',{acts:['🐸 跳跳走','🎤 呱呱叫','🦘 大跳','💃 跳舞'],
 j:{mid:[.32,.66],chest:[.6,.52],nose:[.96,.38],h1:[.34,.66],k1:[.08,.56],f1:[.3,.96],h2:[.68,.62],f2:[.76,.96]},
 bones:[['body','mid','chest',-1],['head','chest','nose',0],['th','h1','k1',-1],['sh','k1','f1',2],['arm','h2','f2',0]],order:[4,0,1,2,3],
 pose(a,t,ph,r,s,o,h){if(a==='walk'||a==='jump'){const big=a==='jump',u=A(S(big?t*3.6:ph*.55));o.y=-u*h*(big?.3:.13);o.a=-u*.28;r[2]=-u*.42;r[3]=u*.85;r[4]=-u*.55}
  else if(a==='wave'){const u=mx(0,S(t*7));r[1]=-.1-u*.18;s[1]=1+u*.12;o.sy=1+u*.05}else if(a==='dance'){const u=S(t*7);o.a=u*.2;r[1]=-u*.3;r[4]=u*.8;o.y=-A(u)*h*.12;r[3]=mx(0,u)*.6}else{r[1]=S(t*1.4)*.04;o.sy=1+S(t*3)*.025}}});
add('turtle',{acts:['🐢 慢慢爬','🙈 縮進殼','🦘 跳','💃 轉圈'],
 j:{mid:[.45,.6],top:[.45,.22],neck:[.72,.6],nose:[.97,.46],rump:[.2,.64],end:[.03,.7],l1:[.31,.72],f1:[.26,.96],l2:[.62,.72],f2:[.68,.96]},
 bones:[['body','mid','top',-1],['head','neck','nose',0],['tail','rump','end',0],['t1','l1','f1',0],['t2','l2','f2',0]],order:[3,4,2,1,0],
 pose(a,t,ph,r,s,o,h){if(a==='walk'){r[3]=S(ph*.6)*.35;r[4]=-S(ph*.6)*.35;r[1]=S(ph*.6)*.1;r[2]=S(ph)*.15;o.y=-A(S(ph*.6))*h*.02}
  else if(a==='wave'){const u=Math.min(1,A(S(t*1.6))*1.7);s[1]=1-u*.85;s[2]=1-u*.85;o.d=[];o.d[3]=[0,-u*h*.2];o.d[4]=[0,-u*h*.2];o.y=u*h*.16;o.a=S(t*20)*.015*u}
  else if(a==='jump'){const u=A(S(t*3.4));o.y=-u*h*.18;r[3]=u*.5;r[4]=-u*.5;r[1]=-u*.25}else if(a==='dance'){o.a=S(t*3)*.3;r[1]=S(t*9)*.25;r[3]=S(t*9)*.4;r[4]=-S(t*9)*.4;r[2]=S(t*11)*.4}else{r[1]=S(t*1.3)*.07;o.sy=1+S(t*2)*.01}}});
add('dino',{acts:['🦖 大步走','📣 大吼','🦘 跳','💃 跳舞'],
 j:{hip:[.42,.56],chest:[.62,.44],nose:[.97,.2],t1:[.22,.58],end:[.02,.44],l1:[.38,.66],k1:[.34,.82],f1:[.4,.97],l2:[.52,.66],k2:[.56,.82],f2:[.62,.97],a:[.64,.52],b:[.8,.62]},
 bones:[['body','hip','chest',-1],['head','chest','nose',0],['tail','hip','t1',0],['tip','t1','end',2],['th1','l1','k1',-1],['sh1','k1','f1',4],['th2','l2','k2',-1],['sh2','k2','f2',6],['arm','a','b',0]],order:[4,5,3,2,0,1,6,7,8],
 pose(a,t,ph,r,s,o,h){r[2]=S(t*2)*.09;r[3]=S(t*2-1)*.14;r[8]=S(t*3)*.12;
  if(a==='walk'){const f=ph*.8;r[4]=S(f)*.38;r[5]=mx(0,S(f+1.7))*.4;r[6]=-S(f)*.38;r[7]=mx(0,S(f+1.7+Math.PI))*.4;r[1]=S(f*2)*.07;r[2]=S(f)*.18;r[3]=S(f-1)*.24;o.y=-A(S(f))*h*.04}
  else if(a==='wave'){const u=Math.min(1,mx(0,S(t*2.6))*2);r[1]=-u*.34;r[0]=-u*.1;r[2]=u*.25;r[3]=u*.3;r[8]=-u*.6;o.x=S(t*50)*h*.008*u}
  else if(a==='jump'){const u=A(S(t*3.6));o.y=-u*h*.17;r[4]=-u*.4;r[5]=u*.7;r[6]=-u*.4;r[7]=u*.7;r[8]=-u}
  else if(a==='dance'){const u=S(t*7);r[1]=u*.25;r[2]=-u*.35;r[3]=-u*.45;r[8]=u*.9;r[4]=mx(0,u)*.4;r[6]=-mx(0,-u)*.4;o.a=u*.1;o.y=-A(u)*h*.05}else o.sy=1+S(t*2)*.012}});
add('dragon',{float:1,acts:['🐉 飛翔','🔥 抬頭吼','⬆️ 衝高','💃 翻舞'],
 j:{mid:[.42,.66],chest:[.64,.58],nose:[.97,.32],t1:[.23,.7],end:[.02,.54],w:[.46,.52],wt:[.18,.06],v:[.58,.52],vt:[.64,.03]},
 bones:[['body','mid','chest',-1],['head','chest','nose',0],['tail','mid','t1',0],['tip','t1','end',2],['w1','w','wt',0],['w2','v','vt',0]],order:[5,3,2,0,1,4],
 pose(a,t,ph,r,s,o,h){const sp=a==='idle'?3:a==='jump'?11:6.5,f=S(t*sp);r[4]=f*.42;r[5]=f*.34;r[2]=S(t*3-1)*.14;r[3]=S(t*3-2.2)*.26;r[1]=S(t*2)*.07;o.y=-f*h*.04;
  if(a==='walk')o.a=S(t*1.6)*.1;if(a==='wave'){const u=Math.min(1,mx(0,S(t*2.6))*2);r[1]=-u*.45;o.x=S(t*45)*h*.008*u}if(a==='jump'){o.a=-.25;o.y=-A(S(t*2.6))*h*.16}if(a==='dance'){o.a=S(t*3)*.4;o.x=S(t*2)*h*.1;r[1]=S(t*6)*.3;r[3]=S(t*7)*.5}}});
add('elephant',{acts:['🐘 走路','🎺 舉鼻子','🦘 跳','💃 甩鼻舞'],
 j:{mid:[.3,.48],chest:[.58,.44],brow:[.78,.34],u1:[.9,.5],u2:[.9,.72],u3:[.98,.88],e:[.68,.34],et:[.56,.6],l1:[.16,.66],f1:[.15,.96],l2:[.28,.68],f2:[.29,.96],l3:[.5,.68],f3:[.49,.96],l4:[.62,.66],f4:[.64,.96]},
 bones:[['body','mid','chest',-1],['head','chest','brow',0],['n1','brow','u1',1],['n2','u1','u2',2],['n3','u2','u3',3],['ear','e','et',1],['t1','l1','f1',-1],['t2','l2','f2',-1],['t3','l3','f3',-1],['t4','l4','f4',-1]],order:[7,9,0,6,8,1,2,3,4,5],
 pose(a,t,ph,r,s,o,h){r[5]=S(t*2.4)*.14;r[2]=S(t*1.7)*.07;r[3]=S(t*1.7-.8)*.11;r[4]=S(t*1.7-1.6)*.16;
  if(a==='walk'){[0,1,1,0].forEach((q,i)=>r[6+i]=S(ph*.7+q*Math.PI)*.26);r[1]=S(ph*1.4)*.04;r[2]=S(ph*.7)*.2;r[3]=S(ph*.7-1)*.28;o.y=-A(S(ph*.7))*h*.025}
  else if(a==='wave'){r[1]=-.18;r[2]=-.95+S(t*8)*.08;r[3]=-.85;r[4]=-.6+S(t*10)*.2;r[5]=S(t*10)*.3}
  else if(a==='jump'){const u=A(S(t*3.2));o.y=-u*h*.12;[6,7].forEach(i=>r[i]=u*.35);[8,9].forEach(i=>r[i]=-u*.35);r[5]=-u*.5;r[2]=-u*.4}
  else if(a==='dance'){const u=S(t*6);r[1]=u*.12;r[2]=u*.6;r[3]=S(t*6-1)*.7;r[4]=S(t*6-2)*.8;r[5]=S(t*12)*.3;o.a=u*.08;o.y=-A(u)*h*.04;r[6]=mx(0,u)*.3;r[9]=-mx(0,-u)*.3}}});
const SP={mid:[.5,.62],top:[.5,.3]},SB=[['body','mid','top',-1]];
[[[.38,.46],[.06,.14]],[[.35,.54],[.02,.46]],[[.36,.62],[.06,.78]],[[.4,.68],[.2,.97]]].forEach(([p,q],i)=>{SP['a'+i]=p;SP['b'+i]=q;SP['c'+i]=[1-p[0],p[1]];SP['d'+i]=[1-q[0],q[1]];SB.push(['l'+i,'a'+i,'b'+i,0],['r'+i,'c'+i,'d'+i,0])});
add('spider',{acts:['🕷 爬行','👋 打招呼','🦘 撲跳','💃 踢踏舞'],j:SP,bones:SB,order:[1,2,3,4,5,6,7,8,0],
 pose(a,t,ph,r,s,o,h){const each=(f,k)=>{for(let i=0;i<4;i++){r[1+i*2]=S(f+i*Math.PI)*k;r[2+i*2]=S(f+i*Math.PI+Math.PI)*k}};
  if(a==='walk'){each(ph*1.8,.2);o.y=-A(S(ph*1.8))*h*.02}else if(a==='wave'){each(t*2,.04);r[2]=-.55+S(t*10)*.3}else if(a==='jump'){const u=A(S(t*4));o.y=-u*h*.16;for(let i=0;i<4;i++){r[1+i*2]=u*.3;r[2+i*2]=-u*.3}}else if(a==='dance'){each(t*12,.17);o.a=S(t*4)*.2;o.x=S(t*3)*h*.08}else{each(t*2,.05);o.sy=1+S(t*2.4)*.012}}});

/* ---------- 機械 ---------- */
const M=RIG.MECH,INK_='#14264a';
const blob=(x,px,py,r,c,a=1)=>{if(r<=0)return;x.globalAlpha=mx(0,a);x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,TAU_);x.fill();x.globalAlpha=1};
const line=(x,p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const dist=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
/* 圓形裡的部分轉動，圓外面不動 */
function spin(x,img,cx,cy,r,a,w,h){x.save();x.beginPath();x.rect(-w,-h,w*3,h*3);x.arc(cx,cy,r,0,TAU_);x.clip('evenodd');x.drawImage(img,0,0);x.restore();x.save();x.translate(cx,cy);x.rotate(a);x.translate(-cx,-cy);x.beginPath();x.arc(cx,cy,r,0,TAU_);x.clip();x.drawImage(img,0,0);x.restore()}
M.windmill={j:{hub:[.5,.5],tip:[.5,.03]},links:[['葉片','hub','tip']],float:0,acts:['🌬 微風','💨 大風','🎈 吹泡泡','🌀 倒著轉'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.hub,r=mx(20,dist(J.hub,J.tip)*1.06),sp=a==='idle'?.8:a==='walk'?5:a==='dance'?-6:2.4;
  x.fillStyle='#c9935a';x.strokeStyle=INK_;x.lineWidth=mx(2,w*.012);x.beginPath();x.moveTo(cx-w*.04,cy);x.lineTo(cx+w*.04,cy);x.lineTo(cx+w*.11,h);x.lineTo(cx-w*.11,h);x.closePath();x.fill();x.stroke();
  spin(x,img,cx,cy,r,t*sp,w,h);blob(x,cx,cy,w*.04,'#ffd43b');x.strokeStyle=INK_;x.stroke();
  if(a==='walk')for(let i=0;i<5;i++){const u=frac(t*1.5+i*.23),y=h*(.1+i*.18);x.globalAlpha=(1-u)*.8;line(x,[[-w*.2+u*w*1.3,y],[-w*.05+u*w*1.3,y]],mx(2,h*.012),'#fff');x.globalAlpha=1}
  if(a==='jump')for(let i=0;i<10;i++){const u=frac(t*.5+i*.1),px=cx+w*(.2+u*.55)+S(i*5+t*2)*w*.05,py=cy-u*h*.45+S(i*3)*h*.12;x.strokeStyle='#fff';x.lineWidth=2;x.globalAlpha=1-u*.7;x.beginPath();x.arc(px,py,w*(.02+.025*u),0,TAU_);x.stroke();x.globalAlpha=1}}};
M.ferris={j:{core:[.5,.5],rim:[.94,.5]},links:[['轉盤','core','rim']],float:0,acts:['🎡 轉動','💨 轉快一點','🎆 放煙火','💡 亮燈'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.core,r=mx(24,dist(J.core,J.rim)),ang=t*(a==='idle'?.25:a==='walk'?1.8:.6),by=h-mx(3,w*.02);
  line(x,[[cx-r*.62,by],[cx,cy],[cx+r*.62,by]],mx(5,w*.035),'#868e96');line(x,[[cx-r*.8,by],[cx+r*.8,by]],mx(5,w*.035),'#495057');
  spin(x,img,cx,cy,r*1.04,ang,w,h);
  for(let i=0;i<8;i++){const q=ang+i*TAU_/8,px=cx+C(q)*r,py=cy+S(q)*r,z=r*.13;line(x,[[px,py],[px,py+z*.8]],2,INK_);x.fillStyle=['#ff6b6b','#ffd43b','#63e6be','#74c0fc'][i%4];x.strokeStyle=INK_;x.lineWidth=mx(1.5,w*.008);x.beginPath();x.roundRect?x.roundRect(px-z,py+z*.6,z*2,z*1.5,z*.4):x.rect(px-z,py+z*.6,z*2,z*1.5);x.fill();x.stroke();blob(x,px,py+z*1.2,z*.42,'#fff')}
  blob(x,cx,cy,r*.08,'#ffd43b');
  if(a==='dance')for(let i=0;i<16;i++){const q=i*TAU_/16+ang,on=(Math.floor(t*6)+i)%3;blob(x,cx+C(q)*r*1.03,cy+S(q)*r*1.03,w*.04,['#ff6b6b','#ffd43b','#63e6be'][on],.35);blob(x,cx+C(q)*r*1.03,cy+S(q)*r*1.03,w*.018,'#fff')}
  if(a==='jump')for(let k=0;k<3;k++){const u=frac(t*.7+k/3),fx=w*[.02,.98,.5][k],fy=h*[.12,.2,-.08][k],col=['#ff6b6b','#ffd43b','#74c0fc'][k];for(let i=0;i<12;i++){const q=i*TAU_/12;blob(x,fx+C(q)*w*.2*u,fy+S(q)*w*.2*u+u*u*h*.05,w*.018*(1-u*.5),col,1-u)}}}};
M.sub={j:{prop:[.05,.6],peri:[.56,.06]},links:[['潛水艇','prop','peri']],float:1,acts:['🫧 潛航','💨 全速','🔦 探照燈','🌀 翻滾'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[px,py]=J.prop,dy=S(t*2)*h*.04,sp=a==='walk'?26:a==='idle'?6:12;
  x.save();x.translate(w/2,h/2+dy);x.rotate(a==='dance'?t*3.5:S(t*1.4)*.05);x.translate(-w/2,-h/2);
  if(a==='jump'){const fx=w*.9,fy=h*.6,q=S(t*2.4)*.35,g=x.createLinearGradient(fx,fy,fx+w*.4,fy);g.addColorStop(0,'rgba(255,245,150,.85)');g.addColorStop(1,'rgba(255,245,150,0)');x.fillStyle=g;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx+C(q-.28)*w*.45,fy+S(q-.28)*w*.45);x.lineTo(fx+C(q+.28)*w*.45,fy+S(q+.28)*w*.45);x.fill()}
  for(let k=0;k<2;k++){const L=C(t*sp+k*Math.PI/2)*h*.17;x.fillStyle=k?'#adb5bd':'#868e96';x.strokeStyle=INK_;x.lineWidth=2;x.beginPath();x.ellipse(px-w*.025,py,mx(3,w*.022),mx(3,A(L)),0,0,TAU_);x.fill();x.stroke()}
  x.drawImage(img,0,0);if(a!=='idle'){const[qx,qy]=J.peri;x.globalAlpha=.6;line(x,[[qx,qy],[qx+S(t*3)*w*.16,qy-h*.05]],3,'#ffe066');x.globalAlpha=1}x.restore();
  const n=a==='walk'?18:8;x.lineWidth=2;for(let i=0;i<n;i++){const u=frac(t*(a==='walk'?1.3:.6)+i/n);x.strokeStyle='rgba(255,255,255,'+(1-u)+')';x.beginPath();x.arc(px-w*.04-u*w*.22,py+dy+S(i*7.1)*h*.12-u*h*.25,w*(.012+.022*u),0,TAU_);x.stroke()}}};
M.balloon={j:{neck:[.5,.66],top:[.5,.03]},links:[['氣球','neck','top']],float:1,acts:['🎈 飄浮','🔥 加熱','⬆️ 升空','💃 搖擺'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[nx,ny]=J.neck,up=a==='jump'?A(S(t*1.6))*h*.22:0,sw=S(t*(a==='dance'?4:1.4))*(a==='dance'?.24:.06),dy=S(t*1.8)*h*.025-up,hot=a==='walk'||a==='jump';
  x.save();x.translate(nx+(a==='dance'?S(t*2)*w*.1:0),ny+dy);x.rotate(sw);x.translate(-nx,-ny);x.drawImage(img,0,0);
  const L=h*(hot?.13:.05)*(1+.2*S(t*31));[['#f76707',1],['#ffd43b',.55]].forEach(([c,k])=>{x.fillStyle=c;x.beginPath();x.moveTo(nx-w*.035*k,ny+h*.04);x.quadraticCurveTo(nx-w*.04*k,ny,nx,ny+h*.04-L*k);x.quadraticCurveTo(nx+w*.04*k,ny,nx+w*.035*k,ny+h*.04);x.fill()});
  if(hot){const g=x.createRadialGradient(nx,ny,2,nx,ny,w*.3);g.addColorStop(0,'rgba(255,190,60,.55)');g.addColorStop(1,'rgba(255,190,60,0)');x.fillStyle=g;x.beginPath();x.arc(nx,ny,w*.3,0,TAU_);x.fill()}x.restore();
  for(let i=0;i<4;i++){const u=frac(t*.3+i*.27),cx=w*1.2-u*w*1.4,cy=h*(.15+i*.24);x.globalAlpha=.7*S(u*Math.PI);blob(x,cx,cy,w*.04,'#fff',x.globalAlpha);blob(x,cx+w*.04,cy-h*.012,w*.05,'#fff',.6*S(u*Math.PI))}x.globalAlpha=1}};
M.boat={j:{deck:[.5,.66],mast:[.5,.05]},links:[['帆','deck','mast']],float:0,acts:['⛵ 航行','🌬 鼓起帆','🌊 大浪','💃 搖搖舞'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,deck=Math.min(h-2,mx(2,J.deck[1])),big=a==='jump',k=big?2.4:a==='idle'?.6:1,dy=S(t*(big?3.4:2))*h*.022*k,rot=a==='dance'?S(t*5)*.2:S(t*(big?2.6:1.5))*.045*k,puff=a==='wave'?.11:a==='walk'?.05:.02;
  x.save();x.translate(w/2,h+dy);x.rotate(rot);x.translate(-w/2,-h);const n=30;for(let i=0;i<n;i++){const y=i*deck/n,u=S((i+.5)/n*Math.PI),o=u*w*puff*(.7+.3*S(t*7-i*.2));x.drawImage(img,0,y,w,deck/n+1,o,y,w,deck/n+1)}x.drawImage(img,0,deck,w,h-deck,0,deck,w,h-deck);x.restore();
  const wave=(base,col,ph,amp)=>{x.fillStyle=col;x.beginPath();x.moveTo(-w*.2,h*1.24);for(let i=0;i<=28;i++){const px=-w*.2+i*w*.05;x.lineTo(px,base+S(i*.9+t*(big?6:3)+ph)*h*amp)}x.lineTo(w*1.2,h*1.24);x.fill()};wave(h*.91,'rgba(77,171,247,.75)',0,.022*k);wave(h*.97,'rgba(28,126,214,.85)',2.2,.018*k);
  if(a==='walk'||big)for(let i=0;i<10;i++){const u=frac(t*1.6+i*.19);blob(x,w*.06-u*w*.2+(i%2)*w*.9,h*.95-S(u*Math.PI)*h*.12*k*.6,w*.014,'#fff',1-u)}}};
M.digger={j:{base:[.46,.46],elbow:[.7,.14],bucket:[.92,.56]},links:[['大臂','base','elbow'],['小臂','elbow','bucket']],float:0,acts:['🚜 開動','⛏ 挖土','🦘 跳','💃 手臂舞'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,B=J.base,E=J.elbow,K=J.bucket,wid=mx(10,h*.11);
  const cap=(c,p,q,r0,r1)=>{const g=Math.atan2(q[1]-p[1],q[0]-p[0]),n=g+Math.PI/2;c.moveTo(p[0]+C(n)*r0,p[1]+S(n)*r0);c.arc(p[0],p[1],r0,n,n+Math.PI);c.lineTo(q[0]+C(n+Math.PI)*r1,q[1]+S(n+Math.PI)*r1);c.arc(q[0],q[1],r1,n+Math.PI,n+TAU_);c.closePath()};
  const u=a==='wave'?(1-C(t*2.6))/2:0,r1=a==='wave'?u*.5-.12:a==='dance'?S(t*5)*.3-.2:a==='walk'?S(t*9)*.04:S(t*1.5)*.02,r2=a==='wave'?S(t*2.6+1.6)*.75:a==='dance'?S(t*7)*.6:S(t*2)*.03;
  const dx=a==='walk'?S(t*1.8)*w*.08:0,dy=a==='jump'?-A(S(t*3.6))*h*.2:a==='walk'?-A(S(t*13))*h*.012:0;x.save();x.translate(dx,dy);
  x.save();x.beginPath();x.rect(-w,-h,w*3,h*3);cap(x,[B[0]+(E[0]-B[0])*.16,B[1]+(E[1]-B[1])*.16],E,wid,wid);x.clip('evenodd');x.beginPath();x.rect(-w,-h,w*3,h*3);cap(x,E,K,wid,wid*1.9);x.clip('evenodd');x.drawImage(img,0,0);x.restore();
  x.translate(...B);x.rotate(r1);x.translate(-B[0],-B[1]);x.save();x.beginPath();cap(x,B,E,wid,wid);x.clip();x.drawImage(img,0,0);x.restore();
  x.translate(...E);x.rotate(r2);x.translate(-E[0],-E[1]);x.save();x.beginPath();cap(x,E,K,wid,wid*1.9);x.clip();x.drawImage(img,0,0);x.restore();blob(x,E[0],E[1],wid*.34,'#495057');x.restore();
  if(a==='wave'){for(let i=0;i<12;i++){const q=frac(t*1.5+i*.17);blob(x,K[0]+S(i*5.3)*w*.11*q,K[1]+q*q*h*.45,w*.018*(1+i%3*.3),i%2?'#a0724a':'#7f4f24',(1-q)*u)}blob(x,w*.92,h*.97,w*.07,'#a0724a');blob(x,w*.99,h*.98,w*.045,'#7f4f24')}}};
/* 站在地上的機械：圖下面多留一段，放柱子、支架和海浪 */
const BELOW={windmill:.4,ferris:.22,boat:.08},make1=RIG.make;
RIG.make=function(img,type,J){const b=BELOW[type];if(!b)return make1(img,type,J);
 if(!J){J={};for(const n in M[type].j)J[n]=[M[type].j[n][0]*img.width,M[type].j[n][1]*img.height]}
 const c=document.createElement('canvas');c.width=img.width;c.height=Math.round(img.height*(1+b));c.getContext('2d').drawImage(img,0,0);return make1(c,type,J)};
/* ---------- 放置說明 ---------- */
const RED='#e03131',BLUE='#1c7ed6',GRN='#2b8a3e',ORG='#e8590c',PUR='#7048e8';
const def=(t,tip,list)=>{const j={};for(const[n,l,c,d]of list)j[n]=[l,c,d];RIG.GUIDE.T[t]={tip,j}};
def('snake','頭朝右。六個點從尾巴到鼻子排成一條線。',[['nose','鼻子',RED,'頭的最前面'],['k','脖子',RED,'頭後面一點'],['n','前身',ORG,'身體前半段'],['m','中段',ORG,'身體中間'],['b','後身',ORG,'身體後半段'],['end','尾巴尖',PUR,'尾巴的末端']]);
def('crab','藍色放兩隻大夾子，綠色放四隻腳。',[['mid','身體下',ORG,'身體中間偏下'],['top','身體上',RED,'身體最上面'],['a1','左臂根',BLUE,'左夾子連到身體的地方'],['c1','左夾子',BLUE,'左邊夾子的末端'],['a2','右臂根',BLUE,'右夾子連到身體的地方'],['c2','右夾子',BLUE,'右邊夾子的末端'],...[1,2,3,4].flatMap(i=>[['l'+i,'腿根'+i,GRN,'第 '+i+' 隻腳的開頭'],['f'+i,'腳'+i,GRN,'第 '+i+' 隻腳的末端']])]);
def('frog','側面、頭朝右。後腿分成大腿和小腿。',[['nose','嘴巴',RED,'臉的最前面'],['chest','胸口',ORG,'頭和身體之間'],['mid','身體',ORG,'身體後半段'],['h1','後腿根',GRN,'後腿連到身體的地方'],['k1','後膝蓋',GRN,'後腿彎起來的地方'],['f1','後腳',GRN,'後腳掌'],['h2','前腿根',BLUE,'前腿的最上面'],['f2','前腳',BLUE,'前腳掌']]);
def('turtle','頭朝右。頭、尾巴和腳可以縮進殼裡。',[['top','殼頂',ORG,'龜殼最上面'],['mid','殼中心',ORG,'龜殼中間'],['neck','脖子',RED,'頭伸出殼的地方'],['nose','鼻子',RED,'頭的最前面'],['rump','尾巴根',PUR,'尾巴伸出殼的地方'],['end','尾巴尖',PUR,'尾巴末端'],['l1','後腿根',GRN,'後腿的最上面'],['f1','後腳',GRN,'後腳掌'],['l2','前腿根',GRN,'前腿的最上面'],['f2','前腳',GRN,'前腳掌']]);
def('dino','頭朝右。兩隻大腳、一隻小手、一條長尾巴。',[['hip','屁股',ORG,'腿和身體連接的地方'],['chest','胸口',ORG,'身體和脖子連接的地方'],['nose','鼻子',RED,'頭的最前面'],['t1','尾中段',PUR,'尾巴中間'],['end','尾巴尖',PUR,'尾巴末端'],['l1','腿根1',GRN,'後面那隻腳的最上面'],['k1','膝蓋1',GRN,'後面那隻腳會彎的地方'],['f1','腳1',GRN,'後面那隻腳掌'],['l2','腿根2',GRN,'前面那隻腳的最上面'],['k2','膝蓋2',GRN,'前面那隻腳會彎的地方'],['f2','腳2',GRN,'前面那隻腳掌'],['a','手臂根',BLUE,'小手長出來的地方'],['b','手',BLUE,'小手的末端']]);
def('dragon','頭朝右。兩片翅膀往上長。',[['mid','身體',ORG,'身體中間'],['chest','胸口',ORG,'脖子開始的地方'],['nose','鼻子',RED,'頭的最前面'],['t1','尾中段',PUR,'尾巴中間'],['end','尾巴尖',PUR,'尾巴末端'],['w','翅根1',BLUE,'後面翅膀連到身體的地方'],['wt','翅尖1',BLUE,'後面翅膀最遠的角'],['v','翅根2',GRN,'前面翅膀連到身體的地方'],['vt','翅尖2',GRN,'前面翅膀最遠的角']]);
def('elephant','頭朝右。鼻子有三節，可以捲起來。',[['mid','身體',ORG,'身體中間'],['chest','胸口',ORG,'身體和頭連接的地方'],['brow','鼻根',RED,'鼻子開始的地方'],['u1','鼻1',RED,'鼻子三分之一的地方'],['u2','鼻2',RED,'鼻子三分之二的地方'],['u3','鼻尖',RED,'鼻子末端'],['e','耳根',BLUE,'耳朵上面連著頭的地方'],['et','耳尖',BLUE,'耳朵最下面'],...[1,2,3,4].flatMap(i=>[['l'+i,'腿根'+i,GRN,'第 '+i+' 條腿的最上面'],['f'+i,'腳'+i,GRN,'第 '+i+' 條腿的最下面']])]);
def('spider','從上面看。左右各四隻腳。',[['mid','身體下',ORG,'身體中間'],['top','頭頂',RED,'身體最上面'],...[0,1,2,3].flatMap(i=>[['a'+i,'左根'+(i+1),BLUE,'左邊第 '+(i+1)+' 隻腳的開頭'],['b'+i,'左腳'+(i+1),BLUE,'左邊第 '+(i+1)+' 隻腳的末端'],['c'+i,'右根'+(i+1),GRN,'右邊第 '+(i+1)+' 隻腳的開頭'],['d'+i,'右腳'+(i+1),GRN,'右邊第 '+(i+1)+' 隻腳的末端']])]);
def('windmill','畫葉片就好，柱子會幫你裝上。',[['hub','葉片中心',RED,'葉片轉動的中心'],['tip','葉片末端',BLUE,'最長那片葉子的尖端']]);
def('ferris','畫一個大圓輪，支架和車廂會幫你裝上。',[['core','中心',ORG,'大輪子正中間'],['rim','輪子邊邊',BLUE,'大輪子的邊邊']]);
def('sub','艇身朝右。左邊裝螺旋槳。',[['prop','螺旋槳',BLUE,'艇尾，最左邊'],['peri','潛望鏡',RED,'最上面的鏡頭']]);
def('balloon','上面是大氣球，下面掛籃子。',[['top','球頂',BLUE,'氣球最上面'],['neck','噴火口',ORG,'氣球下面的開口']]);
def('boat','甲板以上的帆會鼓起來。',[['mast','桅杆頂',RED,'帆的最上面'],['deck','甲板',ORG,'帆和船身交界的地方']]);
def('digger','手臂朝右。三個點決定大臂和小臂。',[['base','手臂根',ORG,'大臂連到車身的地方'],['elbow','手肘',BLUE,'大臂和小臂中間會彎的地方'],['bucket','挖斗',RED,'挖斗的位置']]);
})();

/* 第三批：8 種生物＋6 種機械 */
(()=>{
const S=Math.sin,C=Math.cos,A=Math.abs,TAU_=Math.PI*2,frac=v=>v-Math.floor(v),mx=Math.max,mn=Math.min;
const add=(k,def)=>{def.order=Object.fromEntries(def.order.map((b,i)=>[b,i]));RIG.SPEC[k]=RIG.BONES[k]=def};
add('penguin',{acts:['🐧 搖搖走','👋 拍翅膀','🛝 肚子滑','💃 跳舞'],
 j:{hip:[.5,.72],neck:[.5,.36],top:[.5,.03],a1:[.3,.44],b1:[.05,.68],a2:[.7,.44],b2:[.95,.68],l1:[.38,.82],f1:[.3,.98],l2:[.62,.82],f2:[.7,.98]},
 bones:[['body','hip','neck',-1],['head','neck','top',0],['w1','a1','b1',0],['w2','a2','b2',0],['t1','l1','f1',-1],['t2','l2','f2',-1]],order:[4,5,0,1,2,3],
 pose(a,t,ph,r,s,o,h){if(a==='walk'){const u=S(ph*.9);o.a=u*.14;r[4]=mx(0,u)*.35;r[5]=mn(0,u)*.35;r[2]=.2;r[3]=-.2;o.y=-A(u)*h*.025}else if(a==='wave'){const u=A(S(t*9));r[2]=u*1.2;r[3]=-u*1.2;r[1]=S(t*4)*.08}
  else if(a==='jump'){const u=mn(1,A(S(t*1.8))*1.6);o.a=u*1.35;o.y=u*h*.1;o.x=S(t*1.8)*h*.14;r[2]=u*.9;r[3]=-u*.9;r[1]=-u*.4}else if(a==='dance'){const u=S(t*7);o.a=u*.18;r[2]=mx(0,u)*1.6;r[3]=-mx(0,-u)*1.6;r[1]=-u*.2;o.y=-A(u)*h*.06}else{r[1]=S(t*1.2)*.07;r[2]=S(t*2)*.05;r[3]=-S(t*2)*.05;o.sy=1+S(t*2.4)*.01}}});
add('kangaroo',{acts:['🦘 蹦跳走','🥊 打拳','⬆️ 超級跳','💃 跳舞'],
 j:{hip:[.42,.62],chest:[.62,.4],nose:[.95,.18],t1:[.22,.76],end:[.03,.86],l1:[.46,.68],k1:[.62,.8],f1:[.5,.97],a:[.64,.46],b:[.86,.56]},
 bones:[['body','hip','chest',-1],['head','chest','nose',0],['tail','hip','t1',0],['tip','t1','end',2],['th','l1','k1',-1],['sh','k1','f1',4],['arm','a','b',0]],order:[3,2,4,5,0,1,6],
 pose(a,t,ph,r,s,o,h){r[2]=S(t*2)*.05;if(a==='walk'||a==='jump'){const big=a==='jump',u=A(S(big?t*3.2:ph*.55));o.y=-u*h*(big?.34:.15);o.a=-u*.08;r[4]=-u*.45;r[5]=u*.75;r[2]=u*.25;r[3]=u*.3;r[6]=-u*.4}
  else if(a==='wave'){r[6]=-.3+S(t*16)*.55;r[0]=S(t*8)*.08;r[1]=-S(t*8)*.07;o.x=S(t*8)*h*.03}else if(a==='dance'){const u=S(t*7);r[1]=u*.22;r[6]=-A(u)*1.1;r[2]=u*.35;r[3]=u*.4;o.y=-A(u)*h*.09;r[5]=mx(0,u)*.4}else{r[1]=S(t*1.5)*.05;r[6]=S(t*2)*.08;o.sy=1+S(t*2.2)*.012}}});
add('giraffe',{acts:['🦒 大步走','🌿 低頭吃葉子','🦘 跳','💃 甩脖子'],
 j:{rump:[.16,.62],chest:[.56,.58],n1:[.68,.4],n2:[.77,.2],nose:[.97,.15],end:[.03,.8],l1:[.2,.7],f1:[.19,.98],l2:[.3,.7],f2:[.31,.98],l3:[.46,.7],f3:[.45,.98],l4:[.56,.7],f4:[.57,.98]},
 bones:[['body','rump','chest',-1],['n1','chest','n1',0],['n2','n1','n2',1],['head','n2','nose',2],['tail','rump','end',0],['t1','l1','f1',-1],['t2','l2','f2',-1],['t3','l3','f3',-1],['t4','l4','f4',-1]],order:[6,8,4,0,5,7,1,2,3],
 pose(a,t,ph,r,s,o,h){r[4]=S(t*2.2)*.14;if(a==='walk'){[0,1,1,0].forEach((q,i)=>r[5+i]=S(ph*.6+q*Math.PI)*.24);r[1]=S(ph*1.2)*.05;r[3]=-S(ph*1.2)*.05;o.y=-A(S(ph*.6))*h*.02}
  else if(a==='wave'){const u=(1-C(t*2))/2;r[1]=u*.85;r[2]=u*.6;r[3]=u*.35+S(t*10)*.08*u}else if(a==='jump'){const u=A(S(t*3.4));o.y=-u*h*.12;r[5]=r[6]=u*.3;r[7]=r[8]=-u*.3;r[1]=-u*.15}else if(a==='dance'){const f=t*5;r[1]=S(f)*.35;r[2]=S(f-1)*.45;r[3]=S(f-2)*.5;r[4]=S(t*11)*.4;o.y=-A(S(f))*h*.04}else{r[1]=S(t*1.1)*.05;r[2]=S(t*1.1-.7)*.05;r[3]=S(t*1.1-1.4)*.06}}});
add('monkey',{acts:['🐒 走路','🌿 盪樹藤','🦘 翻跟斗','💃 跳舞'],
 j:{hip:[.5,.66],neck:[.5,.4],top:[.5,.06],sL:[.4,.45],eL:[.2,.5],hL:[.05,.72],sR:[.6,.45],eR:[.8,.5],hR:[.95,.72],l1:[.42,.7],f1:[.32,.97],l2:[.58,.7],f2:[.68,.97],t1:[.72,.66],end:[.84,.9]},
 bones:[['body','hip','neck',-1],['head','neck','top',0],['ua1','sL','eL',0],['la1','eL','hL',2],['ua2','sR','eR',0],['la2','eR','hR',4],['th1','l1','f1',-1],['th2','l2','f2',-1],['tail','hip','t1',0],['tip','t1','end',8]],order:[9,8,6,7,0,1,2,3,4,5],
 pose(a,t,ph,r,s,o,h){r[8]=S(t*2.4)*.25;r[9]=S(t*2.4-1)*.5;if(a==='walk'){r[6]=S(ph)*.35;r[7]=-S(ph)*.35;r[2]=-S(ph)*.35;r[4]=-S(ph)*.35;r[0]=S(ph)*.07;o.y=-A(S(ph))*h*.035}
  else if(a==='wave'){const u=S(t*3);r[4]=-1.5;r[5]=-.55;o.a=u*.4;o.x=u*h*.16;o.y=-h*.1+A(u)*h*-.05;r[6]=-u*.4;r[7]=-u*.4;r[2]=u*.4}else if(a==='jump'){const p=frac(t/1.4),u=S(p*Math.PI);o.y=-u*h*.34;o.a=p*TAU_;r[2]=u*.6;r[4]=-u*.6}else if(a==='dance'){const u=S(t*8);r[2]=1*u+.3;r[3]=u*.9;r[4]=1*u-.3;r[5]=u*.9;r[1]=-u*.2;r[6]=mx(0,u)*.4;r[7]=mn(0,u)*.4;o.y=-A(u)*h*.05}else{r[1]=S(t*1.3)*.08;r[2]=S(t*2)*.08;r[4]=-S(t*2)*.08;o.sy=1+S(t*2.4)*.012}}});
add('whale',{float:1,acts:['🐳 慢慢游','⛲ 噴水','🦘 躍出水面','💃 翻滾'],
 j:{mid:[.56,.58],nose:[.96,.6],m1:[.34,.6],m2:[.18,.5],end:[.04,.24],hole:[.66,.24]},
 bones:[['body','mid','nose',-1],['s1','mid','m1',0],['tail','m1','m2',1],['fin','m2','end',2],['top','mid','hole',0]],order:[3,2,1,0,4],
 pose(a,t,ph,r,s,o,h){const f=a==='walk'?ph*.8:t*2.6,k=a==='dance'?1.8:a==='walk'?1.2:.7;r[1]=S(f)*.1*k;r[2]=S(f-1)*.18*k;r[3]=S(f-2)*.3*k;o.y=S(t*1.4)*h*.035;
  if(a==='wave'){o.sy=1+mx(0,S(t*5))*.05}if(a==='jump'){const p=frac(t/2.2),u=S(p*Math.PI);o.y=-u*h*.3;o.a=(p-.5)*1.2*u}if(a==='dance')o.a=t*3}});
add('owl',{acts:['🦉 走路','🤔 歪頭','🪽 拍翅飛','💃 跳舞'],
 j:{hip:[.5,.76],neck:[.5,.46],top:[.5,.04],a1:[.28,.48],b1:[.06,.76],a2:[.72,.48],b2:[.94,.76],l1:[.4,.86],f1:[.37,.99],l2:[.6,.86],f2:[.63,.99]},
 bones:[['body','hip','neck',-1],['head','neck','top',0],['w1','a1','b1',0],['w2','a2','b2',0],['t1','l1','f1',-1],['t2','l2','f2',-1]],order:[4,5,0,2,3,1],
 pose(a,t,ph,r,s,o,h){if(a==='walk'){r[4]=S(ph)*.35;r[5]=-S(ph)*.35;o.a=S(ph)*.08;o.y=-A(S(ph))*h*.03}else if(a==='wave'){const u=S(t*2);r[1]=mx(-1,mn(1,u*2.4))*.5}else if(a==='jump'){const u=A(S(t*11));r[2]=u*1.5;r[3]=-u*1.5;o.y=-h*.16-S(t*3)*h*.08}
  else if(a==='dance'){const u=S(t*6);r[1]=u*.4;r[2]=mx(0,u)*1.4;r[3]=-mx(0,-u)*1.4;o.x=u*h*.07;o.y=-A(u)*h*.06}else{const q=frac(t/4);r[1]=q>.8?S((q-.8)*5*Math.PI)*.35:0;o.sy=1+S(t*2)*.012}}});
add('mermaid',{float:1,acts:['🧜 游泳','👋 打招呼','🫧 轉圈吐泡泡','💃 跳舞'],
 j:{hip:[.5,.52],neck:[.5,.26],top:[.5,.02],sL:[.4,.3],hL:[.12,.5],sR:[.6,.3],hR:[.88,.5],m1:[.5,.68],m2:[.54,.84],end:[.7,.96]},
 bones:[['body','hip','neck',-1],['head','neck','top',0],['a1','sL','hL',0],['a2','sR','hR',0],['s1','hip','m1',-1],['s2','m1','m2',4],['fin','m2','end',5]],order:[6,5,4,0,2,3,1],
 pose(a,t,ph,r,s,o,h){const f=a==='walk'?ph*.9:a==='dance'?t*7:t*2.4,k=a==='idle'?.6:1.3;r[4]=S(f)*.16*k;r[5]=S(f-1)*.28*k;r[6]=S(f-2)*.45*k;r[1]=S(t*1.3)*.07;r[2]=S(t*2)*.14;r[3]=-S(t*2)*.14;o.y=S(t*1.8)*h*.03;
  if(a==='wave'){r[3]=-1.7+S(t*8)*.35}if(a==='walk'){o.a=.18;r[2]=S(f)*.5+.4;r[3]=-S(f)*.5-.4}if(a==='jump'){o.a=t*3.4;r[2]=.9;r[3]=-.9}if(a==='dance'){const u=S(t*3.5);o.a=u*.2;r[2]=.9+u*.8;r[3]=-.9+u*.8}}});
const Q=v=>Math.round(v*3)/3;
add('robot',{acts:['🤖 機器走路','👋 嗶嗶招呼','🚀 噴射起飛','💃 機器舞'],
 j:{hip:[.5,.66],neck:[.5,.34],top:[.5,.03],sL:[.36,.4],eL:[.18,.5],hL:[.08,.66],sR:[.64,.4],eR:[.82,.5],hR:[.92,.66],l1:[.4,.68],k1:[.38,.83],f1:[.36,.98],l2:[.6,.68],k2:[.62,.83],f2:[.64,.98]},
 bones:[['body','hip','neck',-1],['head','neck','top',0],['ua1','sL','eL',0],['la1','eL','hL',2],['ua2','sR','eR',0],['la2','eR','hR',4],['th1','l1','k1',-1],['sh1','k1','f1',6],['th2','l2','k2',-1],['sh2','k2','f2',8]],order:[6,7,8,9,0,1,2,3,4,5],
 pose(a,t,ph,r,s,o,h){if(a==='walk'){const u=Q(S(ph*.8));r[6]=u*.3;r[8]=-u*.3;r[2]=-u*.35;r[4]=-u*.35;r[3]=-.3;r[5]=.3;o.y=-A(u)*h*.02}else if(a==='wave'){r[4]=-1.3;r[5]=Q(S(t*8))*.6-.5;r[1]=Q(S(t*3))*.18}else if(a==='jump'){const u=A(S(t*2));o.y=-u*h*.3+S(t*40)*h*.005;r[2]=.3;r[4]=-.3;r[6]=.12;r[8]=-.12}
  else if(a==='dance'){const i=Math.floor(t*3)%4,P=[[1.4,1.4,0,0,0],[0,0,-1.4,-1.4,0],[1.4,0,-1.4,0,.3],[0,1.4,0,-1.4,-.3]][i];r[2]=P[0];r[3]=P[1];r[4]=P[2];r[5]=P[3];r[1]=P[4];o.y=(frac(t*3)<.5?-1:0)*h*.025}else{r[1]=Q(S(t*.9))*.2;o.sy=1+Q(S(t*2))*.006}}});
/* ---------- 機械 ---------- */
const M=RIG.MECH,INK_='#14264a';
const blob=(x,px,py,r,c,a=1)=>{if(r<=0)return;x.globalAlpha=mx(0,a);x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,TAU_);x.fill();x.globalAlpha=1};
const line=(x,p,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const word=(x,t,px,py,s,c)=>{x.font='900 '+Math.round(s)+'px system-ui,sans-serif';x.textAlign='center';x.lineWidth=s*.22;x.strokeStyle='#fff';x.strokeText(t,px,py);x.fillStyle=c;x.fillText(t,px,py)};
M.plane={j:{nose:[.97,.55],tail:[.05,.5]},links:[['機身','tail','nose']],float:1,acts:['✈️ 飛行','💨 衝刺','🔁 翻圈圈','🌈 彩虹煙'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[nx,ny]=J.nose,[tx,ty]=J.tail;let dx=0,dy=S(t*2.6)*h*.05,rot=S(t*1.7)*.04;if(a==='jump'){const q=t*3.2;rot=-q;dy=(C(q)-1)*h*.12;dx=S(q)*w*.08}if(a==='walk'){dx=S(t*30)*w*.006;rot=-.06}
  x.save();x.translate(w/2+dx,h/2+dy);x.rotate(rot);x.translate(-w/2,-h/2);
  if(a==='dance')['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#74c0fc','#b197fc'].forEach((c,i)=>{const y=ty+(i-2.5)*h*.045;x.strokeStyle=c;x.lineWidth=h*.047;x.beginPath();for(let k=0;k<=10;k++){const u=k/10;x.lineTo(tx+w*.04-u*w*.27,y+S(u*7-t*8)*h*.04*u)}x.stroke()});
  else if(a!=='idle')for(let i=0;i<9;i++){const u=frac(t*1.6+i/9);blob(x,tx-u*w*.25,ty+S(i*5)*h*.03,h*(.03+.05*u),'#fff',(1-u)*.85)}
  x.drawImage(img,0,0);const L=C(t*(a==='idle'?18:34))*h*.3;x.fillStyle='rgba(73,80,87,.85)';x.beginPath();x.ellipse(nx+w*.012,ny,mx(2.5,w*.018),mx(3,A(L)),0,0,TAU_);x.fill();blob(x,nx+w*.012,ny,w*.022,'#ffd43b');x.restore()}};
M.train={j:{chimney:[.78,.06],w1:[.22,.86],w2:[.74,.86]},links:[['後輪','w1','w2'],['煙囪','w2','chimney']],float:0,acts:['🚂 開動','📯 鳴笛','🦘 跳','💃 搖搖舞'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.chimney,run=a!=='idle',r=mn(mx(8,h-mx(J.w1[1],J.w2[1])),w*.13),dy=a==='jump'?-A(S(t*4))*h*.22:run?-A(S(t*13))*h*.012:0,rot=a==='dance'?S(t*6)*.09:0;
  x.save();x.translate(w/2,h+dy);x.rotate(rot);x.translate(-w/2,-h);x.drawImage(img,0,0);
  const ang=t*(run?8:0);[J.w1,[(J.w1[0]+J.w2[0])/2,(J.w1[1]+J.w2[1])/2],J.w2].forEach(([px,py])=>{blob(x,px,py,r,INK_);blob(x,px,py,r*.66,'#e03131');for(let i=0;i<4;i++){const q=ang+i*Math.PI/4;line(x,[[px-C(q)*r*.6,py-S(q)*r*.6],[px+C(q)*r*.6,py+S(q)*r*.6]],mx(1.5,r*.1),'#fff')}blob(x,px,py,r*.18,'#ffd43b')});
  line(x,[[J.w1[0]+C(ang)*r*.45,J.w1[1]+S(ang)*r*.45],[J.w2[0]+C(ang)*r*.45,J.w2[1]+S(ang)*r*.45]],mx(3,r*.17),'#adb5bd');x.restore();
  const n=a==='walk'?9:a==='wave'?12:4;for(let i=0;i<n;i++){const u=frac(t*(run?1.1:.5)+i/n);blob(x,cx-u*w*.4*(run?1:.2),cy+dy-u*h*.3,w*(.03+.06*u),'#f1f3f5',(1-u)*.9)}
  if(a==='wave')word(x,'嗚嗚～',w*.35,h*.05,h*.16*(1+.1*S(t*12)),'#e8590c')}};
M.clock={j:{core:[.5,.5],rim:[.82,.5]},links:[['指針','core','rim']],float:0,acts:['🕒 滴答走','⏩ 快轉','⏰ 鬧鈴','⏪ 倒轉'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.core,r=mx(16,Math.hypot(J.rim[0]-cx,J.rim[1]-cy)),sp=a==='walk'?5:a==='dance'?-5:a==='jump'?1:.5,shake=a==='jump'?S(t*45)*.09:0;
  x.save();x.translate(cx,cy);x.rotate(shake);x.translate(-cx,-cy);x.drawImage(img,0,0);[[sp/12,.55,.11,INK_],[sp,.85,.07,INK_],[TAU_/60*(a==='dance'?-8:1),.92,.025,'#e03131']].forEach(([v,l,wd,c],i)=>{const q=(i===2?Math.floor(t*(a==='walk'?8:1))*v:t*v)-Math.PI/2;line(x,[[cx-C(q)*r*.12,cy-S(q)*r*.12],[cx+C(q)*r*l,cy+S(q)*r*l]],mx(2,r*wd),c)});blob(x,cx,cy,r*.09,'#ffd43b');x.restore();
  if(a==='jump'){word(x,'鈴鈴鈴！',w/2,-h*.08,h*.14,'#e8590c');for(const k of[-1,1])for(let i=0;i<3;i++){const u=frac(t*2+i/3);x.globalAlpha=1-u;x.strokeStyle='#ffd43b';x.lineWidth=3;x.beginPath();x.arc(w/2+k*w*.42,h*.14,w*(.06+.12*u),k<0?Math.PI*.8:-Math.PI*.55,k<0?Math.PI*1.55:Math.PI*.2);x.stroke();x.globalAlpha=1}}}};
M.volcano={j:{crater:[.5,.08],foot:[.5,.95]},links:[['火山','foot','crater']],float:0,acts:['💨 冒煙','🌋 爆發','🫨 大地震','✨ 彩色噴發'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[cx,cy]=J.crater,dx=a==='jump'?S(t*42)*w*.015:a==='walk'?S(t*50)*w*.006:0;
  for(let i=0;i<7;i++){const u=frac(t*(a==='idle'?.25:.5)+i/7);blob(x,cx+S(i*3+t)*w*.05+u*w*.18,cy-u*h*.4,w*(.04+.08*u),a==='walk'||a==='jump'?'#868e96':'#dee2e6',(1-u)*.8)}
  if(a==='walk'||a==='dance'){const cols=a==='dance'?['#ff6b6b','#ffd43b','#63e6be','#74c0fc','#da77f2']:['#f03e3e','#ff922b','#ffd43b'];for(let i=0;i<34;i++){const u=frac(t*.9+i*.173),vx=S(i*7.7)*w*.55,py=cy-(u*h*.9-u*u*h*.95)*(.6+frac(i*.37)*.55);blob(x,cx+vx*u,py,w*(.012+.018*frac(i*.61)),cols[i%cols.length],1-u*.4)}}
  x.save();x.translate(dx,0);x.drawImage(img,0,0);if(a==='walk')for(const k of[-.09,0,.08]){const L=h*(.18+.2*A(S(t*1.3+k*20)));line(x,[[cx+k*w,cy+h*.02],[cx+k*w*1.5,cy+L*.5],[cx+k*w*1.7,cy+L]],w*.035,'#f76707');line(x,[[cx+k*w,cy+h*.02],[cx+k*w*1.5,cy+L*.5]],w*.014,'#ffd43b')}x.restore()}};
M.fountain={j:{spout:[.5,.1],pool:[.5,.8]},links:[['水柱','pool','spout']],float:0,acts:['⛲ 噴水','🌊 噴超高','🌈 出現彩虹','💃 水舞'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,[sx,sy]=J.spout,H=h*(a==='walk'?.3:a==='jump'?.45:.2);
  if(a==='wave')['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#74c0fc','#b197fc'].forEach((c,i)=>{x.globalAlpha=.75;x.strokeStyle=c;x.lineWidth=w*.028;x.beginPath();x.arc(sx,sy+h*.25,w*(.52-i*.028),Math.PI*1.08,Math.PI*1.92);x.stroke();x.globalAlpha=1});
  x.drawImage(img,0,0);const lean=a==='dance'?S(t*3):0;for(let i=0;i<46;i++){const u=frac(t*(a==='idle'?.7:1.1)+i*.0917),side=(i%2?1:-1)*(.2+frac(i*.37)*.8),hh=H*(a==='dance'?.7+.5*A(S(t*5+i%2*1.6)):1);blob(x,sx+side*w*.34*u+lean*u*w*.15,sy-hh*4*u*(1-u)+u*u*h*.45,w*.014*(1.2-u*.4),i%3?'#74c0fc':'#d0ebff',1-u*.35)}}};
M.egg={j:{crack:[.5,.5],base:[.5,.95]},links:[['蛋','base','crack']],float:0,acts:['🥚 搖一搖','⚡ 裂開','🦘 跳','🐣 孵出來'],
 draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,cy=J.crack[1],dy=a==='jump'?-A(S(t*4))*h*.2:0,open=a==='dance'?mn(1,A(S(t*1.7))*1.7):0,rot=a==='walk'?S(t*9)*.16*(frac(t*.6)<.7?1:0):a==='wave'?S(t*30)*.04:S(t*1.6)*.02;
  const zig=(c,top)=>{c.moveTo(-w,top?-h:h*2);c.lineTo(-w,cy);for(let i=0;i<=10;i++)c.lineTo(i*w/10,cy+(i%2?-1:1)*h*.045);c.lineTo(w*2,cy);c.lineTo(w*2,top?-h:h*2);c.closePath()};
  x.save();x.translate(w/2,h+dy);x.rotate(rot);x.translate(-w/2,-h);
  if(!open){x.drawImage(img,0,0);if(a==='wave'){const u=mn(1,frac(t*.45)*2);x.beginPath();for(let i=0;i<=u*14;i++){const p=[w*(i/14),cy+(i%2?-1:1)*h*.045];i?x.lineTo(...p):x.moveTo(...p)}x.strokeStyle=INK_;x.lineWidth=mx(2,w*.016);x.globalCompositeOperation='source-atop';x.stroke();x.globalCompositeOperation='source-over'}}
  else{const py=cy+h*.03-open*h*.2;blob(x,w/2,py,w*.2,'#ffe066');for(const k of[-1,1]){blob(x,w/2+k*w*.07,py-h*.03,w*.028,INK_);blob(x,w/2+k*w*.19,py+h*.05+S(t*14)*h*.02,w*.07,'#ffd43b')}x.fillStyle='#f76707';x.beginPath();x.moveTo(w*.45,py+h*.02);x.lineTo(w*.55,py+h*.02);x.lineTo(w*.5,py+h*.075);x.fill();
   x.save();x.beginPath();zig(x,false);x.clip();x.drawImage(img,0,0);x.restore();x.save();x.translate(0,-open*h*.3);x.translate(w/2,cy);x.rotate(-open*.3);x.translate(-w/2,-cy);x.beginPath();zig(x,true);x.clip();x.drawImage(img,0,0);x.restore();
   if(open>.8)word(x,'啾！',w*.86,cy-h*.1,h*.14,'#e8590c')}x.restore()}};
/* ---------- 放置說明 ---------- */
const RED='#e03131',BLUE='#1c7ed6',GRN='#2b8a3e',ORG='#e8590c',PUR='#7048e8';
const def=(t,tip,list)=>{const j={};for(const[n,l,c,d]of list)j[n]=[l,c,d];RIG.GUIDE.T[t]={tip,j}};
const arm=(s,z)=>[['s'+s,z+'肩',BLUE,z+'邊手臂長出來的地方'],['e'+s,z+'手肘',BLUE,z+'手臂中間'],['h'+s,z+'手',BLUE,z+'邊的手']];
const legs=[['l1','腿根1',GRN,'左邊腳的最上面'],['f1','腳1',GRN,'左邊的腳掌'],['l2','腿根2',GRN,'右邊腳的最上面'],['f2','腳2',GRN,'右邊的腳掌']];
const wings=[['a1','左翅根',BLUE,'左翅膀連到身體的地方'],['b1','左翅尖',BLUE,'左翅膀末端'],['a2','右翅根',BLUE,'右翅膀連到身體的地方'],['b2','右翅尖',BLUE,'右翅膀末端']];
const up=[['top','頭頂',RED,'最上面'],['neck','脖子',RED,'頭和身體連接的地方'],['hip','屁股',ORG,'身體下面']];
def('penguin','正面。藍色放翅膀，綠色放腳。',[...up,...wings,...legs]);
def('owl','正面。歪頭時用脖子當中心。',[...up,...wings,...legs]);
def('kangaroo','側面、頭朝右。',[['hip','屁股',ORG,'腿和身體連接處'],['chest','胸口',ORG,'身體上端'],['nose','鼻子',RED,'頭的最前面'],['t1','尾中段',PUR,'尾巴中間'],['end','尾巴尖',PUR,'尾巴末端'],['l1','腿根',GRN,'大腿開頭'],['k1','膝蓋',GRN,'腿彎起來的地方'],['f1','腳',GRN,'腳掌'],['a','手臂根',BLUE,'小手長出來的地方'],['b','手',BLUE,'手的末端']]);
def('giraffe','頭朝右。脖子分兩節。',[['rump','屁股',ORG,'身體後端'],['chest','胸口',ORG,'脖子開始的地方'],['n1','脖子1',RED,'脖子下段末端'],['n2','脖子2',RED,'脖子和頭連接處'],['nose','鼻子',RED,'嘴巴最前面'],['end','尾巴',PUR,'尾巴末端'],...[1,2,3,4].flatMap(i=>[['l'+i,'腿根'+i,GRN,'第 '+i+' 條腿的最上面'],['f'+i,'腳'+i,GRN,'第 '+i+' 條腿的最下面']])]);
def('monkey','正面。手臂長長的，尾巴放旁邊。',[...up,...arm('L','左'),...arm('R','右'),...legs,['t1','尾中段',PUR,'尾巴中間'],['end','尾巴尖',PUR,'尾巴末端']]);
def('whale','頭朝右，尾鰭往左上翹。',[['nose','嘴巴',RED,'鯨魚最前面'],['mid','身體',ORG,'身體中間'],['hole','噴水孔',BLUE,'背上噴水的地方'],['m1','後身',ORG,'身體後半段'],['m2','尾巴根',PUR,'尾巴變細的地方'],['end','尾鰭',PUR,'尾鰭末端']]);
def('mermaid','正面。下半身是一條魚尾巴。',[...up,['sL','左肩',BLUE,'左手臂開頭'],['hL','左手',BLUE,'左手末端'],['sR','右肩',BLUE,'右手臂開頭'],['hR','右手',BLUE,'右手末端'],['m1','尾1',GRN,'魚尾上段'],['m2','尾2',GRN,'魚尾下段'],['end','尾鰭',PUR,'尾鰭末端']]);
def('robot','和小人一樣放，動起來一格一格的。',[...up,...arm('L','左'),...arm('R','右'),...[['1','左'],['2','右']].flatMap(([i,z])=>[['l'+i,z+'腿根',GRN,z+'腿最上面'],['k'+i,z+'膝蓋',GRN,z+'腿中間'],['f'+i,z+'腳',GRN,z+'腳掌']])]);
def('plane','機頭朝右。螺旋槳裝在機頭。',[['nose','機頭',RED,'最前面'],['tail','機尾',ORG,'最後面，煙從這裡出來']]);
def('train','車頭朝右。輪子和煙囪的點放好就會動。',[['w1','後輪',BLUE,'後面輪子的中心'],['w2','前輪',GRN,'前面輪子的中心'],['chimney','煙囪口',RED,'冒煙的地方']]);
def('clock','畫鐘面就好，指針會幫你裝。',[['core','中心',ORG,'鐘面正中間'],['rim','指針長度',BLUE,'拉遠指針就變長']]);
def('volcano','畫一座山，上面是火山口。',[['crater','火山口',RED,'噴出來的地方'],['foot','山腳',ORG,'山的底部']]);
def('fountain','畫水池和柱子，水會幫你噴。',[['spout','噴水口',BLUE,'水噴出來的地方'],['pool','水池',ORG,'下面的水池']]);
def('egg','虛線的位置決定蛋從哪裡裂開。',[['crack','裂縫',RED,'蛋裂開的高度'],['base','蛋底',ORG,'蛋的最下面']]);
})();

/* 第四批：12 種生物＋12 種機械 */
(()=>{
const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,T2=PI*2,frac=v=>v-Math.floor(v),mx=Math.max,mn=Math.min;
const RED='#e03131',BLUE='#1c7ed6',GRN='#2b8a3e',ORG='#e8590c',PUR='#7048e8',INK_='#14264a';
/* 一個點：[x,y,名稱,顏色,說明]；一根骨頭：[名稱,a,b,父,擺幅順序] */
const add=(k,acts,tip,pts,bones,order,pose,float)=>{const j={},g={};for(const[n,x,y,l,c,d]of pts){j[n]=[x,y];g[n]=[l,c,d]}
 RIG.SPEC[k]=RIG.BONES[k]={acts,j,bones,order:Object.fromEntries(order.map((b,i)=>[b,i])),pose,...(float?{float:1}:{})};RIG.GUIDE.T[k]={tip,j:g}};
const legP=(i,x1,x2)=>[['l'+i,x1,.66,'腿根'+i,GRN,'第 '+i+' 條腿的最上面'],['f'+i,x2,.98,'腳'+i,GRN,'第 '+i+' 條腿的最下面']];
add('horse',['🐎 小跑步','🌾 低頭吃草','🦘 跨欄','💃 抬腳踏步'],'頭朝右。脖子、鬃毛、尾巴分開畫更好看。',
 [['rump',.2,.55,'屁股',ORG,'身體後端'],['chest',.62,.54,'胸口',ORG,'脖子開始的地方'],['head',.76,.24,'頭頂',RED,'脖子和頭連接處'],['nose',.96,.4,'鼻子',RED,'嘴巴最前面'],['t1',.1,.62,'尾中段',PUR,'尾巴中間'],['end',.04,.82,'尾巴尖',PUR,'尾巴末端'],...legP(1,.24,.18),...legP(2,.34,.34),...legP(3,.54,.54),...legP(4,.64,.68)],
 [['body','rump','chest',-1],['neck','chest','head',0],['face','head','nose',1],['tail','rump','t1',0],['tip','t1','end',3],['a','l1','f1',-1],['b','l2','f2',-1],['c','l3','f3',-1],['d','l4','f4',-1]],[5,7,3,4,0,6,8,1,2],
 (a,t,ph,r,s,o,h)=>{r[3]=S(t*3)*.18;r[4]=S(t*3-1)*.3;if(a==='walk'){r[5]=S(ph)*.42;r[8]=S(ph)*.42;r[6]=-S(ph)*.42;r[7]=-S(ph)*.42;o.y=-A(S(ph))*h*.04;r[1]=S(ph*2)*.05}
  else if(a==='wave'){const u=(1-C(t*2))/2;r[1]=u*1.05;r[2]=u*.2+S(t*11)*.08*u}else if(a==='jump'){const p=frac(t/1.6),u=S(p*PI);o.y=-u*h*.3;o.a=(p-.5)*.6*u*2;r[7]=r[8]=-u*.9;r[5]=r[6]=u*.8}
  else if(a==='dance'){const u=S(t*6);r[7]=mn(0,u)*1.1;r[8]=-mx(0,u)*1.1;r[1]=u*.18;r[2]=-u*.12;r[3]=S(t*9)*.4;o.y=-A(u)*h*.03}else{r[1]=S(t*1.2)*.05;o.sy=1+S(t*2.2)*.01}});
add('cat',['🐈 走路','🐾 招招手','🦘 撲過去','💃 跳舞'],'側面、頭朝右，尾巴往上翹。',
 [['rump',.3,.62,'屁股',ORG,'身體後端'],['chest',.62,.6,'胸口',ORG,'脖子開始的地方'],['head',.8,.3,'頭',RED,'頭的上面'],['t1',.12,.44,'尾中段',PUR,'尾巴中間'],['end',.16,.1,'尾巴尖',PUR,'尾巴末端'],...legP(1,.32,.28),...legP(2,.42,.42),...legP(3,.6,.6),...legP(4,.7,.73)],
 [['body','rump','chest',-1],['head','chest','head',0],['tail','rump','t1',0],['tip','t1','end',2],['a','l1','f1',-1],['b','l2','f2',-1],['c','l3','f3',-1],['d','l4','f4',-1]],[4,6,2,3,0,5,7,1],
 (a,t,ph,r,s,o,h)=>{r[2]=S(t*2)*.22;r[3]=S(t*2-1.2)*.45;if(a==='walk'){r[4]=S(ph)*.38;r[7]=S(ph)*.38;r[5]=-S(ph)*.38;r[6]=-S(ph)*.38;o.y=-A(S(ph))*h*.025}
  else if(a==='wave'){r[7]=-1.5+S(t*8)*.4;r[1]=-.12+S(t*4)*.08}else if(a==='jump'){const u=A(S(t*2.6));o.y=-u*h*.3;o.x=S(t*2.6)*h*.12;o.a=-S(t*5.2)*.18;r[6]=r[7]=-u*.9;r[4]=r[5]=u*.8}
  else if(a==='dance'){const u=S(t*6);r[1]=u*.28;r[2]=u*.45;r[3]=u*.6;o.a=u*.1;o.y=-A(u)*h*.07}else{r[1]=S(t*1.1)*.09;o.sy=1+S(t*2.4)*.012}});
add('bat',['🦇 飛飛','👋 打招呼','🙃 倒掛','💃 跳舞'],'正面。兩片大翅膀往左右張開。',
 [['neck',.5,.4,'脖子',RED,'頭和身體連接處'],['top',.5,.14,'頭頂',RED,'最上面'],['hip',.5,.74,'屁股',ORG,'身體下面'],['a1',.4,.46,'左翅根',BLUE,'左翅膀連到身體'],['m1',.2,.3,'左翅中',BLUE,'左翅膀彎起處'],['b1',.02,.5,'左翅尖',BLUE,'左翅膀末端'],['a2',.6,.46,'右翅根',BLUE,'右翅膀連到身體'],['m2',.8,.3,'右翅中',BLUE,'右翅膀彎起處'],['b2',.98,.5,'右翅尖',BLUE,'右翅膀末端']],
 [['body','hip','neck',-1],['head','neck','top',0],['w1','a1','m1',0],['w1b','m1','b1',2],['w2','a2','m2',0],['w2b','m2','b2',4]],[2,3,4,5,0,1],
 (a,t,ph,r,s,o,h)=>{const f=S(a==='walk'?ph*1.4:t*7);r[2]=f*.55;r[3]=f*.5;r[4]=-f*.55;r[5]=-f*.5;o.y=-f*h*.04-h*.04;if(a==='wave'){r[4]=-.9+S(t*10)*.35;r[5]=-.3}if(a==='jump'){o.a=PI;r[2]=.7;r[4]=-.7;r[3]=.9;r[5]=-.9;o.y=-h*.42+S(t*2)*h*.03}if(a==='dance'){o.a=S(t*4)*.35;o.x=S(t*4)*h*.1}},1);
add('snail',['🐌 慢慢爬','👀 伸眼睛','🐚 縮一下','💃 搖觸角'],'頭朝右。殼畫在背上，兩根眼睛往上。',
 [['tail',.04,.88,'尾巴',PUR,'身體最後面'],['mid',.4,.84,'身體',ORG,'殼下面'],['front',.72,.8,'前身',ORG,'脖子開始'],['head',.86,.56,'頭',RED,'頭上面'],['shell',.38,.34,'殼頂',BLUE,'殼的最上面'],['e1',.8,.18,'眼睛1',RED,'第一根眼睛末端'],['e2',.98,.2,'眼睛2',RED,'第二根眼睛末端']],
 [['body','mid','front',-1],['neck','front','head',0],['tail','mid','tail',0],['shell','mid','shell',0],['e1','head','e1',1],['e2','head','e2',1]],[2,0,3,1,4,5],
 (a,t,ph,r,s,o,h)=>{r[4]=S(t*2)*.14;r[5]=S(t*2+1.4)*.14;if(a==='walk'){const u=S(ph*.5);o.x=u*h*.04;r[1]=u*.12;r[2]=-u*.06;r[3]=-u*.08}else if(a==='wave'){const u=(1-C(t*3))/2;r[4]=-u*.5;r[5]=u*.5;r[1]=-u*.3}
  else if(a==='jump'){const u=mn(1,A(S(t*2))*1.5);r[1]=u*.9;r[4]=u*1.4;r[5]=u*1.1;r[3]=-u*.1;o.sy=1-u*.1}else if(a==='dance'){const u=S(t*7);r[4]=u*.6;r[5]=-u*.6;r[3]=u*.14;r[1]=S(t*3.5)*.15}});
add('scorpion',['🦂 爬行','✂️ 夾夾','⚡ 尾巴戳','💃 跳舞'],'側面、頭朝右，尾巴彎到背上。',
 [['back',.3,.66,'身體後',ORG,'身體後端'],['front',.66,.66,'身體前',ORG,'身體前端'],['t1',.1,.44,'尾1',PUR,'尾巴第一節'],['t2',.22,.16,'尾2',PUR,'尾巴第二節'],['end',.48,.18,'尾針',RED,'尾巴尖'],['c1',.82,.48,'鉗臂',BLUE,'鉗子手臂中間'],['claw',.98,.6,'鉗子',BLUE,'鉗子末端'],...[1,2,3].flatMap(i=>[['l'+i,.2+i*.14,.72,'腿根'+i,GRN,'第 '+i+' 條腿開頭'],['f'+i,.12+i*.18,.98,'腳'+i,GRN,'第 '+i+' 條腿末端']])],
 [['body','back','front',-1],['s1','back','t1',0],['s2','t1','t2',1],['sting','t2','end',2],['arm','front','c1',0],['claw','c1','claw',4],['a','l1','f1',-1],['b','l2','f2',-1],['c','l3','f3',-1]],[6,7,8,1,2,3,0,4,5],
 (a,t,ph,r,s,o,h)=>{r[1]=S(t*2)*.07;r[2]=S(t*2-.8)*.09;r[3]=S(t*2-1.6)*.14;if(a==='walk'){[6,7,8].forEach((i,n)=>r[i]=S(ph*1.3+n*2.1)*.34);o.y=-A(S(ph*1.3))*h*.015}else if(a==='wave'){const u=A(S(t*9));r[4]=-.25+S(t*3)*.12;r[5]=-u*.7}
  else if(a==='jump'){const u=mx(0,S(t*5));r[1]=u*.35;r[2]=u*.5;r[3]=u*.8}else if(a==='dance'){const u=S(t*6);r[1]=u*.3;r[2]=u*.35;r[4]=u*.4;r[5]=-u*.5;o.a=u*.08;o.y=-A(u)*h*.05}});
add('chicken',['🐔 走路','🌽 啄米','🪽 撲翅膀','💃 扭屁股'],'側面、頭朝右。',
 [['mid',.44,.56,'身體',ORG,'身體中間'],['neck',.66,.46,'脖子',RED,'脖子根部'],['beak',.96,.22,'嘴尖',RED,'嘴巴最前面'],['rump',.24,.52,'屁股',ORG,'身體後端'],['end',.04,.22,'尾羽',PUR,'尾巴末端'],['w1',.52,.54,'翅根',BLUE,'翅膀開頭'],['w2',.26,.64,'翅尖',BLUE,'翅膀末端'],['l1',.4,.72,'腿根1',GRN,'第一隻腳最上面'],['f1',.36,.98,'腳1',GRN,'第一隻腳掌'],['l2',.54,.72,'腿根2',GRN,'第二隻腳最上面'],['f2',.58,.98,'腳2',GRN,'第二隻腳掌']],
 [['body','mid','neck',-1],['head','neck','beak',0],['tail','rump','end',0],['wing','w1','w2',0],['a','l1','f1',-1],['b','l2','f2',-1]],[4,2,0,5,3,1],
 (a,t,ph,r,s,o,h)=>{r[2]=S(t*3)*.09;if(a==='walk'){r[4]=S(ph)*.45;r[5]=-S(ph)*.45;r[1]=S(ph*2)*.14;o.y=-A(S(ph))*h*.04}else if(a==='wave'){const u=mx(0,S(t*6));r[1]=u*1.1}
  else if(a==='jump'){const u=A(S(t*3));r[3]=A(S(t*16))*1.1;o.y=-u*h*.26;r[4]=u*.5;r[5]=u*.3}else if(a==='dance'){const u=S(t*7);r[2]=u*.45;r[1]=-u*.2;r[3]=mx(0,u)*.6;o.a=u*.1;o.y=-A(u)*h*.05}else{r[1]=frac(t/3)>.85?S(t*30)*.12:0}});
add('seahorse',['🌊 漂漂游','👋 點點頭','🌀 捲尾巴','💃 跳舞'],'站直、頭朝右，尾巴往下捲。',
 [['mid',.46,.46,'肚子',ORG,'身體中間'],['neck',.5,.24,'脖子',RED,'頭和身體連接處'],['nose',.94,.22,'嘴尖',RED,'長嘴巴末端'],['top',.42,.02,'頭冠',RED,'最上面'],['m1',.4,.66,'尾1',PUR,'尾巴上段'],['m2',.54,.86,'尾2',PUR,'尾巴中段'],['end',.72,.8,'尾尖',PUR,'捲起來的末端'],['f1',.3,.44,'鰭根',BLUE,'背鰭開頭'],['f2',.1,.5,'鰭尖',BLUE,'背鰭末端']],
 [['body','mid','neck',-1],['head','neck','nose',0],['crest','neck','top',0],['t1','mid','m1',-1],['t2','m1','m2',3],['t3','m2','end',4],['fin','f1','f2',0]],[6,5,4,3,0,2,1],
 (a,t,ph,r,s,o,h)=>{r[3]=S(t*2)*.08;r[4]=S(t*2-1)*.14;r[5]=S(t*2-2)*.24;r[6]=S(t*16)*.25;r[1]=S(t*1.3)*.06;o.y=S(t*1.7)*h*.04;if(a==='walk'){o.a=.2;o.x=S(t*2)*h*.06;r[6]=S(ph*3)*.4}if(a==='wave'){r[1]=mx(0,S(t*6))*.5}if(a==='jump'){const u=(1-C(t*3))/2;r[3]=u*.4;r[4]=u*.9;r[5]=u*1.5}if(a==='dance'){const u=S(t*5);o.a=u*.3;r[3]=-u*.3;r[4]=-u*.4;r[1]=u*.2}},1);
add('lobster',['🦞 爬行','✂️ 舉大鉗','💨 彈尾巴','💃 跳舞'],'從上面看：兩支大鉗朝上，尾巴在下面。',
 [['mid',.5,.54,'身體',ORG,'身體中間'],['head',.5,.3,'頭',RED,'頭的位置'],['m1',.5,.76,'尾1',PUR,'尾巴中段'],['end',.5,.97,'尾扇',PUR,'尾巴末端'],['a1',.38,.4,'左臂根',BLUE,'左鉗開頭'],['e1',.18,.3,'左臂中',BLUE,'左手臂中間'],['c1',.18,.04,'左鉗',BLUE,'左鉗末端'],['a2',.62,.4,'右臂根',BLUE,'右鉗開頭'],['e2',.82,.3,'右臂中',BLUE,'右手臂中間'],['c2',.82,.04,'右鉗',BLUE,'右鉗末端'],['l1',.38,.6,'左腳根',GRN,'左邊小腳開頭'],['f1',.08,.74,'左腳',GRN,'左邊小腳末端'],['l2',.62,.6,'右腳根',GRN,'右邊小腳開頭'],['f2',.92,.74,'右腳',GRN,'右邊小腳末端']],
 [['body','mid','head',-1],['t1','mid','m1',-1],['fan','m1','end',1],['ua1','a1','e1',0],['cl1','e1','c1',3],['ua2','a2','e2',0],['cl2','e2','c2',5],['l1','l1','f1',-1],['l2','l2','f2',-1]],[7,8,2,1,0,3,4,5,6],
 (a,t,ph,r,s,o,h)=>{r[4]=S(t*2)*.1;r[6]=-S(t*2)*.1;if(a==='walk'){r[7]=S(ph)*.3;r[8]=S(ph)*.3;r[3]=S(ph)*.08;r[5]=S(ph)*.08;o.x=S(ph*.5)*h*.05}else if(a==='wave'){const u=A(S(t*4));r[3]=u*.45;r[5]=-u*.45;r[4]=S(t*10)*.3;r[6]=-S(t*10)*.3}
  else if(a==='jump'){const u=A(S(t*5));r[1]=u*.25;r[2]=u*.8;o.y=-u*h*.2}else if(a==='dance'){const u=S(t*6);r[3]=u*.5;r[5]=u*.5;r[1]=-u*.2;r[2]=-u*.35;o.a=u*.1;o.y=-A(u)*h*.05}});
add('dragonfly',['✨ 飛行','💨 咻地衝','🔄 原地轉','💃 8 字舞'],'側面或正面都行，四片翅膀分開畫。',
 [['mid',.5,.5,'身體',ORG,'翅膀中間'],['head',.5,.14,'頭',RED,'最上面'],['m1',.5,.72,'尾1',PUR,'長尾巴中段'],['end',.5,.98,'尾尖',PUR,'尾巴末端'],['a1',.45,.36,'左上根',BLUE,'左上翅開頭'],['b1',.02,.22,'左上尖',BLUE,'左上翅末端'],['a2',.55,.36,'右上根',BLUE,'右上翅開頭'],['b2',.98,.22,'右上尖',BLUE,'右上翅末端'],['a3',.45,.5,'左下根',GRN,'左下翅開頭'],['b3',.06,.62,'左下尖',GRN,'左下翅末端'],['a4',.55,.5,'右下根',GRN,'右下翅開頭'],['b4',.94,.62,'右下尖',GRN,'右下翅末端']],
 [['body','mid','head',-1],['t1','mid','m1',0],['t2','m1','end',1],['w1','a1','b1',0],['w2','a2','b2',0],['w3','a3','b3',0],['w4','a4','b4',0]],[2,1,0,3,4,5,6],
 (a,t,ph,r,s,o,h)=>{const f=S(t*22)*.22;r[3]=f;r[4]=-f;r[5]=-f;r[6]=f;r[1]=S(t*2)*.05;r[2]=S(t*2-1)*.08;o.y=S(t*2.4)*h*.05;if(a==='walk'){o.x=S(ph*.3)*h*.05;o.a=S(ph*.3)*.1}if(a==='wave'){const p=frac(t/1.2);o.x=(p<.5?p*2:2-p*2)*h*.24-h*.12;r[2]=.15}if(a==='jump')o.a=t*4;if(a==='dance'){o.x=S(t*2.5)*h*.2;o.y=S(t*5)*h*.1;o.a=C(t*2.5)*.3}},1);
add('centipede',['🐛 扭扭走','👋 抬頭看','🌊 波浪舞','💃 快步舞'],'頭朝右，長長的身體，下面很多腳。',
 [...[0,1,2,3,4].map(i=>['s'+i,.08+i*.2,.55,i===4?'頭':'身體'+(i+1),i===4?RED:ORG,i===4?'頭的位置':'由尾巴往頭數']),...[0,1,2,3].flatMap(i=>[['l'+i,.16+i*.2,.62,'腿根'+(i+1),GRN,'腿的開頭'],['f'+i,.14+i*.2,.96,'腳'+(i+1),GRN,'腿的末端']])],
 [...[0,1,2,3].map(i=>['b'+i,'s'+i,'s'+(i+1),i-1]),...[0,1,2,3].map(i=>['g'+i,'l'+i,'f'+i,i])],[4,5,6,7,0,1,2,3],
 (a,t,ph,r,s,o,h)=>{const f=a==='walk'?ph:a==='dance'?t*9:t*2,k=a==='idle'?.03:a==='jump'?.3:.13;for(let i=0;i<4;i++){r[i]=S(f-i*1.5)*k;r[4+i]=a==='idle'?0:S(f*1.5-i*1.8)*.45}if(a==='wave'){const u=(1-C(t*2.5))/2;r[0]=r[1]=0;r[2]=-u*.45;r[3]=-u*.6}if(a==='dance')o.y=-A(S(t*4.5))*h*.08});
add('seal',['🦭 扭著走','👏 拍拍手','⚽ 頂球姿勢','💃 搖擺'],'頭朝右，趴著抬頭。',
 [['mid',.46,.72,'肚子',ORG,'身體中間'],['chest',.66,.6,'胸口',ORG,'抬起來的地方'],['head',.78,.26,'頭',RED,'頭頂'],['nose',.98,.34,'鼻子',RED,'最前面'],['m1',.22,.8,'後身',ORG,'身體後段'],['end',.02,.66,'尾鰭',PUR,'尾巴末端'],['a',.62,.72,'鰭根',BLUE,'前鰭開頭'],['b',.76,.98,'鰭尖',BLUE,'前鰭末端']],
 [['body','mid','chest',-1],['neck','chest','head',0],['face','head','nose',1],['back','mid','m1',-1],['fin','m1','end',3],['flip','a','b',0]],[4,3,0,5,1,2],
 (a,t,ph,r,s,o,h)=>{r[4]=S(t*2.2)*.2;r[1]=S(t*1.3)*.05;if(a==='walk'){const u=S(ph*.8);r[0]=u*.14;r[3]=-u*.12;r[4]=-u*.35;r[5]=u*.35;o.y=-A(u)*h*.04;o.x=u*h*.04}else if(a==='wave'){r[5]=-A(S(t*10))*1.1;r[1]=S(t*5)*.08}
  else if(a==='jump'){const u=(1-C(t*3))/2;r[1]=-u*.45;r[2]=-u*.6;r[4]=u*.5;o.y=-u*h*.05}else if(a==='dance'){const u=S(t*5);r[1]=u*.3;r[2]=u*.25;r[4]=u*.5;r[5]=-mx(0,u)*.7;o.a=u*.07}});
add('treeman',['🌳 走路','👋 揮樹枝','💨 被風吹','💃 跳舞'],'一棵會走路的樹：樹冠、兩根樹枝、兩條樹根腿。',
 [['hip',.5,.72,'樹幹底',ORG,'腿和樹幹連接處'],['neck',.5,.42,'樹幹頂',ORG,'樹冠開始'],['top',.5,.03,'樹冠頂',RED,'最上面'],['a1',.42,.54,'左枝根',BLUE,'左樹枝開頭'],['b1',.08,.42,'左枝尖',BLUE,'左樹枝末端'],['a2',.58,.54,'右枝根',BLUE,'右樹枝開頭'],['b2',.92,.42,'右枝尖',BLUE,'右樹枝末端'],['l1',.42,.76,'左根',GRN,'左腳最上面'],['f1',.3,.98,'左腳',GRN,'左腳末端'],['l2',.58,.76,'右根',GRN,'右腳最上面'],['f2',.7,.98,'右腳',GRN,'右腳末端']],
 [['body','hip','neck',-1],['crown','neck','top',0],['a','a1','b1',0],['b','a2','b2',0],['c','l1','f1',-1],['d','l2','f2',-1]],[4,5,0,2,3,1],
 (a,t,ph,r,s,o,h)=>{r[1]=S(t*1.1)*.05;if(a==='walk'){const u=S(ph*.6);r[4]=u*.3;r[5]=u*.3;o.a=u*.09;r[2]=-u*.2;r[3]=-u*.2;o.y=-A(u)*h*.025}else if(a==='wave'){r[3]=-.8+S(t*7)*.45}else if(a==='jump'){const u=.6+S(t*3)*.4;r[0]=u*.14;r[1]=u*.3+S(t*13)*.04;r[2]=u*.5;r[3]=u*.5}else if(a==='dance'){const u=S(t*6);r[2]=u*.8;r[3]=u*.8;r[1]=-u*.22;r[4]=mx(0,u)*.4;r[5]=mn(0,u)*.4;o.y=-A(u)*h*.06}});
/* ---------- 機械 ---------- */
const blob=(x,px,py,r,c,a=1)=>{if(r<=0)return;x.globalAlpha=mx(0,a);x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,T2);x.fill();x.globalAlpha=1};
const line=(x,p,w,c)=>{x.lineCap=x.lineJoin='round';x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const rope=(x,p,w,c)=>{line(x,p,w+4,INK_);line(x,p,w,c)};
const word=(x,t,px,py,s,c)=>{x.font='900 '+Math.round(s)+'px system-ui,sans-serif';x.textAlign='center';x.lineWidth=s*.22;x.strokeStyle='#fff';x.strokeText(t,px,py);x.fillStyle=c;x.fillText(t,px,py)};
const spin=(x,px,py,a,f)=>{x.save();x.translate(px,py);x.rotate(a);x.translate(-px,-py);f();x.restore()};
const mech=(k,acts,tip,pts,links,draw,float)=>{const j={},g={};for(const[n,x,y,l,c,d]of pts){j[n]=[x,y];g[n]=[l,c,d]}RIG.MECH[k]={j,links,acts,float:float?1:0,draw};RIG.GUIDE.T[k]={tip,j:g}};
const wheel=(x,px,py,r,a)=>{x.lineWidth=mx(4,r*.22);x.strokeStyle=INK_;x.beginPath();x.arc(px,py,r,0,T2);x.stroke();for(let i=0;i<8;i++){const q=a+i*PI/4;line(x,[[px,py],[px+C(q)*r*.88,py+S(q)*r*.88]],mx(1.5,r*.06),'#868e96')}blob(x,px,py,r*.16,'#ffd43b')};
const LOW={kite:.5,bike:.07,firetruck:.05,seesaw:.05,swing:.07,spintop:.04},mk0=RIG.make;
RIG.make=(img,type,J)=>{const R=mk0(img,type,J);if(LOW[type])R.out.height+=Math.round(R.ih*LOW[type]);return R};
mech('bike',['🚲 騎車','🔔 按鈴','🛞 翹孤輪','💨 衝刺'],'只要畫車身，輪子放好點會幫你裝。',
 [['w1',.2,.74,'後輪中心',BLUE,'後面輪子的中心'],['w2',.8,.74,'前輪中心',GRN,'前面輪子的中心'],['bar',.7,.14,'把手',RED,'鈴鐺的位置']],[['車身','w1','w2'],['把手','w2','bar']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[ax,ay]=J.w1,[bx,by]=J.w2,r=mx(10,mn(h-mx(ay,by),w*.2)),go=a==='idle'?0:a==='jump'?5:a==='dance'?18:8,lift=a==='jump'?A(S(t*2.2))*.55:0;
  if(a==='dance')for(let i=0;i<6;i++){const u=frac(t*3+i/6);x.globalAlpha=1-u;line(x,[[ax-r-u*w*.2,ay-h*.5+i*h*.1],[ax-r-u*w*.2-w*.1,ay-h*.5+i*h*.1]],3,'#74c0fc');x.globalAlpha=1}
  spin(x,ax,ay,-lift,()=>{x.drawImage(img,0,0);wheel(x,ax,ay,r,t*go);wheel(x,bx,by,r,t*go);const m=[(ax+bx)/2,(ay+by)/2+r*.1],q=t*go*.7;for(const k of[0,PI]){const p=[m[0]+C(q+k)*r*.45,m[1]+S(q+k)*r*.45];rope(x,[m,p],r*.07,'#adb5bd');blob(x,...p,r*.11,'#e03131')}});
  if(a==='wave'){const[px,py]=J.bar;blob(x,px,py,w*.035,'#ffd43b');word(x,'叮鈴！',px+w*.08,py-h*(.08+.04*S(t*14)),h*.14,'#e8590c')}});
mech('kite',['🪁 飄一飄','🌬️ 大風','🔁 翻跟斗','🎀 彩帶舞'],'畫風箏面就好，線和尾巴會幫你加。',
 [['mid',.5,.42,'風箏中心',ORG,'拉線的地方'],['end',.5,.96,'下尖端',PUR,'尾巴從這裡長出來']],[['骨架','mid','end']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[cx,cy]=J.mid,k=a==='walk'?2.4:1,dx=S(t*1.6*k)*w*.07*k,dy=S(t*2.3*k)*h*.04*k,rot=a==='jump'?t*4:S(t*1.6*k)*.14;
  x.save();x.translate(dx,dy);line(x,[[cx,cy],[cx-w*.25,cy+h*.35],[-w*.1-dx,h*1.05-dy]],2,'#868e96');
  const[cx0,cy0]=[J.end[0]-cx,J.end[1]-cy],ex=cx+cx0*C(rot)-cy0*S(rot),ey=cy+cx0*S(rot)+cy0*C(rot),n=a==='dance'?3:1;for(let s=0;s<n;s++){const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push([ex+(s-(n-1)/2)*u*w*.4+S(t*7-i*.9+s)*w*.05*u,ey+u*h*(a==='dance'?.35:.42)*(1-s%2*.15)])}line(x,p,mx(3,w*.015),['#ff6b6b','#74c0fc','#ffd43b'][s]);p.forEach((q,i)=>i&&i%2===0&&blob(x,...q,w*.022,'#b197fc'))}
  spin(x,cx,cy,rot,()=>x.drawImage(img,0,0));x.restore()},1);
mech('swing',['🛝 盪一盪','🚀 盪超高','🌀 轉圈圈','💃 扭一扭'],'畫坐板和上面的人，繩子會幫你掛上。',
 [['pivot',.5,.02,'掛點',RED,'繩子綁住的地方'],['seat',.5,.82,'坐板',BLUE,'坐板中間']],[['繩子','pivot','seat']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[px,py]=J.pivot,[sx,sy]=J.seat,ang=a==='idle'?S(t*1.6)*.07:a==='walk'?S(t*2.4)*.4:a==='wave'?S(t*2.4)*.85:a==='jump'?t*3.5:S(t*6)*.14,sc=a==='jump'?.6:1;
  spin(x,px,py,ang,()=>{x.translate(px,py);x.scale(sc,sc);x.translate(-px,-py);for(const k of[-1,1])rope(x,[[px+k*w*.04,py],[sx+k*w*.3,sy]],mx(3,w*.018),'#c9935a');x.drawImage(img,0,0)});line(x,[[px-w*.2,py],[px+w*.2,py]],mx(6,h*.03),INK_);
  if(a==='wave')word(x,'哇～',w*.85,h*.1,h*.14,'#e8590c')});
mech('seesaw',['⚖️ 上上下下','🐢 慢慢翹','💥 彈一下','💃 快快搖'],'畫一塊板子和上面的東西，支點會幫你裝。',
 [['pivot',.5,.76,'支點',RED,'板子中間下面'],['end',.95,.72,'板子一端',BLUE,'板子的右邊']],[['板子','pivot','end']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[px,py]=J.pivot,ang=a==='idle'?0:a==='walk'?S(t*4)*.22:a==='wave'?S(t*1.8)*.26:a==='jump'?(frac(t*.7)<.5?-.26:.26):S(t*10)*.13;
  x.fillStyle='#ff922b';x.strokeStyle=INK_;x.lineWidth=5;x.beginPath();x.moveTo(px,py);x.lineTo(px+mn(w*.14,h-py),h);x.lineTo(px-mn(w*.14,h-py),h);x.closePath();x.fill();x.stroke();
  spin(x,px,py,ang,()=>x.drawImage(img,0,0));blob(x,px,py,w*.022,'#ffd43b');if(a==='jump'&&frac(t*.7)%.5<.15)word(x,'咚！',J.end[0],h*.12,h*.16,'#e8590c')});
mech('crane',['🏗️ 轉吊臂','📦 吊箱子','🧲 吸東西','🎉 掛彩球'],'畫塔身和橫的吊臂，吊鉤會自己裝。',
 [['base',.3,.96,'塔底',ORG,'塔的最下面'],['top',.3,.14,'塔頂',RED,'吊臂和塔身交會'],['tip',.92,.14,'吊臂端',BLUE,'吊臂最外面']],[['塔','base','top'],['吊臂','top','tip']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[bx,by]=J.top,[tx,ty]=J.tip;x.drawImage(img,0,0);const u=a==='walk'?.55+S(t*1.4)*.42:.85,hx=bx+(tx-bx)*u,hy=by+(ty-by)*u,len=h*(a==='wave'?.2+(1-C(t*2))*.26:a==='idle'?.3:.4),sw=S(t*2.6)*w*.025,e=[hx+sw,hy+len];
  blob(x,hx,hy,w*.028,'#495057');rope(x,[[hx,hy],e],mx(2,w*.008),'#495057');const[ex,ey]=e,q=w*.07;
  if(a==='jump'){blob(x,ex,ey,q*.7,'#e03131');blob(x,ex,ey+q*.3,q*.45,'#fff');for(let i=0;i<5;i++){const v=frac(t*1.2+i/5);x.fillStyle='#adb5bd';x.strokeStyle=INK_;x.lineWidth=2;x.beginPath();x.rect(ex+S(i*9)*w*.12*(1-v),h-(h-ey)*v-q*.2,q*.4,q*.4);x.fill();x.stroke()}}
  else if(a==='dance'){for(let i=0;i<14;i++){const v=frac(t*.8+i*.137);blob(x,ex+S(i*7.3)*w*.25*v,ey+q+v*v*h*.4,w*.016,['#ff6b6b','#ffd43b','#69db7c','#74c0fc'][i%4],1-v)}blob(x,ex,ey+q,q,'#da77f2')}
  else{rope(x,[[ex-q*.6,ey+q*.5],[ex,ey],[ex+q*.6,ey+q*.5]],2,'#495057');x.fillStyle='#c9935a';x.strokeStyle=INK_;x.lineWidth=4;x.beginPath();x.rect(ex-q,ey+q*.5,q*2,q*1.4);x.fill();x.stroke();line(x,[[ex-q,ey+q*.5],[ex+q,ey+q*1.9]],3,INK_)}});
mech('firetruck',['🚒 出動','🚨 警示燈','🪜 升雲梯','💦 噴水滅火'],'車頭朝右，畫車身就好。',
 [['w1',.22,.84,'後輪',BLUE,'後面輪子中心'],['w2',.78,.84,'前輪',GRN,'前面輪子中心'],['base',.3,.4,'雲梯底座',ORG,'梯子從這裡升起'],['lamp',.76,.24,'警示燈',RED,'車頂']],[['底盤','w1','w2'],['車頂','base','lamp']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,r=mn(mx(8,h-mx(J.w1[1],J.w2[1])),w*.12),dy=a==='walk'?-A(S(t*13))*h*.012:0;x.save();x.translate(0,dy);
  const[bx,by]=J.base,ang=a==='jump'?-(1-C(t*1.6))*.42:a==='dance'?-.55+S(t*1.3)*.12:-.04,L=w*(a==='jump'?.55+(1-C(t*1.6))*.12:.55);
  x.drawImage(img,0,0);let end=[bx+C(ang)*L,by+S(ang)*L];const n=[-S(ang)*h*.05,C(ang)*h*.05];for(const k of[-1,1])rope(x,[[bx+n[0]*k,by+n[1]*k],[end[0]+n[0]*k,end[1]+n[1]*k]],mx(2,w*.01),'#ced4da');for(let i=1;i<8;i++){const u=i/8,p=[bx+(end[0]-bx)*u,by+(end[1]-by)*u];line(x,[[p[0]-n[0],p[1]-n[1]],[p[0]+n[0],p[1]+n[1]]],3,INK_)}
  for(const q of[J.w1,J.w2])wheel(x,...q,r,t*(a==='walk'?9:0));
  if(a==='walk'||a==='wave'){const on=Math.floor(t*6)%2;const[px,py]=J.lamp;blob(x,px,py,w*.09,on?'#ff6b6b':'#74c0fc',.4);blob(x,px,py,w*.035,on?'#e03131':'#1c7ed6');if(a==='wave')word(x,'喔伊～',w*.5,h*.04,h*.14,'#e03131')}
  if(a==='dance')for(let i=0;i<40;i++){const u=frac(t*1.4+i*.071),px=end[0]+u*w*.45,py=end[1]+C(ang)*0+S(ang)*u*w*.3+u*u*h*.55+S(i*5)*h*.03*u;blob(x,px,py,w*(.012+.012*u),i%3?'#74c0fc':'#d0ebff',1-u*.4)}x.restore()});
mech('gear',['⚙️ 轉動','⏩ 快轉','⏪ 倒轉','🔗 帶動小齒輪'],'畫一個齒輪（或任何圓圓的東西），點放中心。',
 [['core',.5,.5,'軸心',ORG,'旋轉的中心'],['rim',.96,.5,'外緣',BLUE,'最外面']],[['半徑','core','rim']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[cx,cy]=J.core,r=mx(20,Math.hypot(J.rim[0]-cx,J.rim[1]-cy)),v=a==='idle'?.4:a==='walk'?1.6:a==='wave'?6:a==='jump'?-1.6:1.4;
  spin(x,cx,cy,t*v,()=>x.drawImage(img,0,0));blob(x,cx,cy,r*.13,INK_);blob(x,cx,cy,r*.07,'#ffd43b');
  if(a==='dance'){const s=.45,q=-PI/4,d=r*(1+s)*.96,px=cx+C(q)*d,py=cy+S(q)*d;x.save();x.translate(px,py);x.rotate(-t*v/s);x.scale(s,s);x.drawImage(img,-cx,-cy);x.restore();blob(x,px,py,r*.08,INK_)}});
mech('umbrella',['☂️ 轉傘','🌧️ 下雨了','🌈 雨過天晴','💨 被風吹走'],'畫傘面和傘柄。',
 [['top',.5,.04,'傘尖',RED,'最上面'],['grip',.5,.92,'握把',ORG,'手拿的地方'],['edge',.96,.46,'傘緣',BLUE,'傘面最右邊']],[['傘柄','grip','top'],['傘面','top','edge']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[gx,gy]=J.grip,[tx,ty]=J.top,ey=J.edge[1];
  if(a==='jump')['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#74c0fc','#b197fc'].forEach((c,i)=>{x.strokeStyle=c;x.lineWidth=w*.03;x.beginPath();x.arc(w/2,ey+h*.2,w*(.66-i*.032),PI*1.1,PI*1.9);x.stroke()});
  const dance=a==='dance',dx=dance?S(t*1.5)*w*.18:0,dy=dance?-(1-C(t*3))*h*.08:0,rot=dance?S(t*2.2)*.6:a==='walk'?S(t*5)*.18:S(t*1.3)*.05;
  x.save();x.translate(dx,dy);spin(x,gx,gy,rot,()=>x.drawImage(img,0,0));x.restore();
  if(a==='wave')for(let i=0;i<40;i++){const u=frac(t*1.3+i*.113),px=frac(i*.618)*w*1.3-w*.15,cov=A(px-tx)<A(J.edge[0]-tx),py=-h*.12+u*h*1.15;if(cov&&py>ty+(ey-ty)*((px-tx)/(J.edge[0]-tx))**2){const q=frac(u*3);if(q<.5)blob(x,px+(px>tx?1:-1)*q*w*.06,ey+q*h*.12,2.5,'#74c0fc');continue}line(x,[[px,py],[px-w*.012,py+h*.05]],3,'#4dabf7')}});
mech('parachute',['🪂 慢慢降落','🌬️ 左右飄','🔄 打轉','🎁 丟禮物'],'畫傘和下面吊著的東西。',
 [['top',.5,.04,'傘頂',RED,'最上面'],['load',.5,.86,'吊著的東西',ORG,'下面的東西']],[['繩子','top','load']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[tx,ty]=J.top,dx=a==='wave'?S(t*1.6)*w*.2:S(t*1.1)*w*.04,dy=a==='walk'?frac(t*.3)*h*.1:S(t*1.8)*h*.025,rot=a==='wave'?C(t*1.6)*.22:S(t*1.4)*.08,sx=a==='jump'?C(t*3):1;
  x.save();x.translate(dx,dy);x.translate(tx,ty);x.rotate(rot);x.scale(A(sx)<.12?.12:sx,1);x.translate(-tx,-ty);x.drawImage(img,0,0);x.restore();
  if(a==='dance')for(let i=0;i<4;i++){const u=frac(t*.6+i/4),px=J.load[0]+dx+S(i*4)*w*.3*u,py=J.load[1]-h*.1+u*h*.35,q=w*.04;x.globalAlpha=1-u*.5;x.fillStyle=['#ff6b6b','#69db7c','#74c0fc','#da77f2'][i];x.strokeStyle=INK_;x.lineWidth=3;x.beginPath();x.rect(px-q,py-q,q*2,q*2);x.fill();x.stroke();line(x,[[px,py-q],[px,py+q]],3,'#ffd43b');x.globalAlpha=1}},1);
mech('bell',['🔔 噹噹噹','🎵 響鈴','✨ 閃閃發光','💃 大力搖'],'畫一個鈴鐺或任何掛著的東西。',
 [['hang',.5,.04,'吊環',RED,'掛住的地方'],['mouth',.5,.92,'鈴口',BLUE,'最下面']],[['鈴身','hang','mouth']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[px,py]=J.hang,ang=a==='idle'?S(t*1.4)*.05:a==='walk'?S(t*5)*.35:a==='wave'?S(t*9)*.18:a==='jump'?S(t*1.5)*.04:S(t*7)*.6;
  if(a==='jump')for(let i=0;i<12;i++){const q=i*PI/6+t*.6,r1=w*(.56+.08*S(t*5+i));line(x,[[w/2+C(q)*w*.5,h*.55+S(q)*h*.5],[w/2+C(q)*r1*1.1,h*.55+S(q)*h*(r1/w)*1.1]],4,'#ffd43b')}
  spin(x,px,py,ang,()=>{x.drawImage(img,0,0);const[mx_,my]=J.mouth;blob(x,mx_-S(ang*1.6)*w*.12,my,w*.055,INK_);blob(x,mx_-S(ang*1.6)*w*.12,my,w*.035,'#ffd43b')});
  if(a==='walk'||a==='dance')word(x,'噹！',px+(ang>0?-1:1)*w*.4,h*.2,h*.15,'#e8590c');if(a==='wave')for(let i=0;i<5;i++){const u=frac(t*.8+i/5);x.globalAlpha=1-u;word(x,'♪',w*(.1+i*.2),h*(.4-u*.4),h*.14,'#7048e8');x.globalAlpha=1}});
mech('light',['🚦 紅綠燈輪流','🔴 停','🟢 走','⚠️ 閃黃燈'],'畫燈箱和柱子，燈會自己亮。',
 [['r',.5,.115,'紅燈',RED,'紅燈中心'],['y',.5,.322,'黃燈','#f08c00','黃燈中心'],['g',.5,.529,'綠燈',GRN,'綠燈中心']],[['上','r','y'],['下','y','g']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,rad=mx(6,A(J.y[1]-J.r[1])*.42),c=Math.floor(t%6),on=a==='wave'?'r':a==='jump'?'g':a==='dance'?(Math.floor(t*2.5)%2?'y':null):a==='idle'?'r':c<3?'g':c<4?'y':'r';
  x.drawImage(img,0,0);for(const[k,col]of[['r','#ff3b3b'],['y','#ffd43b'],['g','#2fdc6a']]){const[px,py]=J[k];blob(x,px,py,rad,INK_);if(on===k){blob(x,px,py,rad*1.8,col,.3);blob(x,px,py,rad*.82,col)}else blob(x,px,py,rad*.82,col,.22)}});
mech('spintop',['🌀 轉轉轉','🎯 跑圓圈','💫 快倒了','🌈 超級旋轉'],'畫一個陀螺，下面尖尖的。',
 [['axis',.5,.1,'軸頂',RED,'最上面'],['tip',.5,.96,'腳尖',ORG,'碰地的尖端']],[['軸','tip','axis']],
 (x,R,a,t,img)=>{const{J,iw:w,ih:h}=R,[px,py]=J.tip,speed=a==='idle'?6:a==='jump'?4:14,tilt=a==='idle'?S(t*2)*.05:a==='jump'?S(t*4)*.38:S(t*5)*.09,dx=a==='walk'?S(t*2)*w*.22:0,sx=.72+.28*A(C(t*speed));
  if(a==='dance')['#ff6b6b','#ffd43b','#69db7c','#74c0fc','#b197fc'].forEach((c,i)=>{x.globalAlpha=.8;x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.ellipse(px,py-h*(.15+i*.14),w*(.45+.06*S(t*6+i)),h*.05,0,t*7+i,t*7+i+4);x.stroke();x.globalAlpha=1});
  x.save();x.translate(dx,0);x.translate(px,py);x.rotate(tilt);x.scale(sx,1);x.translate(-px,-py);x.drawImage(img,0,0);x.restore();line(x,[[px+dx-w*.3,py+2],[px+dx-w*.16,py+2]],3,'#adb5bd');line(x,[[px+dx+w*.16,py+2],[px+dx+w*.3,py+2]],3,'#adb5bd')});
})();

/* 第五批：會活起來的東西。每種只放 3 個點：上面、臉、下面 */
(()=>{
const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,T2=PI*2,frac=v=>v-Math.floor(v),mx=Math.max,mn=Math.min,INK='#14264a';
const RB=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#74c0fc','#b197fc'];
const fill=(x,c,lw)=>{x.fillStyle=c;x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.stroke()}};
const circ=(x,px,py,r,c,lw)=>{if(r<=0)return;x.beginPath();x.arc(px,py,r,0,T2);fill(x,c,lw)};
const line=(x,p,w,c)=>{x.lineCap=x.lineJoin='round';x.strokeStyle=c;x.lineWidth=w;x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
const word=(x,t,px,py,s,c)=>{x.font='900 '+Math.round(s)+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';x.lineWidth=s*.24;x.strokeStyle='#fff';x.strokeText(t,px,py);x.fillStyle=c;x.fillText(t,px,py)};
/* 小圖形 */
const shape={
 star(x,r,c){x.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2,d=i%2?r*.45:r;x.lineTo(C(q)*d,S(q)*d)}x.closePath();fill(x,c,2)},
 heart(x,r,c){x.beginPath();x.moveTo(0,r*.8);x.bezierCurveTo(-r*1.5,-r*.2,-r*.6,-r*1.2,0,-r*.35);x.bezierCurveTo(r*.6,-r*1.2,r*1.5,-r*.2,0,r*.8);fill(x,c,2)},
 drop(x,r,c){x.beginPath();x.moveTo(0,-r*1.3);x.quadraticCurveTo(r,0,0,r*.6);x.quadraticCurveTo(-r,0,0,-r*1.3);fill(x,c,1.5)},
 note(x,r,c){line(x,[[r*.4,r*.4],[r*.4,-r],[r,-r*.55]],r*.28,c);circ(x,0,r*.45,r*.5,c)},
 bubble(x,r){x.beginPath();x.arc(0,0,r,0,T2);x.lineWidth=2;x.strokeStyle='#4dabf7';x.stroke();circ(x,-r*.35,-r*.35,r*.2,'#fff')},
 conf(x,r,c){x.beginPath();x.rect(-r*.6,-r*.3,r*1.2,r*.6);fill(x,c)},
 coin(x,r){circ(x,0,0,r,'#ffd43b',2);circ(x,0,0,r*.55,'#fab005')},
 snow(x,r){for(let i=0;i<3;i++){const q=i*PI/3;line(x,[[-C(q)*r,-S(q)*r],[C(q)*r,S(q)*r]],r*.3,'#e7f5ff')}},
 puff(x,r,c){circ(x,0,0,r,c)},
 letter(x,r,c,i){word(x,'ㄅㄆㄇㄈABC123'[i%10],0,r*.5,r*1.8,c)},
 env(x,r){x.beginPath();x.rect(-r,-r*.65,r*2,r*1.3);fill(x,'#fff',2);line(x,[[-r,-r*.65],[0,r*.1],[r,-r*.65]],2,INK)},
 bug(x,r){circ(x,0,0,r*.7,'#845ef7',2);circ(x,-r*.2,-r*.15,r*.14,'#fff');circ(x,r*.2,-r*.15,r*.14,'#fff');for(const k of[-1,1])line(x,[[k*r*.3,-r*.6],[k*r*.6,-r]],2,INK)},
 fish(x,r,c){x.beginPath();x.ellipse(0,0,r,r*.6,0,0,T2);fill(x,c,2);x.beginPath();x.moveTo(-r*.8,0);x.lineTo(-r*1.5,-r*.5);x.lineTo(-r*1.5,r*.5);x.closePath();fill(x,c,2)}
};
/* 粒子：up 往上飄、fall 往下掉、burst 爆開、around 繞圈 */
function emit(x,t,w,h,J,[sh,mode,cols,n=12,size=1]){const[tx,ty]=J.top,[fx,fy]=J.face,r=w*.04*size;
 for(let i=0;i<n;i++){const u=frac(t*(mode==='burst'?.9:.6)+i*.618),c=cols[i%cols.length];let px,py,al=1;
  if(mode==='up'){px=tx+S(i*7.3)*w*.3+S(t*3+i)*w*.03;py=ty+h*.08-u*h*.28;al=1-u*u}
  else if(mode==='fall'){px=frac(i*.7548+.1)*w;py=-h*.14+u*h*1.1;al=u>.85?(1-u)/.15:1}
  else if(mode==='burst'){const q=i*2.399;px=tx+C(q)*u*w*.6;py=ty+h*.1+S(q)*u*h*.45+u*u*h*.35;al=1-u}
  else{const q=t*1.8+i*T2/n;px=fx+C(q)*w*.56;py=fy+S(q)*h*.28}
  x.save();x.globalAlpha=mx(0,mn(1,al));x.translate(px,py);if(mode==='burst'||sh==='conf')x.rotate(t*4+i);shape[sh](x,r,c,i);x.restore()}}
/* 臉 */
function face(x,t,J,w,mood,sz,eyes){const E=eyes===1?[0]:eyes===3?[-1.7,0,1.7]:[-1,1],big=eyes===1?1.9:1;const[fx,fy]=J.face,d=w*.11*sz,r=w*.055*sz*big,blink=frac(t*.35)>.94;
 for(const k of E){const ex=fx+k*d;
  if(mood==='sleep'||blink&&mood!=='wow'&&mood!=='love'&&mood!=='dizzy'){line(x,[[ex-r,fy],[ex,fy+r*.5],[ex+r,fy]],mx(2,r*.35),INK)}
  else if(mood==='happy'){line(x,[[ex-r,fy+r*.3],[ex,fy-r*.6],[ex+r,fy+r*.3]],mx(2,r*.38),INK)}
  else if(mood==='love'){x.save();x.translate(ex,fy);shape.heart(x,r*1.3,'#f03e3e');x.restore()}
  else if(mood==='dizzy'){for(const s of[-1,1])line(x,[[ex-r*.8,fy-s*r*.8],[ex+r*.8,fy+s*r*.8]],mx(2,r*.35),INK)}
  else{const R=mood==='wow'?r*1.45:r;circ(x,ex,fy,R,'#fff',mx(1.5,r*.22));circ(x,ex+S(t*1.3)*R*.25,fy+R*.1,R*.55,INK);circ(x,ex+S(t*1.3)*R*.25-R*.18,fy-R*.1,R*.18,'#fff')}
  if(mood!=='dizzy'&&k&&Math.abs(k)>=1)circ(x,fx+k*d*1.75,fy+r*1.5,r*.55,'rgba(255,107,107,.55)')}
 const my=fy+r*2/big+(big>1?r*.5:0);x.lineCap='round';
 if(mood==='open'){const o=(.35+A(S(t*7))*.9)*r*1.6;x.beginPath();x.ellipse(fx,my+r*.3,r*1.5,o,0,0,T2);fill(x,'#862e2e',mx(1.5,r*.25));x.beginPath();x.ellipse(fx,my+r*.3+o*.45,r*.8,o*.4,0,0,T2);fill(x,'#ff8787')}
 else if(mood==='wow'||mood==='sleep'){circ(x,fx,my+r*.3,r*(mood==='wow'?.75:.35),'#862e2e',mx(1.5,r*.2))}
 else{x.beginPath();x.arc(fx,my-r*.5,r*1.2,PI*.18,PI*.82);x.lineWidth=mx(2,r*.35);x.strokeStyle=INK;x.stroke()}}
function legs(x,t,J,w,h,L,run){const[bx,by]=J.base;for(const k of[-1,1]){const q=run?S(t*9+(k>0?PI:0)):0,hx=bx+k*w*.12,foot=[hx+q*w*.08,h-mx(0,q)*L*.5];line(x,[[hx,by-L-h*.02],[hx+q*w*.03,(by-L+h)/2],foot],mx(5,w*.035),INK);x.beginPath();x.ellipse(foot[0]+w*.025,foot[1]-h*.012,w*.06,h*.028,0,0,T2);fill(x,'#e8590c',2)}}
/* 特效 */
const fx={
 legs:null,
 flame(x,t,w,h,J){const[tx,ty]=J.top;for(const k of[-1,0,1]){const px=tx+k*w*.14,s=h*.05*(1+S(t*13+k*2)*.2);x.save();x.translate(px,ty-s*.4);shape.drop(x,s,'#ff922b');shape.drop(x,s*.55,'#ffd43b');x.restore()}},
 rays(x,t,w,h,J){const[cx,cy]=J.face;for(let i=0;i<12;i++){const q=i*PI/6+t*.7,a=w*.54,b=a+w*(.1+.05*S(t*6+i*2));line(x,[[cx+C(q)*a,cy+S(q)*a*h/w],[cx+C(q)*b,cy+S(q)*b*h/w]],mx(4,w*.025),'#fcc419')}},
 shades(x,t,w,h,J){const[cx,cy]=J.face,d=w*.11,r=w*.09;for(const k of[-1,1]){x.beginPath();x.ellipse(cx+k*d,cy,r,r*.7,0,0,T2);fill(x,INK);line(x,[[cx+k*d-r*.4,cy-r*.3],[cx+k*d,cy-r*.45]],3,'#fff')}line(x,[[cx-d,cy-r*.3],[cx+d,cy-r*.3]],4,INK)},
 zzz(x,t,w,h,J){const[tx,ty]=J.top;for(let i=0;i<3;i++){const u=frac(t*.45+i/3);x.globalAlpha=1-u;word(x,'Z',tx+w*(.15+u*.3),ty+h*(.15-u*.2),h*(.07+u*.08),'#4263eb');x.globalAlpha=1}},
 bolt(x,t,w,h,J){if(frac(t*1.6)>.45)return;const[bx,by]=J.base,px=bx+(Math.floor(t*1.6)%3-1)*w*.2;x.beginPath();[[0,0],[.1,0],[.02,.14],[.09,.14],[-.08,.34],[-.02,.18],[-.09,.18]].forEach(([a,b],i)=>i?x.lineTo(px+a*w,by+b*h-h*.08):x.moveTo(px+a*w,by+b*h-h*.08));x.closePath();fill(x,'#ffd43b',3)},
 rainbow(x,t,w,h,J){const g=mn(1,frac(t*.4)*1.6);RB.forEach((c,i)=>{x.beginPath();x.arc(w/2,J.face[1],w*(.62-i*.028),PI,PI+PI*g);x.lineWidth=w*.03;x.strokeStyle=c;x.stroke()})},
 trail(x,t,w,h,J){const[bx,by]=J.base,n=40;for(let c=0;c<3;c++){const p=[];for(let i=0;i<=n;i++){const u=i/n*mn(1,frac(t*.4)*1.3);p.push([bx+u*w*.62,by-h*.02-c*h*.04+S(u*14+c)*h*.05])}line(x,p,mx(3,w*.018),RB[c*2])}},
 worm(x,t,w,h,J){const[cx,cy]=J.face,u=mn(1,A(S(t*1.6))*1.5),px=cx+w*.26,py=cy+h*.16;for(let i=0;i<5;i++)circ(x,px+i*w*.055*u,py-S(i*.9+t*6)*h*.02-i*h*.012*u,w*.04,'#94d82d',2);const hx=px+4*w*.055*u,hy=py-S(3.6+t*6)*h*.02-4*h*.012*u;circ(x,hx+w*.008,hy-h*.008,w*.008,INK)},
 steam(x,t,w,h,J){const[tx,ty]=J.top;for(const k of[-1,0,1]){const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push([tx+k*w*.14+S(u*7-t*4+k)*w*.04,ty-u*h*.18])}x.globalAlpha=.8;line(x,p,mx(4,w*.022),'#adb5bd');x.globalAlpha=1}},
 lid(x,t,w,h,J){const[tx,ty]=J.top,g=mn(1,A(S(t*1.5))*1.5);x.globalAlpha=g*.6;x.beginPath();x.moveTo(tx-w*.28,ty+h*.2);x.lineTo(tx-w*.48,ty-h*.16);x.lineTo(tx+w*.48,ty-h*.16);x.lineTo(tx+w*.28,ty+h*.2);fill(x,'#ffec99');x.globalAlpha=1;for(let i=0;i<14;i++){x.save();x.translate(tx+S(i*5.1)*w*.3,ty+h*.14-g*h*(.1+frac(i*.37)*.2));shape.coin(x,w*.04*g);x.restore()}},
 flower(x,t,w,h,J){const[tx,ty]=J.top,g=mn(1,frac(t*.35)*2.2),r=w*.09*g;for(let i=0;i<6;i++){const q=i*PI/3+t;circ(x,tx+C(q)*r,ty+S(q)*r,r*.75,'#f783ac',2)}circ(x,tx,ty,r*.6,'#ffd43b',2)},
 flash(x,t,w,h){const u=frac(t*.9);if(u<.18){x.globalAlpha=1-u/.18;circ(x,w/2,h/2,w*.6,'#fff');x.globalAlpha=1;word(x,'喀嚓！',w*.5,h*.1,h*.13,'#1c7ed6')}},
 waves(x,t,w,h,J){const[tx,ty]=J.top;for(let i=0;i<3;i++){const u=frac(t*1.2+i/3);x.globalAlpha=1-u;x.lineWidth=mx(3,w*.018);x.strokeStyle='#7048e8';for(const k of[-1,1]){x.beginPath();x.arc(J.face[0]+k*w*.3,J.face[1],w*(.12+u*.22),k<0?PI*.75:-PI*.25,k<0?PI*1.25:PI*.25);x.stroke()}x.globalAlpha=1}},
 brush(x,t,w,h,J){const[cx,cy]=J.face,px=cx+S(t*9)*w*.24,py=cy-h*.2;line(x,[[px,py],[px+w*.34,py-h*.1]],mx(8,w*.05),'#4dabf7');for(let i=-3;i<=2;i++)line(x,[[px+i*w*.025,py],[px+i*w*.025,py+h*.06]],3,'#fff');for(let i=0;i<7;i++)circ(x,px+S(i*9+t*5)*w*.1,py+h*.08+C(i*7+t*4)*h*.03,w*.03,'#fff',1.5)},
 gift(x,t,w,h,J){const[tx,ty]=J.top,u=frac(t*.7),c=Math.floor(t*.7)%3;x.save();x.translate(tx+S(u*PI)*w*.1,ty-S(u*PI)*h*.18+h*.1);x.rotate(u*6);shape[['star','heart','fish'][c]](x,w*.09,RB[c*2]);x.restore()}
};
/* 動作：回傳 [位移x,位移y,旋轉,橫縮,直縮] */
const move={
 still:(t,w,h)=>[0,0,0,1+S(t*2)*.008,1-S(t*2)*.008],
 walk:(t,w,h)=>[S(t*2.2)*w*.04,-A(S(t*9))*h*.025,S(t*9)*.05,1,1],
 hop:(t,w,h)=>{const u=A(S(t*4)),q=u<.25?(.25-u)*.8:0;return[0,-u*h*.14,0,1+q,1-q]},
 wobble:(t,w,h)=>[0,0,S(t*7)*.04,1+S(t*9)*.07,1-S(t*9)*.07],
 shake:(t,w,h)=>[S(t*34)*w*.018,0,S(t*29)*.03,1,1],
 sway:(t,w,h)=>[S(t*3)*w*.07,0,S(t*3)*.17,1,1],
 spin:(t,w,h)=>[0,-h*.05,0,C(t*5),1],
 roll:(t,w,h)=>[S(t*2)*w*.12,-h*.02,S(t*2)*1.6,.85,.85],
 dance:(t,w,h)=>[S(t*4)*w*.08,-A(S(t*8))*h*.07,S(t*8)*.14,1+S(t*8)*.04,1-S(t*8)*.04],
 melt:(t,w,h)=>{const u=mn(1,frac(t*.3)*1.6);return[0,0,S(t*3)*.02,1+u*.22,1-u*.3]},
 grow:(t,w,h)=>{const u=1+mx(0,S(t*2.4))*.14;return[0,0,0,u,u]},
 float:(t,w,h)=>[S(t*1.3)*w*.07,S(t*2.1)*h*.04-h*.03,S(t*1.3)*.07,1,1]
};
const TIP='只要放 3 個點：上面、臉、下面。特效和表情會自己加。';
const K=(k,acts,o={})=>{const list=acts.map(a=>({n:a[0],m:a[1],mood:a[2],p:a[3],f:a[4],say:a[5]}));
 RIG.MECH[k]={j:{top:[.5,o.top??.1],face:[.5,o.face??.5],base:[.5,o.base??.92]},links:[['上','top','face'],['下','face','base']],float:o.float?1:0,acts:list.map(a=>a.n),
  draw(x,R,a,t,img){const{J,iw:w,ih:h}=R,i=['walk','wave','jump','dance'].indexOf(a),A_=i<0?{m:o.idle||'still'}:list[i],[dx,dy,rot,sx,sy,al=1]=move[A_.m](t,w,h),L=o.legs||o.lift?h*.11:0,run=A_.m==='walk'||A_.m==='dance';
   x.save();x.translate(w/2,h);x.scale(.8,.8);x.translate(-w/2,-h);
   if(A_.f==='rainbow'||A_.f==='rays'||fx[A_.f]?.back)fx[A_.f](x,t,w,h,J);
   x.save();x.translate(dx,dy);x.globalAlpha=al;if(o.legs&&A_.m!=='roll')legs(x,t,J,w,h,L,run);x.translate(0,-L);
   x.save();const[bx,by]=A_.m==='roll'||A_.m==='spin'?J.face:J.base;x.translate(bx,by);x.rotate(rot);x.scale(A(sx)<.1?.1:sx,sy);x.translate(-bx,-by);
   for(const n of o.always||[])if(fx[n].back)fx[n](x,t,w,h,J);
   if(o.split&&A_.p===undefined&&A_.f==='split'){const cy=J.face[1],gap=h*.09*A(S(t*4));for(const k of[-1,1]){x.save();x.beginPath();x.rect(-w,k<0?-h:cy,w*3,k<0?h+cy:h*2);x.clip();x.drawImage(img,0,k*gap);x.restore()}}else x.drawImage(img,0,0);
   if(A_.f==='bite'){const[tx,ty]=J.top,n=Math.floor(t*1.4)%4;x.globalCompositeOperation='destination-out';for(let b=0;b<n;b++){const px=tx+w*(.18+b*.12),py=ty+h*(.05+b*.09);for(let m=0;m<4;m++)circ(x,px+C(m*1.6)*w*.05,py+S(m*1.6)*h*.05,w*.085,'#000')}x.globalCompositeOperation='source-over';if(n)word(x,'啊嗚！',w*.88,h*.08,h*.11,'#e8590c')}
   if(!o.noface)face(x,t,J,w,A_.mood||'smile',o.size||1,o.eyes);
   for(const n of o.always||[])if(!fx[n].back)fx[n](x,t,w,h,J);
   if(A_.f&&fx[A_.f]&&!['rainbow','rays','bite'].includes(A_.f)&&!fx[A_.f].back)fx[A_.f](x,t,w,h,J);
   x.restore();x.restore();
   if(A_.p)emit(x,t,w,h,J,A_.p);
   if(A_.say)word(x,A_.say,w*.14,h*.06+S(t*6)*h*.015,h*.12,'#e8590c');
   x.restore()}};
 const dot=(l,c,d)=>[l,c,d];RIG.GUIDE.T[k]={tip:o.tip||TIP,j:{top:dot('上面','#e03131','特效從這裡跑出來'),face:dot('臉','#1c7ed6',o.noface?'身體中心':'眼睛長在這裡'),base:dot('下面','#2b8a3e','站在地上的地方')}}};
const P=(sh,mode,cols=RB,n,size)=>[sh,mode,cols,n,size],BLUE=['#4dabf7','#74c0fc'],PINK=['#f783ac','#ff6b6b'];
/* [動作名稱,怎麼動,表情,粒子,特效,喊聲] */
K('house',[['🚶 房子散步','walk','smile'],['💨 煙囪冒煙','still','happy',P('puff','up',['#dee2e6','#ced4da'],10,1.4)],['🦘 跳跳屋','hop','wow',null,null,'碰！'],['🎉 開派對','dance','happy',P('conf','fall',RB,30)]],{legs:1,face:.6,top:.05});
K('cloud',[['🌧️ 下雨','float','smile',P('drop','fall',BLUE,22,.7)],['⚡ 打雷','shake','wow',null,'bolt','轟隆！'],['❄️ 下雪','float','happy',P('snow','fall',['#fff'],22)],['🌈 變彩虹','float','love',null,'rainbow']],{float:1,idle:'float'});
K('sun',[['☀️ 發光','grow','happy',null,'rays'],['😎 戴墨鏡','sway','smile',null,'shades'],['😴 下山睡覺','still','sleep',null,'zzz'],['💖 送愛心','dance','love',P('heart','burst',PINK,14)]],{float:1,idle:'float'});
K('moon',[['😴 打呼','float','sleep',null,'zzz'],['⭐ 星星繞圈','float','happy',P('star','around',['#ffd43b','#fff3bf'],7)],['🛝 盪月亮','sway','smile'],['🌠 流星雨','float','wow',P('star','fall',RB,14)]],{float:1,idle:'float'});
K('cake',[['🕯️ 點蠟燭','still','happy',null,'flame'],['🎂 生日快樂','dance','happy',P('note','up',RB,8),'flame','生日快樂'],['😋 被咬一口','wobble','wow',null,'bite'],['🎉 噴彩帶','hop','love',P('conf','burst',RB,40)]],{top:.08,face:.6});
K('icecream',[['🚶 走路','walk','smile'],['🥵 融化了','melt','dizzy',P('drop','fall',PINK,6),null,'好熱～'],['👅 舔一口','wobble','wow',null,'bite'],['🍬 撒糖粒','dance','happy',P('conf','fall',RB,28,.6)]],{face:.4,legs:1});
K('burger',[['🚶 走路','walk','smile'],['👄 大嘴巴','still','wow',null,'split','啊——'],['😋 被咬一口','wobble','wow',null,'bite'],['💃 跳舞','dance','happy',P('heart','up',PINK,8)]],{legs:1,split:1});
K('pizza',[['🛞 滾滾','roll','happy'],['🌪️ 甩餅皮','spin','dizzy',null,null,'呼～'],['😋 被吃掉','wobble','wow',null,'bite'],['♨️ 熱騰騰','hop','happy',null,'steam']]);
K('donut',[['🛞 滾過來','roll','happy'],['🌀 轉圈圈','spin','dizzy'],['😋 被咬一口','wobble','wow',null,'bite'],['🍬 撒糖','dance','love',P('conf','fall',RB,28,.6)]]);
K('apple',[['🚶 走路','walk','smile'],['🐛 蟲蟲探頭','still','wow',null,'worm','嗨！'],['😋 咬一口','wobble','wow',null,'bite'],['💃 跳舞','dance','happy',P('note','up',RB,8)]],{legs:1,face:.48});
K('pudding',[['🍮 搖搖晃晃','wobble','happy'],['🫨 抖抖抖','shake','dizzy'],['🦘 彈起來','hop','wow',null,null,'ㄉㄨㄞ！'],['💃 跳舞','dance','love',P('heart','up',PINK,8)]],{idle:'wobble'});
K('pencil',[['🚶 走路','walk','smile'],['🖍️ 畫彩虹線','sway','happy',null,'trail'],['✨ 畫星星','hop','wow',P('star','burst',RB,18)],['🔤 寫字','dance','happy',P('letter','up',RB,9,1.2)]],{legs:1,face:.42,size:.8});
K('book',[['🚶 走路','walk','smile'],['🔤 字飛出來','wobble','wow',P('letter','up',RB,12,1.3)],['🪄 故事開始','float','happy',P('star','around',RB,9),null,'很久很久以前'],['😴 看到睡著','still','sleep',null,'zzz']],{legs:1});
K('backpack',[['🎒 上學去','walk','happy'],['📚 東西噴出來','shake','wow',P('letter','burst',RB,18,1.4),null,'哇！'],['🦘 跳','hop','smile'],['💃 放學舞','dance','happy',P('note','up',RB,8)]],{legs:1,face:.55});
K('tooth',[['🚶 走路','walk','smile'],['🦠 蛀牙蟲來了','shake','dizzy',P('bug','around',RB,6,1.3),null,'救命！'],['🪥 刷刷刷','wobble','happy',null,'brush'],['✨ 亮晶晶','dance','love',P('star','burst',['#fff','#74c0fc','#ffd43b'],16)]],{legs:1,face:.42});
K('shoe',[['👟 快跑','walk','happy'],['🦘 彈跳鞋','hop','wow',null,null,'咻！'],['💨 臭臭的','shake','dizzy',P('puff','up',['#b2f2bb','#d8f5a2'],12,1.3)],['💃 踢踏舞','dance','happy',P('note','up',RB,8)]],{face:.55});
K('cup',[['🚶 走路','walk','smile'],['♨️ 熱呼呼','still','happy',null,'steam'],['💦 灑出來','sway','wow',P('drop','burst',['#c9935a','#a0724a'],18),null,'哎呀！'],['🫧 冒泡泡','wobble','love',P('bubble','up',BLUE,12,1.3)]],{legs:1,face:.55,top:.12});
K('drum',[['🥁 咚咚咚','wobble','happy',null,null,'咚咚！'],['🎵 節奏','hop','smile',P('note','up',RB,10,1.3)],['📣 超大聲','shake','wow',null,'waves','砰！'],['💃 遊行','walk','happy',P('note','around',RB,7)]],{legs:1,face:.55});
K('guitar',[['🎵 彈琴','sway','happy',P('note','up',RB,9,1.3)],['🎸 搖滾','shake','wow',P('star','burst',RB,16),null,'耶！'],['🎶 音符繞圈','float','smile',P('note','around',RB,8,1.3)],['💃 跳舞','dance','love',P('heart','up',PINK,8)]],{face:.68});
K('snowman',[['⛄ 走路','walk','smile'],['❄️ 下大雪','sway','happy',P('snow','fall',['#fff'],28)],['🥵 融化了','melt','dizzy',P('drop','fall',BLUE,8),null,'太熱啦'],['💃 雪舞','dance','happy',P('snow','around',['#fff'],9,1.4)]],{face:.3,legs:1});
K('mushroom',[['🚶 走路','walk','smile'],['✨ 撒孢子','wobble','happy',P('bubble','up',BLUE,14,.8)],['🦘 彈彈菇','hop','wow',null,null,'啵！'],['🌱 長大','grow','love']],{legs:1,face:.64});
K('cactus',[['🌵 扭扭舞','sway','happy',P('note','up',RB,8)],['🌸 開花','still','love',null,'flower'],['🦘 跳','hop','wow'],['💃 熱舞','dance','happy',null,'shades']],{top:.06,face:.45});
K('monster',[['👣 大步走','walk','smile'],['👅 哇啊啊','shake','open',null,null,'吼～'],['🎈 變大','grow','wow'],['🍭 吃糖果','wobble','open',P('heart','around',PINK,7)]],{legs:1,face:.42,size:1.15});
K('wand',[['✨ 揮魔法','sway','happy',P('star','burst',RB,20)],['🎩 變出東西','wobble','wow',null,'gift','變！'],['🌟 星星龍捲風','spin','dizzy',P('star','around',RB,10)],['🌈 彩虹魔法','float','love',null,'rainbow']],{float:1,face:.24,top:.1,size:.8});
K('chest',[['🚶 寶箱逃走','walk','wow'],['💰 打開寶箱','wobble','happy',null,'lid'],['🪙 金幣雨','still','love',P('coin','fall',RB,20,1.2)],['💃 跳舞','dance','happy',P('coin','burst',RB,18)]],{legs:1,face:.55,top:.3});
K('piggy',[['🚶 走路','walk','smile'],['🪙 投錢','wobble','happy',P('coin','fall',RB,5,1.5),null,'噹啷！'],['🫨 搖一搖','shake','dizzy',P('coin','burst',RB,14)],['💖 存滿了','hop','love',P('heart','up',PINK,10)]],{legs:1});
K('tv',[['🚶 走路','walk','smile'],['📡 收訊號','shake','dizzy',null,'waves','滋滋'],['🐠 魚游出來','float','wow',P('fish','around',RB,6,1.3)],['💃 播音樂','dance','happy',P('note','burst',RB,14)]],{legs:1,face:.52});
K('trash',[['🚶 走路','walk','smile'],['😋 吃垃圾','wobble','open',P('conf','fall',['#adb5bd','#c9935a','#74c0fc'],10,1.4),null,'好吃！'],['🤢 吃太飽','shake','dizzy',P('puff','up',['#b2f2bb'],10,1.2),null,'嗝～'],['♻️ 回收舞','dance','love',P('star','around',['#69db7c'],8)]],{legs:1,face:.55});
K('mailbox',[['🚶 送信','walk','smile'],['✉️ 信飛出來','wobble','wow',P('env','up',RB,7,1.5)],['📬 好多信','shake','dizzy',P('env','fall',RB,14,1.4)],['💌 情書','sway','love',P('heart','burst',PINK,12)]],{legs:1,face:.34,base:.86});
K('camera',[['🚶 走路','walk','smile'],['📸 拍照','still','wow',null,'flash'],['🤸 翻滾','roll','dizzy'],['😄 笑一個','dance','happy',P('star','burst',RB,12),null,'西瓜甜不甜']],{legs:1,face:.56,size:.8});
K('ball',[['🛞 滾來滾去','roll','happy'],['🦘 拍球','hop','wow',null,null,'咚！'],['🌀 旋轉','spin','dizzy'],['⭐ 得分','dance','love',P('star','burst',RB,20),null,'好球！']]);
K('rock',[['🚶 慢慢走','walk','smile'],['😴 睡覺','still','sleep',null,'zzz'],['💥 裂開跳','hop','wow',P('puff','burst',['#adb5bd'],14),null,'喝！'],['🌸 頭上開花','sway','happy',null,'flower']],{legs:1,top:.08});
RIG.LIVE={K,P,fx,move,shape,line,circ,fill,word,RB,BLUE,PINK,INK};
})();

/* 第六批：外星和太空。一樣只放 3 個點：上面、臉、下面 */
(()=>{
const{K,P,fx,move,shape,line,circ,fill,word,RB,BLUE,PINK,INK}=RIG.LIVE;
const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,T2=PI*2,frac=v=>v-Math.floor(v),mx=Math.max,mn=Math.min;
const G='#69db7c',PU='#9775fa',CY='#66d9e8',Y='#ffd43b',OR='#ff922b',W='#fff';
const back=(n,f)=>{f.back=1;fx[n]=f},front=(n,f)=>{fx[n]=f};
const oval=(x,px,py,rx,ry,c,lw,rot=0)=>{x.beginPath();x.ellipse(px,py,rx,ry,rot,0,T2);fill(x,c,lw)};
const tube=(x,p,w,c)=>{line(x,p,w+5,INK);line(x,p,w,c)};
/* 一直戴在身上的裝飾 */
front('antenna',(x,t,w,h,J)=>{const[tx,ty]=J.top;for(const k of[-1,1]){const ex=tx+k*w*.22+S(t*4+k)*w*.04,ey=ty-h*.13;tube(x,[[tx+k*w*.1,ty+h*.04],[tx+k*w*.14,ty-h*.06],[ex,ey]],w*.022,G);circ(x,ex,ey,w*.045*(1+.15*S(t*8+k)),k<0?'#ff6b6b':Y,3)}});
const tent=(col)=>(x,t,w,h,J)=>{const[bx,by]=J.base;for(let k=-3;k<=3;k+=1.2){const p=[];for(let i=0;i<=8;i++){const u=i/8;p.push([bx+k*w*.1+k*u*w*.04+S(t*5-u*6+k)*w*.05*u,by-h*.1+u*h*.19])}tube(x,p,mx(5,w*.035),col)}};
back('tentacle',tent(PU));back('tentaclePink',tent('#f783ac'));
back('spikes',(x,t,w,h,J)=>{const[cx,cy]=J.face;for(let i=0;i<22;i++){const q=i*T2/22,a=w*.42,b=a+w*(.1+.04*S(t*7+i*3));line(x,[[cx+C(q)*a,cy+S(q)*a],[cx+C(q+.05*S(t*3+i))*b,cy+S(q+.05*S(t*3+i))*b]],mx(6,w*.04),INK)}});
back('wings',(x,t,w,h,J)=>{const[cx,cy]=J.face,f=S(t*9)*.35;for(const k of[-1,1]){x.save();x.translate(cx+k*w*.25,cy);x.scale(k,1);x.rotate(-.35+f);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(w*.3,-h*.3,w*.48,-h*.16);x.quadraticCurveTo(w*.34,-h*.08,w*.4,h*.02);x.quadraticCurveTo(w*.22,0,w*.2,h*.1);x.quadraticCurveTo(w*.1,h*.03,0,h*.08);x.closePath();fill(x,'#b197fc',3);x.restore()}});
front('helmet',(x,t,w,h,J)=>{const[fx_,fy]=J.face,r=w*.34;x.beginPath();x.arc(fx_,fy+h*.02,r,0,T2);x.fillStyle='rgba(165,216,255,.25)';x.fill();x.lineWidth=mx(4,w*.025);x.strokeStyle=INK;x.stroke();x.beginPath();x.arc(fx_,fy+h*.02,r*.8,PI*1.1,PI*1.4);x.lineWidth=mx(5,w*.03);x.strokeStyle=W;x.stroke()});
back('ringBack',(x,t,w,h,J)=>{const[cx,cy]=J.face;x.lineWidth=w*.07;x.strokeStyle='#ffc078';x.beginPath();x.ellipse(cx,cy,w*.68,h*.14,-.2,PI,T2);x.stroke()});
front('ringFront',(x,t,w,h,J)=>{const[cx,cy]=J.face;x.lineWidth=w*.07;x.strokeStyle='#ffc078';x.beginPath();x.ellipse(cx,cy,w*.68,h*.14,-.2,0,PI);x.stroke();const q=t*1.6,px=cx+C(q)*w*.68,py=cy+S(q)*h*.14-C(q)*w*.13;if(S(q)>0)circ(x,px,py,w*.05,CY,3)});
back('panels',(x,t,w,h,J)=>{const[cx,cy]=J.face;line(x,[[cx-w*.55,cy],[cx+w*.55,cy]],w*.03,INK);for(const k of[-1,1]){x.save();x.translate(cx+k*w*.56,cy);x.scale(.6+.4*A(C(t*1.5)),1);x.beginPath();x.rect(-w*.14,-h*.17,w*.28,h*.34);fill(x,'#4dabf7',3);for(let i=1;i<3;i++){line(x,[[-w*.14,-h*.17+i*h*.113],[w*.14,-h*.17+i*h*.113]],2,W)}line(x,[[0,-h*.17],[0,h*.17]],2,W);x.restore()}});
front('wheels',(x,t,w,h,J)=>{const[bx,by]=J.base;for(const k of[-1,0,1]){const px=bx+k*w*.3,r=w*.11;circ(x,px,by,r,'#495057',4);circ(x,px,by,r*.4,'#ced4da',3);line(x,[[px,by],[px+C(t*6)*r*.8,by+S(t*6)*r*.8]],3,W)}});
/* 動作特效 */
front('beam',(x,t,w,h,J)=>{const[bx,by]=J.base,y0=by-h*.02,y1=mn(by+h*.34,h*.995),L=y1-y0;x.globalAlpha=.55+.15*S(t*9);x.beginPath();x.moveTo(bx-w*.14,y0);x.lineTo(bx-w*.42,y1);x.lineTo(bx+w*.42,y1);x.lineTo(bx+w*.14,y0);x.closePath();fill(x,'#96f2d7');x.globalAlpha=1;const u=frac(t*.6),cx=bx+S(t*3)*w*.05,s=mn(w*.1,L*.42)*(1-u*.35),cy=y1-s*.7-u*mx(0,L-s*1.4);x.save();x.translate(cx,cy);x.rotate(S(t*5)*.3);oval(x,0,0,s,s*.65,W,3);circ(x,s*.9,-s*.4,s*.45,W,3);circ(x,-s*.3,-s*.1,s*.25,INK);x.restore()});
back('jet',(x,t,w,h,J)=>{const[bx,by]=J.base;for(const k of[-1,1]){const s=h*.1*(1+.3*S(t*25+k));x.save();x.translate(bx+k*w*.24,by-h*.04);x.rotate(PI);shape.drop(x,s,OR);shape.drop(x,s*.55,Y);x.restore()}});
back('portal',(x,t,w,h,J)=>{const[cx,cy]=J.face;for(let i=5;i>0;i--){x.beginPath();x.ellipse(cx,cy,w*.1*i,h*.1*i,t*2+i*.5,0,T2*.8);x.lineWidth=w*.03;x.strokeStyle=RB[i%6];x.stroke()}});
front('suck',(x,t,w,h,J)=>{const[cx,cy]=J.face;for(let i=0;i<12;i++){const u=frac(t*.6+i*.618),q=i*2.4+u*5,d=(1-u)*w*.75;x.save();x.translate(cx+C(q)*d,cy+S(q)*d*.8);x.rotate(t*5+i);shape[['star','coin','fish','heart'][i%4]](x,w*.06*(1-u*.7),RB[i%6]);x.restore()}});
front('spark',(x,t,w,h,J)=>{const[cx,cy]=J.face;for(let i=0;i<9;i++){const u=frac(t*1.3+i*.618),px=cx+S(i*5.3)*w*.45,py=cy+C(i*3.7)*h*.35,r=w*.07*S(u*PI);x.save();x.translate(px,py);line(x,[[-r,0],[r,0]],4,W);line(x,[[0,-r],[0,r]],4,W);circ(x,0,0,r*.3,W);x.restore()}});
front('tongue',(x,t,w,h,J)=>{const[cx,cy]=J.face,u=A(S(t*2.5)),ex=cx+u*w*.5,ey=cy+h*.14-u*h*.3;tube(x,[[cx,cy+h*.12],[cx+u*w*.2,cy+h*.18-u*h*.05],[ex,ey]],w*.035,'#ff8787');x.save();x.translate(ex,ey);shape.star(x,w*.07,Y);x.restore()});
front('flag',(x,t,w,h,J)=>{const[bx,by]=J.base,px=bx+w*.4,g=mn(1,frac(t*.35)*2.5),ty=by-h*.55*g;line(x,[[px,by],[px,ty]],w*.025,INK);x.beginPath();x.moveTo(px,ty);for(let i=0;i<=6;i++)x.lineTo(px+i*w*.045,ty+S(t*7+i)*h*.012);for(let i=6;i>=0;i--)x.lineTo(px+i*w*.045,ty+h*.15+S(t*7+i)*h*.012);x.closePath();fill(x,'#4dabf7',3);x.save();x.translate(px+w*.13,ty+h*.075);shape.star(x,w*.05,Y);x.restore()});
front('lens',(x,t,w,h,J)=>{const[tx,ty]=J.top,u=frac(t*.3),c=Math.floor(t*.3)%3,px=tx+w*.14,py=ty-h*.1;circ(x,px,py,w*.2,'#1b2a5c',4);x.save();x.translate(px,py);x.rotate(t);if(c===0)shape.star(x,w*.1,Y);else if(c===1){circ(x,0,0,w*.09,OR,2);x.lineWidth=4;x.strokeStyle='#ffe066';x.beginPath();x.ellipse(0,0,w*.16,w*.045,0,0,T2);x.stroke()}else{oval(x,0,0,w*.11,w*.075,G,2);circ(x,-w*.035,-w*.015,w*.022,W);circ(x,w*.035,-w*.015,w*.022,W);circ(x,-w*.035,-w*.015,w*.01,INK);circ(x,w*.035,-w*.015,w*.01,INK)}x.restore()});
/* 新動作：第 6 個值是透明度 */
move.teleport=(t,w,h)=>{const u=frac(t*.8),k=Math.floor(t*.8)%3-1,v=u<.15?u/.15:u>.85?(1-u)/.15:1;return[k*w*.16,-h*.04,0,mx(.1,v),2-v,v]};
move.stretch=(t,w,h)=>{const u=A(S(t*2.6));return[0,0,S(t*5)*.03,1-u*.25,1+u*.35]};
move.blink=(t,w,h)=>[0,S(t*2)*h*.02,0,1,1,.25+.75*A(S(t*2))];
move.zoom=(t,w,h)=>[C(t*2.4)*w*.22,S(t*2.4)*h*.16-h*.08,C(t*2.4)*.3,.8,.8];
move.squish=(t,w,h)=>{const u=S(t*5);return[S(t*1.2)*w*.14,0,0,1+u*.18,1-u*.18]};
const addK=(k,acts,o)=>{K(k,acts,{tip:'只要放 3 個點：上面、臉、下面。外星特徵和特效會自己長出來。',...o})};
const ANT=['antenna'],D=(n,c)=>P(n,'burst',c,16);
addK('slime',[['🫠 黏黏爬','squish','happy'],['🟢 噴黏液','shake','open',P('bubble','burst',[G],20,1.4),null,'噗啾！'],['💧 融成一灘','melt','dizzy',P('drop','fall',[G,'#8ce99a'],8)],['💃 果凍舞','dance','love',P('heart','up',PINK,8)]],{idle:'wobble',face:.55});
addK('cyclops',[['🚶 走路','walk','smile'],['👁️ 大眼掃描','sway','wow',null,'waves','嗶嗶'],['🦘 跳','hop','happy'],['💃 天線舞','dance','happy',P('note','up',RB,8)]],{eyes:1,always:ANT,legs:1,face:.45});
addK('triclops',[['🚶 走路','walk','smile'],['✨ 三眼放光','still','wow',null,'rays'],['🔮 念力飄浮','float','happy',P('star','around',RB,9)],['💃 跳舞','dance','happy',P('conf','fall',RB,26)]],{eyes:3,legs:1,face:.45,size:.85});
addK('antennae',[['🚶 走路','walk','smile'],['📡 呼叫母星','shake','wow',null,'waves','呼叫！呼叫！'],['⚡ 放電','hop','dizzy',null,'bolt','滋滋'],['💃 跳舞','dance','happy',P('note','around',RB,7)]],{always:ANT,legs:1,face:.48});
addK('squid',[['🐙 觸手走路','walk','smile'],['👋 八手打招呼','sway','happy',null,null,'哈囉～'],['🖤 噴星星墨汁','hop','wow',D('star',[PU,'#5f3dc4'])],['💃 扭扭舞','dance','love',P('heart','up',PINK,8)]],{always:['tentacle'],face:.45,lift:1});
addK('nebula',[['🪼 漂呀漂','float','smile'],['🌈 變顏色','float','happy',null,'portal'],['⭐ 撒星塵','wobble','love',P('star','fall',RB,20)],['👻 隱形','blink','wow',null,null,'看不到我']],{always:['tentaclePink'],float:1,idle:'float',face:.4,lift:1});
addK('crystal',[['🚶 走路','walk','smile'],['💎 閃閃發光','still','happy',null,'spark'],['🔷 水晶爆發','shake','wow',D('star',[CY,'#d0bfff',W]),null,'鏘！'],['🌈 折射彩虹','sway','love',null,'rainbow']],{legs:1});
addK('fireling',[['🚶 走路','walk','smile'],['🔥 頭頂噴火','still','happy',null,'flame'],['☄️ 火球衝刺','zoom','wow',P('puff','around',[OR,Y],9),'flame','衝啊！'],['💃 營火舞','dance','happy',P('conf','up',[OR,Y,'#ff6b6b'],18)]],{legs:1,face:.55,top:.18});
addK('iceling',[['⛸️ 溜冰','squish','happy'],['❄️ 冰風暴','shake','wow',P('snow','around',[W,CY],12,1.5),null,'呼——'],['🧊 結冰','still','dizzy',null,'spark','好冰！'],['💃 雪花舞','dance','love',P('snow','fall',[W],26)]],{legs:1});
addK('bloom',[['🚶 走路','walk','smile'],['👅 伸舌抓星星','still','happy',null,'tongue'],['🌸 開花','sway','love',null,'flower'],['🌱 突然長大','grow','wow',null,null,'哇！']],{legs:1,face:.4,top:.1});
addK('furball',[['🛞 毛球滾滾','roll','happy'],['🦘 彈彈跳','hop','wow',null,null,'啵嚶'],['😴 睡覺','still','sleep',null,'zzz'],['💖 撒嬌','wobble','love',P('heart','burst',PINK,12)]],{always:['spikes']});
addK('wingbeast',[['🪽 飛來飛去','zoom','happy'],['🌬️ 搧大風','shake','wow',P('puff','burst',['#d0ebff',W],18),null,'呼呼'],['🦘 起飛','hop','smile'],['💃 空中舞','dance','love',P('star','around',RB,8)]],{always:['wings'],float:1,idle:'float'});
addK('warper',[['🌀 瞬間移動','teleport','happy',null,null,'咻！'],['🕳️ 開傳送門','still','wow',null,'portal'],['👻 忽隱忽現','blink','smile'],['💃 跳舞','dance','happy',P('star','burst',RB,14)]],{always:ANT,legs:1});
addK('stretchy',[['🚶 走路','walk','smile'],['📏 伸長長','stretch','wow',null,null,'伸～'],['🫓 壓扁扁','melt','dizzy',null,null,'啪嘰'],['💃 麵條舞','sway','happy',P('note','up',RB,9)]],{legs:1,face:.38});
addK('blackhole',[['🌀 轉啊轉','spin','dizzy'],['🕳️ 大口吸','grow','open',null,'suck','咻嚕嚕'],['💨 吐出來','shake','wow',P('letter','burst',RB,20,1.4),null,'噗！'],['💫 星環舞','sway','happy',P('star','around',RB,11)]],{float:1,idle:'float'});
addK('planetbaby',[['🪐 自轉','float','smile'],['☄️ 隕石雨','shake','wow',P('puff','fall',[OR,'#c9935a'],10,1.6),null,'哇！'],['🌙 衛星朋友','float','happy',P('coin','around',['#ffd43b'],4,1.3)],['💃 星球舞','dance','love',P('heart','up',PINK,8)]],{always:['ringBack','ringFront'],float:1,idle:'float'});
addK('astronaut',[['🌕 月球漫步','walk','happy'],['🚀 噴射背包','float','wow',null,'jet','升空！'],['🚩 插旗子','still','love',null,'flag'],['🤸 無重力翻滾','roll','dizzy']],{always:['helmet'],legs:1,face:.3});
addK('spacepet',[['🚶 太空散步','walk','smile'],['🚀 噴射飛行','zoom','wow',null,'jet','喵嗚～'],['🦘 低重力跳','hop','happy',null,null,'飄～'],['💃 跳舞','dance','love',P('heart','up',PINK,8)]],{always:['helmet'],legs:1,face:.35});
addK('rover',[['🛞 開車探險','walk','smile'],['🔦 掃描地面','still','wow',null,'beam','嗶嗶'],['🪨 挖石頭','shake','dizzy',P('puff','burst',['#adb5bd','#c9935a'],18),null,'喀啦！'],['🚩 插旗子','wobble','happy',null,'flag']],{always:['wheels'],face:.45,base:.82});
addK('station',[['🛰️ 繞軌道','zoom','smile'],['📡 傳訊號','still','happy',null,'waves','收到！'],['🌀 旋轉','spin','dizzy'],['🎉 太空派對','dance','love',P('conf','burst',RB,30)]],{always:['panels'],float:1,idle:'float',size:.8});
addK('meteor',[['☄️ 衝過來','zoom','open',null,null,'咻——'],['🔥 燒起來','shake','wow',null,'flame'],['💥 爆開','grow','dizzy',P('puff','burst',[OR,Y,'#adb5bd'],24,1.4),null,'轟！'],['😴 睡覺','float','sleep',null,'zzz']],{float:1,idle:'float'});
addK('telescope',[['🚶 走路','walk','smile'],['🔭 看到什麼','still','wow',null,'lens'],['⭐ 流星許願','sway','love',P('star','fall',RB,14)],['💃 跳舞','dance','happy',P('note','up',RB,8)]],{legs:1,face:.55,size:.8});
addK('mothership',[['🛸 巡邏','float','smile'],['🐄 吸牛牛','still','wow',null,'beam','哞～'],['🌈 彩燈秀','wobble','happy',P('star','around',RB,12)],['💨 超光速','teleport','dizzy',null,null,'咻！']],{float:1,idle:'float',face:.4,size:.85,base:.68});
const LOW={furball:.1},mk0=RIG.make;
RIG.make=(img,type,J)=>{const R=mk0(img,type,J);if(LOW[type])R.out.height+=Math.round(R.ih*LOW[type]);return R};
})();

/* 超能力：可以裝在任何角色上。
   POWER.draw(g,key,t,{cx,foot,w,h},drawSelf,cast)  drawSelf(g) 把角色畫在原本的位置；cast 0~1 是放大招的強度 */
window.POWER=(()=>{
const S=Math.sin,C=Math.cos,A=Math.abs,PI=Math.PI,T2=PI*2,frac=v=>v-Math.floor(v),mx=Math.max,mn=Math.min,INK='#14264a';
const RB=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#74c0fc','#b197fc'];
const LIST=[['fly','🦸 飛行','起飛！'],['invisible','👻 隱形','看不到我'],['clone','👥 分身術','分身！'],['giant','🦣 變超大','變大！'],['tiny','🐜 變超小','變小～'],['fire','🔥 噴火','火焰球！'],['ice','❄️ 冰凍','結冰！'],['bolt','⚡ 放電','十萬伏特！'],['speed','💨 超級快','咻咻咻！'],['teleport','🌀 瞬間移動','瞬移！'],['mind','🔮 念力','飄起來～'],['shield','🛡️ 防護罩','擋住！'],['heal','💚 治癒','不痛不痛'],['stretch','🪢 橡皮身體','伸～長～'],['time','⏱️ 時間暫停','停！'],['rainbow','🌈 彩虹光','彩虹衝擊！'],['water','💧 控水','大水柱！'],['plant','🌱 讓花長出來','開花吧！'],['magnet','🧲 磁鐵','吸過來！'],['music','🎵 唱歌魔力','啦啦啦～']];
const circ=(g,x,y,r,c)=>{if(r<=0)return;g.beginPath();g.arc(x,y,r,0,T2);g.fillStyle=c;g.fill()};
const line=(g,p,w,c)=>{g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()};
const star=(g,x,y,r,c,a=0)=>{g.beginPath();for(let i=0;i<10;i++){const q=i*PI/5-PI/2+a,d=i%2?r*.45:r;g.lineTo(x+C(q)*d,y+S(q)*d)}g.closePath();g.fillStyle=c;g.fill()};
const emo=(g,ch,x,y,s)=>{g.font=Math.round(s)+'px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(ch,x,y)};
let buf;
/* 把角色先畫到另一張畫布上再染色 */
function tinted(g,drawSelf,color,alpha=1){const c=g.canvas;if(!buf)buf=document.createElement('canvas');if(buf.width!==c.width||buf.height!==c.height){buf.width=c.width;buf.height=c.height}const b=buf.getContext('2d');b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,buf.width,buf.height);b.setTransform(g.getTransform());drawSelf(b);b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-atop';b.globalAlpha=alpha;b.fillStyle=color;b.fillRect(0,0,buf.width,buf.height);b.globalAlpha=1;
 g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(buf,0,0);g.restore()}
const around=(g,foot,cx,sx,sy,f)=>{g.save();g.translate(cx,foot);g.scale(sx,sy);g.translate(-cx,-foot);f(g);g.restore()};
/* 每個超能力：(g,t,盒子,畫角色,大招強度) */
const P={
 fly(g,t,{cx,foot,w,h},me,u){const up=h*(.22+.3*u)+S(t*3)*h*.05,f=S(t*7)*w*.06;g.save();g.translate(S(t*1.8)*w*.25*u,-up);g.beginPath();g.moveTo(cx-w*.22,foot-h*.68);g.lineTo(cx+w*.22,foot-h*.68);g.quadraticCurveTo(cx+w*.55,foot-h*.2,cx+w*.6+f,foot+h*.06);g.quadraticCurveTo(cx,foot-h*.1+f,cx-w*.6+f,foot+h*.06);g.quadraticCurveTo(cx-w*.55,foot-h*.2,cx-w*.22,foot-h*.68);g.fillStyle='#e03131';g.fill();g.lineWidth=mx(2,w*.02);g.strokeStyle=INK;g.stroke();me(g);g.restore();for(let i=0;i<3;i++){const v=frac(t*2+i/3);g.globalAlpha=1-v;line(g,[[cx-w*.3+i*w*.3,foot-up+v*h*.2],[cx-w*.3+i*w*.3,foot-up+v*h*.2+h*.12]],mx(3,w*.025),'#fff');g.globalAlpha=1}},
 invisible(g,t,{cx,foot,w,h},me,u){g.save();g.globalAlpha=u?.04+.05*A(S(t*5)):.18+.5*A(S(t*1.6));me(g);g.restore();for(let i=0;i<6;i++){const v=frac(t*.7+i*.618);g.globalAlpha=S(v*PI);star(g,cx+S(i*7.1)*w*.5,foot-h*frac(i*.37+.1),w*.05,'#fff');g.globalAlpha=1}},
 clone(g,t,{cx,foot,w,h},me,u){const n=u?3:1;for(let i=n;i>=1;i--)for(const k of[-1,1]){g.save();g.globalAlpha=.75-i*.16;g.translate(k*i*w*(.45+.06*S(t*5+i)),-A(S(t*6+i*k))*h*.08);around(g,foot,cx,1-i*.1,1-i*.1,me);g.restore()}me(g)},
 giant(g,t,{cx,foot,w,h},me,u){const s=1.35+.4*u+S(t*4)*.03;around(g,foot,cx,s,s,me);if(u)for(const k of[-1,1])for(let i=0;i<4;i++){const v=frac(t*2+i*.27);circ(g,cx+k*(w*.6+v*w*.5),foot-v*h*.12,w*.07*(1-v),'#ced4da')}},
 tiny(g,t,{cx,foot,w,h},me,u){const s=.45-.2*u;g.save();g.translate(S(t*5)*w*.2*u,-A(S(t*8))*h*.12);around(g,foot,cx,s,s,me);g.restore();for(const k of[-1,1])line(g,[[cx+k*w*.45,foot-h*.75],[cx+k*w*.25,foot-h*.55]],mx(3,w*.03),'#4263eb')},
 fire(g,t,{cx,foot,w,h},me,u){for(let i=0;i<14;i++){const v=frac(t*1.4+i*.618);g.globalAlpha=1-v;const x=cx+S(i*5.3)*w*.5,y=foot-v*h*1.1;circ(g,x,y,w*.1*(1-v),'#ff922b');circ(g,x,y,w*.055*(1-v),'#ffd43b');g.globalAlpha=1}me(g);if(u)for(let i=0;i<3;i++){const v=frac(t*1.1+i/3),x=cx+w*.4+v*w*1.9,y=foot-h*.55-S(v*PI)*h*.25,r=w*.17;for(let j=4;j>0;j--){g.globalAlpha=.18*(5-j);circ(g,x-j*w*.11,y,r*(1-j*.15),'#ff922b')}g.globalAlpha=1;circ(g,x,y,r,'#ff6b00');circ(g,x,y,r*.6,'#ffd43b')}},
 ice(g,t,{cx,foot,w,h},me,u){tinted(g,me,'#a5d8ff',.3);for(let i=0;i<10+u*20;i++){const v=frac(t*.5+i*.618),x=cx+S(i*4.7)*w*(.7+u),y=foot-h*1.15+v*h*1.15,r=w*.04;for(let j=0;j<3;j++){const q=j*PI/3+t;line(g,[[x-C(q)*r,y-S(q)*r],[x+C(q)*r,y+S(q)*r]],mx(2,w*.015),'#e7f5ff')}}if(u){for(let i=0;i<7;i++){const x=cx-w*.6+i*w*.2,hh=h*(.12+.18*frac(i*.7))*u;g.beginPath();g.moveTo(x-w*.09,foot);g.lineTo(x,foot-hh);g.lineTo(x+w*.09,foot);g.closePath();g.fillStyle='rgba(165,216,255,.9)';g.fill();g.lineWidth=2;g.strokeStyle='#1c7ed6';g.stroke()}}},
 bolt(g,t,{cx,foot,w,h},me,u){g.save();g.translate(S(t*40)*w*.012,0);me(g);g.restore();const n=u?9:4,k=Math.floor(t*12);for(let i=0;i<n;i++){const q=frac((i+k)*.618)*T2,p=[];for(let j=0;j<5;j++){const d=w*(.45+j*(.09+u*.08));p.push([cx+C(q)*d+(j%2?1:-1)*w*.07,foot-h*.5+S(q)*d*h/w*.8])}line(g,p,mx(4,w*.045),'#fab005');line(g,p,mx(2,w*.018),'#fff')}},
 speed(g,t,{cx,foot,w,h},me,u){const x=S(t*(4+u*5))*w*(.5+u*.7),d=C(t*(4+u*5))>0?1:-1;for(let i=3;i>=1;i--){g.save();g.globalAlpha=.16*(4-i);g.translate(x-d*i*w*.22,0);me(g);g.restore()}g.save();g.translate(x,0);me(g);g.restore();for(let i=0;i<6;i++){const y=foot-h*(.1+i*.15),v=frac(t*3+i*.4);line(g,[[x+cx-d*(w*.6+v*w*.6),y],[x+cx-d*(w*.95+v*w*.6),y]],mx(3,w*.022),'#fff')}},
 teleport(g,t,{cx,foot,w,h},me,u){const r=1.1+u,v=frac(t*r),k=Math.floor(t*r)%3-1,o=v<.15?v/.15:v>.85?(1-v)/.15:1,x=k*w*(.5+u*.6);for(const j of[-1,0,1]){g.beginPath();g.ellipse(cx+j*w*(.5+u*.6),foot,w*.35,h*.06,0,0,T2);g.fillStyle=j===k?'#9775fa':'rgba(151,117,250,.35)';g.fill()}g.save();g.translate(x,0);g.globalAlpha=mx(.05,o);around(g,foot,cx,mx(.15,o),2-o,me);g.restore();for(let i=0;i<8;i++){const q=i*T2/8+t*4;circ(g,x+cx+C(q)*w*.5*(1-o+.5),foot-h*.5+S(q)*h*.5,w*.03*(1-o+.3),'#b197fc')}},
 mind(g,t,{cx,foot,w,h},me,u){for(let i=1;i<=3;i++){const v=frac(t*.9+i/3);g.globalAlpha=1-v;g.beginPath();g.ellipse(cx,foot-h*.85,w*(.2+v*(.5+u*.6)),h*(.1+v*(.2+u*.3)),0,0,T2);g.lineWidth=mx(3,w*.025);g.strokeStyle='#ae3ec9';g.stroke();g.globalAlpha=1}me(g);['📕','🍎','⚽','✏️','🧸'].forEach((e,i)=>{const q=t*1.5+i*T2/5;emo(g,e,cx+C(q)*w*(.75+u*.3),foot-h*.55+S(q)*h*.3-u*h*.2,w*.17)})},
 shield(g,t,{cx,foot,w,h},me,u){me(g);const rx=w*(.66+u*.25)+S(t*5)*w*.015,ry=h*(.62+u*.2),cy=foot-h*.5;g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,T2);g.fillStyle='rgba(116,192,252,.25)';g.fill();g.lineWidth=mx(4,w*.035);g.strokeStyle='#4dabf7';g.stroke();g.beginPath();g.ellipse(cx,cy,rx*.8,ry*.8,0,PI*1.1,PI*1.4);g.strokeStyle='#fff';g.stroke();const q=t*2.3,px=cx+C(q)*rx,py=cy+S(q)*ry,v=frac(t*1.5);emo(g,'☄️',cx+C(q)*rx*(1.6-v*.6),cy+S(q)*ry*(1.6-v*.6),w*.2);if(v>.8)star(g,cx+C(q)*rx,cy+S(q)*ry,w*.14,'#ffd43b',t)},
 heal(g,t,{cx,foot,w,h},me,u){g.save();g.globalAlpha=.35+.2*S(t*4);g.beginPath();g.ellipse(cx,foot,w*(.6+u*.6),h*(.1+u*.05),0,0,T2);g.fillStyle='#69db7c';g.fill();g.restore();me(g);for(let i=0;i<8+u*12;i++){const v=frac(t*.6+i*.618),x=cx+S(i*6.1)*w*(.6+u*.7),y=foot-v*h*1.15,r=w*.055;g.globalAlpha=1-v*v;line(g,[[x-r,y],[x+r,y]],r*.75,'#2f9e44');line(g,[[x,y-r],[x,y+r]],r*.75,'#2f9e44');g.globalAlpha=1}},
 stretch(g,t,{cx,foot,w,h},me,u){const v=S(t*3),m=Math.floor(t*3/PI)%2;around(g,foot,cx,m?1+A(v)*(.6+u*.6):1-A(v)*.2,m?1-A(v)*.25:1+A(v)*(.5+u*.5),me)},
 time(g,t,{cx,foot,w,h},me,u){me(g);const x=cx,y=foot-h-w*.22,r=w*.2;circ(g,x,y,r*1.15,INK);circ(g,x,y,r,'#fff');for(let i=0;i<12;i++){const q=i*PI/6;circ(g,x+C(q)*r*.78,y+S(q)*r*.78,r*.06,INK)}const q=u?-PI/2:t*5;line(g,[[x,y],[x+C(q)*r*.7,y+S(q)*r*.7]],r*.13,'#e03131');line(g,[[x,y],[x+C(q/12)*r*.45,y+S(q/12)*r*.45]],r*.16,INK)},
 rainbow(g,t,{cx,foot,w,h},me,u){const cy=foot-h*.5;RB.forEach((c,i)=>{g.beginPath();g.arc(cx,cy,w*(.85+u*.4-i*.05),PI,T2);g.lineWidth=w*.052;g.strokeStyle=c;g.stroke()});tinted(g,me,RB[Math.floor(t*5)%6],.25);if(u)RB.forEach((c,i)=>{const y=cy-h*.15+i*h*.06;line(g,[0,1,2,3,4,5,6].map(j=>[cx+w*.4+j*w*.28,y+S(t*9-j+i*.3)*h*.03]),mx(4,h*.055),c)})},
 water(g,t,{cx,foot,w,h},me,u){me(g);for(const k of[-1,1]){const n=14;for(let i=0;i<n;i++){const v=frac(t*.9+i/n),x=cx+k*(w*.4+v*w*(.45+u*.5)),y=foot-S(v*PI)*h*(.7+u*.6);circ(g,x,y,w*.07*(1-v*.5),'#4dabf7');circ(g,x-w*.015,y-w*.015,w*.022,'#e7f5ff')}}g.beginPath();g.moveTo(cx-w*(.8+u*.5),foot);for(let i=0;i<=12;i++){const x=cx-w*(.8+u*.5)+i*w*(1.6+u)/12;g.lineTo(x,foot-h*(.05+u*.1)-S(t*6+i)*h*.025)}g.lineTo(cx+w*(.8+u*.5),foot);g.closePath();g.fillStyle='rgba(77,171,247,.7)';g.fill()},
 plant(g,t,{cx,foot,w,h},me,u){me(g);const n=5+Math.round(u*6);for(let i=0;i<n;i++){const k=i%2?1:-1,x=cx+k*w*(.3+(i>>1)*.2),v=mn(1,frac(t*.3+i*.13)*2),hh=h*(.12+frac(i*.71)*.22)*v;line(g,[[x,foot],[x+S(t*2+i)*w*.04,foot-hh]],mx(3,w*.028),'#2f9e44');const fx=x+S(t*2+i)*w*.04,fy=foot-hh,r=w*.055*v;for(let j=0;j<5;j++){const q=j*T2/5+t;circ(g,fx+C(q)*r,fy+S(q)*r,r*.8,RB[i%6])}circ(g,fx,fy,r*.65,'#fff3bf')}},
 magnet(g,t,{cx,foot,w,h},me,u){me(g);emo(g,'🧲',cx,foot-h-w*.2,w*.35);['🔩','🪙','🔑','📎','🥄','⚙️'].forEach((e,i)=>{const v=frac(t*.6+i/6),q=i*2.4,d=(1-v)*w*(1.3+u*.8);g.globalAlpha=mn(1,v*4);emo(g,e,cx+C(q)*d,foot-h*.6+S(q)*d*.6,w*.17*(1-v*.5));g.globalAlpha=1})},
 music(g,t,{cx,foot,w,h},me,u){g.save();g.translate(S(t*4)*w*.07,0);around(g,foot,cx,1,1+S(t*8)*.04,me);g.restore();for(let i=0;i<8+u*10;i++){const v=frac(t*.55+i*.618),k=i%2?1:-1;g.globalAlpha=1-v;emo(g,i%3?'🎵':'🎶',cx+k*(w*.35+v*w*(.6+u*.6)),foot-h*(.5+v*.6)+S(t*4+i)*h*.05,w*.17);g.globalAlpha=1}},
 /* 被別人影響時用 */
 frozen(g,t,{cx,foot,w,h},me){tinted(g,me,'#74c0fc',.55);g.beginPath();g.roundRect(cx-w*.58,foot-h*1.08,w*1.16,h*1.1,w*.1);g.fillStyle='rgba(208,235,255,.4)';g.fill();g.lineWidth=mx(3,w*.025);g.strokeStyle='#4dabf7';g.stroke();line(g,[[cx-w*.42,foot-h*.7],[cx-w*.42,foot-h*.95],[cx-w*.2,foot-h*.95]],mx(3,w*.03),'#fff')},
 stopped(g,t,box,me){tinted(g,me,'#868e96',.75)}
};
function draw(g,key,t,box,drawSelf,u=0){g.save();(P[key]||((g,t,b,me)=>me(g)))(g,t,box,drawSelf,u);g.restore()}
/* 英雄裝：披風、面罩、徽章。suit={cape:顏色|null,mask:'eye'|'goggle'|'star'|null,badge:'star'|'heart'|'bolt'|'drop'|'leaf'|null,mu,mv,bu,bv}
   mu,mv,bu,bv 是面罩和徽章在角色框裡的位置（0~1） */
function suit(g,t,{cx,foot,w,h},s,drawSelf){const at=(u,v)=>[cx-w/2+u*w,foot-h+v*h],lw=mx(2,w*.022);g.save();
 if(s.cape){const top=foot-h*.66,f=S(t*5)*w*.07;g.beginPath();g.moveTo(cx-w*.2,top);g.lineTo(cx+w*.2,top);g.quadraticCurveTo(cx+w*.5,foot-h*.25,cx+w*.58+f,foot-h*.03);g.quadraticCurveTo(cx,foot-h*.14+f,cx-w*.58+f,foot-h*.03);g.quadraticCurveTo(cx-w*.5,foot-h*.25,cx-w*.2,top);g.fillStyle=s.cape;g.fill();g.lineWidth=lw;g.strokeStyle=INK;g.stroke()}
 drawSelf(g);
 if(s.mask){const[x,y]=at(s.mu??.5,s.mv??.2),d=w*.11,r=w*.085;g.lineWidth=lw;g.strokeStyle=INK;
  if(s.mask==='eye'){g.beginPath();g.ellipse(x,y,w*.24,r*.95,0,0,T2);g.fillStyle='#364fc7';g.fill();g.stroke();for(const k of[-1,1]){circ(g,x+k*d,y,r*.55,'#fff');circ(g,x+k*d,y,r*.28,INK)}}
  else if(s.mask==='goggle'){line(g,[[x-w*.3,y],[x+w*.3,y]],r*.45,'#495057');for(const k of[-1,1]){circ(g,x+k*d,y,r*1.05,INK);circ(g,x+k*d,y,r*.8,'#99e9f2');circ(g,x+k*d-r*.25,y-r*.25,r*.22,'#fff')}}
  else{for(const k of[-1,1]){star(g,x+k*d*1.15,y,r*1.5,INK);star(g,x+k*d*1.15,y,r*1.15,'#ffd43b');circ(g,x+k*d*1.15,y,r*.4,INK)}line(g,[[x-r*.5,y],[x+r*.5,y]],lw,INK)}}
 if(s.badge){const[x,y]=at(s.bu??.5,s.bv??.55),r=w*.13;circ(g,x,y,r*1.15,INK);circ(g,x,y,r,'#fff');
  if(s.badge==='star')star(g,x,y,r*.85,'#fab005');else if(s.badge==='heart'){g.beginPath();g.moveTo(x,y+r*.6);g.bezierCurveTo(x-r*1.1,y-r*.15,x-r*.45,y-r*.9,x,y-r*.25);g.bezierCurveTo(x+r*.45,y-r*.9,x+r*1.1,y-r*.15,x,y+r*.6);g.fillStyle='#f03e3e';g.fill()}
  else{g.beginPath();if(s.badge==='bolt')[[.15,-.8],[-.45,.15],[0,.1],[-.15,.8],[.45,-.15],[0,-.1]].forEach(([a,b],i)=>i?g.lineTo(x+a*r,y+b*r):g.moveTo(x+a*r,y+b*r));else if(s.badge==='drop'){g.moveTo(x,y-r*.8);g.quadraticCurveTo(x+r*.8,y+r*.15,x,y+r*.65);g.quadraticCurveTo(x-r*.8,y+r*.15,x,y-r*.8)}else{g.moveTo(x-r*.6,y+r*.6);g.quadraticCurveTo(x-r*.8,y-r*.7,x+r*.65,y-r*.65);g.quadraticCurveTo(x+r*.6,y+r*.7,x-r*.6,y+r*.6)}g.closePath();g.fillStyle={bolt:'#f59f00',drop:'#1c7ed6',leaf:'#2f9e44'}[s.badge];g.fill()}}
 g.restore()}
return{LIST,draw,suit,NAME:k=>LIST.find(p=>p[0]===k)}})();

window.RIG=RIG;
