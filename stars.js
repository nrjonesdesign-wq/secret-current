/* Sparse pixel starfield behind the header: dots, crosses and four-point stars
   that fade in and out, drift slowly, and the odd shooting-star arc. */
(()=>{const cv=document.getElementById('stars');if(!cv)return;const cx=cv.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLS=['#b57aff','#9b30ff','#8f8f8f','#d9c2ff'];
let W=0,H=0,dpr=1,stars=[],comet=null,last=0,nextComet=2500;
const rnd=(a,b)=>a+Math.random()*(b-a);
function mk(born){let x,y,n=0;do{x=rnd(0,W);y=rnd(0,H)}while(box&&n++<20&&x>box.x0&&x<box.x1&&y>box.y0&&y<box.y1);return{x,y,k:Math.random()<.5?0:Math.random()<.6?1:2,c:COLS[Math.random()*COLS.length|0],
 life:rnd(4000,11000),t:born?rnd(0,8000):0,vx:rnd(-3,3),vy:rnd(-2,2)}}
const wm=document.querySelector('h1.wm');let box=null;
function size(){const hd=cv.parentElement,h=wm.getBoundingClientRect(),o=hd.getBoundingClientRect(),mb=parseFloat(getComputedStyle(wm).marginBottom)||0;
 cv.style.height=(h.bottom-o.top+mb*.8)+'px';box={x0:h.left-o.left-10,y0:h.top-o.top-8,x1:h.right-o.left+10,y1:h.bottom-o.top+8};
 const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr|0;cv.height=H*dpr|0;
 const n=Math.max(10,Math.round(W*H/7000));stars=Array.from({length:n},()=>mk(true))}
function px(x,y,s){cx.fillRect(Math.round(x)-s/2|0,Math.round(y)-s/2|0,s,s)}
function draw(st,a){cx.globalAlpha=a;cx.fillStyle=st.c;const u=2;
 if(st.k===0)px(st.x,st.y,u);
 else if(st.k===1){for(let i=-2;i<=2;i++){px(st.x+i*u,st.y,u);if(i)px(st.x,st.y+i*u,u)}}
 else{for(let i=-3;i<=3;i++){px(st.x+i*u,st.y,u);if(i)px(st.x,st.y+i*u,u)}px(st.x-u,st.y-u,u);px(st.x+u,st.y-u,u);px(st.x-u,st.y+u,u);px(st.x+u,st.y+u,u)}}
function frame(now){const dt=Math.min(64,now-(last||now));last=now;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 for(const st of stars){st.t+=dt;st.x+=st.vx*dt/1000;st.y+=st.vy*dt/1000;
  let p=st.t/st.life;if(p>=1){Object.assign(st,mk(false));p=0}
  const a=still?.8:Math.sin(Math.PI*p)**1.5*.9;const e=Math.min(1,(H-st.y)/(H*.25));if(a*e>.02)draw(st,a*e)}
 if(!still){nextComet-=dt;
  if(!comet&&nextComet<=0){comet={x0:rnd(W*.1,W*.9),y0:rnd(H*.05,H*.5),r:rnd(W*.4,W*.9),a0:rnd(0,Math.PI*2),dir:Math.random()<.5?-1:1,t:0,d:rnd(1100,1800)};nextComet=rnd(6000,14000)}
  if(comet){comet.t+=dt;const p=comet.t/comet.d;if(p>=1)comet=null;else{
   const sweep=.55,head=comet.a0+comet.dir*sweep*p,tail=comet.a0+comet.dir*sweep*Math.max(0,p-.35);
   const ox=comet.x0-Math.cos(comet.a0)*comet.r,oy=comet.y0-Math.sin(comet.a0)*comet.r*.45;
   cx.save();cx.translate(ox,oy);cx.scale(1,.45);cx.beginPath();cx.arc(0,0,comet.r,Math.min(head,tail),Math.max(head,tail));cx.restore();
   cx.globalAlpha=Math.sin(Math.PI*p)*.55;cx.strokeStyle='#b57aff';cx.lineWidth=1.5;cx.stroke()}}}
 cx.globalAlpha=1;if(!still)requestAnimationFrame(frame)}
(document.fonts?document.fonts.ready:Promise.resolve()).then(size);size();addEventListener('resize',()=>{size();if(still)frame(0)});
if(still)frame(0);else requestAnimationFrame(frame);
})();
