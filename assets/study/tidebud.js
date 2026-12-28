// Current campaign captures and game art from the Tidebud Island project.
window.workList.push(
{
  "id": 5,
  "slug": "tidebud-island",
  "title": [
    "潮芽岛",
    "Tidebud Island"
  ],
  "year": "2026",
  "role": [
    "玩法与视觉设计、试玩测试",
    "Gameplay and visual direction, playtesting"
  ],
  "tools": "Three.js / WebGL 2",
  "intro": [
    "《潮芽岛》是一款在浏览器里玩的 3D 增量塔防游戏。开局只有一座 3 × 3 的小岛，海怪会从四面爬上岸，直奔岛中央的源晶。每挡下一波，就能用赚来的金币造塔、扩岛，或是改变地形。",
    "Tidebud Island is a 3D incremental tower defense game for the browser. Sea creatures climb onto a tiny 3 × 3 island and head for the crystal at its center. Between waves, spend gold on towers, expand the coast or reshape the terrain."
  ],
  "credit": [
    "封面是第 78 波的雨夜防守。第 78 波和第 80 波实录均使用后期测试存档。",
    "The cover shows the rainy night defense in wave 78. Both wave 78 and wave 80 were recorded from late-game test saves."
  ],
  "coverAlt": [
    "《潮芽岛》第 78 波 · 雨夜多塔齐射，使用后期测试存档",
    "Tidebud Island, wave 78 · Towers firing in a rainstorm, recorded from a late-game test save"
  ],
  "cover": "assets/study/show-tide/night-raid.webp",
  "coverMotion": "assets/study/show-tide/night-raid-motion.webp",
  "sections": [
    {
      "title": [
        "第一波后的选择",
        "Upgrade or expand?"
      ],
      "text": [
        "开局的金币够在源晶两侧各建一座塔。防御塔先筛出射程内能看见、也能攻击的海怪，再按玩家选的优先级开火。前排可以拦截水里的目标，后排优先打靠近源晶的敌人。首波结束，就要决定先升级火力，还是填海多开一格。",
        "Starting gold buys a tower on either side of the crystal. Each tower filters enemies by range, visibility and what it can hit, then applies the player’s targeting priority. A shore tower can focus on swimmers while the back line covers the crystal. After the first wave, gold can buy an upgrade or another tile of land."
      ],
      "images": [
        [
          "assets/study/show-tide/two-towers.webp",
          "苇针塔和电荷花塔自动开火，点击漏网的海怪还能指挥源晶补刀。",
          "The Reed Needle and Charge Bloom fire automatically. Click a stray creature to direct the crystal’s attack."
        ],
        [
          "assets/study/show-tide/first-wave.webp",
          "首波实机 · 海怪沿岛屿北侧靠岸。",
          "Wave one · The first creatures approach the north shore.",
          "assets/study/show-tide/first-wave-motion.webp"
        ]
      ]
    },
    {
      "title": [
        "海岸扩建与地形升降",
        "Expanding the coast and raising terrain"
      ],
      "text": [
        "沿岸可以搭浮台，也可以填海建塔。相邻地块共用一条外轮廓，浪花只出现在临水的一侧。游戏用距离场记录每个位置离岸有多远。海水着色器沿岸画出一条白线，再叠加两层流动的噪声，让泡沫时聚时散。",
        "Players can build floating platforms or reclaim land for towers. Adjacent tiles share an outer contour, so foam forms only where land meets water. A distance field stores how far each point lies from that contour. The water shader draws a thin white band along the edge, then breaks it into patches of foam with two moving layers of noise."
      ],
      "images": [
        [
          "assets/study/show-tide/terrain.webp",
          "填平岸边的缺口后，新地块上就能建塔。抬高塔下的地面，还能扩大射程。",
          "Filling the gap in the coast makes room for a tower. Raising the ground beneath it extends its range.",
          "assets/study/show-tide/terrain-motion.webp"
        ],
        [
          "assets/study/tide-detail/coast.webp",
          "海岸慢放 · 新地块露出水面时，只有附近的距离值逐渐变化，浪花顺着新岸线连成一片。",
          "Shoreline in slow motion · As the tile breaks the surface, the distance field blends locally and the foam follows the new coast.",
          "assets/study/tide-detail/coast-loop.webp"
        ],
        [
          "assets/study/tide-detail/terrace.webp",
          "塔底始终贴着地面。连续调整高地时，系统会在当前高度与新高度之间插值，避免塔身突然跳动。",
          "The tower base follows the terrain height as it changes. If the player makes another edit mid-lift, the next transition starts at the current height.",
          "assets/study/tide-detail/terrace-loop.webp"
        ],
        [
          "assets/study/show-tide/walls.webp",
          "相邻的两段藤墙各长出半截藤蔓，在同一高度接合。中段有两侧支撑，受到的伤害最少。",
          "Each wall grows half a vine toward its neighbor. The ends meet at the same height. With support on both sides, the middle section takes the least damage."
        ]
      ]
    },
    {
      "title": [
        "天气和防御塔搭配",
        "Weather and tower combinations"
      ],
      "text": [
        "雨天，电荷花塔的闪电可以跳得更远。每次命中后，塔会在目标附近寻找还没击中过的海怪。晴天可以在前排放一台潮汐泵，给成群的海怪附上「强化潮湿」，再用电荷花塔和引雷桅追击。",
        "Rain extends the reach of chain lightning. After each hit, the Charge Bloom looks near the target for a creature the bolt has yet to strike. On a clear day, place a Tide Pump up front to soak groups before they reach the Charge Bloom and Lightning Mast."
      ],
      "images": [
        [
          "assets/study/show-tide/pump.webp",
          "潮汐泵命中后，电荷花塔和引雷桅对浸湿的目标造成额外伤害。",
          "The Charge Bloom and Lightning Mast deal bonus damage to targets soaked by the pump.",
          "assets/study/show-tide/pump-motion.webp"
        ],
        [
          "assets/study/show-tide/mortar.webp",
          "迫击炮专打远处的敌群，近岸盲区需要其他塔补防。",
          "Mortars hit distant groups. Other towers cover the blind spot along the shore.",
          "assets/study/show-tide/mortar-motion.webp"
        ]
      ]
    },
    {
      "title": [
        "海怪的攻击方式",
        "Reading enemy attacks"
      ],
      "text": [
        "古礁巨蟹会直接撞向海岸，提前在它的路线上修一道墙能护住后排。织潮贝母则给其他海怪套盾。与其逐个打破护盾，不如顺着青色丝带找到贝母，先集中火力解决它。",
        "The Reef Crab charges the coast, so a wall across its path can protect the towers behind it. The Tideweaver Clam shields nearby creatures. Following the turquoise threads back to the clam is often faster than breaking each shield."
      ],
      "images": [
        [
          "assets/study/show-tide/crab.webp",
          "第 20 波 · 古礁巨蟹的甲壳与双螯。",
          "Wave 20 · The Reef Crab’s shell and claws."
        ],
        [
          "assets/study/show-tide/weaver.webp",
          "第 36 波 · 青色丝带连接织潮贝母和受保护的海怪。",
          "Wave 36 · Turquoise threads connect the Tideweaver Clam to the creatures it shields."
        ]
      ]
    },
    {
      "title": [
        "源晶成长与遗物",
        "Growing the crystal"
      ],
      "text": [
        "每击败一批海怪，源晶就会长出一片新叶，越往后需要击败的海怪就越多。波次之间可以免费切换火力、守护和产金，已有的叶片都会按新方向提供加成。异变晶体用于解锁新塔，遗物则影响这一局的搭配。",
        "The crystal grows leaves as enemies fall. Later leaves require more kills. Between waves, switch freely among damage, shielding and gold. All existing leaves contribute to the new bonus. Mutation crystals unlock towers, while relics shape the current run."
      ],
      "images": [
        [
          "assets/study/show-tide/growth.webp",
          "新叶围绕源晶展开，当前选择火力加成。",
          "Leaves unfold around the crystal with the damage bonus selected."
        ],
        [
          "assets/study/show-tide/research.webp",
          "金色虚线标出科技树中跨分支的捷径。",
          "Gold dashes mark shortcuts between research branches."
        ],
        [
          "assets/study/show-tide/relic.webp",
          "每 10 波能从三件遗物中选一件，最多同时携带四件。",
          "Choose one of three relics every ten waves and carry up to four at a time."
        ]
      ]
    },
    {
      "title": [
        "四季光照与首领预警",
        "Seasonal lighting and boss attacks"
      ],
      "text": [
        "四季战役共 80 波，每季末尾都有一场首领战。季节、昼夜和天气各有自己的变化节奏。入夜时，太阳的方向和光色逐渐改变，天空与地面的反光也随之变暗。中途下起雨，草叶变色和积雪的过渡也不会中断。",
        "A boss closes each season of the 80-wave campaign. Seasons, time of day and weather change independently. As night falls, the sun shifts in direction and color while light from the sky and ground fades. A passing shower can change the lighting without interrupting the gradual shift in foliage color or snow cover."
      ],
      "images": [
        [
          "assets/study/show-tide/seasons.webp",
          "同一座岛上，云层先变暗，雨点随后落下。入冬后，草地逐渐覆上白雪。",
          "Clouds darken over the island before the rain arrives. In winter, snow gradually covers the grass.",
          "assets/study/show-tide/seasons-motion.webp"
        ],
        [
          "assets/study/tide-detail/day-rain.webp",
          "同一机位下的晴天与雨夜。环境光变暗后，源晶的亮边和青色浪花更清晰。",
          "Daylight and a rainy night from the same camera. With less ambient light, the crystal’s rim and the turquoise surf stand out."
        ],
        [
          "assets/study/show-tide/final-wave.webp",
          "第 80 波 · 深潮古鲸靠岸。倒计时优先为紧急攻击留出位置，并避开资源栏和操作面板。",
          "Wave 80 · The Deep Tide Whale approaches. The HUD places urgent countdowns first and keeps them clear of the resource bar and controls.",
          "assets/study/show-tide/final-wave-motion.webp"
        ],
        [
          "assets/study/tide-detail/surge.webp",
          "深潮巨浪 · 斜纹区标出巨浪的落点。倒计时需要挪开时，引线指回原位，攻击范围保持不变。",
          "Deep Tide Surge · Hatching marks the impact zone. If the timer needs to move, a line points back to the attack without shifting the marked area.",
          "assets/study/tide-detail/surge-loop.webp"
        ]
      ]
    },
    {
      "title": [
        "无尽模式、转生与挑战",
        "Endless mode and challenges"
      ],
      "text": [
        "通关后可以继续守岛，无尽模式会定期更换海况。打完春季也能选择转生，重置岛屿和研究，换取更高的初始金币、源晶生命和攻击力。12 座挑战岛各有特殊规则，适合单独练习不同环境下的布防。",
        "Continue in Endless mode for changing sea conditions after the campaign. From the end of spring, Rebirth trades the current island and its research for more starting gold, crystal health and attack power. Twelve challenge islands offer practice under different conditions."
      ],
      "images": [
        [
          "assets/study/show-tide/chapters.webp",
          "守岛故事按四季分章，记录已收集的瓶中信。",
          "Collected messages in bottles are organized by season."
        ],
        [
          "assets/study/show-tide/islands.webp",
          "「永恒雨夜」从第 2 波起固定为雨夜。",
          "In Eternal Rain, every wave after the first takes place on a rainy night."
        ]
      ]
    }
  ],
  "links": [
    [
      "https://tidebud-island.buffgeode1.chatgpt.site",
      "试玩《潮芽岛》",
      "Play Tidebud Island"
    ]
  ]
}
);
