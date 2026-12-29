// Model-only replays. The atlas and state table always use the same frame index.
const clips=require('./gameplay.json');
module.exports=({duo,icon})=>{
 const t=(a,b,tag='span',attr='')=>duo([a,b],tag,attr);
 const p=(z,e)=>t(z,e,'p');
 const movie=[
  ['bro2','土豆兄弟 · 场边','Brotato · Edge','敌群靠近时，模型仍然没有按方向键。第 3.30 秒，停留和向左的分数几乎相同。','As enemies approach, the model leaves the movement keys up. At 3.30 seconds, staying still and moving left are nearly tied.',63],
  ['bro1','土豆兄弟 · 场中','Brotato · Center','这段里模型也没有移动。第 2.73 秒，向下的分数升到 13.3%，停留仍有 81.2%。','The model also stays put here. At 2.73 seconds, down rises to 13.3% while idle still scores 81.2%.',52],
  ['snk','SNKRX · 左转','SNKRX · Left turn','第 2.70 秒，模型开始左转。一秒后松开转向键，队伍沿新的方向继续前进。','At 2.70 seconds the model starts turning left. A second later it releases the key and the squad continues on its new heading.',27]
 ];
 const games=[
  ['beacon','雾中信标','Fog Beacon','信标只在前两步出现。第四步角色才能移动，模型要记住信标消失前的位置。','The beacon vanishes after two steps. The character can only move from step four, so the model must remember the target.'],
  ['orbit','轨道拦截','Orbit Intercept','目标沿轨道移动。最后一步发出后，目标还会再走一格，角色需要提前到达拦截点。','The target advances one more cell after the last command. The model has to reach the interception point ahead of it.'],
  ['catch','接星','Star Catch','星星沿直线落下。模型输出八向指令，接星器只响应其中的左右移动。','Stars fall straight down. The catcher uses only the horizontal part of the model’s movement command.']
 ];
 const pad=()=>`<div class="rp-wasd" aria-hidden="true">${['W','A','S','D'].map(k=>`<kbd data-key="${k}">${k}</kbd>`).join('')}</div>`;
 function strip(){
  return `<section id="combat" class="wrap rp-stage">
 <script type="application/json" id="rp-data">${JSON.stringify(clips)}</script>
 <div class="rp-tabs" role="group" aria-label="切换模型操作片段" data-label="Choose a gameplay clip">${movie.map(([id,z,e],i)=>t(z,e,'button',`type="button" data-shot="${id}" aria-controls="rp-player" aria-pressed="${i===0}"`)).join('')}</div>
 <div id="rp-holder"><div id="rp-player" data-shot="bro2">
  <div class="rp-line">
    <strong id="rp-game">BROTATO　/　STEAM</strong>
    <span>${t('模型视野','Model view')}　128 × 72</span>
    <button id="rp-expand" type="button" aria-label="放大回放" data-label="Expand replay" aria-haspopup="dialog">${icon('expand')}${icon('close')}</button>
  </div>
  <div class="rp-main">
   <div class="rp-image"><img width="128" height="72" alt="土豆兄弟场边战斗，第三代模型操作实录" data-alt="Third-generation policy playing Brotato at the edge of the arena" src="./assets/study/policy/bro2-first.webp"><canvas width="128" height="72" role="img" aria-label="模型操作回放" data-label="Model gameplay replay" hidden></canvas></div>
   <div class="rp-side">
    <div class="rp-command"><div>${t('实际按键','Recorded input','small')}<b id="rp-last"></b></div>${pad()}</div>
    <div class="rp-recalc">
      <div>${t('方向偏好','Direction scores','strong')} ${t('同帧离线复算','Offline replay','small')}</div>
      ${[0,1].map(()=>`<div class="rp-score"><span></span><b></b><i><em></em></i></div>`).join('')}
    </div>
    <div class="rp-track" hidden>${t('转向记录','Steering history','strong')}<div>${[['直行','Straight'],['左转','Left'],['直行','Straight']].map(([a,b])=>t(a,b)).join('')}</div></div>
    ${movie.map(([id,z,e,a,b,j],i)=>`<div class="rp-read" data-story="${id}" ${i?'hidden':''}>${p(a,b)}
     <button class="rp-cue" data-frame="${j}">${icon('play')}${t('定位到 '+(clips[id].time[j]/1000).toFixed(2)+' 秒','Jump to '+(clips[id].time[j]/1000).toFixed(2)+' s')}</button></div>`).join('')}
   </div>
  </div>
  <div class="rp-controls">
   <button type="button" id="rp-play" aria-label="播放" data-label="Play">${icon('play')}${icon('pause')}</button>
   <button type="button" id="rp-prev" aria-label="上一帧" data-label="Previous frame">${icon('left')}</button>
   <button type="button" id="rp-next" aria-label="下一帧" data-label="Next frame">${icon('right')}</button>
   <input id="rp-range" type="range" min="0" max="76" value="0" step="1" aria-label="按帧定位" data-label="Seek by frame">
   <time id="rp-t">0.00 s</time><button type="button" id="rp-rate">1×</button>
  </div>
  <p id="rp-note">${t('模型控制移动，游戏自动攻击。按键来自实机记录，方向分数用同一套权重和片段内的画面离线复算，只列出得分最高的两个方向。','The model controls movement with auto-attack enabled. Keys come from the Steam input log. The two highest scores were recomputed offline from the recorded frames with the same weights.')}${t('SNKRX 第 24 关，本地源码环境。按原始时间回放，同步显示模型提交的转向操作。','SNKRX level 24, local source build. The replay pairs original game frames with the model’s steering commands at their recorded times.','span','hidden')}</p>
 </div></div><dialog id="rp-dialog" aria-label="放大回放" data-label="Expanded gameplay replay"></dialog>
 </section>`;
 }
 function tasks(){
  return `<div class="wrap rp-tasks">
  <div>${t('模型自主练习','Independent play','h3')}${p('第三代模型用同一套权重独立玩三款自制游戏。它要记住消失的信标、预判移动目标的位置，还要左右移动接住下落的星星。三项测试都没有启用搜索。','The same third-generation model plays all three games without search. It has to remember a hidden beacon, anticipate where a moving target will be and steer a catcher under falling stars.')}</div>
  <div class="rp-grid">${games.map(([id,z,e,a,b])=>`<article data-roll="${id}">
    <div class="rp-toy">
     <div class="rp-line">${t(z,e,'strong')}<button type="button" class="rp-toggle" aria-label="播放" data-label="Play">${icon('play')}${icon('pause')}</button></div>
     <canvas width="64" height="64" role="img" aria-label="${z} · 模型操作" data-label="${e} · model gameplay"></canvas>
     <div class="rp-pad">${pad()}<div><b class="rp-keys"></b><span class="rp-wave"></span></div></div>
     <input type="range" min="0" max="${clips[id].time.length-1}" step="1" value="0" aria-label="${z} · 选择操作步骤" data-label="${e} · Seek by step">
    </div>${p(a,b)}</article>`).join('')}</div></div>`;
 }
 return {strip,tasks};
};
