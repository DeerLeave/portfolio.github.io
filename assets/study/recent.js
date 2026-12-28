// Bilingual case studies and gallery plates. All paths resolve from the portfolio root.
window.workList.push(
{
  "id": 6,
  "slug": "fridge",
  "title": [
    "把冰箱门关上！",
    "Close the Fridge!"
  ],
  "year": "2026",
  "role": [
    "道具与交互设计、试玩测试",
    "Prop behavior, interaction design & playtesting"
  ],
  "tools": "Unreal Engine 5 / Blender / Tripo",
  "intro": [
    "每张订单都得装进冰箱，还得关得上门。玩家可以抓起食物、转个角度再放进去。哪怕只露出半截瓶口，也可能卡住门架。12 张订单里还会碰上正在发酵的面团和容易打碎的果酱罐。",
    "Each order has to fit in the fridge with the door closed. Pick up a bottle, turn it and slide it into a gap. Even the neck can catch on the door rack. Across twelve orders, rising dough and breakable jam jars complicate the packing."
  ],
  "credit": [
    "长鱼和玩具象以 Tripo 模型为基础。游戏画面来自 UE5 操作回放。",
    "The long fish and toy elephant use Tripo base meshes. Gameplay footage comes from UE5 replays."
  ],
  "cover": "assets/study/show/slam.webp",
  "sections": [
    {
      "title": [
        "收纳与关门碰撞",
        "Packing and door clearance"
      ],
      "text": [
        "物品放进冰箱，松手后才计入订单。关门时，门板和门架上的瓶子都要沿铰链转过一段弧线。游戏把这段转动拆成小步，逐步检查碰撞。用力关门，软包装可能被挤扁，卡在层板边缘的硬瓶子却会挡住门。",
        "An item counts toward the order once you release it inside the fridge. The door and the bottles in its racks swing around the hinge together. Collision checks run in small steps along that arc. A firm push can squeeze a soft package flat, while a bottle caught on the shelf can stop the door."
      ],
      "images": [
        [
          "assets/study/recent/fr-first.webp",
          "第一单 · 物品还没松手，计数仍为 0/6。",
          "Order 1 · The counter stays at 0/6 until the item is released."
        ],
        [
          "assets/study/recent/fr-loaded.webp",
          "最后一单 · 层板和门架里共放下 23 件物品。",
          "Final order · 23 items packed across the shelves and door racks."
        ]
      ]
    },
    {
      "title": [
        "会发酵的面团",
        "Rising dough"
      ],
      "text": [
        "面团压扁后能塞进窄缝，但会重新发起来。拿在手里时发酵较慢，方便找位置。面团长大时，游戏按碰撞凸包的最低点对齐支撑面，再检查周围的空隙。上面压着一件轻物品时，面团还有可能顶起它。",
        "Flatten the dough to fit it under a shelf before it rises again. It rises more slowly in your hands, giving you time to find a spot. As the dough expands, the lowest point of its collision hull stays on the supporting surface. A clearance check even allows the dough to lift a light item resting on top."
      ],
      "images": [
        [
          "assets/study/recent/fr-overview.webp",
          "Blender 模型，面包、包装与面团的不同状态。",
          "Blender models for bread, packaging and dough in several states."
        ],
        [
          "assets/study/recent/fr-dough.webp",
          "压扁面团后，厚度减小，占地面积增大。",
          "Flattening the dough trades height for a wider footprint."
        ],
        [
          "assets/study/recent/fr-knead.webp",
          "手持面团时，进度条显示发酵程度。",
          "The meter shows how far the dough has risen while you hold it."
        ]
      ]
    },
    {
      "title": [
        "果酱罐破碎",
        "Breaking the jam jar"
      ],
      "text": [
        "锤子砸中果酱罐，碎裂声和漫画字效同时出现。罐身的碰撞随即关闭，六块弧形玻璃从错开的起点弹出。每块碎片都有自己的旋转和速度，能撞上台面和食物，又不会在瓶底互相卡住。",
        "A crack and a comic sound effect mark the hammer strike. The jar’s collider switches off and six curved shards launch from staggered positions, each with its own spin and velocity. The shards collide with the counter and groceries but pass through one another so they can scatter freely."
      ],
      "images": [
        [
          "assets/study/recent/fr-hit.webp",
          "锤子击中罐身，漫画字效标出撞击点。",
          "The comic lettering marks the point of impact."
        ],
        [
          "assets/study/recent/fr-shards.webp",
          "锤击后，六块玻璃各自弹开。",
          "The six shards scatter on impact."
        ]
      ]
    },
    {
      "title": [
        "玩具象的拆分与碰撞",
        "Taking the elephant apart"
      ],
      "text": [
        "整只玩具象放不下，可以拆成头、身体和四条腿。即使它侧翻在地，游戏也会先探测地板，按每个部件的碰撞凸包分别找空位。六件都有落脚处才替换原模型，短腿优先放在靠近玩家的一侧，方便捡起。",
        "If the elephant won’t fit whole, separate it into a head, a body and four legs. Even when the toy is lying on its side, the game probes the floor and reserves space for each piece using its collision hull. The swap happens only once all six fit, with the short legs placed closer to the player for easy pickup."
      ],
      "images": [
        [
          "assets/study/recent/fr-toy.webp",
          "侧翻的玩具象，基础模型来自 Tripo。",
          "Toy elephant on its side, using a Tripo base mesh."
        ],
        [
          "assets/study/recent/fr-parts.webp",
          "拆出的六个部件都落在地面上。",
          "All six pieces settle on the floor after separation."
        ],
        [
          "assets/study/recent/fr-hint.webp",
          "订单更新件数，屏幕下方提示剩余散件的位置。",
          "The ticket updates the count and a hint points to loose parts."
        ]
      ]
    },
    {
      "title": [
        "空奶盒的折叠动画",
        "Folding the empty carton"
      ],
      "text": [
        "最后一单还要回收空奶盒。按住 B，盒口沿折痕展开，盒身逐渐压平。按键时长控制骨骼动画的进度，松手就停在当前姿势。折好后，对准投递槽送回奶盒。",
        "The final order ends with an empty carton to recycle. Hold B to open the seams and flatten the sides. Holding the key advances the skeletal animation, so releasing it leaves the carton partway through the fold. Once it is flat, aim at the return slot to send it back."
      ],
      "images": [
        [
          "assets/study/show/milk.webp",
          "终章实机回放 · 空奶盒展开与投递。",
          "Final sequence · Unfolding and returning the empty carton.",
          "assets/study/show/milk-play.webp"
        ]
      ]
    }
  ],
  "coverMotion": "assets/study/show/slam-play.webp",
  "coverAlt": [
    "第 12 单，装满物品后合上冰箱门",
    "Closing the packed fridge on order 12"
  ]
},
{
  "id": 7,
  "slug": "procedural-rope",
  "title": [
    "程序化绑绳",
    "Procedural Rope"
  ],
  "year": "2026",
  "role": [
    "绑绳工具设计与材质测试",
    "Rope tool design & material testing"
  ],
  "tools": "Blender / Geometry Nodes / Python",
  "intro": [
    "沿模型画一条曲线，Blender 几何节点就会生成多股拧合的绳子。绳子既能贴着表面起伏，也能绷直跨过凹槽，适合给道具制作静态绑绳。",
    "Draw a curve over a prop and a Geometry Nodes setup twists strands into a rope. For static wraps, the path can hug the surface or stretch taut across a recess."
  ],
  "credit": [
    "平结参考 CountingPine 与 BenFrantzDale 的公有领域示意图，早期麻绳贴图来自 Deven James Langston。",
    "Reef knot based on a public-domain diagram by CountingPine and BenFrantzDale. Early hemp textures by Deven James Langston."
  ],
  "cover": "assets/study/home/rope.webp",
  "sections": [
    {
      "title": [
        "贴面与跨凹面张紧",
        "Following a surface or spanning a recess"
      ],
      "text": [
        "绳子经过猴头的眼窝时，贴面模式沿模型表面向里走。切换到张紧模式，路径改为投射到模型的凸包上，直接跨过眼窝。投射后按弧长重新等距采样，转弯时绳股的捻距也能保持均匀。复杂缠绕还可以手动编辑曲线。",
        "A surface projection follows the eye socket inward. Tension mode projects the same path onto the convex hull, bridging the hollow between brow and cheek. Resampling the projected curve at equal distances keeps the twist spacing even around bends. Artists can edit the curve directly for more complex wraps."
      ],
      "images": [
        [
          "assets/study/show/rope-set.webp",
          "丝光绳在猴头、圆角方块和球体上的走向。",
          "Satin rope following a monkey head, rounded cube and sphere."
        ],
        [
          "assets/study/recent/rope-tension.webp",
          "张紧模式 · 绳子从眉骨直接跨到面颊。",
          "Tension mode · The rope spans the hollow between brow and cheek."
        ]
      ]
    },
    {
      "title": [
        "平结大小与绳径",
        "Knot size and rope diameter"
      ],
      "text": [
        "平结用两条中心线描述绳子在哪里交叠、从哪一侧穿出。几何节点用同一套截面生成主绳和绳结。调整 Knot Size 只改变穿绕范围，Radius 则同时控制两处的粗细。",
        "Two centerlines trace the over-and-under crossings of a reef knot. Geometry Nodes sweeps the same profile along both the knot and the main rope. Knot Size scales the paths, while Radius sets the thickness of both."
      ],
      "images": [
        [
          "assets/study/recent/rope-compact.webp",
          "收紧后的平结与主绳保持同样的粗细，绳尾藏在结的背面。",
          "The tightened knot keeps the same diameter as the main rope. Both ends tuck behind the knot."
        ]
      ]
    },
    {
      "title": [
        "丝光绳的纤维高光",
        "Fiber highlights"
      ],
      "text": [
        "实物照片里，丝光绳的亮斑沿着捻向分成许多细线。定向法线贴图控制纤维的反光方向，粗糙度贴图改变亮斑的宽窄，明暗贴图补上丝束之间的深浅变化。近看能读出纤维，模型仍只保留绳股的几何形状。",
        "In the reference photos, highlights split into fine lines along the twist. A directional normal map turns the reflections along the fibers. Roughness varies the width of the highlights, and a tone map adds contrast between bundles. Only the larger strands need geometry."
      ],
      "images": [
        [
          "assets/study/recent/rope-silk.webp",
          "球面上的丝光绳，结头收在下方。",
          "Satin rope wrapped around a sphere with the knot tucked below."
        ],
        [
          "assets/study/home/rope.webp",
          "平结近景 · 高光沿绳股分成细丝。",
          "Reef knot detail · Fine highlights follow the twist of each strand."
        ]
      ]
    }
  ]
},
{
  "id": 8,
  "slug": "inverted-sea",
  "title": [
    "The Inverted Sea Industry",
    "The Inverted Sea Industry"
  ],
  "year": "2026",
  "role": [
    "场景建模与海面动画",
    "Environment modeling & ocean animation"
  ],
  "tools": "Blender / RIT Production Studio",
  "intro": [
    "暴风雨遮住了海平线。近处的浮标时不时隐没在浪里，远处的灯向平台延伸。闪电亮起的一瞬间，观众才看清整座平台有多远。",
    "A storm obscures the horizon. Waves hide the nearest buoys while the lights beyond them recede toward the platform. A flash of lightning reveals the full distance to the structure."
  ],
  "credit": [
    "RIT Production Studio 团队短片，成员为廖文鹏、Moore Ji 和 Kaijie Yang。平台构图稿含团队资产。",
    "A film by Wenpeng Liao, Moore Ji and Kaijie Yang at RIT Production Studio. Platform studies include team assets."
  ],
  "cover": "assets/study/show/sea.webp",
  "sections": [
    {
      "title": [
        "浮标灯与闪电",
        "Beacon lights and lightning"
      ],
      "text": [
        "夜景里，浮标灯常亮，只照亮附近的支架。浪峰经过时，灯光会短暂消失。闪电把更远的浪尖和浮筒一起照亮，前后几排浮标的距离也就清楚了。",
        "Each beacon casts a small pool of steady light on its frame. Passing waves briefly hide the lights. A flash of lightning reveals the distant crests and floats at once, showing how far apart the rows of buoys are."
      ],
      "images": [
        [
          "assets/model-extra-10.webp",
          "闪电亮起前，主要靠浮标灯判断距离。",
          "Before the flash, the beacon lights are the main depth cues."
        ],
        [
          "assets/model-extra-11.webp",
          "闪电照亮浪尖和远处的浮标。",
          "A lightning flash reveals the wave crests and distant buoys."
        ]
      ]
    },
    {
      "title": [
        "镜头构图",
        "Framing the platform"
      ],
      "text": [
        "浮标在两种景别里都能当作尺度参照。近景里，左侧灯架遮住部分平台，拉开前后距离。全景里，浮标分列两侧，同一件道具与平台的大小差距一目了然。",
        "The same buoy gives both shots a sense of scale. In the closer view its frame overlaps the platform, separating foreground and background. In the wide shot the buoys flank the structure and give a clearer measure of its size."
      ],
      "images": [
        [
          "assets/study/recent/sea-board-a.webp",
          "团队构图稿 · 左侧浮标遮住一部分平台。",
          "Team composition study · A foreground buoy overlaps the platform."
        ],
        [
          "assets/study/recent/sea-board-b.webp",
          "团队构图稿，平台居中，浮标分布在两侧。",
          "Team layout with the platform centered between buoys."
        ]
      ]
    },
    {
      "title": [
        "浮标与塔体建模",
        "Buoy and tower models"
      ],
      "text": [
        "浮标和塔体在暗处都要靠剪影辨认。浮标底部是圆形浮筒，深色支架围住灯芯。塔身则向上收窄，三条支脚向外展开。",
        "Both models need a readable silhouette in low light. A round float and dark frame surround the beacon. The tower tapers upward from three splayed supports."
      ],
      "images": [
        [
          "assets/model-extra-08.webp",
          "浮标多视图与材质球。",
          "Buoy model and material swatches."
        ],
        [
          "assets/model-extra-04.webp",
          "塔体正面、侧面与俯视图。",
          "Front, side and top views of the tower."
        ]
      ]
    }
  ],
  "coverMotion": "assets/study/show/sea-play.webp"
},
{
  "id": 10,
  "slug": "bear-studio",
  "title": [
    "熊熊技研",
    "Bear Studio"
  ],
  "year": "2025–2026",
  "role": [
    "角色设定与品牌插画",
    "Character design & brand illustration"
  ],
  "tools": "Photoshop",
  "intro": [
    "熊熊技研的宣传图经常只露出角色的上半身。圆形熊耳和金色发夹都靠近脸部，换了构图也能认出这个角色。",
    "The mascot often appears in a tight crop. Round bear ears and a gold hair clip keep the character recognizable even when most of the black-and-white uniform falls outside the frame."
  ],
  "credit": [
    "春日野餐图使用 AI 生成背景。",
    "The picnic illustration uses an AI-generated background."
  ],
  "cover": "assets/study/recent/bear-logo.webp",
  "sections": [
    {
      "title": [
        "角色四面设定",
        "Character turnaround"
      ],
      "text": [
        "发饰和腰包左右不对称，只画一个侧面会漏掉另一侧的细节。四个视图对齐发梢、裙摆和袜口，方便在不同构图里保持角色比例和配件位置。",
        "The hair clip and belt pouch sit on different sides, so the turnaround includes both profiles. Aligning the hair tips, hem and socks across all four views keeps proportions consistent in later illustrations."
      ],
      "images": [
        [
          "assets/study/recent/bear-v3.webp",
          "正背面与左右两侧的配件位置。",
          "Accessory placement in the front, back and both side views."
        ]
      ]
    },
    {
      "title": [
        "品牌插画",
        "Brand illustrations"
      ],
      "text": [
        "黄底海报用白色描边把浅色头发和背景隔开。野餐图沿用同一坐姿，树影和道具更多，脸部、熊耳和发夹周围留得更干净。",
        "A white outline separates the light hair from the yellow poster. The picnic illustration uses the same seated pose, with space around the face, ears and hair clip to keep them clear of the props and foliage."
      ],
      "images": [
        [
          "assets/study/recent/bear-logo.webp",
          "黄色底的品牌宣传图。",
          "Brand poster on a yellow ground."
        ],
        [
          "assets/study/recent/bear-spring.webp",
          "春日野餐，手绘角色与 AI 生成的背景合成。",
          "Spring picnic · Hand-drawn character composited over an AI-generated background."
        ]
      ]
    }
  ]
},
{
  "id": 12,
  "slug": "orbital-casino",
  "title": [
    "赌场主题空间站",
    "Orbital Casino"
  ],
  "year": "2026",
  "role": [
    "科幻道具造型设计",
    "Sci-fi prop design"
  ],
  "tools": "Blender",
  "intro": [
    "轮盘嵌在固定舱体里，全息数字悬在外围。俯视能看清红黑相间的分区，侧面则露出锥形底座。",
    "A roulette wheel sits inside a fixed hull with holographic numbers floating around it. The overhead view shows alternating red and black pockets. The side view reveals the tapered base."
  ],
  "credit": [
    "Blender 静帧 · 机械转盘、舱体与全息投影。",
    "Blender stills of the mechanical wheel, hull and holographic display."
  ],
  "cover": "assets/study/recent/vegas-overall.webp",
  "sections": [
    {
      "title": [
        "机械转盘与全息外环",
        "Mechanical wheel and holographic ring"
      ],
      "text": [
        "转盘与数字环共用一条中轴。两者之间留出空隙，沿外沿布置灯带，骰子和筹码则向内收。这样从侧面看，实体舱壁、灯带和半透明投影仍然分得开。",
        "The wheel and the projected numbers share an axis. A gap separates the ring from the rim lights, and the dice and chips sit farther in. In profile, the hull, light strip and translucent projection remain distinct."
      ],
      "images": [
        [
          "assets/study/recent/vegas-overall.webp",
          "斜俯视图，实体转盘与全息数字环。",
          "Three-quarter view of the rotor and holographic ring."
        ],
        [
          "assets/study/recent/vegas-side.webp",
          "侧视图，固定舱体、锥形底部和漂浮道具。",
          "Side view of the hull, tapered base and floating props."
        ]
      ]
    }
  ]
}
);
