// Static Arbor case study. The other studies keep their normal layout.
module.exports = ({duo,esc,icon,save,byId,dimensions})=>{
 const folder='assets/study/arbor/';
 const lists=['works','gamejams','lab'];
 const head=slug=>slug==='arbor-dynamics'?
  '\n  <link rel="stylesheet" href="./assets/study/arbor.css">\n  <script defer src="./assets/study/arbor.js"></script>':
  lists.includes(slug)?'\n  <script defer src="./assets/study/arbor-cards.js"></script>':'';
 function cards(html,slug){
  if(!lists.includes(slug))return html;
  const previews=new Map();
  for(const id of [1,2,5,6,8,9,11,14,15,21]){
    const p=byId(id);
    const clip=id===14?p.sections[2].images[0]:id===21?p.sections[2].images[0]:id===15?['','传送门展开与发光','The portal opens and lights up','assets/study/dive-motion/portal-play.webp']:null;
    const file=clip?.[3]||p.cardMotion||p.coverMotion;
    if(!file||!dimensions[file]||dimensions[file][2]<2)throw Error('Invalid preview for '+p.slug);
    const alt=clip?' data-motion-zh="'+esc(clip[1])+'" data-motion-en="'+esc(clip[2])+'"':'';
    previews.set(p.slug,{file,alt});
  }
  const pattern=/<a href="\.\/([a-z0-9-]+)\.html" class="(?:work-card card|experiment)"[\s\S]+?<\/a>/g;
  return html.replace(pattern,(entry,name)=>{
   const preview=previews.get(name);
   if(!preview)return entry;
   const tags=entry.match(/ data-tags="[^"]+"/)?.[0]||'';
   const still=entry.replace(tags,'');
   return '<div class="ar-preview"'+tags+' data-preview="./'+preview.file+'"'+preview.alt+' style="position:relative;min-width:0">'+still+'<button type="button" hidden class="ar-play">'+icon('play')+'</button></div>';
  });
 }
 const p=t=>duo(t,'p'), h=t=>duo(t,'h3');
 const sem=(n,t)=>`<div class="eyebrow"><span class="locator"></span>${n} / ${t}</div>`;
 const mark=(id,n,label,info)=>`<header class="ar-intro"><div>${sem(n,label)}${duo(info.title,'h2')}</div>${p(info.text)}</header>`;
 function picture(key,alt,caption,section,anim=true,priority=false){
  const file=folder+key+'.webp', play=folder+key+'-play.webp';
  const [w,h]=dimensions[file]||[];
  if(!w||!h||anim&&!(dimensions[play]?.[2]>1))throw Error('Missing Arbor asset '+key);
  return `<figure class="ar-media">
    <div class="ar-roll"${anim?' data-loop="./'+play+'"':''}>
     <button class="ar-image" type="button" data-group="${section}" data-zoom aria-label="放大 · ${esc(alt[0])}" data-label="Enlarge · ${esc(alt[1])}"><img width="${w}" height="${h}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async" src="./${file}" alt="${esc(alt[0])}" data-alt="${esc(alt[1])}">${icon('expand')}</button>
     ${anim?`<button class="ar-toggle" type="button" hidden>${icon('play')}${icon('pause')}</button>`:''}
    </div>
    <figcaption>${duo(caption)}</figcaption></figure>`;
 }
 const tabs=(id,items,label)=>`<div class="ar-switch" data-switch="${id}"><div class="ar-tabs" role="group" aria-label="${esc(label[0])}" data-label="${esc(label[1])}">
 ${items.map(([k,name],i)=>`<button type="button" data-choice="${k}" aria-controls="${id}-${k}" aria-pressed="${!i}">${duo(name)}</button>`).join('')}</div>
 ${items.map(([k,name,block],i)=>`<div class="ar-pane" id="${id}-${k}" ${i?'hidden':''}>${block}</div>`).join('\n')}</div>`;
 const scale=(unit,max)=>`<div class="ar-scale"><span>0</span><i></i><span>≥ ${max} ${unit}</span></div>`;
 const pairs=require('./arbor-pairs.json');
 const feature=(key,alt,cap,fig,diagram,meaning,legend='')=>{
  const s=pairs[key];
  if(!s||s.diagram!==fig)throw Error('Unmatched frame sequence '+key);
  for(let i=0;i<Math.ceil(s.count/s.per);i++)if(!require('fs').existsSync(folder+'pairs/'+key+'-'+i+'.webp'))throw Error('Missing frames '+key+' '+i);
  const group='sync-'+key;
  const media=(id,name,note)=>picture(id,name,note,group,false)
   .replace('</button>',`</button><button class="ar-toggle ar-mirror" type="button" hidden>${icon('play')}${icon('pause')}</button>`);
  return `<div class="ar-sync" data-sync="${key}" data-frames="${esc(JSON.stringify(s))}">
   <div class="ar-clock" hidden>
    <button class="ar-toggle" type="button">${icon('play')}${icon('pause')}</button>
    ${duo(['同步回放','Linked playback'],'span','class="ar-sync-label"')}
    <input type="range" min="0" max="${s.count-1}" step="1" value="${(s.poster-s.first)/s.step}" aria-label="${esc(alt[0])} · 同步回放" data-label="${esc(alt[1])} · Linked playback">
    <output>F${s.poster}</output><small>${s.step===1?'0.4':'0.8'}×</small>
   </div>
   <div class="ar-pair">${media(key,alt,cap)}<div>${media(fig,diagram,meaning)}${legend}</div></div>
  </div>`;
 };
 const tag=(id,zh,en)=>`<a href="#${id}">${duo([zh,en])}${icon('down')}</a>`;
 const wind=()=>tabs('wind',[
  ['crown',['树冠','Canopy'],feature('canopy',['风吹过树冠，枝梢先后摆动','A gust ripples through the canopy'],['树冠 · 风传到各分枝的时间与迎风位置、枝段到根部的路径有关。','Canopy · Exposure and the path back to the root affect when a gust reaches each branch.'],'crown',['树冠各段的局部弯曲热力图','Heatmap of local bending along the tree'],['颜色表示相邻两段的夹角相对静止时变了多少。暖色处弯曲变化更大。','Color shows how far the angle between neighboring segments departs from its resting value. Warmer colors mark larger changes.'],scale('°','0.65'))],
  ['vine',['垂藤','Vine'],feature('vine',['悬在屋檐边的藤蔓在风中回摆','Hanging vines swing back as the gust passes'],['垂藤 · 上端固定，每一段沿父节点的方向恢复原长，限制拉伸。','Vine · The upper ends stay fixed. Each segment is restored to its resting length along the chain to limit stretching.'],'sway',['藤蔓的固定端和自由端位移','Displacement of the hanging vine from its starting position'],['白点是固定端。颜色越暖，藤蔓偏离初始位置越远。','White dots mark the anchors. Warmer colors show where the vine has moved farther from its starting position.'],scale('m','0.85'))],
  ['leaf',['单叶跟拍','Leaf flight'],feature('leaf',['一片叶子离开枝头，在空中翻转','A single leaf tumbles away from a branch'],['叶片 #14738 · 局部风力的影响逐步累积，超过这片叶子的阈值时，它在 F122 自动脱落。','Leaf #14738 · Wind exposure builds over time. The leaf releases automatically at F122 when its threshold is crossed.'],'flight',['叶片 #14738 在世界坐标中的运动轨迹','Leaf #14738 traced in the world XZ plane'],['金线记录叶片在世界 XZ 平面上的轨迹。这片叶子的脱落时间由风决定，断枝的时间由动画师指定。','The gold trace follows the leaf in the world XZ plane. Wind determines its release time. The artist chose the frame for the branch break.'])]
 ],['风动镜头','Wind studies']);
 const contact=()=>tabs('ground',[
  ['oak',['滚桶','Barrel'],feature('barrel',['木桶滚过石路，将落叶推向前方和两侧','A barrel pushes leaves forward and sideways along the path'],['木桶滚过时，桶身把落叶向前推，桶沿把叶片拨向两侧。','The barrel pushes leaves ahead of it while its rims sweep them to the sides.'],'oak',['滚桶的圆柱碰撞体与落叶接触热力图','Cylindrical collider and leaf contact heatmap'],['圆柱碰撞体跟随木桶滚动。颜色越暖，叶片受碰撞时的速度变化越大。','A cylindrical collider follows the barrel. Warmer colors mark larger changes in leaf velocity on contact.'],scale('m/s','0.90'))],
  ['sole',['脚步','Footsteps'],feature('foot',['脚掌踏过叶缘，掀起一片落叶','A boot catches a leaf edge and lifts it'],['左右脚各有一个碰撞盒，随鞋底一起转动。脚掌擦过叶缘时，叶片会翻起来。','A box collider follows the angle of each sole. A glancing contact with the edge of a leaf can flip it up.'],'sole',['鞋底碰撞盒与受影响的落叶','Foot colliders and leaf contact heatmap'],['白边标出当前帧碰到鞋底的叶片。彩色点记录此前 16 帧的接触。','White outlines mark leaves touching a boot in the current frame. Colored dots show contacts over the preceding 16 frames.'],scale('m/s','0.90'))],
  ['treads',['六级石阶','Steps'],feature('steps',['落叶分散在石阶的不同高度','Leaves settle at different levels along the stairs'],['石阶 · 每片叶子根据脚下的网格三角面确定支撑高度，落在各自的踏面上。','Steps · Each leaf rests on a triangle of the evaluated stair mesh, so different treads support leaves at different heights.'],'treads',['六级踏面的高度与落叶分布','Leaves grouped by the six supporting treads'],["六级台阶上共落了 90 片叶子，平台上另有 19 片。","At the end of the shot, 90 leaves rest on the six steps and 19 on the landing."])]
 ],['落叶交互','Leaf contacts']);

 const editor=()=>`<div class="ar-editor" id="workflow"><div>
 ${h(['树枝选点与定时折断','Scheduling a branch break'])}
 <div class="ar-playlist"><button type="button" class="ar-sequence" aria-pressed="false">${icon('play')}${duo(['连续播放','Play sequence'])}</button>
 ${duo(['Blender 视口录屏与 Cycles 成片','Blender viewport capture and Cycles render'],'small')}</div>
 ${tabs('editor',[
 ['material',['树冠','Tree'],picture('ui-material',['Blender 中的树冠和 Arbor 插件面板','Tree canopy and the Arbor panel in Blender'],['树冠 · 视口显示已选中的树。材质视图用来看树冠的轮廓和枝叶间的空隙。','Tree · The tree is already selected. The shaded viewport shows its silhouette and the gaps between branches.'],'editor')],
 ['lines',['线结构','Structure'],picture('ui-lines',['树干、侧枝与藤蔓的线结构','Wire structure of the trunk, branches and vines'],['线结构 · 隐藏树叶和树皮，沿主干追踪要折断的侧枝。','Structure · With the leaves and bark hidden, the branch can be traced back to its parent.'],'editor')],
 ['select',['断点','Break'],picture('ui-snap',['橙色圆环选中了折断位置，面板显示预设的断裂帧','Selected point and its scheduled break in the Arbor panel'],['断点 · 橙色圆环标出枝点 #1917。面板已设为第 302 帧断开，视口停在断开之前。','Break · The orange ring marks point #1917. The panel shows its preset break at frame 302, before playback reaches it.'],'editor')],
 ['drop',['模拟','Cache'],picture('ui-drop',['侧枝脱离并落到地面','The branch separates and falls in the viewport'],['模拟回放 · 路面临时换成中性色，枝梢转动的方向和第一次触地的位置更清楚。','Cached simulation · A neutral road surface makes it easier to see how the branch turns and where it first touches down.'],'editor')],
 ['render',['成片','Render'],picture('ui-render',['Cycles 跟拍侧枝从树冠落向路面','Cycles shot tracking the branch down to the road'],['成片 · 同一根侧枝的跟拍镜头。树枝脱离树冠后翻转，枝梢落在石路上。','Render · The camera follows the same branch as it tumbles out of the canopy and lands on the stone path.'],'editor')]
 ],['断枝演示','Branch break sequence'])}
 </div><div class="ar-crops">
 ${picture('selection',['树枝选点区域的橙色圆环','Orange selection ring on the branch'],['橙色圆环标出侧枝与上游枝段的连接点。','The ring marks where this branch joins its parent.'],'settings',false)}
 ${picture('panel',['断枝面板中已写入第 302 帧','Break panel with frame 302 saved'],['指定断裂时间 · 第 302 帧','Scheduled break · Frame 302'],'settings',false)}
 </div></div>`;
 const phases=[
 [301,'相连','Connected'],[302,'断开','Released'],[316,'翻落','Falling'],[338,'已触地','On the ground']];
 const viewer=()=>`<div class="ar-inspect" id="branch">
 <div class="ar-plot"><canvas tabindex="0" aria-label="枝条线结构，左右拖动或按方向键旋转" data-label="Branch structure. Drag or use arrow keys to rotate."></canvas>
 <output for="ar-frame">F316</output><button class="ar-reset" type="button">${duo(['重置视角','Reset view'])}</button>
 <span class="ar-drag">${icon('move')}${duo(['左右拖动旋转','Drag to rotate'])}</span></div>
 <div class="ar-inside">${sem('3D','POINT #1917')}
 ${h(['断口的运动轨迹','Tracking the break point'])}
 ${p(["每段树枝都按两端的粗细估算体积，再结合木材密度和挂叶的重量计算整根侧枝的重心。断口沿虚线移动，枝梢则绕重心翻转。","The solver estimates the volume of each tapered segment from its end radii. Wood density and the mass of attached leaves determine the center of mass. The dashed line traces the break point as the branch rotates."])}
 <div class="ar-key">${duo(['当前枝条','Branch'])}${duo(['断口轨迹','Break path'])}${duo(['初始位置','Start'])}</div>
 <div class="ar-steps">${phases.map(([f,z,e])=>`<button type="button" data-frame="${f}"><b>F${f}</b>${duo([z,e])}</button>`).join('')}</div>
 <div class="ar-scrub"><button type="button" class="ar-run">${icon('play')}${icon('pause')}</button><input id="ar-frame" type="range" min="301" max="338" step="1" value="316" aria-label="工程帧" data-label="Scene frame"></div>
 </div></div>`;
 const methods=()=>`<div class="ar-process">${h(['枝条的线结构与网格变形','How the wire structure deforms the mesh'])}<div class="ar-methods">${[
 [['截面中心连成枝条中心线','Branch centerline sampled from cross sections'],['01　截面采样','01　Sample'],['沿枝干取一系列截面，连接各截面的中心点。','Connect the centers of successive cross sections along the branch.']],
 [['固定根节点和分叉的父子关系','Fixed root and parent links at forks'],['02　建立分支','02　Connect'],['固定根部。遇到分叉时，两条子链共用同一个父节点。','Anchor the root. At a fork, both child chains share a parent point.']],
 [['#9327 在三帧中的弯曲变化','Bend at #9327 across three frames'],['03　计算弯曲','03　Bend'],['风力改变各段朝向。灰、青、金三条线分别记录 F001、F043 和 F086。','Wind changes segment directions. Gray, teal and gold trace F001, F043 and F086.']],
 [['节点移动带动表面顶点转动','A mesh vertex follows a rotating point'],['04　带动表面','04　Deform'],['保留顶点相对节点的偏移，随枝段一起旋转，再移到新的节点位置。','Rotate each vertex offset with the branch and add it to the new point position.']]
 ].map(([alt,label,note],i)=>`<div>${picture('method-'+(i+1),alt,label,'method',false)}${p(note)}</div>`).join('')}</div></div>`;
 function detail(project){
  const [a,b,c]=project.sections,prev=byId(9),next=byId(2);
  const hero=`<div class="ar-head wrap"><div class="ar-topline"><a href="./lab.html">${icon('left')} R&amp;D Lab</a><span>2026　/　BLENDER 5.2</span></div>
   <div class="ar-lead"><div><h1>Arbor Dynamics</h1>${duo(project.role,'strong')}${p(project.intro)}
    <nav>${tag('branch','查看交互模型','Interactive model')}${tag('part-1','定时断枝','Branch break')}${tag('part-2','风动','Wind')}${tag('part-3','落叶交互','Leaf contacts')}</nav></div>
    ${picture('foot',['鞋尖掀起路面的落叶','A boot lifts dry leaves off the path'],['脚步拨叶　/　鞋底扫过叶缘，落叶向前翻起。','Foot contact　/　A boot brushes the edge of a leaf and flips it forward.'],'hero',true,true)}
   </div></div>`;
  const first=`<section class="ar-zone wrap" id="part-1">${mark('snap','01','FRACTURE',a)}
   ${feature('snap',['镜头跟随断枝翻转落向石路','Tracking shot of a broken branch falling to the path'],['断枝跟拍 · 0.4 倍速。连接解除后，枝条在重力作用下翻落。','Branch fall · 0.4× speed. After release, the branch turns as it falls under gravity.'],'trajectory',['树体、断点和枝条翻落的轨迹','The tree, the release point and the falling branch'],['金色标出侧枝和断口轨迹，青线追踪含叶质心，灰蓝色为母树。图中 F 代表工程帧。','Gold traces the branch and its break point. The mint line tracks its center of mass including leaves. The tree is blue-gray. F denotes a scene frame.'])}
   <div class="ar-case">
     ${h(['跟拍与落点','Framing the fall and landing'])}
     ${p(['逐帧回看，先看枝条离开树冠时有没有跑出画面，再看它落在路面的什么位置。F301 还连着，F302 断开，F316 在空中翻转，F338 已经触地。单叶特写没有指定时间，叶片 #14738 在 F122 随风脱落。','Two things matter in the replay. Does the branch stay in frame as it clears the canopy, and where does it land on the road? It is attached at F301, breaks free at F302, tumbles at F316 and has touched down by F338. Leaf #14738 had no preset cue. It came loose in the wind at F122.'])}
    </div>
   ${editor()}${viewer()}</section>`;
  const second=`<section class="ar-zone wrap" id="part-2">${mark('wind','02','WIND',b)}${wind()}${methods()}</section>`;
  const third=`<section class="ar-zone wrap" id="part-3">${mark('leaf','03','CONTACT',c)}${contact()}
   ${duo(["整段动画里，脚步和滚桶一共碰到 298 片落叶。热力图只记录碰撞引起的速度变化，能看出鞋尖掀起叶片和桶身推开叶片的位置。","The boots and barrel touched 298 distinct leaves over the full sequence. The heat map isolates changes in velocity caused by contact, tracing the sweep of each toe and the path of the rolling barrel."],'p','class="ar-note"')}</section>`;
  const end=`<section class="ar-credit wrap">${h(['制作与素材','Production & credits'])}<div>
   ${p(["Blender 视口展示断点设置和模拟缓存回放。成片使用 Cycles 渲染，慢放展示枝叶接触的瞬间。","The Blender viewport shows the break settings and cached simulation. The Cycles shots use slow motion to show the instant of contact."])}
   ${p(['场景、石阶与木桶来自《欧式乡村小木屋》。树木取自 cgslav Trees V2，藤蔓取自 Creeper Scapes。','Scene, steps and barrel from European Country Cottage. Trees from cgslav Trees V2. Vines from Creeper Scapes.'])}
   ${p(['《明日方舟：终末地》祀模型 © 鹰角网络，仅作非商业展示。行走动作来自 Adobe Mixamo 的 Unarmed Walk Forward。','Arknights: Endfield character model (祀) © Hypergryph (鹰角网络), for noncommercial display only. Walk cycle from Adobe Mixamo, Unarmed Walk Forward.'])}
  </div></section>
  <nav class="case-trail wrap"><a href="./${prev.slug}.html">${icon('left')}<span>${duo(['上一个项目','Previous project'],'small')}${duo(prev.title,'b')}</span></a><a href="./${next.slug}.html"><span>${duo(['下一个项目','Next project'],'small')}${duo(next.title,'b')}</span>${icon('right')}</a></nav>`;
  save(project.slug,['Arbor Dynamics · Blender 枝叶动力学插件','Arbor Dynamics · Vegetation Dynamics for Blender'],project.intro,hero+first+second+third+end,2)
 }
 return {head,cards,detail};
};

