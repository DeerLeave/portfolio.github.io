// Lossless WebP sprite sheets let playback, keyboard state and scrubbing share a single clock.
(()=>{
 'use strict';
 const $=(s,root=document)=>root.querySelector(s), all=(s,root=document)=>Array.from(root.querySelectorAll(s));
 const clips=JSON.parse($('#rp-data').textContent),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const t=(zh,en)=>document.documentElement.lang.startsWith('en')?en:zh;
 const paths='./assets/study/policy/', atlas=new Map();
 const player=$('#rp-player'),modal=$('#rp-dialog'),expand=$('#rp-expand'),place=$('#rp-holder');
 const sheet=id=>{
  if(!atlas.has(id)){
   const img=new Image();
   atlas.set(id,new Promise((resolve,reject)=>{img.onload=()=>resolve(img);img.onerror=reject;img.src=paths+id+'-frames.webp'}));
  }
  return atlas.get(id);
 };
 const names=['左下','向左','左上','向下','停留','向上','右下','向右','右上'];
 const enNames=['Down-left','Left','Up-left','Down','Idle','Up','Down-right','Right','Up-right'];
 const players=[];
 function create(box,id,isGame){
  const canvas=$('canvas',box),ctx=canvas.getContext('2d'),button=$(isGame?'#rp-play':'.rp-toggle',box);
  const seek=$('input',box),keys=all('kbd',box);
  const keyLabel=$(isGame?'#rp-last':'.rp-keys',box);
  const poster=isGame?$('.rp-image img',box):null;
  let data=clips[id],image=null,index=0,play=!reduce.matches&&!navigator.connection?.saveData;
  let visible=!('IntersectionObserver' in window),rate=1,clock=0,base=0,raf=0;
  function draw(){
   const cmd=data.keys[index];
   if(image){
    const {w,h,cols}=data;
    ctx.drawImage(image,index%cols*w,Math.floor(index/cols)*h,w,h,0,0,w,h);
    canvas.hidden=false;
    if(poster)poster.hidden=true;
   }
   seek.value=index;
   box.dataset.frame=index;
   box.dataset.keys=cmd;
   keys.forEach(k=>k.classList.toggle('active',cmd.includes(k.dataset.key)));
   const pretty=cmd.split('').join(' + ');
   if(!isGame){
    const action=cmd?pretty:t('停留','Idle');
    keyLabel.textContent=action;
    const n=Math.floor(index/data.wave)+1;
    const step=index%data.wave+1;
    const label=t(`第 ${n} 波 · 第 ${step} 步`,`Wave ${n} · Step ${step}`);
    $('.rp-wave',box).textContent=label;
    seek.setAttribute('aria-valuetext',label+' · '+action);
    return;
   }
   const steering=id==='snk';
   const stamp=(data.time[index]/1000).toFixed(2)+' s';
   $('#rp-t').textContent=stamp;
   keyLabel.textContent=steering?(cmd?'A · '+t('左转','Turn left'):t('松键直行','Go straight')):t('未按方向键','No key held');
   seek.setAttribute('aria-valuetext',stamp+' · '+keyLabel.textContent);
   if(steering){
    all('.rp-track span').forEach((s,i)=>s.classList.toggle('selected',i===(index<27?0:index<37?1:2)));
   }else{
    const ranks=data.scores[index].map((v,i)=>({v,i})).sort((a,b)=>b.v-a.v);
    all('.rp-score').forEach((row,j)=>{
     const {v,i}=ranks[j],value=(v/10).toFixed(1)+'%';
     $('span',row).textContent=t(names[i],enNames[i]);
     $('b',row).textContent=value;
     $('em',row).style.width=value;
    });
   }
  }
  function label(){
   button.classList.toggle('playing',play);
   const name=isGame?'':' · '+$('.rp-line strong',box).textContent;
   button.setAttribute('aria-label',(play?t('暂停回放','Pause playback'):t('播放回放','Play replay'))+name);
   if(isGame){
    $('#rp-rate').setAttribute('aria-label',t('播放速度','Playback speed')+' '+rate+'×');
    expand.setAttribute('aria-label',modal.open?t('关闭放大回放','Close enlarged replay'):t('放大回放','Expand replay'));
    const mark=all('.rp-tabs button').find(b=>b.dataset.shot===id).textContent;
    canvas.setAttribute('aria-label',mark+' · '+t('模型操作实录','Recorded model inputs'));
    poster.alt=canvas.getAttribute('aria-label');
   }
  }
  function tick(now){
   const elapsed=(Math.max(0,now-clock)*rate+base)%data.end;
   let next=index;
   if(data.time[next]>elapsed)next=0;
   while(next+1<data.time.length && data.time[next+1]<=elapsed)next++;
   if(index!==next){index=next;draw()}
   raf=requestAnimationFrame(tick);
  }
  function sync(){
   cancelAnimationFrame(raf);
   label();
   if(!image || !play || document.hidden || (!visible&&!(isGame&&modal.open)) || (!isGame&&modal.open))return;
   clock=performance.now();base=data.time[index];raf=requestAnimationFrame(tick);
  }
  function load(){
   const request=id;
   sheet(request).then(img=>{
    if(request!==id)return;
    image=img;draw();sync();
   },()=>{if(request===id){play=false;sync();box.classList.add('rp-unavailable')}});
  }
  function jump(i){index=Math.max(0,Math.min(i,data.time.length-1));play=false;draw();sync()}
  button.addEventListener('click',()=>{play=!play;sync()});
  seek.addEventListener('input',()=>jump(+seek.value));
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('loop-language',()=>{draw();sync()});
  reduce.addEventListener('change',()=>{if(reduce.matches){play=false;sync()}});
  if(!visible){
   new IntersectionObserver(entries=>{
    visible=entries.at(-1).isIntersecting;
    if(visible&&!image)load();
    sync();
   }).observe(box);
  }else load();
  if(isGame){
   function select(which,initial=false){
    id=which;data=clips[id];box.dataset.shot=id;
    const snk=id==='snk';
    seek.max=data.time.length-1;
    index=0;image=null;canvas.hidden=true;poster.hidden=false;
    poster.src=paths+id+'-first.webp';
    box.classList.remove('rp-unavailable');
    $('#rp-game').textContent=snk?'SNKRX　/　LV. 24':'BROTATO　/　STEAM';
    $('.rp-track').hidden=!snk;
    $('.rp-recalc').hidden=snk;
    all('#rp-note span').forEach((e,i)=>e.hidden=i!==Number(snk));
    all('[data-story]').forEach(el=>el.hidden=el.dataset.story!==id);
    all('.rp-tabs button').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.shot===id)));
    if(!initial)play=!reduce.matches&&!navigator.connection?.saveData;
    draw();sync();
    if(visible||!initial)load();
   }
   all('.rp-tabs button').forEach(el=>el.addEventListener('click',()=>select(el.dataset.shot)));
   all('.rp-cue').forEach(b=>b.addEventListener('click',()=>jump(Number(b.dataset.frame))));
   $('#rp-prev').addEventListener('click',()=>jump((index+data.time.length-1)%data.time.length));
   $('#rp-next').addEventListener('click',()=>jump((index+1)%data.time.length));
   $('#rp-rate').addEventListener('click',e=>{
    rate=rate===1 ? .5 : 1;e.currentTarget.textContent=rate+'×';sync();
   });
   select(id,true);
  }else{seek.max=data.time.length-1;draw();sync()}
  players.push(sync);
 }
 create(player,'bro2',true);
 all('[data-roll]').forEach(el=>create(el,el.dataset.roll,false));
 if(typeof modal.showModal!=='function')expand.hidden=true;
 expand.addEventListener('click',()=>{
  if(modal.open){modal.close();return}
  place.style.height=place.offsetHeight+'px';modal.append(player);modal.showModal();
  document.documentElement.classList.add('rp-enlarged');
  expand.focus({preventScroll:true});players.forEach(fn=>fn());
 });
 modal.addEventListener('close',()=>{
  place.append(player);place.style.height='';
  document.documentElement.classList.remove('rp-enlarged');
  expand.focus({preventScroll:true});players.forEach(fn=>fn());
 });
 modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
})();
