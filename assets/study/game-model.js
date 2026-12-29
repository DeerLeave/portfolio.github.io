// The 36 raw observations are stored as a single lossless 6 × 6 atlas.
// Input summaries and scores update only at the eight logged decision times.
(()=>{
 const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
 for(const b of $$('.gl-pick button')){
  b.addEventListener('click',()=>{
   for(const other of b.parentElement.children){
    other.setAttribute('aria-pressed',String(other===b));
    document.getElementById(other.getAttribute('aria-controls')).hidden=other!==b;
   }
  });
 }
 const seq=JSON.parse($('#gl-steps').textContent);
 const main=$('#gl-game').getContext('2d'),views=$$('.gl-views canvas').map(c=>c.getContext('2d'));
 const play=$('#gl-play'),speed=$('#gl-speed'),steps=$$('.gl-timeline div button'),ranks=$$('.gl-scores>div');
 const film=new Image(),inputs=new Image(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const root='./assets/study/policy/';
 let frame=15,rate=.5,wants=location.hash!=='#model'&&!reduce.matches&&!navigator.connection?.saveData;
 let visible=!('IntersectionObserver' in window),timer,previous=-1;
 function paint(){
  const k=Math.floor(frame/5),item=seq[k];
  if(film.naturalWidth)main.drawImage(film,(frame%6)*128,Math.floor(frame/6)*72,128,72,0,0,128,72);
  if(k===previous)return;
  previous=k;
  if(inputs.naturalWidth)for(let i=0;i<2;i++)views[i].drawImage(inputs,0,(2*k+i)*18,32,18,0,0,32,18);
  const time=item.t.toFixed(1)+' s';
  $('#gl-time').textContent=time;
  $('#gl-input-time').textContent=time;
  item.change.forEach((v,i)=>{
   const u=Math.min(1,v/.45),c=views[2];
   c.fillStyle=`rgb(${15+Math.round(96*u*u)},${29+Math.round(218*u)},${60+Math.round(136*u)})`;
   c.fillRect(i%10,Math.floor(i/10),1,1);
  });
  steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)));
  ranks.forEach((row,i)=>{
   row.classList.toggle('on',i===item.turn);
   const pct=(100*item.dist[i]).toFixed(1)+'%';
   row.querySelector('strong').textContent=pct;
   row.querySelector('em').style.width=pct;
  });
 }
 function advance(){
  frame=frame===35?0:frame+1;
  paint();
  schedule();
 }
 function schedule(){
  clearTimeout(timer);
  // The final decision has one captured frame. Hold it for its full decision interval.
  if(film.naturalWidth && wants && visible && !document.hidden)
   timer=setTimeout(advance,(frame===35?500:100)/rate);
 }
 function control(){
  const en=document.documentElement.lang.startsWith('en');
  play.setAttribute('aria-label',wants?(en?'Pause replay':'暂停回放'):(en?'Play replay':'播放回放'));
  play.querySelector('span').textContent=wants?'Ⅱ':'▶';
  speed.setAttribute('aria-label',(en?'Playback speed, ':'播放速度，')+speed.textContent);
  schedule();
 }
 steps.forEach((button,k)=>button.addEventListener('click',()=>{
  wants=false;frame=k*5;paint();control();
 }));
 $('#gl-right').addEventListener('click',()=>{wants=false;frame=15;paint();control()});
 play.addEventListener('click',()=>{wants=!wants;control()});
 speed.addEventListener('click',()=>{rate=rate===.5?1:.5;speed.textContent=rate+'×';control()});
 reduce.addEventListener('change',()=>{if(reduce.matches){wants=false;control()}});
 window.addEventListener('hashchange',()=>{if(location.hash==='#model'){wants=false;frame=15;paint();control()}});
 document.addEventListener('loop-language',control);
 document.addEventListener('visibilitychange',schedule);
 if(!visible)new IntersectionObserver(entries=>{
  visible=entries.some(e=>e.isIntersecting);schedule();
 },{rootMargin:'0px'}).observe($('.gl-console'));
 inputs.onload=()=>{previous=-1;paint()};
 film.onload=()=>{paint();control()};
 inputs.src=root+'inputs.png';
 film.src=root+'samples.png';
 paint();control();
})();
