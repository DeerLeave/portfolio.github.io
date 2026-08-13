(function () {
  "use strict";

  var A = "./assets/";
  var savedLang = localStorage.getItem("wl-lang");
  var savedTheme = localStorage.getItem("wl-theme");
  var state = {
    lang: savedLang || ((navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en"),
    theme: savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
    gameUnlocked: localStorage.getItem("wl-game-unlocked") === "1"
  };

  var ui = {
    nav: {
      home: { zh: "首页", en: "HOME" },
      works: { zh: "项目", en: "WORKS" },
      gamejams: { zh: "GAMEJAM", en: "GAME JAM" },
      gallery: { zh: "作品画廊", en: "GALLERY" },
      wip: { zh: "进行中", en: "WIP" },
      about: { zh: "关于我", en: "ABOUT" },
      contact: { zh: "联系方式", en: "CONTACT" },
      game: { zh: "系统异常", en: "SYSTEM ANOMALY" }
    },
    viewAll: { zh: "查看全部", en: "VIEW ALL" },
    explore: { zh: "探索项目", en: "EXPLORE WORKS" },
    contact: { zh: "联系我", en: "CONTACT ME" },
    featured: { zh: "精选作品", en: "FEATURED WORKS" },
    latest: { zh: "近期项目", en: "LATEST PROJECTS" },
    role: { zh: "职责", en: "ROLE" },
    date: { zh: "时间", en: "DATE" },
    category: { zh: "类型", en: "CATEGORY" },
    links: { zh: "项目链接", en: "PROJECT LINKS" },
    overview: { zh: "项目概览", en: "OVERVIEW" },
    contribution: { zh: "个人贡献", en: "CONTRIBUTION" },
    gallery: { zh: "项目图集", en: "PROJECT GALLERY" },
    open: { zh: "打开链接", en: "OPEN LINK" },
    all: { zh: "全部", en: "ALL" },
    design: { zh: "游戏设计", en: "GAME DESIGN" },
    art2d: { zh: "2D 美术", en: "2D ART" },
    art3d: { zh: "3D 美术", en: "3D ART" },
    gamejam: { zh: "GameJam", en: "GAME JAM" },
    course: { zh: "课程项目", en: "COURSE" },
    research: { zh: "研究", en: "RESEARCH" }
  };

  function bi(zh, en) { return { zh: zh, en: en }; }
  function tx(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.en || value.zh || "";
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var projects = [
    {
      slug: "endmon", file: "endmon.html", group: "course", year: "2026.03",
      title: bi("EndMon", "EndMon"),
      label: bi("课程小组项目 · 非官方二创", "COURSE TEAM PROJECT · UNOFFICIAL FAN WORK"),
      role: bi("角色美术", "CHARACTER ART"),
      type: bi("角色设计 / 2D 游戏美术", "CHARACTER DESIGN / 2D GAME ART"),
      tagline: bi("以《明日方舟：终末地》为灵感的角色收集与战斗原型。", "A character-collection and combat prototype inspired by Arknights: Endfield."),
      description: bi("玩家通过抽卡获取角色和装备，培养队伍并组合角色属性进行战斗。本项目为课程小组制作的非官方二创作品。", "Players collect characters and equipment through a gacha system, build a team, and combine attributes for tactical battles. This is an unofficial fan-made course project."),
      contribution: bi("负责多名角色的 Q 版立绘与对应技能演出画面，建立统一的角色比例、轮廓语言与色彩表现。", "Created chibi character illustrations and matching skill presentation art, maintaining a consistent silhouette, proportion, and color language across the roster."),
      cover: "endmon-character-ardeila.webp",
      images: ["endmon-character-ardeila.webp", "endmon-character-estella.webp", "endmon-character-fluorite.webp", "endmon-skill-ardeila.webp", "endmon-skill-chen.webp", "endmon-skill-tangtang.webp"],
      tags: ["2D", "Character Art", "Course"],
      links: [
        { name: bi("ITCH.IO 项目页", "ITCH.IO PAGE"), url: "https://koapower.itch.io/endmon" },
        { name: bi("演示视频", "PLAYTHROUGH"), url: "https://www.youtube.com/watch?v=PJx_yQkRB7c" }
      ]
    },
    {
      slug: "dig-too-deep", file: "dig-too-deep.html", group: "course", year: "2026.04",
      title: bi("Dig Too Deep", "Dig Too Deep"),
      label: bi("课程小组项目", "COURSE TEAM PROJECT"),
      role: bi("游戏美术", "GAME ARTIST"),
      type: bi("基地建造 / 塔防 / 2D 美术", "BASE BUILDING / TOWER DEFENSE / 2D ART"),
      tagline: bi("深入洞穴、建设基地，在资源与防线之间作出选择。", "Explore the caves, build a base, and balance resources against defense."),
      description: bi("一款基地建造塔防游戏。玩家持续探索洞穴群、收集资源、建设防御塔、抵御敌人，并最终挑战首领。", "A base-building tower-defense game where players explore a cave complex, gather resources, construct defenses, repel enemies, and ultimately challenge the boss."),
      contribution: bi("负责敌人、塔类、资源地块与爆炸效果等游戏内美术，建立兼顾可读性与趣味性的手绘视觉系统。", "Created the in-game art for enemies, towers, resource tiles, and explosion effects, building a playful hand-drawn visual system with clear gameplay readability."),
      cover: "dig-enemy-boss.webp",
      images: ["dig-enemy-boss.webp", "dig-enemy-tribe.webp", "dig-enemy-slimes.webp", "dig-tower-core.webp", "dig-tower-aoe.webp", "dig-tower-resource.webp"],
      tags: ["2D", "Game Art", "Course"],
      links: [{ name: bi("ITCH.IO 项目页", "ITCH.IO PAGE"), url: "https://cereaz.itch.io/dig-too-deep" }]
    },
    {
      slug: "syneste", file: "syneste.html", group: "research", year: "2026.01—04",
      title: bi("Syneste", "Syneste"),
      label: bi("动作捕捉研究", "MOTION CAPTURE RESEARCH"),
      role: bi("兼职研究员", "PART-TIME RESEARCHER"),
      type: bi("动作捕捉 / 技术美术 / 研究", "MOCAP / TECH ART / RESEARCH"),
      tagline: bi("连接动作捕捉、动画处理与实时引擎的制作流程。", "Connecting motion capture, animation processing, and real-time engines."),
      description: bi("RIT MAGIC Spell Studios 的研究项目，探索动作捕捉数据在游戏引擎与影视制作流程中的应用。", "A research project at RIT MAGIC Spell Studios exploring motion-capture workflows for game engines and film production."),
      contribution: bi("参与动作捕捉、数据清理、角色动画处理与引擎内验证，记录并比较不同制作流程。", "Contributed to motion capture, data cleanup, character animation processing, and in-engine validation while documenting and comparing workflows."),
      cover: "syneste-cover.webp", images: ["syneste-1.webp", "syneste-2.webp", "syneste-3.webp"],
      tags: ["Mocap", "Tech Art", "Research"], links: []
    },
    {
      slug: "pizza-saucer", file: "pizza-saucer.html", group: "design", year: "2025.09—12",
      title: bi("Pizza Saucer", "Pizza Saucer"),
      label: bi("2D 游戏项目", "2D GAME PROJECT"),
      role: bi("2D 美术 / 游戏设计 / 角色设计", "2D ART / GAME DESIGN / CHARACTER DESIGN"),
      type: bi("经营 / 叙事 / 2D", "MANAGEMENT / NARRATIVE / 2D"),
      tagline: bi("经营一家跨星球披萨店，在订单、顾客与故事之间保持节奏。", "Run an interstellar pizza shop while balancing orders, customers, and stories."),
      description: bi("一款围绕披萨店经营与角色互动展开的 2D 游戏，通过订单、升级与顾客故事构成核心体验。", "A 2D game centered on pizza-shop management and character interaction, combining orders, upgrades, and customer stories."),
      contribution: bi("设计 15 名 NPC，制作场景道具、纹理、分镜和 UI，并参与核心玩法与叙事体验设计。", "Designed 15 NPCs, created environmental props, textures, storyboards, and UI, and contributed to the core gameplay and narrative experience."),
      cover: "pizza-cover.webp", images: ["pizza-1.webp", "pizza-2.webp", "pizza-3.webp"],
      tags: ["2D", "Game Design", "Character"],
      links: [{ name: bi("ITCH.IO 项目页", "ITCH.IO PAGE"), url: "https://giahur.itch.io/pizza-saucer" }]
    },
    {
      slug: "star-and-dream", file: "star-and-dream.html", group: "design", year: "2024.11",
      title: bi("Star and Dream", "Star and Dream"),
      label: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      role: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      type: bi("冒险 / 经营 / 2D", "ADVENTURE / MANAGEMENT / 2D"),
      tagline: bi("在梦境与现实交错的城市中探索、收集并经营。", "Explore, collect, and manage within a city where dreams cross into reality."),
      description: bi("玩家在梦境与现实交错的城市中探索、收集并经营，通过选择推动故事，面对逐渐成为现实的梦境。", "Players explore, collect, and manage within a city where dreams and reality overlap, shaping the story through choices as dreams begin to come true."),
      contribution: bi("负责游戏设计、程序实现、视觉内容、交互界面、测试与迭代，完整推进从概念到可玩原型的流程。", "Handled game design, programming, visual production, interface design, playtesting, and iteration from concept to playable prototype."),
      cover: "star-cover.webp", images: ["star-1.webp", "star-2.webp", "star-3.webp", "star-character.webp", "star-enemy.webp"],
      tags: ["Full-stack", "2D", "Game Design"],
      links: [{ name: bi("视频介绍", "VIDEO"), url: "https://youtu.be/f3RWB94Ik7Q" }]
    },
    {
      slug: "alta-centauri", file: "alta-centauri.html", group: "design", year: "2024.10",
      title: bi("Alta Centauri", "Alta Centauri"),
      label: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      role: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      type: bi("卡牌 / 桌游 / 2—4 人", "CARD & BOARD GAME / 2—4 PLAYERS"),
      tagline: bi("组合星座卡牌、管理资源，在回合制棋盘中争夺优势。", "Combine constellation cards and manage resources in a competitive turn-based board game."),
      description: bi("2—4 名玩家收集和管理资源、组合星座卡牌并争夺关键目标，在回合制棋盘对抗中取得胜利。", "Two to four players collect and manage resources, combine constellation cards, and compete for objectives in a turn-based board game."),
      contribution: bi("独立完成规则设计、卡牌与棋盘视觉、交互原型、测试组织和迭代分析。", "Independently developed the rules, card and board visuals, interactive prototype, playtests, and iteration analysis."),
      cover: "alta-cover.webp", images: ["alta-1.webp", "alta-2.webp", "alta-3.webp"],
      tags: ["Full-stack", "Board Game", "Systems"],
      links: [{ name: bi("视频介绍", "VIDEO"), url: "https://youtu.be/yP0R74RjKSQ" }]
    },
    {
      slug: "awake-in-a-dream", file: "awake-in-a-dream.html", group: "design", year: "2024.12",
      title: bi("Awake in a Dream", "Awake in a Dream"),
      label: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      role: bi("全栈开发", "FULL-STACK DEVELOPMENT"),
      type: bi("第一人称 / 叙事解谜 / 3D", "FIRST-PERSON / NARRATIVE PUZZLE / 3D"),
      tagline: bi("在熟悉却不断异变的房间中寻找差异，逐层逃离梦境。", "Find anomalies in a familiar shifting room and escape the dream layer by layer."),
      description: bi("玩家在看似熟悉但不断异变的房间中寻找差异与线索，通过物品拾取、摆放和隐藏机关推进叙事。", "Players search a familiar yet shifting room for anomalies and clues, using object pickup, placement, and hidden mechanisms to progress."),
      contribution: bi("负责概念、关卡、谜题、3D 场景、交互程序、测试与迭代，完成可玩的第一人称原型。", "Handled concept, level and puzzle design, 3D environments, interaction programming, playtesting, and iteration for the playable first-person prototype."),
      cover: "awake-cover.webp", images: ["awake-1.webp", "awake-2.webp", "awake-3.webp"],
      tags: ["Full-stack", "Level Design", "3D"],
      links: [{ name: bi("视频介绍", "VIDEO"), url: "https://youtu.be/ENX1x-Zb6Yk" }]
    },
    {
      slug: "deep-sea-fishing", file: "deep-sea-fishing.html", group: "design", year: "2024.09",
      title: bi("Deep-sea fishing", "Deep-sea fishing"),
      label: bi("腾讯实习项目", "TENCENT INTERNSHIP PROJECT"),
      role: bi("游戏设计", "GAME DESIGN"),
      type: bi("移动端 / 模拟经营 / 探索", "MOBILE / MANAGEMENT / EXPLORATION"),
      tagline: bi("探索未知海域，建立轻松而持续的深海钓鱼成长体验。", "Explore unknown waters through a relaxed, progression-driven deep-sea fishing experience."),
      description: bi("面向移动端的深海钓鱼与探索玩法设计，围绕钓鱼、收集、养成和版本活动构建长期体验。", "A mobile deep-sea fishing and exploration concept built around fishing, collecting, progression, and live content."),
      contribution: bi("负责核心循环、钓鱼系统、角色与图鉴、活动方案和版本内容规划等游戏设计工作。", "Designed the core loop, fishing system, characters and collection, event concepts, and version content planning."),
      cover: "deep-25.webp", images: ["deep-25.webp", "deep-26.webp", "deep-27.webp", "deep-28.webp"],
      tags: ["Game Design", "Mobile", "Internship"],
      links: [{ name: bi("项目资料", "PROJECT MATERIALS"), url: "https://drive.google.com/drive/folders/1mWL8r-Feg8bHsA-wSWvV8_1umcl8hLblp?usp=sharing" }]
    },
    {
      slug: "dive-in", file: "dive-in.html", group: "gamejam", year: "2026.02",
      title: bi("Dive In / 突入行动", "Dive In"),
      label: bi("Initial Beat Vol.2 / Tripo Game Jam", "INITIAL BEAT VOL.2 / TRIPO GAME JAM"),
      role: bi("3D 美术 / 关卡设计 / VFX", "3D ART / LEVEL DESIGN / VFX"),
      type: bi("GameJam / 3D / 动作", "GAME JAM / 3D / ACTION"),
      tagline: bi("冲入不断变化的空间，在速度与风险之间寻找突破口。", "Dive into a shifting space and find an opening between speed and risk."),
      description: bi("围绕“膨胀（Inflate）”主题制作的 Game Jam 项目，以快速移动、空间穿越和高强度视觉反馈构成体验。", "A Game Jam project created around the theme “Inflate,” combining rapid movement, spatial traversal, and high-impact visual feedback."),
      contribution: bi("负责模型资产、地图场景、关卡布局与视觉特效，快速建立统一的 3D 视觉和可玩空间。", "Created models, environments, level layouts, and VFX, rapidly establishing a coherent 3D look and playable space."),
      cover: "dive-cover.webp", images: ["dive-1.webp", "dive-2.webp", "dive-3.webp", "vfx-loop.webp"],
      tags: ["Game Jam", "3D", "VFX"],
      links: [
        { name: bi("视频介绍", "VIDEO"), url: "https://www.bilibili.com/video/BV1xCFPzzEh7" },
        { name: bi("作品 Demo", "GAME DEMO"), url: "https://drive.google.com/file/d/1KDLon7H6CF2sEFPR0qmqrWAkLr0_ZhSk/view?usp=drive_link" }
      ]
    },
    {
      slug: "orbiting", file: "orbiting.html", group: "gamejam", year: "2025.11",
      title: bi("ORBITING", "ORBITING"),
      label: bi("Roll Your Fate Game Jam", "ROLL YOUR FATE GAME JAM"),
      role: bi("地编 / 关卡设计 / 3D 美术", "LEVEL ART / LEVEL DESIGN / 3D ART"),
      type: bi("GameJam / 3D", "GAME JAM / 3D"),
      tagline: bi("在失控的轨道设施中探索，以空间布局引导紧张节奏。", "Navigate an orbital facility where spatial layout drives tension."),
      description: bi("围绕轨道设施展开的短篇 3D 游戏，通过环境结构、路线和空间叙事建立探索体验。", "A short 3D game set in an orbital facility, using environment structure, routes, and spatial storytelling to shape exploration."),
      contribution: bi("负责场景与地图搭建、关卡布局和 3D 美术工作。", "Built the environment and map, designed the level layout, and contributed 3D art."),
      cover: "jam-orbiting.webp", images: ["jam-orbiting.webp"],
      tags: ["Game Jam", "Level Design", "3D"],
      links: [{ name: bi("ITCH.IO 项目页", "ITCH.IO PAGE"), url: "https://sku11zz.itch.io/orbiting" }]
    },
    {
      slug: "have-a-nice-sleep", file: "have-a-nice-sleep.html", group: "gamejam", year: "2025.01",
      title: bi("睡个好觉", "Have a Nice Sleep"),
      label: bi("Global Game Jam 2025", "GLOBAL GAME JAM 2025"),
      role: bi("2D 美术", "2D ARTIST"),
      type: bi("GameJam / 2D / 休闲", "GAME JAM / 2D / CASUAL"),
      tagline: bi("守护漂浮的梦境泡泡，让她安稳地睡个好觉。", "Protect a floating dream bubble and help her sleep tight."),
      description: bi("围绕“泡泡”主题制作的护送体验，玩家保护熟睡角色的泡泡并避开沿途危险。", "An escort-style experience made around the theme of bubbles, where players protect a sleeping character and avoid hazards."),
      contribution: bi("制作 2 名主要角色、9 个互动道具、5 张风格化插画和 UI，并参与游戏设计与视觉统一。", "Created two main characters, nine interactive props, five stylized illustrations, and UI, while contributing to game design and visual consistency."),
      cover: "jam-sleep.webp", images: ["jam-sleep.webp"],
      tags: ["Game Jam", "2D", "UI"],
      links: [
        { name: bi("Global Game Jam", "GLOBAL GAME JAM"), url: "https://globalgamejam.org/games/2025/have-good-night-sleep-4" },
        { name: bi("GMHub 项目页", "GMHUB PAGE"), url: "https://www.gmhub.com/game/6401" }
      ]
    },
    {
      slug: "link-echoes", file: "link-echoes.html", group: "gamejam", year: "2025.01",
      title: bi("林克传说：泡泡的再现", "The Legend of Link: Echoes of Bubble"),
      label: bi("Global Game Jam 2025", "GLOBAL GAME JAM 2025"),
      role: bi("2D 美术", "2D ARTIST"),
      type: bi("GameJam / 卡牌 / 2D", "GAME JAM / CARD / 2D"),
      tagline: bi("用泡泡卡牌组合攻击与防御，在轻快战斗中推进冒险。", "Combine bubble cards for attack and defense in a playful adventure."),
      description: bi("围绕泡泡主题展开的卡牌冒险游戏，通过攻击、防御与角色牌的组合推进战斗。", "A bubble-themed card adventure where players combine attack, defense, and character cards to progress through battles."),
      contribution: bi("参与美术风格制定，制作 11 张卡牌、4 个图标、角色、背景和 UI。", "Helped define the art direction and created 11 cards, four icons, characters, backgrounds, and UI."),
      cover: "jam-link.webp", images: ["jam-link.webp"],
      tags: ["Game Jam", "2D", "Card"],
      links: [
        { name: bi("Global Game Jam", "GLOBAL GAME JAM"), url: "https://globalgamejam.org/games/2025/legend-link-echoes-bubble-1" },
        { name: bi("GMHub 项目页", "GMHUB PAGE"), url: "https://www.gmhub.com/game/6947" }
      ]
    }
  ];

  function fileRange(prefix, start, end) {
    var files = [];
    for (var i = start; i <= end; i++) files.push("full-" + prefix + "-" + String(i).padStart(3, "0") + ".webp");
    return files;
  }

  function namedFiles(prefix, names) {
    return names.map(function (name, i) { return { file: prefix + String(i + 1).padStart(3, "0") + ".webp", name: name }; });
  }

  var digNames = {
    Enemy: ["GoblinTribe","Goblin_1","Goblin_2","Goblin_BOSS","SlimeCave","Slime_1","Slime_2","Slime_3"],
    Tile: ["BaseStone_down","BaseStone_downleft","BaseStone_downright","BaseStone_middleleft","BaseStone_middleright","BaseStone_top","BaseStone_topleft","BaseStone_topright","Base_1","Base_2","Base_3","BedrockStone_down","BedrockStone_downleft","BedrockStone_downright","BedrockStone_middleleft","BedrockStone_middleright","BedrockStone_top","BedrockStone_topleft","BedrockStone_topright","Bedrock_1","Bedrock_2","Bedrock_3","Gold_1","Gold_2","StoneBase_downleft","StoneBase_downright","StoneBase_topleft","StoneBase_topright","StoneBedrock_down","StoneBedrock_downleft","StoneBedrock_downright","StoneBedrock_middleleft","StoneBedrock_top","StoneBedrock_topleft","StoneBedrock_topright","Stone_1","Stone_2","Stone_3_"],
    Tower: ["AOEShootingTower","AOEShootingTower_Skin1","Bullet_AOEShootingTower","Bullet_ShootingTower","CoreTower","CoreTower_Skin1","DefenseTower","DefenseTower_Skin1","Destroy_BOMB","ExplosionEffects","ResourceTower","ResourceTower_Skin1","ShootingTower","ShootingTower_Skin1","SignalTower","SignalTower_Skin1","Sub-CoreTower","Sub-CoreTower_Skin1"]
  };
  var digFiles = {
    Enemy: [4,1,2,3,8,5,6,7],
    Tile: [12,13,14,15,16,17,18,19,9,10,11,23,24,25,26,27,28,29,30,20,21,22,31,32,38,39,43,44,45,46,47,48,50,51,52,34,35,36],
    Tower: [53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70]
  };
  function digGroup(key, title) {
    var files = digFiles[key].map(function (n, i) { return { file: "full-dig-" + String(n).padStart(3,"0") + ".webp", name: digNames[key][i] + ".png" }; });
    files.sort(function (a, b) { return a.name.localeCompare(b.name, "en", { numeric: true, sensitivity: "base" }); });
    return { title: title, files: files };
  }

  var expandedMedia = {
    "endmon": {
      cover: "official-endmon-banner.webp", bannerType: bi("个人作品 · 项目 BANNER", "PERSONAL WORK · PROJECT BANNER"),
      personalGroups: [
        { title: bi("角色设计", "CHARACTER DESIGN"), files: fileRange("endmon", 1, 6), layout: "endmon-grid" },
        { title: bi("技能特效", "SKILL EFFECTS"), files: [7,9,10,11,12,13].map(function(n){ return "full-endmon-" + String(n).padStart(3,"0") + ".webp"; }), layout: "endmon-grid" }
      ],
      gameplay: ["official-endmon-gameplay-1.webp", "official-endmon-gameplay-2.webp", "official-endmon-gameplay-3.webp"]
    },
    "dig-too-deep": {
      cover: "official-dig-banner.webp", bannerType: bi("个人作品 · 项目 BANNER", "PERSONAL WORK · PROJECT BANNER"),
      personalGroups: [
        digGroup("Enemy", bi("敌人设计", "ENEMY DESIGN")),
        digGroup("Tile", bi("地块与资源", "TILES & RESOURCES")),
        digGroup("Tower", bi("塔与战斗资产", "TOWERS & COMBAT ASSETS"))
      ],
      layout: "dig-grid",
      gameplay: ["official-dig-gameplay-1.webp", "official-dig-gameplay-2.webp", "official-dig-gameplay-3.webp"]
    },
    "syneste": {
      cover: "syneste-user-cover.webp", bannerType: bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER"),
      personal: fileRange("syneste", 1, 5), layout: "single-column"
    },
    "pizza-saucer": {
      cover: "official-pizza-banner.webp", bannerType: bi("项目页宣传图", "PROJECT PAGE PROMOTIONAL IMAGE"),
      personal: fileRange("pizza", 1, 5)
    },
    "star-and-dream": { cover: "full-star-012.webp", bannerType: bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER"), personal: ["star-animation-1.webp","star-animation-2.webp","star-animation-3.webp"].concat(fileRange("star", 4, 10),["full-star-012.webp","full-star-013.webp"]) },
    "alta-centauri": { cover: "official-alta-banner.webp", bannerType: bi("项目视频宣传图", "PROJECT VIDEO PROMOTIONAL IMAGE"), personal: fileRange("alta", 1, 6) },
    "awake-in-a-dream": { cover: "awake-current-05.webp", bannerType: bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER"), personal: [1,2,3,4,5].map(function(n){return "awake-current-"+String(n).padStart(2,"0")+".webp";}), layout: "single-column" },
    "dive-in": { cover: "official-dive-banner.webp", bannerType: bi("项目视频宣传图", "PROJECT VIDEO PROMOTIONAL IMAGE"), personal: fileRange("dive", 1, 12) }
  };
  projects.forEach(function (project) {
    var media = expandedMedia[project.slug];
    if (!media) return;
    project.cover = media.cover;
    project.bannerType = media.bannerType;
    project.personalImages = media.personal || [];
    project.personalGroups = media.personalGroups || [];
    project.gameplayImages = media.gameplay || [];
    project.mediaLayout = media.layout || "";
  });
  var orbiting = findProject("orbiting");
  orbiting.cover = "orbiting-user-cover.webp";
  orbiting.bannerType = bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER");
  orbiting.links = [{ name: bi("ITCH.IO 项目页", "ITCH.IO PAGE"), url: "https://sku11zz.itch.io/orbiting" }];
  orbiting.gameplayImages = ["orbiting-gameplay-1.webp","orbiting-gameplay-2.webp","orbiting-gameplay-3.webp"];
  findProject("have-a-nice-sleep").gameplayImages = ["sleep-gameplay-1.webp"];
  findProject("link-echoes").gameplayImages = ["link-gameplay-1.webp","link-gameplay-2.webp","link-gameplay-3.webp"];
  findProject("syneste").links.push({ name: bi("Vimeo 项目视频", "VIMEO PROJECT VIDEO"), url: "https://vimeo.com/1170550858/d29ceb8d70" });

  var navItems = [
    ["home", "index.html", "01"],
    ["works", "works.html", "02"],
    ["gamejams", "gamejams.html", "03"],
    ["gallery", "gallery.html", "04"],
    ["wip", "wip.html", "05"],
    ["about", "about.html", "06"],
    ["contact", "contact.html", "07"]
  ];

  function shell(content, active) {
    var gameNav = state.gameUnlocked ? '<a class="nav-link ' + (active === "game" ? "active" : "") + '" href="./game.html"><span>??</span><b>' + esc(tx(ui.nav.game)) + '</b></a>' : "";
    var nav = navItems.map(function (item) {
      return '<a class="nav-link ' + (active === item[0] ? "active" : "") + '" href="./' + item[1] + '"><span>' + item[2] + '</span><b>' + esc(tx(ui.nav[item[0]])) + '</b></a>';
    }).join("");
    return '<div class="site-shell">' +
      '<canvas class="contour-field" id="contour-field" aria-hidden="true"></canvas>' +
      '<aside class="sidebar" id="sidebar">' +
        '<div class="brand">' +
          '<button class="brand-trigger" id="brand-mark" type="button" aria-label="Wenpeng Liao hidden system trigger">WENPENG <b>LIAO</b><span>GAME CREATOR / PORTFOLIO</span></button>' +
        '</div>' +
        '<nav aria-label="Main navigation">' + nav + gameNav + '</nav>' +
        '<div class="nav-coordinates"><span>48°52.6′S</span><i></i><span>123°23.6′W</span></div>' +
      '</aside>' +
      '<header class="mobile-head">' +
        '<a href="./index.html">WENPENG <span>LIAO</span></a>' +
        '<button id="menu-toggle" type="button" aria-label="Toggle menu"><i></i><i></i></button>' +
      '</header>' +
      '<main class="main">' +
        '<div class="ambient-marks" aria-hidden="true"><span>+ 48°52.6′S</span><span>△ AREA / 07</span><span>123°23.6′W</span><span>◇ SIGNAL STABLE</span></div>' +
        '<div class="top-tools">' +
          '<button id="lang-toggle" type="button" aria-label="Switch language">' + (state.lang === "zh" ? "EN" : "中") + '</button>' +
          '<button id="theme-toggle" type="button" aria-label="Switch color theme">' + (state.theme === "dark" ? "LIGHT" : "DARK") + '</button>' +
        '</div>' +
        content +
        '<footer><span>© 2026 WENPENG LIAO</span><span>' + (state.lang === "zh" ? "以艺术构建体验 · 用技术实现想象" : "BUILD EXPERIENCES WITH ART · REALIZE IMAGINATION WITH TECHNOLOGY") + '</span></footer>' +
      '</main>' +
      '<div class="toast" id="toast" role="status"></div>' +
      '<div class="lightbox" id="lightbox" aria-hidden="true"><button type="button" aria-label="Close">×</button><img alt=""></div>' +
    '</div>';
  }

  function kicker(num, zh, en) {
    return '<div class="section-kicker"><b>' + num + '</b><span>' + esc(state.lang === "zh" ? zh : en) + '</span><i></i></div>';
  }
  function buttonLink(href, label, secondary) {
    return '<a class="btn' + (secondary ? " secondary" : "") + '" href="' + href + '">' + esc(label) + '<span>↗</span></a>';
  }
  function projectCard(p, wide) {
    return '<a class="project-card' + (wide ? " wide" : "") + '" href="./' + p.file + '" data-group="' + p.group + '">' +
      '<div class="card-image"><img src="' + A + p.cover + '" alt="' + esc(tx(p.title)) + '" loading="lazy" decoding="async"><span class="media-badge">' + esc(tx(p.bannerType || bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER"))) + '</span></div>' +
      '<div class="card-meta"><small>' + esc(p.year) + ' · ' + esc(tx(p.label)) + '</small><h3>' + esc(tx(p.title)) + '</h3><p>' + esc(tx(p.role)) + '</p></div>' +
      '<span class="card-arrow">＋</span>' +
    '</a>';
  }

  function renderHome() {
    var featured = ["endmon", "dig-too-deep", "pizza-saucer", "awake-in-a-dream"].map(findProject);
    var jams = ["dive-in", "orbiting", "have-a-nice-sleep"].map(findProject);
    var zh = state.lang === "zh";
    var content =
      '<section class="hero panel">' +
        '<div class="hero-copy">' +
          '<span class="signal">WELCOME / PORTFOLIO 2026</span>' +
          '<h1>' + (zh ? '以<span>艺术</span>构建体验<br>用<span>技术</span>实现想象' : 'BUILD EXPERIENCES<br>WITH <span>ART</span>.<br>REALIZE IDEAS<br>WITH <span>TECH</span>.') + '</h1>' +
          '<p>' + (zh ? "跨学科游戏创作者，专注游戏设计、角色美术、3D 制作与技术实现。" : "A multidisciplinary game creator working across game design, character art, 3D production, and technical implementation.") + '</p>' +
          '<div class="hero-actions">' + buttonLink("./works.html", tx(ui.explore), false) + buttonLink("./contact.html", tx(ui.contact), true) + '</div>' +
          '<div class="hero-tags"><span>GAME DESIGN</span><span>2D / 3D ART</span><span>TECH ART</span><span>VFX</span></div>' +
        '</div>' +
      '<div class="hero-visual"><img class="hero-character-final" src="' + A + 'hero-character-final.webp" alt="Wenpeng Liao character artwork" decoding="async" fetchpriority="high"><span class="media-badge hero-media-badge">' + (zh ? "个人作品" : "PERSONAL WORK") + '</span><div class="hero-code"><b>CREATOR PROFILE</b><span>ART × DESIGN × TECH</span><span>AVAILABLE FOR COLLABORATION</span></div></div>' +
      '</section>' +
      '<section class="section">' + kicker("02", "精选作品", "FEATURED WORKS") +
        '<div class="project-grid">' + featured.map(function (p) { return projectCard(p, false); }).join("") + '</div>' +
        '<div class="section-end">' + buttonLink("./works.html", tx(ui.viewAll), true) + '</div>' +
      '</section>' +
      '<section class="section split-feature">' +
        '<div>' + kicker("03", "创作能力", "CREATIVE SYSTEM") +
          '<div class="cap-grid">' +
            capability("01", zh ? "游戏设计" : "GAME DESIGN", zh ? "系统、关卡、叙事、玩法原型与迭代测试" : "Systems, levels, narrative, prototypes, and iterative playtesting") +
            capability("02", zh ? "游戏美术" : "GAME ART", zh ? "角色、场景、UI、2D 与 3D 游戏资产" : "Characters, environments, UI, and 2D/3D game assets") +
            capability("03", zh ? "技术实现" : "TECHNICAL", zh ? "Unity、Unreal、交互程序、动画与 VFX" : "Unity, Unreal, interaction code, animation, and VFX") +
            capability("04", zh ? "协作研究" : "COLLABORATION", zh ? "跨职能团队、动作捕捉与制作流程研究" : "Cross-functional teams, motion capture, and pipeline research") +
          '</div>' +
        '</div>' +
        '<div class="profile-card panel"><img src="' + A + 'avatar.webp" alt="Wenpeng Liao" loading="lazy" decoding="async"><div><span>ABOUT / 关于我</span><h2>WENPENG<br>LIAO</h2><p>' + (zh ? "在游戏设计与视觉表达之间寻找最合适的连接方式。" : "Finding the right connection between game design and visual expression.") + '</p>' + buttonLink("./about.html", zh ? "查看简历" : "VIEW RESUME", false) + '</div></div>' +
      '</section>' +
      '<section class="section">' + kicker("04", "GameJam 项目", "GAME JAM PROJECTS") +
        '<div class="project-grid three">' + jams.map(function (p) { return projectCard(p, false); }).join("") + '</div>' +
        '<div class="section-end">' + buttonLink("./gamejams.html", tx(ui.viewAll), true) + '</div>' +
      '</section>' +
      '<section class="contact-strip panel"><div><span>CONTACT CHANNEL OPEN</span><h2>' + (zh ? "一起创造一些<br>不普通的东西。" : "LET’S CREATE<br>SOMETHING EXTRAORDINARY.") + '</h2></div>' +
        '<div><a href="mailto:windchime092@gmail.com">windchime092@gmail.com ↗</a><a href="mailto:lw3396@g.rit.edu">lw3396@g.rit.edu ↗</a></div></section>';
    return shell(content, "home");
  }

  function capability(num, title, desc) {
    return '<article><span>' + num + '</span><h3>' + esc(title) + '</h3><p>' + esc(desc) + '</p></article>';
  }
  function findProject(slug) {
    return projects.filter(function (p) { return p.slug === slug; })[0];
  }

  function renderWorks() {
    var zh = state.lang === "zh";
    var filters = [["all", ui.all], ["design", ui.design], ["course", ui.course], ["gamejam", ui.gamejam], ["research", ui.research]];
    var content = '<section class="page-head">' + kicker("02", "项目档案", "PROJECT ARCHIVE") +
      '<h1>' + (zh ? "项目与实验" : "WORKS &<br>EXPERIMENTS") + '</h1><p>' + (zh ? "从独立原型到团队项目，记录设计、制作与迭代过程。" : "From independent prototypes to team projects—design, production, and iteration.") + '</p></section>' +
      '<div class="filters" role="group" aria-label="Project filters">' + filters.map(function (f) { return '<button class="' + (f[0] === "all" ? "active" : "") + '" data-filter="' + f[0] + '">' + esc(tx(f[1])) + '</button>'; }).join("") + '</div>' +
      '<section class="project-grid archive" id="project-grid">' + projects.map(function (p) { return projectCard(p, false); }).join("") + '</section>';
    return shell(content, "works");
  }

  function renderGameJams() {
    var zh = state.lang === "zh";
    var jams = projects.filter(function (p) { return p.group === "gamejam"; });
    var content = '<section class="page-head jam-head">' + kicker("03", "限时创作", "TIME-BOXED CREATION") +
      '<h1>GAME<br>JAM</h1><p>' + (zh ? "在有限时间里快速确定方向、协作制作，并让想法成为可以游玩的作品。" : "Finding direction fast, collaborating under pressure, and turning ideas into playable work.") + '</p></section>' +
      '<section class="timeline">' + jams.map(function (p, i) {
        return '<article><div class="time-index">0' + (i + 1) + '</div><div class="time-card">' + projectCard(p, true) + '<p>' + esc(tx(p.tagline)) + '</p></div></article>';
      }).join("") + '</section>';
    return shell(content, "gamejams");
  }

  var galleryItems = [
    ["art-luli-1.webp", "2d", bi("角色设计 · Luli", "CHARACTER DESIGN · LULI")],
    ["art-lin.webp", "2d", bi("角色插画", "CHARACTER ILLUSTRATION")],
    ["art-bear.webp", "2d", bi("角色设计 · Bear", "CHARACTER DESIGN · BEAR")],
    ["art-chibi.webp", "2d", bi("Q 版角色", "CHIBI CHARACTER")],
    ["art-christmas.webp", "2d", bi("圣诞插画", "CHRISTMAS ILLUSTRATION")],
    ["art-blue.webp", "2d", bi("角色立绘", "CHARACTER ART")],
    ["art-white.webp", "2d", bi("角色练习", "CHARACTER STUDY")],
    ["art-new-character-02.webp", "2d", bi("角色设计 · 角色 2", "CHARACTER DESIGN · CHARACTER 02")],
    ["art-new-deer.webp", "2d", bi("鹿离鲸落角色设计", "DEERLEAVE CHARACTER DESIGN")],
    ["art-new-lin-rock.webp", "2d", bi("琳 · 摇滚歌手", "LIN · ROCK SINGER")],
    ["art-new-lin-turnaround.webp", "2d", bi("琳 · 三视图", "LIN · TURNAROUND")],
    ["model-bangboo.webp", "3d", bi("邦布模型", "BANGBOO MODEL")],
    ["model-bangboo-uv.webp", "3d", bi("模型与 UV", "MODEL & UV")],
    ["vfx-1.webp", "vfx", bi("技能特效", "SKILL VFX")],
    ["vfx-2.webp", "vfx", bi("能量特效", "ENERGY VFX")],
    ["vfx-3.webp", "vfx", bi("环境特效", "ENVIRONMENT VFX")],
    ["vfx-loop.webp", "vfx", bi("循环特效", "LOOPING VFX")]
  ];
  var newModelItems = [
    ["model-extra-01.webp", bi("攻击动画 Playblast", "ATTACK ANIMATION PLAYBLAST"), "motion"],
    ["model-extra-02.webp", bi("投球动画 Playblast", "THROW ANIMATION PLAYBLAST"), "motion"],
    ["model-extra-03.webp", bi("敌人行走动画", "ENEMY WALK CYCLE"), "motion"],
    ["model-extra-04.webp", bi("协议塔模型细节", "PROTOCOL TOWER DETAIL")],
    ["model-extra-05.webp", bi("协议塔模型", "PROTOCOL TOWER MODEL")],
    ["model-extra-07.webp", bi("核心塔场景模型", "CORE TOWER ENVIRONMENT")],
    ["model-extra-08.webp", bi("浮标模型", "BUOY MODEL")],
    ["model-extra-09.webp", bi("海下地图", "UNDERWATER MAP")],
    ["model-extra-10.webp", bi("海面浮标视图 01", "SURFACE BUOY VIEW 01")],
    ["model-extra-11.webp", bi("海面浮标视图 02", "SURFACE BUOY VIEW 02")],
    ["model-extra-12.webp", bi("海面浮标动画", "SURFACE BUOY ANIMATION"), "motion"],
    ["model-extra-13.webp", bi("源石模型", "ORIGINIUM MODEL")]
  ];
  newModelItems.forEach(function (item) { galleryItems.push([item[0], item[2] || "3d", item[1]]); });
  galleryItems = galleryItems.filter(function (item, index, all) { return all.findIndex(function (x) { return x[0] === item[0]; }) === index; });

  function renderGallery() {
    var zh = state.lang === "zh";
    var tabs = [["all", zh ? "全部" : "ALL"], ["2d", "2D ART"], ["3d", "3D"], ["vfx", "VFX"], ["motion", zh ? "动画" : "MOTION"]];
    var content = '<section class="page-head">' + kicker("04", "视觉档案", "VISUAL ARCHIVE") +
      '<h1>' + (zh ? "作品画廊" : "ART<br>GALLERY") + '</h1><p>' + (zh ? "角色、模型、特效与动画练习的集中展示。" : "A collection of character art, models, VFX, and animation studies.") + '</p></section>' +
      '<div class="filters gallery-filters">' + tabs.map(function (x) { return '<button class="' + (x[0] === "all" ? "active" : "") + '" data-gallery-filter="' + x[0] + '">' + x[1] + '</button>'; }).join("") + '</div>' +
      '<section class="masonry" id="gallery-grid">' + galleryItems.map(function (item, i) {
        return '<button class="gallery-item g' + (i % 5) + '" data-gallery-group="' + item[1] + '" data-full="' + A + item[0] + '"><img src="' + A + item[0] + '" alt="' + esc(tx(item[2])) + '" loading="lazy" decoding="async"><span>' + esc(tx(item[2])) + '</span></button>';
      }).join("") + '</section>';
    return shell(content, "gallery");
  }

  function renderWip() {
    var zh = state.lang === "zh";
    var items = [
      ["wip-spring.webp", bi("春日宣传图", "SPRING PROMOTIONAL ART"), bi("角色为本人手绘；背景使用 AI 生成。", "Character hand-drawn by me; background generated with AI."), "AI BG DISCLOSURE"],
      ["wip-underwater.webp", bi("水下设施", "UNDERWATER FACILITY"), bi("场景构成与材质方向探索。", "Environment composition and material exploration."), "ENVIRONMENT WIP"],
      ["wip-buoy.webp", bi("浮标资产", "BUOY ASSET"), bi("水下场景中的功能性资产设计。", "Functional asset design for an underwater scene."), "3D ASSET WIP"],
      ["wip-vfx.webp", bi("视觉特效练习", "VFX STUDY"), bi("能量形态、节奏与可读性测试。", "Testing energy shapes, timing, and readability."), "VFX WIP"]
    ];
    var content = '<section class="page-head">' + kicker("05", "进行中的项目", "WORK IN PROGRESS") +
      '<h1>WORK<br>IN PROGRESS</h1><p>' + (zh ? "过程片段、方向探索与尚未完成的实验。" : "Process fragments, directional studies, and unfinished experiments.") + '</p></section>' +
      '<section class="wip-grid">' + items.map(function (x, i) {
        return '<article class="panel"><div class="wip-image"><img src="' + A + x[0] + '" alt="' + esc(tx(x[1])) + '" loading="lazy" decoding="async"></div><div><span>0' + (i + 1) + ' / ' + x[3] + '</span><h2>' + esc(tx(x[1])) + '</h2><p>' + esc(tx(x[2])) + '</p></div></article>';
      }).join("") + '</section>';
    return shell(content, "wip");
  }

  function renderAbout() {
    var zh = state.lang === "zh";
    var content = '<section class="about-hero panel"><img src="' + A + 'avatar.webp" alt="Wenpeng Liao" decoding="async" fetchpriority="high"><div><span>ABOUT / PROFILE</span><h1>WENPENG<br>LIAO</h1><p>' + (zh ? "跨学科游戏创作者，关注玩法、视觉与技术之间的连接。我希望让每一项设计都清晰、可感知，并最终成为完整的玩家体验。" : "A multidisciplinary game creator focused on the connection between mechanics, visuals, and technology. I aim to make every design clear, tangible, and part of a complete player experience.") + '</p><div class="profile-stats"><b>GAME DESIGN</b><b>2D / 3D ART</b><b>TECH ART</b></div></div></section>' +
      '<section class="resume-section">' + kicker("01", "经历", "EXPERIENCE") +
        resumeRow("2026.05—08", zh ? "叠纸游戏" : "PAPER GAMES", zh ? "国内发行实习生" : "DOMESTIC PUBLISHING INTERN", zh ? "• 参与《无限暖暖》2.8 版本国内发行工作以及宣传向小游戏制作。\n• 参与《无限暖暖》后续版本的宣发内容设计与相关资源制作。" : "• Contributed to the domestic publishing of Infinity Nikki Version 2.8 and the production of a promotional mini-game.\n• Contributed to promotional content design and related asset production for subsequent versions of Infinity Nikki.") +
        resumeRow("2026.01—04", "RIT MAGIC SPELL STUDIOS", zh ? "Syneste 项目兼职研究员" : "SYNESTE PART-TIME RESEARCHER", zh ? "研究动作捕捉数据面向游戏引擎与影视制作的工作流。" : "Researched motion-capture workflows for game engines and film production.") +
        resumeRow("2024.07—2025.01", zh ? "腾讯" : "TENCENT", zh ? "游戏策划实习生" : "GAME DESIGN INTERN", zh ? "参与市场研究、系统机制与奖励设计、角色世界观、调试及设计文档维护。" : "Contributed to market research, systems and rewards, character/world design, debugging, and design documentation.") +
        resumeRow("2021.09—2025.06", "RIT TIGER HOUSE", "PRESIDENT", zh ? "组织社群活动并协调成员合作。" : "Organized community activities and coordinated member collaboration.") +
      '</section>' +
      '<section class="resume-section">' + kicker("02", "教育", "EDUCATION") +
        resumeRow("2025.09—2027.05", "ROCHESTER INSTITUTE OF TECHNOLOGY", "M.S. GAME DESIGN AND DEVELOPMENT", zh ? "预计 2027 年 5 月毕业" : "Expected May 2027") +
        resumeRow("2021.09—2025.05", "RIT × BEIJING JIAOTONG UNIVERSITY", "B.S. INFORMATION MANAGEMENT SYSTEM", "GPA 3.61 / 4.0 · " + (zh ? "双学位" : "DUAL DEGREE")) +
      '</section>' +
      '<section class="resume-section">' + kicker("03", "技能", "SKILLS") +
        '<div class="skills-grid">' +
          skillBlock(zh ? "游戏与编程" : "GAME & CODE", ["Unity", "Unreal Engine 5", "Python", "C", "C++", "C#"]) +
          skillBlock(zh ? "2D 与动效" : "2D & MOTION", ["Photoshop", "After Effects", "Premiere", "Illustrator", "SAI2", "Spine", "Procreate"]) +
          skillBlock(zh ? "3D 制作" : "3D PRODUCTION", ["Maya", "Blender"]) +
          skillBlock(zh ? "数据与工具" : "DATA & TOOLS", ["PL/SQL", "Access", "R", "SPSS", "Tableau", "Microsoft Office", "WXML"]) +
        '</div></section>';
    return shell(content, "about");
  }

  function resumeRow(date, org, role, desc) {
    return '<article class="resume-row"><time>' + esc(date) + '</time><div><h3>' + esc(org) + '</h3><b>' + esc(role) + '</b><p>' + esc(desc) + '</p></div></article>';
  }
  function skillBlock(title, items) {
    return '<article><h3>' + esc(title) + '</h3><div>' + items.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join("") + '</div></article>';
  }

  function contactIcon(name) {
    var paths = {
      email: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
      artstation: '<path d="M2.4 16.5 4.7 20h12.8l-2.3-3.5H2.4zm6.5-10L4 14h10l-5.1-7.5zM10.6 4l10.9 16 2.5-4L16 4h-5.4z"/>',
      bilibili: '<path d="M17.8 3.1 15.7 5H8.3L6.2 3.1 4.8 4.5 5.4 5H4a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4h-1.4l.6-.5-1.4-1.4zM20 17H4V9h16v8zm-11-6H7v4h2v-4zm8 0h-2v4h2v-4z"/>',
      github: '<path d="M12 .7C5.5.7.3 6 .3 12.5c0 5.2 3.4 9.6 8 11.1.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.7.2 2.9.1 3.2.8.9 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2V23c0 .3.2.7.8.6 4.7-1.6 8-5.9 8-11.1C23.7 6 18.5.7 12 .7z"/>',
      discord: '<path d="M20.3 4.4A16 16 0 0 0 16.3 3l-.5 1a15 15 0 0 0-7.6 0l-.5-1a16 16 0 0 0-4 1.4C1.2 8.1.5 11.7.8 15.2a16 16 0 0 0 4.9 2.5l1.2-1.6c-.7-.3-1.4-.7-2-1.2 3.9 1.8 10.3 1.8 14.2 0-.6.5-1.3.9-2 1.2l1.2 1.6a16 16 0 0 0 4.9-2.5c.4-4.1-.7-7.7-2.9-10.8zM8.5 13.5c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2zm7 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2z"/>'
    };
    return '<span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" fill="currentColor">' + paths[name] + '</svg></span>';
  }

  function renderContact() {
    var zh = state.lang === "zh";
    var contacts = [
      ["email", "EMAIL / 01", "windchime092@gmail.com", "mailto:windchime092@gmail.com"],
      ["email", "EMAIL / 02", "lw3396@g.rit.edu", "mailto:lw3396@g.rit.edu"],
      ["artstation", "ARTSTATION", "windchime092", "https://www.artstation.com/windchime092"],
      ["bilibili", "BILIBILI", "悬鸣WindChime", "https://space.bilibili.com/422403772"],
      ["github", "GITHUB", "DeerLeave", "https://github.com/DeerLeave"]
    ];
    var content = '<section class="contact-page">' +
      '<div class="contact-intro">' + kicker("07", "建立连接", "ESTABLISH CONTACT") +
        '<h1>' + (zh ? "一起创造<br><span>新的体验</span>" : "LET’S CREATE<br><span>NEW EXPERIENCES</span>") + '</h1>' +
        '<p>' + (zh ? "欢迎联系我讨论游戏设计、游戏美术、技术美术与合作机会。" : "Reach out for game design, game art, technical art, and collaboration opportunities.") + '</p>' +
        '<div class="contact-status"><i></i><span>' + (zh ? "当前可接收新消息" : "COMMUNICATION CHANNEL OPEN") + '</span></div>' +
      '</div>' +
      '<div class="contact-list panel">' + contacts.map(function (x) {
        return '<a href="' + x[3] + '" ' + (x[3].indexOf("http") === 0 ? 'target="_blank" rel="noopener noreferrer"' : "") + '>' + contactIcon(x[0]) + '<small>' + x[1] + '</small><b>' + esc(x[2]) + '</b><span>↗</span></a>';
      }).join("") +
      '<button class="copy-contact" data-copy="wenpengliao_31966">' + contactIcon("discord") + '<small>DISCORD</small><b>wenpengliao_31966</b><span>' + (zh ? "复制" : "COPY") + '</span></button></div>' +
      '</section>';
    return shell(content, "contact");
  }

  function renderProject() {
    var slug = document.body.getAttribute("data-project");
    var p = findProject(slug);
    if (!p) return renderNotFound();
    document.title = tx(p.title) + " — WENPENG LIAO";
    var linkHtml = p.links.length ? p.links.map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener noreferrer"><span>' + esc(tx(l.name)) + '</span><b>↗</b></a>';
    }).join("") : '<span class="no-link">' + (state.lang === "zh" ? "内部研究项目 / 暂无公开链接" : "INTERNAL RESEARCH / NO PUBLIC LINK") + '</span>';
    var personalGroups = p.personalGroups && p.personalGroups.length ? p.personalGroups : [{ title: bi("个人作品", "PERSONAL WORK"), files: p.personalImages && p.personalImages.length ? p.personalImages : p.images }];
    var personalHtml = personalGroups.map(function (group, groupIndex) {
      var layoutClass = group.layout || p.mediaLayout || "";
      return '<div class="media-group"><div class="media-group-head"><span>05.' + (groupIndex + 1) + '</span><h3>' + esc(tx(group.title)) + '</h3><b>' + group.files.length + ' ' + (state.lang === "zh" ? "项素材" : "ASSETS") + '</b></div><div class="portfolio-layout count-' + group.files.length + ' ' + layoutClass + '">' + group.files.map(function (item, i) {
        var img = typeof item === "string" ? item : item.file;
        var filename = typeof item === "string" ? "" : item.name;
        return mediaTile(img, tx(p.title), i, bi("个人作品", "PERSONAL WORK"), filename);
      }).join("") + '</div></div>';
    }).join("");
    var gameplayHtml = p.gameplayImages && p.gameplayImages.length ? '<section class="detail-gallery gameplay-gallery">' + kicker("04", "游戏实机图", "GAMEPLAY CAPTURES") + '<p class="media-note">' + (state.lang === "zh" ? "以下图片来自项目公开网页，用于展示作品在游戏中的实际呈现。" : "The following images are sourced from the public project page and show the work in the playable game.") + '</p><div class="gameplay-layout">' + p.gameplayImages.map(function (img, i) { return mediaTile(img, tx(p.title), i, bi("游戏实机图", "GAMEPLAY CAPTURE")); }).join("") + '</div></section>' : "";
    var content = '<article class="project-detail project-' + esc(p.slug) + '">' +
      '<header class="detail-head">' +
        '<div><a class="back-link" href="./works.html">← ' + (state.lang === "zh" ? "返回项目" : "BACK TO WORKS") + '</a><span class="signal">' + esc(tx(p.label)) + '</span><h1>' + esc(tx(p.title)) + '</h1><p>' + esc(tx(p.tagline)) + '</p></div>' +
        '<div class="detail-cover"><img src="' + A + p.cover + '" alt="' + esc(tx(p.title)) + '" decoding="async" fetchpriority="high"><span class="media-badge cover-badge">' + esc(tx(p.bannerType || bi("个人作品 · 项目封面", "PERSONAL WORK · PROJECT COVER"))) + '</span></div>' +
      '</header>' +
      '<section class="detail-facts panel"><div><small>' + esc(tx(ui.date)) + '</small><b>' + esc(p.year) + '</b></div><div><small>' + esc(tx(ui.role)) + '</small><b>' + esc(tx(p.role)) + '</b></div><div><small>' + esc(tx(ui.category)) + '</small><b>' + esc(tx(p.type)) + '</b></div></section>' +
      '<section class="detail-copy"><article>' + kicker("01", "项目概览", "OVERVIEW") + '<p>' + esc(tx(p.description)) + '</p></article><article>' + kicker("02", "个人贡献", "CONTRIBUTION") + '<p>' + esc(tx(p.contribution)) + '</p></article></section>' +
      '<section class="detail-links panel"><div>' + kicker("03", "外部链接", "PROJECT LINKS") + '</div><div>' + linkHtml + '</div></section>' +
      gameplayHtml + '<section class="detail-gallery">' + kicker("05", "个人作品图集", "PERSONAL WORK GALLERY") +
        '<p class="media-note">' + (state.lang === "zh" ? "以下内容均为本人在该项目中的个人作品。" : "All media below is my personal work for this project.") + '</p>' + personalHtml + '</section>' +
      '<section class="next-project">' + nextProjectLink(p) + '</section>' +
    '</article>';
    return shell(content, p.group === "gamejam" ? "gamejams" : "works");
  }

  function mediaTile(img, projectTitle, index, type, filename) {
    return '<button data-full="' + A + img + '" class="media-tile tile-' + (index % 7) + '"><span class="media-frame"><img src="' + A + img + '" alt="' + esc(projectTitle) + ' — ' + esc(tx(type)) + ' ' + (index + 1) + '" loading="lazy" decoding="async"><span class="media-badge">' + esc(tx(type)) + '</span></span>' + (filename ? '<b class="media-filename">' + esc(filename) + '</b>' : '') + '</button>';
  }

  function nextProjectLink(p) {
    var i = projects.indexOf(p);
    var next = projects[(i + 1) % projects.length];
    return '<span>' + (state.lang === "zh" ? "下一个项目" : "NEXT PROJECT") + '</span><a href="./' + next.file + '"><b>' + esc(tx(next.title)) + '</b><i>→</i></a>';
  }

  function renderGame() {
    var zh = state.lang === "zh";
    var content = '<section class="game-page">' +
      '<div class="game-terminal"><span>SYS://PONG_1972</span><b>' + (zh ? "双人模块已解锁" : "TWO-PLAYER MODULE UNLOCKED") + '</b></div>' +
      '<header><div>' + kicker("72", "初代街机", "FIRST ARCADE") + '<h1>PONG<br><span>PROTOCOL</span></h1></div><p>' + (zh ? "左侧玩家使用 Q / A，右侧玩家使用 P / L。空格键发球；先得 7 分获胜。" : "Left player: Q / A. Right player: P / L. Press Space to serve; first to 7 wins.") + '</p></header>' +
      '<div class="game-frame panel"><div class="game-hud"><span>Q / A</span><b><i id="pong-left">0</i> : <i id="pong-right">0</i></b><span>P / L</span></div><canvas id="runner-canvas" width="960" height="540" aria-label="Two-player Pong game"></canvas><div class="game-overlay" id="game-overlay"><b>' + (zh ? "空格键发球" : "PRESS SPACE TO SERVE") + '</b><span>Q / A · P / L</span></div></div>' +
      '<button class="btn game-start" id="game-start" type="button">' + (zh ? "重新开始" : "RESTART MATCH") + '<span>↻</span></button>' +
    '</section>';
    return shell(content, "game");
  }

  function renderNotFound() {
    var zh = state.lang === "zh";
    var content = '<section class="not-found"><span>ERROR / 404</span><h1>LOST<br>SIGNAL</h1><p>' + (zh ? "请求的页面已离开当前航线。" : "The requested page has left the current route.") + '</p>' + buttonLink("./index.html", zh ? "返回首页" : "RETURN HOME", false) + '</section>';
    return shell(content, "");
  }

  function renderCurrent() {
    if (window.__wlGameStop) { window.__wlGameStop(); window.__wlGameStop = null; }
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    var page = document.body.getAttribute("data-page") || "home";
    var renders = {
      home: renderHome, works: renderWorks, gamejams: renderGameJams,
      gallery: renderGallery, wip: renderWip, about: renderAbout,
      contact: renderContact, project: renderProject, game: renderGame,
      notfound: renderNotFound
    };
    document.getElementById("app").innerHTML = (renders[page] || renderNotFound)();
    bindUI(page);
  }

  function bindUI(page) {
    var lang = document.getElementById("lang-toggle");
    var theme = document.getElementById("theme-toggle");
    var menu = document.getElementById("menu-toggle");
    var sidebar = document.getElementById("sidebar");
    if (lang) lang.addEventListener("click", function () {
      state.lang = state.lang === "zh" ? "en" : "zh";
      localStorage.setItem("wl-lang", state.lang);
      renderCurrent();
    });
    if (theme) theme.addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("wl-theme", state.theme);
      renderCurrent();
    });
    if (menu) menu.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      menu.classList.toggle("open");
    });
    bindEasterEgg();
    bindFilters();
    bindGallery();
    bindCopy();
    bindContourMotion();
    if (page === "game") initGame();
  }

  function bindEasterEgg() {
    var mark = document.getElementById("brand-mark");
    if (!mark) return;
    var taps = 0;
    var timer;
    mark.addEventListener("click", function (e) {
      e.preventDefault();
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 1800);
      mark.classList.remove("pulse");
      void mark.offsetWidth;
      mark.classList.add("pulse");
      if (taps >= 5) {
        localStorage.setItem("wl-game-unlocked", "1");
        state.gameUnlocked = true;
        showToast(state.lang === "zh" ? "隐藏模块已解锁：PONG PROTOCOL" : "HIDDEN MODULE UNLOCKED: PONG PROTOCOL");
        setTimeout(function () { window.location.href = "./game.html"; }, 900);
      }
    });
  }

  function bindContourMotion() {
    if (window.__contourCleanup) window.__contourCleanup();
    var canvas = document.getElementById("contour-field");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var ctx = canvas.getContext("2d");
    var step = 14;
    var cols = 0, rows = 0, base = null, field = null, raf = 0;
    var pointer = { x: innerWidth * .5, y: innerHeight * .5 };
    var target = { x: pointer.x, y: pointer.y };
    var strength = 0, targetStrength = 0;

    function hash(x, y) {
      var value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
      return value - Math.floor(value);
    }
    function smooth(t) { return t * t * (3 - 2 * t); }
    function noise(x, y) {
      var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
      var ux = smooth(fx), uy = smooth(fy);
      var a = hash(ix, iy), b = hash(ix + 1, iy);
      var c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
      return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uy;
    }
    function terrain(x, y) {
      var value = 0, amplitude = .54, frequency = .0042, total = 0;
      for (var octave = 0; octave < 4; octave++) {
        value += noise(x * frequency + octave * 17.3, y * frequency - octave * 9.1) * amplitude;
        total += amplitude;
        amplitude *= .52;
        frequency *= 2.03;
      }
      return value / total + Math.sin(x * .0017 + y * .0011) * .075;
    }
    function rebuildTerrain() {
      cols = Math.ceil(innerWidth / step) + 2;
      rows = Math.ceil(innerHeight / step) + 2;
      base = new Float32Array(cols * rows);
      field = new Float32Array(cols * rows);
      for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) base[gy * cols + gx] = terrain(gx * step, gy * step);
      }
    }
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.ceil(innerWidth * dpr);
      canvas.height = Math.ceil(innerHeight * dpr);
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildTerrain();
    }
    function edgePoint(edge, x, y, tl, tr, br, bl, level) {
      var t;
      if (edge === 0) { t = (level - tl) / (tr - tl); return [x + t * step, y]; }
      if (edge === 1) { t = (level - tr) / (br - tr); return [x + step, y + t * step]; }
      if (edge === 2) { t = (level - bl) / (br - bl); return [x + t * step, y + step]; }
      t = (level - tl) / (bl - tl); return [x, y + t * step];
    }
    function segment(a, b) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    function drawLevel(level) {
      ctx.beginPath();
      for (var y = 0; y < rows - 1; y++) {
        for (var x = 0; x < cols - 1; x++) {
          var i = y * cols + x;
          var tl = field[i], tr = field[i + 1], bl = field[i + cols], br = field[i + cols + 1];
          var edges = [];
          if ((tl < level) !== (tr < level)) edges.push(0);
          if ((tr < level) !== (br < level)) edges.push(1);
          if ((bl < level) !== (br < level)) edges.push(2);
          if ((tl < level) !== (bl < level)) edges.push(3);
          if (edges.length === 2) {
            segment(edgePoint(edges[0], x * step, y * step, tl, tr, br, bl, level), edgePoint(edges[1], x * step, y * step, tl, tr, br, bl, level));
          } else if (edges.length === 4) {
            var p0 = edgePoint(edges[0], x * step, y * step, tl, tr, br, bl, level);
            var p1 = edgePoint(edges[1], x * step, y * step, tl, tr, br, bl, level);
            var p2 = edgePoint(edges[2], x * step, y * step, tl, tr, br, bl, level);
            var p3 = edgePoint(edges[3], x * step, y * step, tl, tr, br, bl, level);
            if ((tl + tr + br + bl) * .25 >= level) { segment(p0, p3); segment(p1, p2); }
            else { segment(p0, p1); segment(p2, p3); }
          }
        }
      }
      ctx.stroke();
    }
    function draw() {
      var radius = 285, radius2 = radius * radius;
      for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
          var index = gy * cols + gx;
          var dx = gx * step - pointer.x, dy = gy * step - pointer.y, d2 = dx * dx + dy * dy;
          var peak = 0;
          if (strength > .001 && d2 < radius2) {
            var proximity = 1 - Math.sqrt(d2) / radius;
            peak = strength * 1.02 * proximity * proximity * (3 - 2 * proximity);
          }
          field[index] = base[index] + peak;
        }
      }
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (var n = 0; n < 17; n++) {
        ctx.lineWidth = n % 4 === 0 ? 1.25 : .78;
        ctx.strokeStyle = dark ? (n % 4 === 0 ? "rgba(205,222,238,.28)" : "rgba(205,222,238,.17)") : (n % 4 === 0 ? "rgba(76,91,72,.34)" : "rgba(76,91,72,.22)");
        drawLevel(.08 + n * .085);
      }
      document.body.classList.add("contour-canvas-ready");
    }
    function tick() {
      pointer.x += (target.x - pointer.x) * .28;
      pointer.y += (target.y - pointer.y) * .28;
      strength += (targetStrength - strength) * .2;
      draw();
      raf = requestAnimationFrame(tick);
    }
    resize(); tick();
    function move(e) {
      if (targetStrength === 0) { pointer.x = e.clientX; pointer.y = e.clientY; }
      target.x = e.clientX; target.y = e.clientY; targetStrength = 1;
    }
    function leave() { targetStrength = 0; }
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize, {passive:true});
    window.__contourCleanup=function(){cancelAnimationFrame(raf);document.body.classList.remove("contour-canvas-ready");window.removeEventListener("pointermove",move);window.removeEventListener("pointerleave",leave);window.removeEventListener("resize",resize);};
  }

  function bindFilters() {
    var buttons = document.querySelectorAll("[data-filter]");
    var cards = document.querySelectorAll("#project-grid .project-card");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (x) { x.classList.remove("active"); });
        button.classList.add("active");
        var filter = button.getAttribute("data-filter");
        cards.forEach(function (card) {
          card.hidden = filter !== "all" && card.getAttribute("data-group") !== filter;
        });
      });
    });
    var galleryButtons = document.querySelectorAll("[data-gallery-filter]");
    var galleryCards = document.querySelectorAll("[data-gallery-group]");
    galleryButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        galleryButtons.forEach(function (x) { x.classList.remove("active"); });
        button.classList.add("active");
        var filter = button.getAttribute("data-gallery-filter");
        galleryCards.forEach(function (card) {
          card.hidden = filter !== "all" && card.getAttribute("data-gallery-group") !== filter;
        });
      });
    });
  }

  function bindGallery() {
    var lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    var image = lightbox.querySelector("img");
    document.querySelectorAll("[data-full]").forEach(function (button) {
      button.addEventListener("click", function () {
        image.src = button.getAttribute("data-full");
        image.alt = button.querySelector("img") ? button.querySelector("img").alt : "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });
    function close() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      image.src = "";
    }
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox || e.target.tagName === "BUTTON") close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); }, { once: false });
  }

  function bindCopy() {
    var copy = document.querySelector("[data-copy]");
    if (!copy) return;
    copy.addEventListener("click", function () {
      var value = copy.getAttribute("data-copy");
      if (navigator.clipboard) navigator.clipboard.writeText(value);
      showToast(state.lang === "zh" ? "Discord 用户名已复制" : "DISCORD USERNAME COPIED");
    });
  }
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  function initGame() {
    var canvas = document.getElementById("runner-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var overlay = document.getElementById("game-overlay");
    var leftEl = document.getElementById("pong-left");
    var rightEl = document.getElementById("pong-right");
    var startBtn = document.getElementById("game-start");
    var keys = {}, running = true, served = false, runId = 0;
    var left = { x: 34, y: 205, w: 18, h: 130, score: 0 };
    var right = { x: 908, y: 205, w: 18, h: 130, score: 0 };
    var ball = { x: 480, y: 270, r: 13, vx: 0, vy: 0 };
    window.__wlGameStop = function () { running = false; runId++; window.removeEventListener("keydown", input); window.removeEventListener("keyup", input); };
    function center(direction) { ball.x = 480; ball.y = 270; ball.vx = 0; ball.vy = 0; served = false; ball.direction = direction || (Math.random() > .5 ? 1 : -1); overlay.classList.remove("hidden"); }
    function reset() { left.score = 0; right.score = 0; left.y = right.y = 205; leftEl.textContent = rightEl.textContent = "0"; running = true; center(); var id = ++runId; requestAnimationFrame(function(t){ loop(t,id); }); }
    function serve() { if (!served && running) { served = true; overlay.classList.add("hidden"); ball.vx = 4.8 * ball.direction; ball.vy = (Math.random() * 4) - 2; } }
    function loop(now, id) {
      if (!running || id !== runId) return;
      if (keys.KeyQ) left.y -= 8; if (keys.KeyA) left.y += 8; if (keys.KeyP) right.y -= 8; if (keys.KeyL) right.y += 8;
      left.y = Math.max(18, Math.min(392, left.y)); right.y = Math.max(18, Math.min(392, right.y));
      if (served) { ball.x += ball.vx; ball.y += ball.vy; }
      if (ball.y - ball.r < 14 || ball.y + ball.r > 526) { ball.vy *= -1; ball.y = Math.max(27,Math.min(513,ball.y)); }
      [left,right].forEach(function(p){ if (ball.x + ball.r > p.x && ball.x - ball.r < p.x+p.w && ball.y > p.y && ball.y < p.y+p.h && ((p===left&&ball.vx<0)||(p===right&&ball.vx>0))) { ball.vx *= -1.025; ball.vy += ((ball.y-(p.y+p.h/2))/p.h)*5; ball.x = p===left ? p.x+p.w+ball.r : p.x-ball.r; } });
      if (ball.x < -20) score(right,left); else if (ball.x > 980) score(left,right);
      draw(); requestAnimationFrame(function(t){ loop(t,id); });
    }
    function score(winner, loser) { winner.score++; leftEl.textContent=left.score; rightEl.textContent=right.score; if (winner.score >= 7) { served=false; running=false; overlay.innerHTML="<b>"+(winner===left?"PLAYER Q / A":"PLAYER P / L")+" WIN</b><span>RESTART MATCH</span>"; overlay.classList.remove("hidden"); } else center(loser===left?-1:1); }
    function draw() {
      var dark = state.theme === "dark";
      ctx.clearRect(0, 0, 960, 540);
      ctx.fillStyle = dark ? "#101820" : "#f7f9fb"; ctx.fillRect(0, 0, 960, 540);
      ctx.strokeStyle = dark ? "#eef3f8" : "#101820"; ctx.lineWidth=5; ctx.strokeRect(8,8,944,524); ctx.setLineDash([16,16]); ctx.beginPath(); ctx.moveTo(480,12);ctx.lineTo(480,528);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=dark?"#eef3f8":"#101820"; ctx.fillRect(left.x,left.y,left.w,left.h);ctx.fillRect(right.x,right.y,right.w,right.h);ctx.beginPath();ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);ctx.fill();
    }
    function input(e) {
      if (["KeyQ","KeyA","KeyP","KeyL","Space"].indexOf(e.code)>-1) e.preventDefault(); keys[e.code]=e.type==="keydown"; if(e.code==="Space"&&e.type==="keydown")serve();
    }
    window.addEventListener("keydown", input);
    window.addEventListener("keyup", input);
    startBtn.addEventListener("click", reset);
    reset();
  }

  renderCurrent();
})();
