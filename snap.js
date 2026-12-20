/* Section lock for the top of the page: hero -> Start here -> pinned menu bar.
   After each scroll gesture settles above the map, glide to the next section in the
   direction of travel (or back, if the move was tiny). Below the menu bar, scrolling is free. */
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)');
const pts=()=>{const y=el=>el?Math.round(el.getBoundingClientRect().top+scrollY):null;
 return [0,y(document.getElementById('start')),y(document.querySelector('.snap-dock'))].filter(v=>v!=null)};
let anchor=0,touching=false,timer=0,gliding=false,glideTo=null,prog=false,mine=false;
/* jumps made by the page itself (Start here buttons, the menu) are respected, not pulled back */
const siv=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(...a){prog=true;return siv.apply(this,a)};
const sto=window.scrollTo.bind(window);window.scrollTo=function(...a){if(!mine)prog=true;return sto(...a)};
function settle(){
 if(touching||gliding)return;
 const P=pts(),last=P[P.length-1],y=scrollY;
 if(prog){prog=false;anchor=y>last+2?null:nearest(P,y);return}
 if(y>last+2&&(anchor==null||anchor>=last-2)){anchor=null;return} // in the map and below: free scrolling
 // (a flick that starts in the hero or Start here and overshoots is still caught below)
 if(anchor==null)anchor=last;                       // came up from below: treat the bar as where we were
 const d=y-anchor;let target;
 if(Math.abs(d)<3){anchor=nearest(P,y);if(Math.abs(anchor-y)>2)go(anchor);return}
 const vh=innerHeight,small=Math.abs(d)<vh*.12;
 if(small)target=anchor;
 else if(d>0)target=P.find(v=>v>anchor+2)??last;
 else target=[...P].reverse().find(v=>v<anchor-2)??0;
 // one section per swipe: even a hard flick stops at the very next section
 go(target);
}
const nearest=(P,y)=>P.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);
function go(t){anchor=t;if(Math.abs(scrollY-t)<2)return;gliding=true;glideTo=t;
 mine=true;scrollTo({top:t,behavior:still.matches?'auto':'smooth'});mine=false;
 const done=()=>{gliding=false;glideTo=null};
 const chk=()=>{if(Math.abs(scrollY-t)<2)done();else if(gliding)setTimeout(chk,80)};setTimeout(chk,80);setTimeout(done,1400)}
addEventListener('touchstart',()=>{touching=true;gliding=false;prog=false},{passive:true});
addEventListener('touchend',()=>{touching=false;clearTimeout(timer);timer=setTimeout(settle,140)},{passive:true});
addEventListener('touchcancel',()=>{touching=false},{passive:true});
addEventListener('wheel',()=>{gliding=false;prog=false},{passive:true});
addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(settle,gliding?400:160)},{passive:true});
// links and buttons that jump the page (Start here, menu) set a new anchor instead of being pulled back
addEventListener('hashchange',()=>{anchor=null});
window.SCsnap={reset:()=>{anchor=null}};
})();
