import {ScrollTrigger} from 'gsap/ScrollTrigger';

// GSAP refresh temporarily scrollTo(0) then restores. On mobile (momentum scroll +
// html { scroll-behavior:smooth }), the restore can fail and the page sticks at top.
let configured=false;
let scrolling=false;
let pending=false;
let settleTimer=0;
let hooked=false;

function configure(){
 if(configured||typeof window==='undefined')return;
 configured=true;
 try{ScrollTrigger.config({ignoreMobileResize:true});}catch{}
}

function hookScroll(){
 if(hooked||typeof window==='undefined')return;
 hooked=true;
 addEventListener('scroll',()=>{
  scrolling=true;
  clearTimeout(settleTimer);
  settleTimer=setTimeout(()=>{
   scrolling=false;
   if(pending){pending=false;flushRefresh();}
  },160);
 },{passive:true});
}

function flushRefresh(){
 configure();
 const html=document.documentElement;
 const y=window.scrollY||window.pageYOffset||0;
 const x=window.scrollX||window.pageXOffset||0;
 const prev=html.style.scrollBehavior;
 html.style.scrollBehavior='auto';
 try{
  ScrollTrigger.refresh();
 }finally{
  if(Math.abs((window.scrollY||0)-y)>1||Math.abs((window.scrollX||0)-x)>1){
   window.scrollTo({top:y,left:x,behavior:'instant'});
  }
  html.style.scrollBehavior=prev;
 }
}

export function safeScrollTriggerRefresh(){
 if(typeof window==='undefined')return;
 hookScroll();
 if(scrolling){pending=true;return;}
 flushRefresh();
}
