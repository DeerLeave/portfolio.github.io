// No video or player dependency. Only the selected shot in view loads its motion file.
document.addEventListener('DOMContentLoaded',()=>{
 const one=(s,el=document)=>el.querySelector(s),all=(s,el=document)=>Array.from(el.querySelectorAll(s));
 const local=(zh,en)=>document.documentElement.lang==='en'?en:zh;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const auto=()=>!reduce.matches&&!navigator.connection?.saveData;
 const buttons=(btn,on,name='')=>{
  btn.setAttribute('aria-pressed',String(on));
  btn.setAttribute('aria-label',(on?local('暂停','Pause'):local('播放','Play'))+(name?' · '+name:''));
 };
 for(const group of all('.ar-switch')){
  const options=all('[data-choice]',group);
  function activate(target){
   for(const b of options){
    const current=b===target;
    b.setAttribute('aria-pressed',String(current));
    document.getElementById(b.getAttribute('aria-controls')).hidden=!current;
   }
  }
  options.forEach((btn,i)=>{
   btn.onclick=()=>activate(btn);
   btn.onkeydown=e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();
    const target=options[(i+options.length+(e.key==='ArrowRight'?1:-1))%options.length];
    target.focus({preventScroll:true});activate(target);
   };
  });
 }
 // A single window recording split at its original shot boundaries, followed by the render.
 const sequence=one('.ar-sequence'),editor=one('[data-switch="editor"]');
 const stages=all('[data-choice]',editor),durations=[3750,5500,5208,3958,7292];
 let advance=0,serial=0,programmatic=false,sequenceOn=auto(),current=null;
 const setMode=value=>{
   sequenceOn=value;
   sequence.setAttribute('aria-pressed',String(value));
   if(!value){clearTimeout(advance);serial++}
 };
 setMode(sequenceOn);
 function schedule(item){
   if(!editor.contains(item.img))return;
   if(!item.playing){
     if(current===item){clearTimeout(advance);serial++;current=null}
     return;
   }
   if(!sequenceOn||current===item)return;
   current=item;
   const turn=++serial;
   clearTimeout(advance);
   const stage=stages.findIndex(el=>el.getAttribute('aria-pressed')==='true');
   const ready=()=>{
    if(turn!==serial||!item.playing||!sequenceOn)return;
    advance=setTimeout(function next(){
      if(turn!==serial||!item.playing||!sequenceOn)return;
      if(one('#viewer').open){advance=setTimeout(next,300);return}
      goTo((stage+1)%stages.length)
    },durations[stage]);
   };
   if(item.img.complete&&item.img.naturalWidth)ready();
   else item.img.addEventListener('load',ready,{once:true});
 }
 function goTo(i){
   const target=rolls.get(one('#'+stages[i].getAttribute('aria-controls')+' .ar-roll'));
   target.want=true;
   programmatic=true;stages[i].click();programmatic=false;
   target.update();
 }
 for(const button of stages){
   button.addEventListener('click',()=>{if(!programmatic){setMode(false);current=null}});
   button.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){setMode(false);current=null}});
 }
 sequence.addEventListener('click',()=>{
   setMode(!sequenceOn);current=null;
   if(sequenceOn)goTo(0);
 });
 reduce.addEventListener('change',()=>{setMode(auto());current=null});
 const rolls=new Map();
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const item=rolls.get(entry.target);
   item.visible=entry.isIntersecting&&entry.intersectionRatio>=.12;
   item.update();
  }
 },{threshold:[0,.12,.5]});
 for(const roll of all('.ar-roll[data-loop]')){
  const img=one('img',roll),btn=one('.ar-toggle',roll),still=img.getAttribute('src'),motion=roll.dataset.loop;
  const item={img,btn,still,motion,visible:false,want:null,playing:false,update(){
   this.playing=!document.hidden&&this.visible&&!roll.closest('[hidden]')&&(this.want??auto());
   const src=this.playing?motion:still;
   if(img.getAttribute('src')!==src)img.src=src;
   buttons(btn,this.playing,img.alt);schedule(this);
  }};
  btn.hidden=false;
  btn.onclick=()=>{item.visible=true;item.want=!item.playing;item.update()};
  img.addEventListener('error',()=>{if(img.getAttribute('src')===motion){item.want=false;item.update();btn.hidden=true}});
  rolls.set(roll,item);observer.observe(roll);item.update();
 }
 const refresh=()=>rolls.forEach(item=>item.update());
 document.addEventListener('visibilitychange',refresh);
 document.addEventListener('loop-language',refresh);
 reduce.addEventListener('change',()=>{rolls.forEach(item=>item.want=null);refresh()});

 // The shared lightbox also gets a motion control, including on the next/previous images.
 const dialog=one('#viewer'),full=one('.light-stage img',dialog);
 const toggle=one('.ar-toggle').cloneNode(true);
 toggle.className='ar-light';toggle.hidden=true;
 one('.zoom-toggle',dialog).before(toggle);
 const media=new Map();
 for(const item of rolls.values())for(const src of [item.still,item.motion])media.set(new URL(src,document.baseURI).href,item);
 function light(){
  const item=media.get(full.src);
  toggle.hidden=!item;
  if(item)buttons(toggle,full.src===new URL(item.motion,document.baseURI).href,full.alt);
 }
 toggle.onclick=()=>{
  const item=media.get(full.src);
  if(!item)return;
  const play=toggle.getAttribute('aria-pressed')!=='true';
  full.src=play?item.motion:item.still;
  item.want=play;item.update();
 };
 // A single decoded sheet contains both views for each scene frame. They cannot
 // advance separately, even on file://, slow connections or background tabs.
 const pairs=new Map(), owners=new Map(),stage=full.parentElement;
 let enlarged=null;
 const large=document.createElement('canvas');
 large.className='ar-enlarged';large.hidden=true;large.setAttribute('aria-hidden','true');
 large.onclick=()=>full.click();full.after(large);
 const clockUpdate=()=>pairs.forEach(pair=>pair.update());
 const visibility=new IntersectionObserver(entries=>{
  for(const entry of entries){
   const pair=pairs.get(entry.target);
   pair.visible=entry.isIntersecting;
   pair.update();
  }
 },{threshold:0});
 function syncPlayer(el){
  const s=JSON.parse(el.dataset.frames), key=el.dataset.sync, sheets=Math.ceil(s.count/s.per);
  const bar=one('input',el),counter=one('output',el),controls=all('.ar-toggle',el),posters=all('.ar-image img',el);
  const panes=posters.map((img,i)=>{
   const surface=document.createElement('canvas');
   surface.className='ar-frame';surface.hidden=true;surface.setAttribute('aria-hidden','true');
   surface.width=i?s.gw:s.w;surface.height=i?s.gh:s.h;
   img.after(surface);
   return surface;
  });
  // Keep just the current sheet and one ahead. Browsers may discard old decodes.
  const bank=new Map();
  let raf=0,previous=null,time=0,index=-1,playing=false,waiting=false,target=null,started=false;
  const player={visible:false,want:null,update,flip,showLarge,posters,panes};
  pairs.set(el,player);
  for(const [i,img] of posters.entries())owners.set(img,{player,i});
  function visible(){
   return !document.hidden&&(dialog.open?enlarged?.player===player:player.visible&&!el.closest('[hidden]'));
  }
  function labels(){
   for(const button of controls)buttons(button,playing,local('同步播放成片与图解','Shot and diagram together'));
   if(enlarged?.player===player)buttons(toggle,playing,full.alt);
  }
  function showLarge(){
   if(enlarged?.player!==player||index<0)return;
   const src=panes[enlarged.i];
   if(large.width!==src.width||large.height!==src.height){large.width=src.width;large.height=src.height}
   large.getContext('2d').drawImage(src,0,0);
   large.hidden=false;full.hidden=true;
  }
  function load(sheet){
   if(bank.has(sheet))return bank.get(sheet);
   const block={image:new Image(),ready:false};
   bank.set(sheet,block);
   block.image.decoding='async';
   block.image.src='./assets/study/arbor/pairs/'+key+'-'+sheet+'.webp';
   block.image.decode().then(()=>{
    if(bank.get(sheet)!==block)return;
    block.ready=true;
    if(target!==null&&Math.floor(target/s.per)===sheet)paint(target);
   }).catch(()=>{
    if(bank.get(sheet)!==block)return;
    bank.delete(sheet);
    if(target!==null&&Math.floor(target/s.per)===sheet){
     player.want=false;target=null;waiting=false;update();
     counter.textContent=local('重试','Retry');
    }
   });
   return block;
  }
  function paint(i){
   target=i;
   const sheet=Math.floor(i/s.per),next=(sheet+1)%sheets;
   for(const n of bank.keys())if(n!==sheet&&n!==next)bank.delete(n);
   const block=load(sheet);
   if(!block.ready){waiting=true;return}
   if(playing)load(next);
   const frame=s.first+i*s.step,y=(i%s.per)*s.h;
   // Commit both crops in one rendering task. Never use independent animation clocks.
   for(const [side,canvas] of panes.entries()){
    canvas.getContext('2d').drawImage(block.image,side?s.w:0,y,canvas.width,canvas.height,0,0,canvas.width,canvas.height);
    canvas.hidden=false;canvas.dataset.scene=String(frame);
   }
   index=i;target=null;
   if(waiting)previous=null;
   waiting=false;
   bar.value=String(i);
   const name='F'+String(frame).padStart(3,'0');
   bar.setAttribute('aria-valuetext',name);counter.value=name;
   showLarge();
  }
  function loop(now){
   if(!playing)return;
   if(!waiting){
    if(previous!==null)time=(time+Math.max(0,now-previous)*24/1000)%s.ticks;
    previous=now;
    const i=Math.floor(time/2);
    if(i!==index)paint(i);
   }
   raf=requestAnimationFrame(loop);
  }
  function update(){
   const play=!!(visible()&&(player.want??auto()));
   if(play!==playing){
    playing=play;
    previous=null;
    if(playing){
     if(!started){time=0;started=true}
     if(index!==Math.floor(time/2))paint(Math.floor(time/2));
     raf=requestAnimationFrame(loop);
    }else{
     cancelAnimationFrame(raf);
     if(waiting){target=null;waiting=false;time=Math.max(0,index)*2}
    }
   }
   if(!visible()){bank.clear();target=null;waiting=false}
   labels();
  }
  function flip(){player.want=!playing;update()}
  bar.oninput=()=>{
   const i=Number(bar.value);
   player.want=false;started=true;update();
   time=i*2;paint(i);
  };
  for(const btn of controls){btn.hidden=false;btn.onclick=flip}
  one('.ar-clock',el).hidden=false;
  visibility.observe(el);
  update();
 }
 all('[data-sync]').forEach(syncPlayer);
 document.addEventListener('visibilitychange',clockUpdate);
 document.addEventListener('loop-language',clockUpdate);
 reduce.addEventListener('change',()=>pairs.forEach(p=>{p.want=null;p.update()}));
 // The hero also uses the foot poster. Resolve the clicked figure rather than
 // inferring a paired view from that URL alone.
 let selected=null;
 document.addEventListener('click',e=>{
  const opener=e.target.closest('[data-zoom]');
  if(opener)selected=owners.get(one('img',opener))?.player||null;
 },true);
 function reflect(){
  enlarged=null;large.hidden=true;full.hidden=false;
  if(dialog.open&&selected){
   const i=selected.posters.findIndex(img=>img.src===full.src);
   if(i!==-1){
    enlarged={player:selected,i};
    toggle.hidden=false;selected.showLarge();
   }
  }
  if(!enlarged)light();
  clockUpdate();
 }
 const standalone=toggle.onclick;
 toggle.onclick=()=>enlarged?enlarged.player.flip():standalone();
 new MutationObserver(reflect).observe(full,{attributes:true,attributeFilter:['src']});
 dialog.addEventListener('close',()=>{selected=null;reflect()});

 const viewer=one('.ar-inspect');
 const loader=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return;
  loader.disconnect();
  const script=document.createElement('script');
  script.src='./assets/study/arbor/branch.js';
  script.onload=()=>setupPlot(window.arborBranch);
  script.onerror=()=>{viewer.hidden=true};
  document.head.append(script);
 },{rootMargin:'850px 0px'});
 loader.observe(viewer);
 // F301 to F338. Point 0 is the upstream reference. Point 1 is the released tip of the link.
 function setupPlot(data){
  const unpack=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer);
  const n=data.n,xyz=unpack(data.pos,Int16Array),parent=unpack(data.p,Int16Array),radius=unpack(data.r,Uint8Array);
  const canvas=one('canvas',viewer),ctx=canvas.getContext('2d');
  const run=one('.ar-run',viewer),bar=one('input',viewer),steps=all('[data-frame]',viewer),counter=one('output',viewer);
  const start=301,last=338,defaultYaw=-.30;
  let yaw=defaultYaw,frame=Number(bar.value),timer=0,drag;
  const angle=()=>{const c=Math.cos(yaw),s=Math.sin(yaw);return i=>(xyz[i]*c-xyz[i+1]*s)/5000};
  function draw(){
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
   if(!w||!h)return;
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
   }
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const x=angle();
   // A single frame-independent camera keeps the amount of fall visible while scrubbing.
   let min=Infinity,max=-Infinity,bottom=Infinity,top=-Infinity;
   for(let i=0;i<xyz.length;i+=3){
    const q=x(i),z=xyz[i+2]/5000;
    min=Math.min(min,q);max=Math.max(max,q);bottom=Math.min(bottom,z);top=Math.max(top,z);
   }
   const scale=Math.min((w-52)/Math.max(.1,max-min),(h-84)/(top-bottom));
   const project=(f,i)=>{
    const j=((f-start)*n+i)*3;
    return [w/2+scale*(x(j)-(min+max)/2),h/2-scale*(xyz[j+2]/5000-(top+bottom)/2)];
   };
   ctx.lineCap='round';ctx.lineJoin='round';
   function tree(f,ghost){
    const pts=Array.from({length:n},(_,i)=>project(f,i));
    for(let k=0;k<3;k++){
     ctx.beginPath();
     for(let i=f===start?1:2;i<n;i++){
      if((radius[i]>27?2:radius[i]>9?1:0)!==k)continue;
      ctx.moveTo(...pts[parent[i]]);ctx.lineTo(...pts[i]);
     }
     ctx.strokeStyle=ghost?'#8caaaf77':['#63d8ca','#6fecda','#b7fff1'][k];
     ctx.lineWidth=(ghost ? .7 : 1)*[1.1,1.9,3.1][k];ctx.stroke();
    }
   }
   // The dashed remainder uses sampled positions, so the landing stays in view.
   if(frame<last){
    ctx.save();ctx.setLineDash([3,6]);ctx.lineWidth=1.5;ctx.strokeStyle='#ffcd7e96';
    ctx.beginPath();ctx.moveTo(...project(frame,1));
    for(let f=frame+1;f<=last;f++)ctx.lineTo(...project(f,1));
    ctx.stroke();ctx.restore();
    const end=project(last,1);
    ctx.beginPath();ctx.arc(...end,3,0,Math.PI*2);ctx.strokeStyle='#ffcd7e';ctx.stroke();
    ctx.textAlign='center';ctx.fillStyle='#ffcd7e';ctx.font='12px Consolas,monospace';ctx.fillText('F338',end[0],end[1]+18);
   }
   if(frame>start)tree(start,true);
   tree(frame,false);
   const gold='#ffbf55';
   ctx.strokeStyle=gold;ctx.lineWidth=2;ctx.beginPath();
   ctx.moveTo(...project(start,1));
   for(let f=start+1;f<=frame;f++)ctx.lineTo(...project(f,1));
   ctx.stroke();
   const ring=(f,i,color,size)=>{
    ctx.beginPath();ctx.arc(...project(f,i),size,0,Math.PI*2);
    ctx.fillStyle=i?color:'#0d212c';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke();
   };
   ring(frame,0,'#bcd9e6',4);ring(frame,1,gold,4);
   const pt=project(frame,1);
   // Choose the side of the break with fewer branch segments around the label.
   let side=0;
   for(let i=2;i<n;i+=4){
    const q=project(frame,i);
    if(Math.abs(q[1]-pt[1]+18)<32)side+=Math.sign(q[0]-pt[0]);
   }
   const dir=pt[0]<100?1:pt[0]>w-100?-1:side>0?-1:1;
   ctx.beginPath();ctx.moveTo(pt[0],pt[1]);ctx.lineTo(pt[0]+dir*23,pt[1]-18);ctx.lineTo(pt[0]+dir*42,pt[1]-18);
   ctx.lineWidth=1;ctx.strokeStyle=gold;ctx.stroke();
   ctx.textAlign=dir===1?'left':'right';ctx.font='600 13px Consolas,monospace';
   ctx.lineWidth=4;ctx.strokeStyle='#0d212c';ctx.strokeText('#1917',pt[0]+dir*47,pt[1]-14);
   ctx.fillStyle=gold;ctx.fillText('#1917',pt[0]+dir*47,pt[1]-14);
  }
  function sync(){
   bar.value=frame;counter.value='F'+frame;
   bar.setAttribute('aria-valuetext','F'+frame);
   steps.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.frame)===frame)));
   buttons(run,!!timer,local('断枝轨迹','Branch trajectory'));
   draw();
  }
  function stop(){clearInterval(timer);timer=0;sync()}
  let interacted=false;
  run.onclick=()=>{
   interacted=true;
   if(timer)return stop();
   if(frame===last)frame=start;
   timer=setInterval(()=>{frame++;if(frame===last)stop();else sync()},140);sync();
  };
  bar.oninput=()=>{interacted=true;frame=Number(bar.value);stop()};
  steps.forEach(b=>b.onclick=()=>{interacted=true;frame=Number(b.dataset.frame);stop()});
  one('.ar-reset',viewer).onclick=()=>{yaw=defaultYaw;draw()};
  canvas.onpointerdown=e=>{drag={x:e.clientX,yaw};canvas.setPointerCapture(e.pointerId)};
  canvas.onpointermove=e=>{if(drag){yaw=drag.yaw+5*(e.clientX-drag.x)/canvas.clientWidth;draw()}};
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.15:.15;draw()}
  };
  new ResizeObserver(draw).observe(canvas);
  new IntersectionObserver(es=>{
   if(!es[0].isIntersecting&&timer)stop();
   else if(es[0].intersectionRatio>=.45&&!interacted&&auto()&&!document.hidden){
    frame=start;run.click();
   }
  },{threshold:[0,.45]}).observe(viewer);
  reduce.addEventListener('change',()=>{if(reduce.matches)stop()}); 
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  document.addEventListener('loop-language',sync);
  sync();
 }
});
