// Keep the card lightweight until the reader hovers or presses Play.
document.addEventListener('DOMContentLoaded',()=>{
 const cards=document.querySelectorAll('.ar-preview');
 if(!cards.length)return;
 for(const card of cards){
 const button=card.querySelector('.ar-play'),image=card.querySelector('img'),box=image.parentElement;
 const still=image.getAttribute('src'),motion=card.dataset.preview;
 const originalAlt=[image.dataset.origalt||image.alt,image.dataset.alt||image.alt];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const style=document.createElement('style');
 style.textContent='.ar-preview .ar-play{display:grid;place-items:center;position:absolute;width:42px;height:42px;background:#071529dc;color:white;border:1px solid #ffffff60;z-index:2}.ar-preview .ar-play:hover{background:var(--action)}.ar-preview img{object-fit:cover!important}.ar-preview .work-card{height:100%}';
 if(card===cards[0]) document.head.appendChild(style);
 const label=()=>{
  const en=document.documentElement.lang==='en';
  if(card.dataset.motionZh)image.alt=active?(en?card.dataset.motionEn:card.dataset.motionZh):originalAlt[en?1:0];
  button.setAttribute('aria-label',active?(en?'Stop preview':'暂停预览'):(en?'Play preview':'播放预览'));
 };
 let active=false,held=false,blocked=false,intent=0;
 function set(play){
  active=play;card.classList.toggle("preview-playing",play);
  if(image.getAttribute('src')!==(play?motion:still))image.src=play?motion:still;
  button.querySelector('path')?.setAttribute('d',play?'M8 5v14M16 5v14':'M6 3l14 9-14 9z');
  button.setAttribute('aria-pressed',String(play));label();
 }
 function position(){
  const c=card.getBoundingClientRect(),b=box.getBoundingClientRect();
  // The policy chart occupies the right side of this particular image.
  if(motion.endsWith('/policy/steering-live.webp')){
   button.style.top=(b.bottom-c.top-b.height*.115-42)+'px';
   button.style.left=(b.left-c.left+b.width*.668-42)+'px';
   return;
  }
  button.style.top=(b.top-c.top+12)+'px';
  button.style.left=(b.right-c.left-54)+'px';
 }
 const observer=new ResizeObserver(position);observer.observe(card);observer.observe(box);
 card.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse'&&!blocked&&!reduce.matches&&!navigator.connection?.saveData&&matchMedia('(hover:hover)').matches)intent=setTimeout(()=>set(true),120);
 });
 card.addEventListener('pointerleave',()=>{clearTimeout(intent);blocked=false;if(!held)set(false)});
 button.addEventListener('click',()=>{clearTimeout(intent);held=!active;blocked=active;set(held)});
 document.addEventListener('loop-language',()=>{label();requestAnimationFrame(position)});
 const stop=()=>{clearTimeout(intent);held=false;set(false)};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 reduce.addEventListener('change',stop);
 new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop()}).observe(card);
 image.addEventListener('error',()=>{if(active){stop();button.hidden=true}});
 button.hidden=false;position();set(false);
 }
});
