/* Sparse pixel starfield behind the header: dots, crosses and four-point stars
   that fade in and out, drift slowly, and the odd shooting-star arc. */
(()=>{const cv=document.getElementById('stars');if(!cv)return;const cx=cv.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLS=['#b57aff','#9b30ff','#8f8f8f','#d9c2ff'];
let W=0,H=0,dpr=1,stars=[],comet=null,last=0,nextComet=2500;
const rnd=(a,b)=>a+Math.random()*(b-a);
function mk(born){let x,y,n=0;do{x=rnd(0,W);y=rnd(0,H)}while(box&&n++<30&&box.some(q=>x>q.x0&&x<q.x1&&y>q.y0&&y<q.y1));return{x,y,k:Math.random()<.5?0:Math.random()<.6?1:2,c:COLS[Math.random()*COLS.length|0],r:rnd(1,1.6),
 life:rnd(7000,15000),t:born?rnd(0,8000):0,vx:rnd(-2.2,2.2),vy:rnd(-1.4,1.4)}}
const wm=document.querySelector('h1.wm');let box=null;
function size(){const o=cv.parentElement.getBoundingClientRect();
 box=[...cv.parentElement.querySelectorAll('h1.wm svg,.eye,.lede,.counts')].map(el=>{const h=el.getBoundingClientRect();return{x0:h.left-o.left-12,y0:h.top-o.top-10,x1:h.right-o.left+12,y1:h.bottom-o.top+10}});
 const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr|0;cv.height=H*dpr|0;
 const n=Math.max(14,Math.round(W*H/10000));stars=Array.from({length:n},()=>mk(true))}
function draw(st,a){cx.globalAlpha=a;cx.fillStyle=cx.strokeStyle=st.c;const x=st.x,y=st.y;
 if(st.k===0){cx.beginPath();cx.arc(x,y,st.r*.8,0,6.2832);cx.fill();return}
 if(st.k===1){const l=st.r*3.2;cx.lineWidth=.9;cx.lineCap='round';cx.beginPath();cx.moveTo(x-l,y);cx.lineTo(x+l,y);cx.moveTo(x,y-l);cx.lineTo(x,y+l);cx.stroke();
  cx.beginPath();cx.arc(x,y,.9,0,6.2832);cx.fill();return}
 /* four-point sparkle with concave sides */
 const R=st.r*4.2,q=R*.16;cx.beginPath();cx.moveTo(x,y-R);cx.quadraticCurveTo(x+q,y-q,x+R,y);cx.quadraticCurveTo(x+q,y+q,x,y+R);cx.quadraticCurveTo(x-q,y+q,x-R,y);cx.quadraticCurveTo(x-q,y-q,x,y-R);cx.fill()}
function frame(now){const dt=Math.min(50,now-(last||now));last=now;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 for(const st of stars){st.t+=dt;st.x+=st.vx*dt/1000;st.y+=st.vy*dt/1000;
  let p=st.t/st.life;if(p>=1){Object.assign(st,mk(false));p=0}
  const a=still?.8:(.5-.5*Math.cos(2*Math.PI*p))*.9;const e=1;const inT=box&&box.some(q=>st.x>q.x0&&st.x<q.x1&&st.y>q.y0&&st.y<q.y1);if(!inT&&a*e>.02)draw(st,a*e)}
 if(!still){nextComet-=dt;
  if(!comet&&nextComet<=0){comet={x0:rnd(W*.1,W*.9),y0:rnd(H*.05,H*.5),r:rnd(W*.4,W*.9),a0:rnd(0,Math.PI*2),dir:Math.random()<.5?-1:1,t:0,d:rnd(1100,1800)};nextComet=rnd(6000,14000)}
  if(comet){comet.t+=dt;const p=comet.t/comet.d;if(p>=1)comet=null;else{
   const sweep=.55,head=comet.a0+comet.dir*sweep*p,tail=comet.a0+comet.dir*sweep*Math.max(0,p-.35);
   const ox=comet.x0-Math.cos(comet.a0)*comet.r,oy=comet.y0-Math.sin(comet.a0)*comet.r*.45;
   cx.save();cx.translate(ox,oy);cx.scale(1,.45);cx.beginPath();cx.arc(0,0,comet.r,Math.min(head,tail),Math.max(head,tail));cx.restore();
   cx.globalAlpha=Math.sin(Math.PI*p)*.55;cx.strokeStyle='#b57aff';cx.lineWidth=1.2;cx.lineCap='round';cx.stroke()}}}
 cx.globalAlpha=1;if(!still)requestAnimationFrame(frame)}
(document.fonts?document.fonts.ready:Promise.resolve()).then(size);size();addEventListener('resize',()=>{size();if(still)frame(0)});
if(still)frame(0);else requestAnimationFrame(frame);
})();
