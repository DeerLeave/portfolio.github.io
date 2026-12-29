// Project 11. These samples were checked against the frozen policy and the Steam input log.
// All charts remain local. No model, replay archive or runtime game connection is needed.
const {seq,steam}=require('./policy.json');
module.exports=({duo,icon})=>{
 const reel=require('./gameplay.cjs')({duo,icon});
 const D=(zh,en,tag='span',attrs='')=>duo([zh,en],tag,attrs);
 const P=(zh,en)=>D(zh,en,'p'), H=(zh,en)=>D(zh,en,'h3');
 const over=s=>`<span class="eyebrow"><span class="locator"></span>${s}</span>`;
 const alias=n=>`<span class="gl-anchor" aria-hidden="true" id="part-${n}"></span>`;
 const directions=[['左转','Left'],['直行','Straight'],['右转','Right']], arrows=['↰','↑','↱'];
 const title=(txt,zh,en)=>`<header>${over(txt)}${D(zh,en,'h2')}</header>`;
 const training=[
  ['六项任务平均','Six tasks',[88.28,99.39,80.11],'六款游戏的玩法都在训练中出现过。每种设置共测 1,152 局，涵盖三次独立训练。先分别算出每款游戏通过的波次占比，再取平均。','Each setting covers 1,152 runs across three training seeds. The chart averages the share of waves cleared in each of six familiar tasks.'],
  ['雾中信标','Fog Beacon',[50.17,100,59.81],'信标只短暂出现。目标消失后，角色仍要朝记住的位置移动。去掉跨时点注意力，即使还能看到近五帧的运动特征，成功率也只有约六成。','The beacon disappears before the character reaches it. Without attention to earlier frames, the policy still has five frames of motion cues but clears only about six in ten waves.'],
  ['轨道拦截','Orbit Intercept',[79.51,96.44,84.03],'不同任务对历史画面的依赖程度不同。关掉跨时点注意力后，轨道拦截的降幅比雾中信标小。','The same weights rely on visual history to different degrees. Removing temporal attention costs fewer clears here than in Fog Beacon.']
 ];
 const bars=(names,nums)=>`<div class="gl-bars">${names.map(([zh,en],j)=>`<div>${D(zh,en)}<b>${nums[j].toFixed(2)}%</b><div aria-hidden="true"><i style="width:${nums[j]}%"></i></div></div>`).join('')}</div>`;
 const switcher=(id,items)=>`<div class="gl-pick" data-picker="${id}">${items.map(([zh,en],i)=>D(zh,en,'button',`aria-pressed="${!i}" aria-controls="${id}-${i}"`)).join('')}</div>`;
 const cases=[
 ['向右下移动','Move down-right','右下的单步概率约为 82%。当前计划的第二步也是右下，游戏收到 S + D。','Down-right scores 82% and matches the second step of the plan. The game receives S + D.'],
 ['临时改向','Replan','原计划下一步要向右，现在向右的概率只有 0.4%。左下升到约 39%，模型中断旧计划，改按 A + S。','The next planned move was right. Its score falls to 0.4% while down-left rises to 39%. The controller cancels the old plan and sends A + S.'],
 ['保持方向','Stay on course','右下约 30%，超过了计划中的左下（约 21%），但优势还不到换向门槛。角色继续向左下走。','Down-right now leads by 30% to 21%. That falls short of the threshold for cancelling the plan, so the character keeps moving down-left.']
 ];
 const arrow=['↙','←','↖','↓','•','↑','↘','→','↗'];
 const heatrow=(d,i)=>`<div class="gl-steam" id="key-${i}" ${i?'hidden':''}>
  <div class="gl-keys">${[2,5,8,1,4,7,0,3,6].map(a=>`<div class="${a===d.choice?'on':''}" style="--pct:${Math.sqrt(d.p[a]).toFixed(3)}"><b>${arrow[a]}</b><span>${(d.p[a]*100).toFixed(1)}%</span></div>`).join('')}</div>
  <div><div class="gl-kbd"><small>${d.sec.toFixed(2)} s</small><strong>${['A + S','A','A + W','S','·','W','S + D','D','W + D'][d.choice]}</strong></div>
  <div class="gl-plan">${D('当前计划','Plan')} ${d.plan.map((k,j)=>`<b class="${j===d.index?'on':''}">${arrow[k]}</b>`).join('')}</div>
  ${P(cases[i][2],cases[i][3])}</div></div>`;
 return `<div class="game-policy">
 <script type="application/json" id="gl-steps">${JSON.stringify(seq)}</script>
 <div class="gl-intro wrap">
  <div class="case-label"><a href="./lab.html" class="text-link">${icon('left')}${D('返回研发实验','Back to R&D Lab')}</a><span>R&amp;D LAB　/　2026</span></div>
  <div class="gl-title"><div><span class="eyebrow"><span class="locator"></span>${D('游习室　/　GAME LAB','GAME LAB　/　VISUAL POLICY')}</span>${D('多游戏视觉决策模型','One visual policy across games','h1')}</div>
  ${P('松开方向键，SNKRX 的队伍继续前进，《土豆兄弟》的角色却会停下。第三代模型用同一套权重学习这两种操作，靠连续画面判断下一步往哪走。','Release the keys in SNKRX and the squad keeps moving. In Brotato, the character stops. Game Lab’s third-generation model uses the same weights in both games, choosing its next move from a sequence of images.')}</div>
  <nav class="gl-nav" aria-label="项目章节" data-label="Project sections">${[['combat','操作回放','Gameplay'],['model','决策拆解','Decisions'],['training','训练与记忆','Training'],['trials','实测','Trials'],['transfer','跨游戏迁移','Skill transfer']].map(([id,z,e])=>`<a href="#${id}">${D(z,e)}<span aria-hidden="true">↓</span></a>`).join('')}</nav>
 </div>
 ${reel.strip()}
 <section class="gl-demo wrap" id="model">${alias(1)}
  <div class="rp-divider">${D("SNKRX · 右转决策拆解","SNKRX · Anatomy of a right turn","h2")}</div>
  <div class="gl-console">
   <div class="gl-screen">
    <div class="gl-strip"><strong>SNKRX　/　LV. 24</strong>${D('模型输入　128 × 72','Model input　128 × 72')}</div>
    <canvas width="128" height="72" id="gl-game" role="img" aria-label="SNKRX 第 24 关，模型自主转向时的画面" data-label="The policy steering in SNKRX, level 24"><img alt="SNKRX" src="./assets/study/policy/turn.png"></canvas>
   </div>
   <div class="gl-choice">
    <div class="gl-strip">${D('本次转向','Steering decision','strong')}<time id="gl-time">35.5 s</time></div>
    <div class="gl-scores">${directions.map(([z,e],i)=>`<div class="${i===2?'on':''}"><b aria-hidden="true">${arrows[i]}</b>${D(z,e)}<strong>${(seq[3].dist[i]*100).toFixed(1)}%</strong><i><em style="width:${seq[3].dist[i]*100}%"></em></i></div>`).join('')}</div>
    ${P('模型每半秒选一次方向。三项得分经 Softmax 归一化，数值越高，模型越倾向于这个方向。','The policy steers every half second. Softmax turns the three scores into relative preferences for this decision.')}
   </div>
   <div class="gl-timeline"><button id="gl-play" aria-label="播放回放" data-label="Play replay"><span aria-hidden="true">▶</span></button>
    <div>${seq.map((v,i)=>`<button aria-pressed="${i===3}" aria-label="${v.t} 秒，${directions[v.turn][0]}" data-label="${v.t} seconds, ${directions[v.turn][1]}"><span>${arrows[v.turn]}</span><small>${v.t.toFixed(1)}</small></button>`).join('')}</div>
    <button id="gl-speed" aria-label="播放速度" data-label="Playback speed">0.5×</button>
   </div>
  </div>
  ${D('本地源码环境中的自主操作片段。回放使用原始输入帧，转向得分由当时的模型权重和按键历史复算。','Autonomous play in a local build of SNKRX. Scores were recomputed from the recorded pixels and input history using the original weights.','p','class="gl-foot"')}
  <div class="gl-row gl-vision">
   <div>${title('01　/　VISION','模型看到了什么','What the model sees')}
   ${P('第 35.5 秒，右转的得分升到 93%，队伍开始转弯。半秒后，模型又选了直行。要判断两支队伍正在靠近还是远离，模型需要比较前后几帧。','At 35.5 seconds the squad turns right with a score of 93%. Half a second later it goes straight again. A single frame gives little indication of how the squad is moving relative to enemies.')}
   ${P('卷积网络同时处理全图、中心裁片和运动网格。因果 Transformer 最多回看 24 个时点，模型再根据上一次实际执行的按键调整分数。','A convolutional network combines a wide view, a center crop and a motion grid. A causal Transformer attends to up to 24 observations. The last command the game received adjusts the final action scores.')}
    <a href="#model" id="gl-right" class="text-link">${D('回到 35.5 秒的右转','Revisit the turn at 35.5 s')}${icon('up')}</a></div>
   <div class="gl-inputs">
    <div class="gl-stripe">${D('本次决策的输入','Input at decision time')}<b id="gl-input-time">35.5 s</b></div>
    <div class="gl-views">${[['全图缩略图','Wide view','每 4 × 4 个像素取平均，保留战场布局。','A 4 × 4 average preserves the overall layout.'],['中心裁片','Center crop','截取中心的原始像素，保留小物体。','Native pixels preserve small objects near the center.'],['亮度变化','Brightness change','对比当前和四帧前的亮度，越亮变化越大。','Brighter cells changed more over the last four frames.']].map(([z,e,c,d],i)=>`<figure><canvas width="${i===2?10:32}" height="${i===2?6:18}" aria-hidden="true"></canvas><figcaption>${D(z,e,'b')}<small>${i===2?'10 × 6':'32 × 18'}</small>${D(c,d)}</figcaption></figure>`).join('')}</div>
    <div class="gl-outputs"><b>${D('约 160 万参数　/　12 个动作得分','1.6M parameters　/　12 action scores')}</b>
    ${P('模型不接收游戏名或关卡编号。操作接口只保留当前游戏能执行的命令。','The model receives no game or level ID. The controls filter its scores to the commands available in each game.')}
    <div><strong>SNKRX</strong>${D('左转、直行、右转','Left, straight, right')}</div><div><strong>Brotato</strong>${D('八个移动方向或停留','Eight directions or idle')}</div></div>
   </div>
  </div>
 </section>` + trainingPart() + trialsPart() + transferPart() + '</div>';

 function trainingPart(){return `<section id="training" class="gl-band">${alias(2)}<div class="wrap gl-row">
 <div>${title('02　/　TRAINING','模型怎样从失败中学习','Learning from failed runs')}
 ${H('在同一个起点尝试不同方向','Retrying from the same state')}
 ${P('模型根据画面预测不同按键会怎样影响接下来的运动。遇到失误，模拟器会回到同一时刻，逐个尝试其他方向，比较哪条路线能过关。','The model predicts how different commands could change the motion on screen. During practice the simulator restores the same state before a mistake and tries alternative moves.')}
 ${P('六款自制游戏里，模型一共输掉了 1,620 波。只改最后一步，没有一波能过。提前尝试其他方向、每次最多保持八步，模拟器为其中 1,615 波找到了过关路线。这些片段随后用来训练模型。','Changing only the final move rescued none of 1,620 failed waves across six in-house games. Starting earlier and holding a direction for up to eight steps let the search recover 1,615 of them. These successful retries supplied training examples.')}
 ${H('学新动作时保留旧习惯','Retaining earlier skills')}
 ${P('每批样本中，一半是重试成功的片段，另一半是两款商业游戏的录像。旧模型在这些录像上给出每个方向的概率，帮助新模型保留原有的按键习惯。实测时只运行新模型。','Half of each batch contains successful retries. The other half uses clips from the two commercial games. On those clips, the new model learns to match the old model’s action distribution. Only the updated model runs at test time.')}</div>
 <div class="gl-chart" id="part-3">
 ${H('模型自己能通过多少波？','Waves cleared without search')}
 ${switcher('train',training)}
 ${training.map(([z,e,nums,a,b],i)=>`<div id="train-${i}" ${i?'hidden':''}>${bars([['更新前','Before training'],['纠正与复习后','After retries and rehearsal'],['关闭跨时点注意力','Temporal attention off']],nums)}${P(a,b)}</div>`).join('')}
 ${D('第三组保留更新后的权重和近五帧的运动线索，只在决策时关闭跨时点注意力。','The third test keeps the updated weights and five-frame motion cues, disabling only temporal attention at inference.','p','class="gl-foot"')}
 </div></div>${reel.tasks()}</section>`}
 function trialsPart(){return `<section id="trials" class="gl-band">${alias(5)}${alias(6)}<div class="wrap">
 <div class="gl-row">
 <div>${title('03　/　STEAM　·　BROTATO','什么时候该临时转向？','When should the plan change?')}
 ${P('下面这组《土豆兄弟》按键记录来自另一局。敌人不断靠近，如果每帧都选得分最高的方向，角色容易来回摇摆。模型一次给出四步计划，执行时持续看画面。只有新方向的概率超过原定下一步的 1.6 倍，才会提前换向。','These Brotato inputs come from a separate run. Chasing the highest score on every frame can make movement jittery. The policy proposes four moves at a time and keeps watching the game. It breaks the plan early when a different direction scores more than 1.6 times the planned move.')}
 <div class="gl-result"><strong>05</strong><div>${D('连续通过的波次','Consecutive waves cleared','b')}${P('这轮 Steam 新开局测试中，第三代模型最好的一局打到第六波。危险等级 0，全能者配小刀。模型控制移动，升级和购物按规则处理。','The best fresh start in this Steam test reached wave six on Danger 0 with a Well-Rounded character and a knife. The model handled movement. Rules handled upgrades and purchases.')}</div></div><a class="text-link rp-back" href="#combat">${D('回到实机回放','Back to gameplay')}${icon('up')}</a></div>
 <div class="gl-board">
 <div class="gl-strip">${D('第一波　/　实机按键记录','Wave 1　/　Recorded inputs','strong')}<span>STEAM</span></div>
 ${switcher('key',cases)}${steam.map(heatrow).join('')}
 ${P('九宫格显示当前一步的方向概率，中间代表停留。绿框标出模型实际提交的方向。','The grid shows the next-move probabilities. The center means idle. The outline marks the command actually sent.')}
 </div>
 </div>
 <div class="gl-trial" id="part-7"><div>${H('SNKRX 单关对照','SNKRX single-level test')}
 ${P('另一组测试在本地源码环境里进行。经过纠正训练和旧技能保护的模型结合原画面与镜像打分，和随机策略从相同的 80 个起点出发。双方每半秒选一次方向，全程关闭搜索。','A separate local test paired the retrained policy with random steering across 80 identical starting states. The policy combined scores from the original and mirrored views. Both chose a direction every half second without search.')}</div>
 <div>${D('模型过关次数','Model clears')}<strong>64 <small>/ 80</small></strong></div>
 <div>${D('随机转向过关次数','Random clears')}<strong>64 <small>/ 80</small></strong></div>
 </div>
 </div></section>`}
 function transferPart(){return `<section id="transfer" class="gl-band">${alias(4)}<div class="wrap gl-row">
 <div>${title('04　/　TRANSFER','换一个游戏，能学得更快吗？','Does practice transfer?')}
 ${P('在「定向护盾」里练过的方向键，换到「惯性收集」还能不能用？这次固定模型权重，沿用原键位。每次从同一个起点分别试九种操作，对比画面里物体怎样移动，再用成功或失败的反馈修正选择。','Do the controls learned in Directional Shield help in Inertial Collect? With the model weights and key layout fixed, the experiment tries all nine commands from each practice state. Changes on screen reveal how each command moves objects. Outcome feedback guides the next choice.')}
 ${P('在「惯性收集」里练得一样多时，先练过护盾的模型学得更快。但如果总练习步数固定，集中练习收集的成绩更好。','With equal practice in Inertial Collect, prior shield practice helped. When both games count toward the same total number of trial steps, spending all those steps on collection worked better.')}
 </div>
 <div class="gl-chart">${H('惯性收集　/　平均成功率','Inertial Collect　/　Mean success')}
 ${bars([['直接练习收集','Collection only'],['先练护盾，再练收集','Shield, then collection'],['两轮都练收集','Two rounds of collection']],[80.76,94.86,97.65])}
 ${P('七个练习阶段的平均值。前两组在目标游戏里练得一样多，后两组的总试错步数相同。','Mean across seven practice checkpoints. The first two conditions match practice in the target game. The last two match total trial steps.')}
 </div></div>
 <aside class="gl-source wrap">${D('训练数据','Training data','b')}${P('第三代模型的训练样本包括本地游戏记录，以及 Choi 等人发布的 D2E 数据集中的《土豆兄弟》片段（arXiv:2510.05684，CC BY-NC 4.0）。本页的转向画面和按键记录均来自本地测试。','Training used local recordings and Brotato clips from D2E by Choi et al. (arXiv:2510.05684, CC BY-NC 4.0). The gameplay frames and input logs shown here are from local tests.')}</aside></section>`}
};
