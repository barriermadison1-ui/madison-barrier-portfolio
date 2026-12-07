// Sticky section navigation follows reading position without moving focus.
(()=>{
 const nav=document.querySelector('.section-nav');
 if(!nav)return;
 const header=document.querySelector('.site-header');
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const sections=links.map(link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(item=>item.section);
 const headerInset=()=>getComputedStyle(header).position==='sticky'?Math.ceil(header.getBoundingClientRect().height):0;
 const measure=()=>{document.documentElement.style.setProperty('--site-header-height',`${headerInset()}px`);document.documentElement.style.setProperty('--section-nav-height',`${Math.ceil(nav.getBoundingClientRect().height)}px`);};
 measure();
 if('ResizeObserver' in window){const observer=new ResizeObserver(measure);observer.observe(header);observer.observe(nav);}
 let frame=0;
 let previousActive=null;
 const track=nav.querySelector('.section-nav-links');
 const update=()=>{
  frame=0;
  const threshold=headerInset()+nav.getBoundingClientRect().height+36;
  let active=sections[0];
  for(const item of sections)if(item.section.getBoundingClientRect().top<=threshold)active=item;
  for(const item of sections){if(item===active)item.link.setAttribute('aria-current','location');else item.link.removeAttribute('aria-current');}
  if(active&&active!==previousActive){
   previousActive=active;
   const bounds=active.link.getBoundingClientRect(),viewport=track.getBoundingClientRect();
   if(bounds.left<viewport.left+6)track.scrollLeft-=viewport.left+6-bounds.left;
   else if(bounds.right>viewport.right-6)track.scrollLeft+=bounds.right-(viewport.right-6);
  }
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
})();
