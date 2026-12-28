// Shared navigation, language, accessible viewers and case interactions.
(() => {
  'use strict';
  const get = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const put = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const root = document.documentElement;
  const query = new URLSearchParams(location.search);
  const choose = (key, list, fallback) => [query.get(key), get('wl-' + key), fallback].find(v => list.includes(v));
  let lang = choose('lang', ['zh','en'], 'zh');
  let theme = choose('theme', ['light','dark'], matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const setRoot = () => {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  };
  setRoot();
  const $ = (selector, parent=document) => parent.querySelector(selector);
  const all = (selector, parent=document) => Array.from(parent.querySelectorAll(selector));
  const local = (zh, en) => lang === 'zh' ? zh : en;
  const icons = {
    down:'M12 3v17m-7-7 7 7 7-7', up:'M12 21V4m-7 7 7-7 7 7',
    right:'M3 12h18m-7-7 7 7-7 7', left:'M21 12H3m7-7-7 7 7 7',
    diagonal:'M5 19 19 5M5 5h14v14', expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
    moon:'M21 14a9 9 0 0 1-11-11 9.3 9.3 0 1 0 11 11Z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.4 1.4 M17.6 17.6 19 19 M5 19l1.4-1.4 M17.6 6.4 19 5',
    mail:'M2.5 5.5h19v13h-19z M3 6l9 7 9-7', menu:'M3 6h18M3 12h18M3 18h18',
    close:'M5 5l14 14M5 19 19 5', copy:'M9 9h11v12H9zM5 15H3V3h11v2',check:'M4 12l5 5L20 6',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2c-5.5 5.5-5.5 14.5 0 20 5.5-5.5 5.5-14.5 0-20Z',
    star:'M12 1l2 8.5 8.5 2.5-8.5 2.5L12 23l-2-8.5L1.5 12 10 9.5Z',
    play:'M6 3l14 9-14 9z', pause:'M8 5v14M16 5v14', move:'M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5',
    plus:'M12 4v16M4 12h16',minus:'M4 12h16'
  };
  const svg = name => '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[name]+'"/></svg>';
  const renderIcons = scope => all('[data-icon]',scope).forEach(el => { el.innerHTML = svg(el.dataset.icon); });
  function shell(home) {
    const start=home?'':'./index.html';
    const nav=[
      [start+'#top','首页','Home'],['./works.html','作品','Works'],['./lab.html','R&D Lab','R&D Lab'],
      ['./gallery.html','画廊','Gallery'],['./about.html','关于','About'],['#contact','联系','Contact']
    ];
    const active=Number(document.body.dataset.nav??(home?0:1));
    $('#masthead').innerHTML = `
      <a class="skip" href="#main" data-en="Skip to content">跳到正文</a>
      <div class="wrap bar">
        <a class="brand" href="${start}#top" aria-label="廖文鹏 · 首页" data-label="Wenpeng Liao · Home"><img src="./assets/study/wl.svg" width="48" height="32" alt=""></a>
        <nav id="nav" aria-label="主导航" data-label="Main navigation">${nav.map(([href,zh,en],i)=>`<a href="${href}" data-en="${en}" ${i===active?'aria-current="page"':''}>${zh}</a>`).join('')}</nav>
        <div class="tools">
          <button id="language" aria-label="Switch to English" data-label="切换到中文"><i data-icon="globe"></i><b data-en="中文">EN</b></button>
          <button id="theme"></button>
          <button id="menu" aria-label="主菜单" data-label="Main menu" aria-expanded="false" aria-controls="nav"></button>
        </div>
      </div>`;
    $('#contact').innerHTML = `
      <div class="wrap">
        <div class="reach">
          <div><span class="eyebrow"><span class="locator"></span>CONTACT</span>
          <h2 data-en="Get in touch">联系我</h2></div>
          <div class="email"><a href="mailto:windchime092@gmail.com">windchime092@gmail.com</a><button id="copy" aria-label="复制邮箱" data-label="Copy email"><i data-icon="copy"></i></button><span class="copy-state" role="status"></span></div>
        </div>
        <div class="colophon">
          <span>© 2026 Wenpeng Liao</span>
          <div class="elsewhere"><a href="https://www.artstation.com/windchime092" rel="noopener" target="_blank">ArtStation <i data-icon="diagonal"></i></a><a href="https://space.bilibili.com/422403772" rel="noopener" target="_blank">Bilibili <i data-icon="diagonal"></i></a><a href="https://github.com/DeerLeave" rel="noopener" target="_blank">GitHub <i data-icon="diagonal"></i></a></div>
          <a href="./contact.html" data-en="Contact details">更多联系方式</a>
          <a href="#top" class="backtop"><span data-en="Back to top">回到顶部</span><i data-icon="up"></i></a>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend',`
      <dialog id="viewer" aria-labelledby="image-title">
        <div class="light-head"><span class="counter"></span><button class="viewer-play" hidden></button><button class="zoom-toggle" aria-label="放大图片" data-label="Zoom in"></button><button class="close" aria-label="关闭预览" data-label="Close preview"><i data-icon="close"></i></button></div>
        <div class="light-stage"><img alt=""></div>
        <div class="light-caption"><button data-step="-1" aria-label="上一张" data-label="Previous image"><i data-icon="left"></i></button><div aria-live="polite"><strong id="image-title"></strong><p></p></div><button data-step="1" aria-label="下一张" data-label="Next image"><i data-icon="right"></i></button></div>
      </dialog>`);
    if(get('wl-game-unlocked')==='1'){
      $('.elsewhere').insertAdjacentHTML('beforeend','<a href="./game.html" aria-label="双人街机" data-label="Arcade">↗ 72</a>');
    }
    renderIcons(document);
    let taps=0, reset;
    $('.brand img').addEventListener('click', event => {
      if (!home) return;
      event.preventDefault();
      if (++taps === 5) { put('wl-game-unlocked','1'); location.href='./game.html?lang='+lang+'&theme='+theme; }
      else if (taps === 1) window.scrollTo({top:0});
      clearTimeout(reset); reset=setTimeout(()=>{taps=0;},1800);
    });
    let timer;
    $('#copy').addEventListener('click', async () => {
      let copied = false;
      try { await navigator.clipboard.writeText($('.email a').textContent); copied = true; }
      catch {
        const selection = getSelection();
        selection.selectAllChildren($('.email a'));
        try { copied = document.execCommand('copy'); } catch {}
        if (copied) selection.removeAllRanges();
      }
      if (copied) $('#copy').innerHTML=svg('check');
      $('.copy-state').textContent=copied?local('已复制','Copied'):local('已选中邮箱，可手动复制','Email selected for copying');
      clearTimeout(timer);timer=setTimeout(()=>{$('.copy-state').textContent='';$('#copy').innerHTML=svg('copy');},2200);
    });
    const menu = $('#menu');
    const expand = open => {
      menu.setAttribute('aria-expanded',String(open));
      menu.innerHTML=svg(open?'close':'menu');
      $('#nav').classList.toggle('opened',open);
    };
    expand(false);
    menu.addEventListener('click',()=>expand(menu.getAttribute('aria-expanded')!=='true'));
    document.addEventListener('click',e=>{if(menu.getAttribute('aria-expanded')==='true'&&!e.composedPath().includes(menu))expand(false);});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){expand(false);menu.focus();}});
  }

  // Chinese PDF links use a one-visit override. A click on the language switch is the only write.
  const snapshots = new WeakMap(), originalTitle=document.title;
  function translate(home) {
    setRoot();
    document.title=local(originalTitle,document.body.dataset.title||(home?'Wenpeng Liao · Technical Artist / Game Artist':'Farstar · Wenpeng Liao'));
    const meta=$('meta[name="description"]');
    if(meta && meta.dataset.enDescription){
      meta.dataset.zhDescription??=meta.content;
      meta.content=local(meta.dataset.zhDescription,meta.dataset.enDescription);
    }
    for(const [selector,attr] of [['en','textContent'],['label','aria-label'],['alt','alt']]){
      all('[data-'+selector+']').forEach(el=>{
        if(!snapshots.has(el))snapshots.set(el,el.innerHTML);
        if(attr==='textContent'){
          if(lang==='zh')el.innerHTML=snapshots.get(el);
          else el.textContent=el.dataset.en;
        } else {
          const key = 'orig'+selector;
          if(!(key in el.dataset))el.dataset[key]=el.getAttribute(attr);
          el.setAttribute(attr,local(el.dataset[key],el.dataset[selector]));
        }
      });
    }
    document.dispatchEvent(new Event('loop-language'));
    all('[data-gallery]').forEach(gallery=>{
      const active=$('[aria-pressed="true"]',gallery);
      if(active)$('img',gallery).alt=active.textContent.trim();
    });
    $('#theme').innerHTML=svg(theme==='dark'?'sun':'moon');
    $('#theme').setAttribute('aria-label',theme==='dark'?local('浅色模式','Light theme'):local('深色模式','Dark theme'));
    all('a[href*=".html"]').forEach(el=>{
      const u=new URL(el.getAttribute('href'),location.href);
      if(!el.getAttribute('href').startsWith('./') || !u.pathname.endsWith('.html'))return;
      for(const key of ['lang','theme']){
        const v=key==='lang'?lang:theme;
        if(location.protocol==='file:'||query.has(key))u.searchParams.set(key,v);
        else u.searchParams.delete(key);
      }
      el.href='./'+u.pathname.split('/').pop()+u.search+u.hash;
    });
  }
  function change(key,home) {
    const near=all('main section,main figure,main article,.work-card,.art-tile,.timeline-item,.section-head,.chapter-title,.chapter-intro,.card,.audit,.passes,.study-controls,.motion-trigger,footer').filter(el=>el.getClientRects().length&&el.getBoundingClientRect().top<innerHeight*.40).sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top).pop();
    const y=near?.getBoundingClientRect().top;
    if(key==='lang') lang=lang==='zh'?'en':'zh'; else theme=theme==='light'?'dark':'light';
    const value=key==='lang'?lang:theme;
    put('wl-'+key,value);
    if(query.has(key)){
      query.delete(key);
      const url=new URL(location.href);
      url.searchParams.delete(key);
      try { history.replaceState(history.state,'',url); } catch {}
    }
    translate(home);
    if(near)window.scrollBy({top:near.getBoundingClientRect().top-y,behavior:'instant'});
  }
  // Swap in silent frame sequences only while the image is on screen.
  function bindLoops(){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const controls=new Map();
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
      for(const entry of entries){
        const state=controls.get(entry.target);
        state.visible=entry.isIntersecting && entry.intersectionRatio>=.15;
        state.paint();
      }
    },{threshold:[0,.15]}):null;
    for(const frame of all('.inline-loop')){
      const target=$('[data-play]',frame);
      if(!target)continue;
      const img=$('img',target)||target, still=img.getAttribute('src'), loop=target.dataset.play;
      target.dataset.still=still;
      const toggle=document.createElement('button');
      toggle.className='loop-button';toggle.type='button';
      frame.append(toggle);
      const state={visible:!observer,choice:null,active:false,paint(){
        const play=state.visible && !document.hidden && (state.choice??(!reduced.matches&&!navigator.connection?.saveData));
        if(state.active!==play){
          state.active=play;
          img.src=play?loop:still;
        }
        const label=play?local('暂停动图','Pause animation'):local('播放动图','Play animation');
        toggle.setAttribute('aria-label',label+' · '+img.alt);
        toggle.innerHTML=svg(play?'pause':'play')+'<span>'+label+'</span>';
      }};
      controls.set(frame,state);
      toggle.onclick=()=>{state.choice=!state.active;state.visible=true;state.paint();};
      img.addEventListener('error',()=>{if(state.active){state.choice=false;state.paint();toggle.hidden=true;}});
      state.paint();
      observer?.observe(frame);
    }
    const sync=()=>controls.forEach(s=>s.paint());
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('loop-language',sync);
    reduced.addEventListener('change',()=>controls.forEach(s=>{s.choice=null;s.paint();}));
  }
  function setupViewer(){
    const viewer=$('#viewer'), stage=$('.light-stage'), preview=$('img',stage);
    let group=[],index=0,trigger;
    const playback=$('.viewer-play',viewer);
    function toggleViewer(play){
      const target=group[index],img=$('img',target);
      preview.src=play?target.dataset.play:(target.dataset.still||img.src);
      playback.setAttribute('aria-pressed',String(play));
      playback.setAttribute('aria-label',play?local('暂停动图','Pause animation'):local('播放动图','Play animation'));
      playback.innerHTML=svg(play?'pause':'play');
    }
    playback.onclick=()=>toggleViewer(playback.getAttribute('aria-pressed')!=='true');
    function zoom(large) {
      stage.classList.toggle('magnified',large);
      $('.zoom-toggle').innerHTML=svg(large?'minus':'plus');
      $('.zoom-toggle').setAttribute('aria-pressed',String(large));
      $('.zoom-toggle').setAttribute('aria-label',large?local('还原图片大小','Reset zoom'):local('放大图片','Zoom in'));
      if(large){stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2;stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;}
    }
    function show(i){
      index=(i+group.length)%group.length;
      const item=group[index], fig=item.closest('figure');
      const name=local(item.dataset.caption,item.dataset.captionEn)||$('img',item).alt;
      const credit=local(item.dataset.credit,item.dataset.creditEn)||$('figcaption',fig||item)?.innerText||'';
      preview.classList.toggle('rig-view',item.hasAttribute('data-rig'));
      playback.hidden=!item.dataset.play;
      const wasPlaying=item.dataset.still ? $('img',item).getAttribute('src')===item.dataset.play : true;
      if(playback.hidden)preview.src=$('img',item).src;
      else toggleViewer(wasPlaying);
      preview.alt=name;
      $('#image-title').textContent=name;
      $('.light-caption p').textContent=credit;
      $('.counter').textContent=String(index+1).padStart(2,'0')+' / '+String(group.length).padStart(2,'0');
      all('[data-step]').forEach(btn=>{btn.disabled=group.length<2;});
      zoom(false);
    }
    all('[data-zoom]').forEach(btn=>btn.addEventListener('click',()=>{
      trigger=btn;
      group=btn.dataset.group?all('[data-zoom]').filter(el=>el.dataset.group===btn.dataset.group && !el.closest('[hidden]')):[btn];
      show(group.indexOf(btn));viewer.showModal();root.classList.add('modal');$('.close',viewer).focus({preventScroll:true});
    }));
    viewer.addEventListener('close',()=>{root.classList.remove('modal');preview.removeAttribute('src');trigger?.focus({preventScroll:true});});
    viewer.addEventListener('click',event=>{if(event.target===viewer||event.target===stage)viewer.close();});
    $('.close',viewer).onclick=()=>viewer.close();
    $('.zoom-toggle').onclick=preview.onclick=()=>zoom(!stage.classList.contains('magnified'));
    all('[data-step]').forEach(btn=>btn.onclick=()=>show(index+Number(btn.dataset.step)));
    viewer.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));}
    });
    let down;
    stage.addEventListener('touchstart',e=>{down=e.touches[0].clientX;},{passive:true});
    stage.addEventListener('touchend',e=>{
      const delta=e.changedTouches[0].clientX-down;
      if(!stage.classList.contains('magnified')&&Math.abs(delta)>70&&group.length>1)show(index+Math.sign(-delta));
    },{passive:true});
  }
  function bindHome(){
    const poses=['orbit','rest','greeting','rear'];
    const altText=[
      ['Jensyn 侧身挥手，闭唇微笑，腰侧挂着黑色小包','Jensyn turns to wave with a closed-lip smile, a black bag at her hip'],
      ['Jensyn 全身站姿，黑白垂布垂到小腿','Jensyn’s full uniform with the black and white panels hanging past her knee'],
      ['Jensyn 正面微笑挥手，短外套下方是腰带和挂包','Jensyn waves and smiles, her cropped jacket just above her belt and pouch'],
      ['Jensyn 背部视角，短外套的兜帽、腰带与不对称垂布','Back view of Jensyn’s hood, belt and asymmetric panels']
    ];
    let current=0;
    const portrait=$('#portrait');
    all('[data-pose]').forEach(btn=>btn.addEventListener('click',()=>{
      current=(current+Number(btn.dataset.pose)+poses.length)%poses.length;
      portrait.src='./assets/study/jensyn/'+poses[current]+'.webp';
      portrait.dataset.view=poses[current];
      [portrait.width,portrait.height]=[[1483,1660],[1373,1720],[1483,1660],[984,1692]][current];
      [portrait.dataset.origalt,portrait.dataset.alt]=altText[current];
      portrait.alt=local(...altText[current]);
      $('#pose-index').textContent='0'+(current+1);
    }));
  }
  function bindProject(){
    all('[data-gallery]').forEach(gallery=>{
      const image=$('[data-zoom] img',gallery);
      const buttons=all('[data-frame]',gallery);
      document.addEventListener('loop-language',()=>{const active=buttons.find(b=>b.getAttribute('aria-pressed')==='true');if(active)image.alt=active.textContent.trim()});
      buttons.forEach(btn=>btn.addEventListener('click',()=>{
        buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
        image.src='./assets/study/'+btn.dataset.frame+'.webp';
        image.alt=btn.textContent.trim();
      }));
    });
    function bindChoice(selector, select) {
      const choices=all(selector);
      choices.forEach(button=>button.addEventListener('click',()=>{
        choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
        select(button);
      }));
    }
    bindChoice('[data-posture]',button=>{
      const pose=button.dataset.posture;
      $('.rig-study').dataset.poseView=pose;
      for(const layer of all('[data-rig]')){
        const img=$('img',layer), rig=layer.dataset.rig;
        img.src='./assets/study/jensyn/'+rig.toLowerCase()+'-'+pose+'.webp';
        img.dataset.origalt=(rig==='V08'?'调整前':'调整后')+' · '+(pose==='rest'?'站姿':'95° 侧踢');
        img.dataset.alt=(rig==='V08'?'Before':'After')+' · '+(pose==='rest'?'At rest':'95° side kick');
        img.alt=local(img.dataset.origalt,img.dataset.alt);
        layer.dataset.origlabel='放大'+img.dataset.origalt;
        layer.dataset.label='Enlarge '+img.dataset.alt;
        layer.setAttribute('aria-label',local(layer.dataset.origlabel,layer.dataset.label));
      }
    });
    bindChoice('[data-area]',button=>{
      const figure=button.closest('.comparison');
      figure.dataset.focus=button.dataset.area;
      const slider=$('input',figure);
      slider.value=({full:'50',vine:'29',desk:'79'})[button.dataset.area];
      slider.dispatchEvent(new Event('input'));
    });
    all('[data-split]').forEach(el=>{
      const input=$('input',el);
      input.addEventListener('input',()=>{el.style.setProperty('--split',input.value+'%');});
    });
  }
  function track(home){
    const nav=all(home?'#nav a[href^="#"]':'.chapters a[href^="#"]');
    const pairs=nav.map(el=>[el,document.getElementById(el.hash.slice(1))]).filter(pair=>pair[1]);
    function update(){
      let idx=0;
      const offset=Math.max(innerHeight*.35,$('#masthead').offsetHeight+($('.chapters')?.offsetHeight||0)+16);
      pairs.forEach(([,el],i)=>{if(el.getBoundingClientRect().top<offset)idx=i;});
      if(home && window.scrollY+innerHeight>document.documentElement.scrollHeight-5)idx=pairs.length-1;
      pairs.forEach(([a],i)=>{if(i===idx)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    }
    window.addEventListener('scroll',update,{passive:true});
    update();
  }
  document.addEventListener('arcade-message',()=>{
    const label=$('#game-overlay b');
    if(!label)return;
    snapshots.set(label,label.innerHTML);
    if(lang==='en')label.textContent=label.dataset.en;
  });
  document.addEventListener('DOMContentLoaded',()=>{
    const home=document.body.classList.contains('home');
    shell(home);
    translate(home);
    $('#language').onclick=()=>change('lang',home);
    $('#theme').onclick=()=>change('theme',home);
    setupViewer();
    bindLoops();
    if(home)bindHome();else bindProject();
    if(!home && $('.chapters'))track(false);
    const filters=all('[data-filter]');
    if(filters.length){
      const setFilter=value=>{
        const choice=filters.find(b=>b.dataset.filter===value)||filters[0];
        for(const btn of filters)btn.setAttribute('aria-pressed',String(btn===choice));
        for(const item of all('[data-tags]')){
          item.hidden=choice!==filters[0]&&!item.dataset.tags.split(' ').includes(choice.dataset.filter);
        }
      };
      const refresh=()=>{
        const id=location.hash.slice(1);
        if(['contact','main','top'].includes(id)){
          if(!filters.some(b=>b.getAttribute('aria-pressed')==='true'))setFilter(document.body.dataset.default);
          return;
        }
        setFilter(id||document.body.dataset.default);
      };
      refresh();
      for(const btn of filters)btn.addEventListener('click',()=>{
        const value=btn.dataset.filter;
        setFilter(value);
        if(location.hash!=='#'+value){
          try { history.pushState(null,'','#'+value); } catch { location.hash=value; }
        }
      });
      addEventListener('hashchange',refresh);
      addEventListener('popstate',refresh);
    }
    if(location.hash){
      const target=document.getElementById(location.hash.slice(1));
      if(target && performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
        document.fonts.ready.then(()=>target.scrollIntoView({behavior:'instant'}));
      }
    }
  });
})();
