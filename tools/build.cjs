
// Rebuild the static catalogue with `node tools/build.cjs`. No server or package installation needed.
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
global.window={workList:[]};
for(const name of ['classic','recent','lab','tidebud']) require(path.resolve('assets/study/'+name+'.js'));
window.workList.push({id:26,slug:'farstar',title:['远星号','Farstar'],cover:'assets/study/scenes/bed-main.webp',year:'2026',role:['角色设计 · 基础建模 · 服装制作','Character design, base modeling and clothing'],intro:['在《远星号》里，玩家扮演船载 AI，通过对话引导船员 Jensyn。','In Farstar, you play the ship’s AI and guide crew member Jensyn through dialogue.']});
const groups=[
  {key:'works',label:['精选项目','Case studies'],ids:[26,15,5,14,7,21,16,6,8]},
  {key:'research',label:['研发实验','R&D Lab'],ids:[11,9,1,2]},
  {key:'art',label:['画廊项目','Gallery projects'],ids:[10,12,18,19,22]},
  {key:'archive',label:['旧作归档','Archive'],ids:[17,20,23,25]}
];
const tags={artwork:[26,15,8,16],game:[5,6,21],tech:[26,15,14,1,2,7,21],jam:[15,20,22,23]};
const coverNotes={
 "1": [
  "鞋尖拨起石路上的金色落叶",
  "A boot lifting golden leaves from the stone path"
 ],
 "2": [
  "蓝橙齿轮转为体素，轮缘被切开",
  "A blue and orange gear converted to voxels and cut along the rim"
 ],
 "5": [
  "游隼岬关卡的海岸、高地和防御塔",
  "Shoreline, raised terrain and towers at Peregrine Cape"
 ],
 "6": [
  "厨房里的冰箱和可收纳物品",
  "The kitchen, fridge and objects to pack"
 ],
 "7": [
  "红色丝光绳的平结与纤维高光",
  "Fiber highlights on a red reef knot"
 ],
 "8": [
  "闪电照亮海面和浮标阵列",
  "Lightning over a line of illuminated buoys"
 ],
 "9": [
  "Neko 在舞台上的宽袖动作测试",
  "Neko’s wide sleeves in a dance pose on stage"
 ],
 "10": [
  "黄色背景上的熊熊技研角色与标志",
  "Bear Studio mascot and logo on a yellow background"
 ],
"11": ["SNKRX 第 24 关的模型视野与左转、直行、右转三项得分","The model’s view of SNKRX level 24 and its scores for left, straight and right"],
 "12": [
  "环形空间站的机械转盘和外环",
  "The station’s mechanical wheel and outer ring"
 ],
 "14": [
  "Vicon 骨架追踪与 UE5 双角色重定向",
  "Vicon skeleton tracking and two characters retargeted in UE5"
 ],
 "15": [
  "无人机射击与空中的传送门",
  "The drone firing below an airborne portal"
 ],
 "16": [
  "主菜单上的火箭、外星顾客与披萨",
  "Rocket, alien customers and pizza on the title screen"
 ],
 "17": [
  "卧室书桌与笔记本电脑的封面插画",
  "Cover illustration of a bedroom desk and laptop"
 ],
 "18": [
  "白色背景上的角色剪影与游戏标志",
  "A character silhouette and the game logo on white"
 ],
 "19": [
  "地下矿道中的游戏标志",
  "The game logo in an underground mine"
 ],
 "20": [
  "月面设施与游戏标题",
  "The game title over a lunar facility"
 ],
 "21": [
  "蓝色夜空下的游戏标题",
  "Game title against a starry blue sky"
 ],
 "22": [
  "枕头与游戏标题",
  "Title screen with a pillow"
 ],
 "23": [
  "蓝色气泡主题的游戏主菜单",
  "The blue bubble-themed main menu"
 ],
 "25": [
  "紫色星空与棋盘游戏标志",
  "Board game logo against a purple sky"
 ],
 "26": [
  "船员 Jensyn 与卧室舷窗合成图",
  "Jensyn in the cabin, composited with the orbital view"
 ]
};
const coverAlt=p=>p.coverAlt||p.title.map((t,i)=>t+' · '+coverNotes[p.id][i]);
const byId=id=>window.workList.find(p=>p.id===id);
const all=groups.flatMap(g=>g.ids.map(id=>{
 const p=byId(id);
 if(!p)throw Error('Missing project '+id);
 p.group=g;p.tags=[g.key,...Object.keys(tags).filter(k=>tags[k].includes(id))].join(' ');
 return p;
}));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const duo=([zh,en],tag='span',attrs='')=>`<${tag} ${attrs} data-en="${esc(en)}">${esc(zh)}</${tag}>`;
const icon=name=>`<i data-icon="${name}"></i>`;
const numbered=n=>String(n).padStart(2,'0');
const href=p=>`./${p.slug}.html`;
const ref=(id,words)=>`<a class="text-link" href="${href(byId(id))}">${duo(words||byId(id).title)}${icon('diagonal')}</a>`;
const title=(code,names)=>`<div class="eyebrow"><span class="locator"></span>${code}</div>${duo(names,'h1')}`;
const bar=(words)=>`<div class="section-head"><h2><span class="slashes"></span>${duo(words)}</h2></div>`;
function save(slug,names,desc,body,nav=1,attrs=''){
 const file=slug+'.html';
 const text=`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light dark">
  ${slug==='404'?'<script>if(location.hostname==="deerleave.github.io"){const base=document.createElement("base");base.href="/portfolio.github.io/";document.head.append(base);}</script>':''}
  <title>${esc(names[0])} · 廖文鹏</title>
  <meta name="description" content="${esc(desc[0])}" data-en-description="${esc(desc[1])}">
  <link rel="icon" href="./assets/study/wl.svg">
  <link rel="stylesheet" href="./assets/study/portfolio.css">
  <link rel="stylesheet" href="./assets/study/collection.css">
  <script src="./assets/study/portfolio.js"></script>${arbor.head(slug)}${slug==="game-lab"?'\n  <link rel="stylesheet" href="./assets/study/game-model.css">\n  <script defer src="./assets/study/game-model.js"></script>\n  <link rel="stylesheet" href="./assets/study/gameplay.css">\n  <script defer src="./assets/study/gameplay.js"></script>':""}${slug==="voxel-destruction"?'\n  <link rel="stylesheet" href="./assets/study/support.css">\n  <script defer src="./assets/study/support.js"></script>':""}
</head>
<body class="catalogue" id="top" data-nav="${nav}" data-title="${esc(names[1])} · Wenpeng Liao" ${attrs}>
  <header id="masthead"></header>
  <main id="main">${body}</main>
  <footer id="contact"></footer>
</body>
</html>\n`;
 if(/\b(?:undefined|NaN)\b|\{\{|(?:\.mp4|\.webm|\.mov)\b/i.test(text))throw Error(file);
 const next=arbor.cards(text,slug).replace(/[ \t]+$/gm,'');
 const old=fs.existsSync(file)?fs.readFileSync(file,'utf8'):'';
 if(old!==next)fs.writeFileSync(file,next);
}
const dimensions=require('./dimensions.json');
function visual(path,t,priority=false){
 if(!fs.existsSync(path))throw Error('Missing image '+path);
 const [w,h]=dimensions[path]||[];
 return `<img ${w?'width="'+w+'" height="'+h+'"':''} ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async" src="./${esc(path)}" alt="${esc(t[0])}" data-alt="${esc(t[1])}">`;
}
const filters=(values)=>`<div class="selectors" role="group" aria-label="筛选" data-label="Filter">${values.map(([k,zh,en])=>duo([zh,en],'button',`data-filter="${k}" aria-pressed="false"`)).join('')}</div>`;
function card(p){
 return `<a href="${href(p)}" class="work-card card" data-tags="${p.tags}">
 <span class="card-image">${visual(p.cardCover||p.cover,p.cardAlt||coverAlt(p))}${p.id===26?'<span class="far-figure"><img src="./assets/study/jensyn/rest.webp" width="1373" height="1720" alt="" loading="lazy"></span>':''}<b>${esc(p.year)}</b></span>
 <span class="card-info">${duo(p.title,'strong')}${duo(p.role)}${icon('diagonal')}</span></a>`;
}
const workFilters=[['all','全部','All'],['artwork','游戏美术','Game art'],['game','游戏开发','Games'],['tech','技术美术','Technical Art'],['research','研发实验','R&D'],['art','美术图集','Art collections'],['jam','Game Jam','Game Jam'],['archive','旧作归档','Archive']];
const indexIntro=['角色与场景、游戏开发、动画和特效，以及美术工具和游戏 AI 实验。','Games, characters, environments and tools, alongside motion capture research and AI experiments.'];
const list=(lab=false,old=false)=>{
 const names=lab?['研发实验','R&D Lab']:['作品索引','Projects'];
 const desc=lab?['多游戏视觉决策模型、角色动作适配、枝叶动力学与体素破坏。','Experiments in visual policies, character motion, vegetation dynamics and voxel destruction.']:indexIntro;
 const h=lab?title('RESEARCH / DEVELOPMENT',['R&D Lab','R&D Lab']):title('PORTFOLIO / WORKS',names);
 const main=`<section class="wrap directory">
 <div class="intro-row"><div>${h}</div>${duo(desc,'p')}</div>
 ${lab?'':filters(workFilters)}
 <div class="${lab?'experiments':'work-grid'}">${lab?groups[1].ids.map((id,i)=>{
 const p=byId(id);
 return `<a href="${href(p)}" class="experiment"><div class="exp-picture">${visual(p.cardCover||p.cover,p.cardAlt||coverAlt(p),i===0)}</div><div><b class="eyebrow">LAB / ${numbered(i+1)}</b>${duo(p.title,'h2')}${duo(p.intro,'p')}<span class="text-link">${duo(['实验详情','View study'])}${icon('right')}</span></div></a>`;
 }).join('\n'):all.map(card).join('\n')}</div></section>`;
 save(lab?'lab':old?'gamejams':'works',old?['Game Jam 作品','Game Jam projects']:names,desc,main,lab?2:1,old?'data-default="jam"':'');
};
function artButton([file,z,e,extra],group,credit,prior=false){
 const motion=typeof extra==='string' && /\.(gif|webp)$/i.test(extra);
 const author=Array.isArray(extra)?extra:credit;
 const [w,h]=dimensions[file]||[16,10];
 const inline=motion && group!=='art';
 const verb=motion&&!inline;
 const button=`<button class="view-art" style="--aspect:${w}/${h}" data-zoom data-group="${group}" ${motion?`data-play="./${esc(extra)}"`:''}
 data-credit="${esc(author[0])}" data-credit-en="${esc(author[1])}" aria-label="${verb?'播放动图':'放大图片'} · ${esc(z)}" data-label="${verb?'Play animation':'Enlarge image'} · ${esc(e)}">${visual(file,[z,e],prior)}${verb?`<b>${icon('play')}${duo(['播放动图','Play animation'])}</b>`:''}${icon('expand')}</button>`;
 return inline?`<div class="inline-loop">${button}</div>`:button;
}
function detail(p){
 const g=p.group,rnd=g.key==='research',gallery=g.key==='art',archive=g.key==='archive';
 const page=rnd?'lab.html':gallery?'gallery.html':archive?'works.html#archive':'works.html';
 const prev=byId(g.ids[(g.ids.indexOf(p.id)+g.ids.length-1)%g.ids.length]);
 const next=byId(g.ids[(g.ids.indexOf(p.id)+1)%g.ids.length]);
 const label=rnd?'R&D LAB':archive?'ARCHIVE':gallery?'ART GALLERY':tags.jam.includes(p.id)?'GAME JAM':'SELECTED WORK';
 const links=(p.links||[]).length?`<div class="case-links">${p.links.map(([url,z,e])=>`<a class="text-link" rel="noopener" target="_blank" href="${esc(url)}">${duo([z,e])}${icon('diagonal')}</a>`).join('')}</div>`:'';
 const jumps=p.id===15?'<nav class="capture-jumps" aria-label="实录片段" data-label="Recorded clips">'+[['旋翼下洗','Rotor wash'],['射击命中','Gunfire'],['传送门','Portal'],['完整捕获','Capture']].map((word,index)=>'<a href="#part-'+(index+2)+'">'+icon('play')+duo(word)+'</a>').join('')+'</nav>':'';
 const meta=`<small class="specs">${esc(p.tools)}</small>${links}${jumps}`;
 const heading=duo(p.title,'h1');
 const hero=`<section class="work-intro"><div class="wrap">
  <div class="case-label"><a href="./${page}" class="text-link">${icon('left')}${duo(rnd?['返回研发实验','Back to R&D Lab']:gallery?['返回画廊','Gallery']:archive?['旧作归档','Archive']:['全部项目','All projects'])}</a><span>${label}　/　${esc(p.year)}</span></div>
  <div class="case-front"><div class="brief">${heading}${duo(p.intro,'p')}${meta}</div>
   <div class="front-image">${artButton([p.cover,...coverAlt(p),p.coverMotion],'overview',p.title,true)}</div>
  </div>
 </div></section>`;
 const process=p.sections.map((s,i)=>{
 const pics=s.images||[],n=pics.length;
 const images=pics.map(img=>`<figure>${artButton(img,'breakdown',s.title)}<figcaption>${duo(img.slice(1,3))}${Array.isArray(img[3])?duo(img[3],'small'):''}</figcaption></figure>`).join('\n');
 return `<section id="part-${i+1}" class="case-section ${n===1?'solo':''}"><div class="wrap">
  <div class="case-text"${p.id===2&&i===4?' id="part-6"':''}><div><span class="eyebrow"><span class="locator"></span>${numbered(i+1)} / ${label}</span>${duo(s.title,'h2')}</div>${duo(s.text,'p')}</div>
  <div class="case-media cols-${n===1?1:n%3===0?3:2}">${images}</div>
 </div>${p.id===2&&i===2?require("./support.cjs")(duo):""}</section>`;
 }).join('\n');
 const notes=p.credit?.[0]?`<aside class="case-notes wrap">${duo(['制作信息','Credits'],'b')}${duo(p.credit,'p')}</aside>`:'';
 const trail=`<nav class="case-trail wrap"><a href="${href(prev)}">${icon('left')}<span>${duo(['上一个项目','Previous project'],'small')}${duo(prev.title,'b')}</span></a><a href="${href(next)}"><span>${duo(['下一个项目','Next project'],'small')}${duo(next.title,'b')}</span>${icon('right')}</a></nav>`;
 if(p.id===11)return save(p.slug,p.title,p.intro,require('./game-model.cjs')({p,duo,icon})+trail,2,'data-case="policy"');
 save(p.slug,p.title,p.id===2?['UE5 插件将静态网格转换为保留表面颜色的体素。切断支撑会使结构坍塌，玩家还能拾取和投掷碎块，造成二次破坏。','A UE5 plugin converts static meshes into voxels while preserving surface colors. Cutting through supports brings structures down. Players can pick up and throw debris to cause further damage.']:[p.title[0]+' · '+p.role[0]+'。'+p.intro[0].split('。')[0]+'。',p.title[1]+' · '+p.role[1]+'. '+p.intro[1].split('. ')[0].replace(/\.$/,'')+'.'],hero+process+notes+trail,rnd?2:gallery?3:1,p.id===2?'data-case="voxel"':[14,15].includes(p.id)?'data-case="motion"':'');
}

function gallery(wip=false){
 const labels=[['all','全部','All'],['series','项目图集','Projects'],['2d','角色与插画','2D art'],['3d','三维资产','3D art'],['motion','动画','Motion'],['vfx','特效','VFX'],['wip','制作中','In progress']];
 const tiles=groups[2].ids.map(id=>{
 const p=byId(id);
 return `<a data-tags="series ${id===12?'3d':'2d'}" href="${href(p)}" class="card art-tile"><span class="card-image">${visual(p.cardCover||p.cover,p.cardAlt||coverAlt(p))}</span><span class="card-info">${duo(p.title,'strong')}${duo(p.role)}${icon('diagonal')}</span></a>`;
 });
 const old=[...require('./art.json')];
 old.push(['wip-spring.webp','wip',['春日宣传图','Spring illustration']],['wip-underwater.webp','wip',['水下设施','Underwater facility']],['wip-buoy.webp','wip',['浮标模型草稿','Buoy model in progress']],['wip-vfx.webp','wip',['能量脉冲特效','Energy pulse effect']]);
 for(const [name,kind,t] of old){
  const animated=kind==='motion'||name==='vfx-loop.webp';
  const file=(animated?'assets/study/home/':'assets/')+name;
  const gif=animated?'assets/'+name.replace(/\.webp$/,kind==='motion'?'.gif':'.webp'):null;
  const fromTeam=/model-extra-(0[45789]|1[012])|wip-(buoy|underwater)/.test(name);
  const isNeko=name==='art-chibi.webp',isDive=/^vfx-[123]\.webp/.test(name);
  const credit=isNeko?['Neko 的造型参考，后续模型使用 Tripo 分件生成。','Design reference for Neko. The 3D parts were later generated with Tripo.']:isDive?['《突入行动》Niagara 特效 · 廖文鹏','Niagara effects for Dive In by Wenpeng Liao.']:name==='wip-spring.webp'?['手绘角色，背景由 AI 生成。','Hand-drawn character with an AI-generated background.']:fromTeam?['《The Inverted Sea Industry》团队短片的美术与场景素材，包含浮标和塔体的模型与 UV。','Art and environment assets from the team film The Inverted Sea Industry, including the buoy and tower models and their UVs.']:kind==='motion'?['动画练习 · 姿态与节奏。','Motion study focusing on posing and timing.']:kind==='vfx'?['视觉特效练习','Visual effects study']:kind==='wip'?['制作中 · 视觉练习','Work in progress · Visual study']:['个人习作','Personal art study'];
  tiles.push(`<figure class="art-tile" data-tags="${kind}">${artButton([file,t[0],t[1],gif],'art',credit)}<figcaption>${duo(t,'strong')}${name==='wip-spring.webp'?duo(credit,'small'):isNeko?ref(9,['Neko 制作过程','Making Neko']):isDive?ref(15,['Niagara 特效','Niagara breakdown']):fromTeam?ref(8,['团队短片','Team film']):''}</figcaption></figure>`);
 }
 const names=['作品画廊','Gallery'],desc=['角色设定、品牌插画、游戏道具和场景模型，以及动画与特效练习。','Character designs, brand illustrations, game props and environment models, plus studies in animation and visual effects.'];
 save(wip?'wip':'gallery',wip?['制作中的作品','Work in progress']:names,wip?['制作中的角色插画、场景模型和特效。','Work in progress on character art, environments and effects.']:desc,
 `<section class="wrap directory"><div class="intro-row"><div>${title('ART / GALLERY',names)}</div>${duo(desc,'p')}</div>
 ${filters(labels)}<div class="work-grid art-wall">${tiles.join('\n')}</div></section>`,3,wip?'data-default="wip"':'');
}
function profile(){
 const rows=[
 ['2026.05 – 08',['叠纸游戏','Papergames'],['国内发行实习生','Publishing intern, China'],['参与《无限暖暖》2.8 版本的国内发行和宣传小游戏制作，为后续版本设计宣传内容、制作美术资源。','Contributed to the China release of Infinity Nikki 2.8 and its promotional mini-game. Designed campaign content and created assets for later updates.'],'papergames'],
 ['2026.01 – 04',['RIT MAGIC Spell Studios','RIT MAGIC Spell Studios'],['Syneste 兼职研究员','Part-time researcher, Syneste'],['在 Syneste 项目中采集和清理动作数据，对比原始骨架与 UE5 角色，记录遮挡和重定向问题。','Captured and cleaned motion data for Syneste. Compared source skeletons with UE5 characters and documented occlusion and retargeting issues.'],'rit-magic'],
 ['2024.07 – 2025.01',['腾讯','Tencent'],['游戏设计实习生','Game design intern'],['参与玩法、关卡和奖励机制设计，协助绘制角色与道具概念稿、调试功能并维护设计文档。','Worked on gameplay, levels and rewards, contributed to character and prop concepts, tested features and maintained design documentation.'],'tencent'],
 ['2021.09 – 2025.06',['RIT Tiger House','RIT Tiger House'],['主席','President'],['协调国内外师生参与学术活动，参加国际交流会议。','Organized events for students and faculty and attended international academic meetings.'],'community']
 ];
 const school=[
 ['2025.09 – 2027.05',['罗切斯特理工大学','Rochester Institute of Technology'],['游戏设计与开发硕士','M.S. Game Design and Development'],['预计 2027 年 5 月毕业。','Expected graduation in May 2027.'],'masters'],
 ['2021.09 – 2025.05',['罗切斯特理工大学','Rochester Institute of Technology'],['信息管理专业理学学士','B.S. Information Management'],['与北京交通大学联合培养 · GPA 3.61 / 4.0','Joint program with Beijing Jiaotong University · GPA 3.61 / 4.0'],'bachelors']
 ];
 const skills=[
 [26,['角色建模与服装','Character modeling and clothing'],['手绘三视图确定比例和服装轮廓。基础模型与发束在 Blender 制作，外套在 Marvelous Designer 中打版、试穿。','Hand-drawn turnarounds, base modeling and hair in Blender, and pattern drafting and fitting in Marvelous Designer.']],
 [15,['3D 模型与实时特效','3D modeling and real-time VFX'],['无人机机身与旋翼建模，配合 UE5 Niagara 制作旋翼下洗、激光与传送门。','Drone modeling and Niagara effects for rotor wash, laser fire and the capture portal in Unreal Engine 5.']],
 [14,['动作捕捉','Motion capture'],['参与 Vicon 采集和数据清理，通过 Live Link 比对演员与 UE5 角色的动作。','Vicon capture and cleanup, with live comparisons between the performer and the UE5 character over Live Link.']],
 [21,['角色动画与交互','Animation and interaction'],['Spine 骨骼绑定与动画、Unity 动画状态机，以及部分角色控制和交互的 C# 脚本。','Spine rigging and animation, Unity state machines and selected C# scripts for character movement and interaction.']],
 [1,['美术工具与交互设计','Tools for artists'],['为 Arbor Dynamics 设计断点编辑和定时断枝操作，测试风力对枝叶的影响和落叶碰撞。用凹面模型测试绑绳工具的贴面与张紧模式。','I designed controls for placing and timing branch breaks in Arbor Dynamics and tested wind response and leaf collisions. For the rope tool, I tested how surface fitting and tension work across concave shapes.']],
 [9,['AI 辅助角色制作','AI-assisted character art'],['使用 Tripo 分件生成角色，用 MMD 舞蹈检查袖口与手势，标出需要修正的动作。','Part generation in Tripo and MMD motion reviews focused on sleeve clearance and hand poses.']]
 ];
 const timeline=items=>items.map(([date,org,role,desc,id])=>`<article id="${id}" class="timeline-item"><time>${date}</time><div>${duo(org,'h3')}${duo(role,'b')}</div>${duo(desc,'p')}</article>`).join('\n');
 const bio=[
  ['如果让我自己描述我自己的话，我会用“四个有”来进行一个概括：有自己的坚持、有自己的底线、有自己的追求、有自己的理解。','If I had to describe myself in four ways, I’d say I have principles I stand by, lines I won’t cross, goals I want to pursue and my own way of seeing things.'],
  ['“二次元萌萌人”、“游戏屯屯鼠”、“户外背包客”、“手巧工具人”、“狂热收集者”、“热心好市民”、“休闲剧情党”说的都是我。如果说内向和选择困难症是别人对我的第一印象，那么双重人格便可以解释关系熟悉后我性格与态度的反转。','Anime fan, in-game hoarder, backpacker, handy friend, avid collector, good Samaritan and casual gamer who’s here for the story. Those are all me. I tend to come across as quiet and indecisive at first. Once we get to know each other, you might wonder if you’re talking to the same person.'],
  ['玩熟了一款游戏，再玩同类型的，往往就容易上手些。玩过一些游戏，玩新游戏的时候，总归会有一些经验。我有点好奇，一款会玩游戏的模型，换个游戏以后，还能用上多少之前学到的东西？这也是我开始做《游习室》的原因。','Once I know my way around a game, I usually find it easier to pick up another in the same genre. After a few games, there’s always some experience I can draw on when I try something new. I wondered how much of what a model learns in one game it can use in another. That’s why I started Game Lab.']
 ];
 const desc=['廖文鹏的自我介绍、兴趣和游戏经历，以及开始做《游习室》的原因。','A little about me, Wenpeng Liao, the things I enjoy and why I started Game Lab.'];
 save('about',['关于我','About'],desc,`<div class="wrap directory">
 <section class="biography"><div>${title('TECHNICAL ARTIST / GAME ARTIST',['廖文鹏','Wenpeng Liao'])}${bio.map(line=>duo(line,'p')).join('\n')}<a class="cta" href="#contact">${duo(['联系我','Contact'])}${icon('mail')}</a></div>
 <img src="./assets/avatar.webp" alt="廖文鹏的插画头像" data-alt="Illustrated avatar of Wenpeng Liao"></section>
 <section class="cv-row">${bar(['技能与案例','Skills in practice'])}<div class="skills">${skills.map(([id,t,d])=>`<article>${duo(t,'h3')}${duo(d,'p')}${id===1?'<div class="tool-links">'+ref(1)+ref(7,['程序化绑绳','Rope tool'])+'</div>':ref(id)}</article>`).join('')}</div></section>
 <section class="cv-row">${bar(['经历','Experience'])}${timeline(rows)}</section>
 <section class="cv-row">${bar(['教育','Education'])}${timeline(school)}</section></div>`,4);
 const contacts=[['EMAIL','windchime092@gmail.com','mailto:windchime092@gmail.com'],['RIT','lw3396@g.rit.edu','mailto:lw3396@g.rit.edu'],['BILIBILI','悬鸣WindChime','https://space.bilibili.com/422403772'],['ARTSTATION','windchime092','https://www.artstation.com/windchime092'],['GITHUB','DeerLeave','https://github.com/DeerLeave'],['DISCORD','wenpengliao_31966','']];
 save('contact',['联系方式','Contact'],['联系廖文鹏，交流游戏美术、技术美术与合作机会。','Contact Wenpeng Liao about game art, technical art or collaboration.'],`<div class="wrap directory contact-directory">${title('WENPENG LIAO / CONTACT',['联系我','Get in touch'])}${contacts.map(([label,id,url])=>`<div><span class="eyebrow">${label}</span>${url?`<a href="${url}">${id}${icon('diagonal')}</a>`:`<span>${id}</span>`}</div>`).join('')}</div>`,5);
 save('404',['页面未找到','Page not found'],['找不到该页，请通过廖文鹏的作品集首页访问项目。','This page is unavailable. Browse Wenpeng Liao’s portfolio for current projects.'],`<section class="wrap directory missing">${title('404',['没有找到这个页面','Page not found'])}<a href="./index.html" class="cta">${duo(['返回首页','Home'])}${icon('right')}</a></section>`,0);
}
const arbor=require('./arbor.cjs')({duo,esc,icon,save,byId,dimensions});
list();list(true);list(false,true);
for(const p of all){
 if(p.id===26)continue; // Farstar is maintained separately.
 if(p.id===1)arbor.detail(p);else detail(p);
}
gallery();gallery(true);profile();
console.log('Updated',all.length-1,'case studies. Farstar is hand-authored.');
