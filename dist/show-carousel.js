// Manual galleries support buttons, keyboard navigation, and touch swipes.
document.querySelectorAll('.show-carousel').forEach(carousel=>{
 const slides=[...carousel.querySelectorAll('.show-slide')];
 const count=carousel.querySelector('.slide-count');
 const previous=carousel.querySelector('[data-slide-prev]');
 const next=carousel.querySelector('[data-slide-next]');
 if(!slides.length||!count||!previous||!next)return;
 let index=0;
 carousel.tabIndex=0;
 count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');
 slides.forEach((slide,i)=>{slide.setAttribute('role','group');slide.setAttribute('aria-roledescription','slide');slide.setAttribute('aria-label',`${i+1} of ${slides.length}`);});
 const render=()=>{slides.forEach((slide,i)=>{slide.hidden=i!==index;});count.textContent=`${index+1} / ${slides.length}`;};
 const move=delta=>{index=(index+delta+slides.length)%slides.length;render();};
 previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 carousel.addEventListener('keydown',event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}
  if(event.key==='Home'||event.key==='End'){event.preventDefault();index=event.key==='Home'?0:slides.length-1;render();}
 });
 let touch=null;
 carousel.addEventListener('pointerdown',event=>{if(event.pointerType==='touch'&&event.target.closest('.show-slides'))touch={x:event.clientX,y:event.clientY};});
 carousel.addEventListener('pointerup',event=>{if(!touch)return;const dx=event.clientX-touch.x,dy=event.clientY-touch.y;touch=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)move(dx<0?1:-1);});
 carousel.addEventListener('pointercancel',()=>touch=null);
 render();
});
