/* Curated works from the earlier portfolio. Each caption identifies the source or contributor. */
window.workList.push(
{
  "id": 15,
  "slug": "dive-in",
  "title": [
    "突入行动",
    "Dive In"
  ],
  "year": "2026.02",
  "role": [
    "3D 美术 / 视觉特效",
    "3D Art / VFX"
  ],
  "tools": "Blender / Unreal Engine 5 / Niagara",
  "intro": [
    "驾驶无人机打中目标，哪个部位中弹，哪里就会鼓起来。目标失去行动能力后，会慢慢浮向传送门。《突入行动》是一款围绕「膨胀」设计的 Game Jam 射击游戏。",
    "Pilot a drone and shoot a target to inflate the part you hit. Once the target can no longer move, it floats up into a portal. Dive In is a game jam shooter built around inflation."
  ],
  "credit": [
    "3D 美术与视觉特效，另参与部分地图场景的搭建与布局调整。Shuyuan Ji 主导关卡设计，兼任技术美术。Weijie Ye 负责玩法程序，Shaolin Huang 负责 AI 程序。 四段操作演示录自原项目副本中的特效与敌人测试关卡。",
    "3D art and visual effects, with additional work on environment assembly and layout in selected areas. Shuyuan Ji led level design and worked on technical art. Weijie Ye developed the gameplay systems and Shaolin Huang programmed the AI. The four demonstrations were recorded in the Niagara and enemy test levels in a copy of the team project."
  ],
  "cover": "assets/full-dive-009.webp",
  "sections": [
    {
      "title": [
        "无人机建模",
        "Drone modeling"
      ],
      "text": [
        "从下方看，无人机的机身容易挡住桨叶。两款机型都用环形护罩勾出旋翼的位置，三旋翼的轮廓接近三角形，四旋翼的机身则更修长。",
        "From below, the hull can obscure the blades. Circular guards mark each rotor’s position. The three-rotor drone has a triangular silhouette, while the four-rotor model has a longer chassis."
      ],
      "images": [
        [
          "assets/full-dive-001.webp",
          "三旋翼机型的护罩、支架与机腹挂件",
          "Rotor guards, supports and equipment mounted beneath the three-rotor drone"
        ],
        [
          "assets/full-dive-002.webp",
          "两款机身与配套组件",
          "Three- and four-rotor airframes and their components"
        ]
      ]
    },
    {
      "title": [
        "旋翼下洗与地面折射",
        "Rotor wash and refraction"
      ],
      "text": [
        "无人机悬停时，桨叶下方的地面线条会轻微扭曲。Niagara 持续发射半透明粒子，法线贴图改变折射方向。发射半径控制下洗气流的范围，粒子速度决定下冲的快慢，折射强度决定地面线条弯曲的幅度。",
        "The lines on the floor ripple beneath a hovering rotor. Niagara sends translucent particles down from the blades. A normal map on the particles distorts the view through them. Adjusting the spawn radius changes the width of the wash, while particle speed and refraction strength control how fast it travels and how far the lines bend."
      ],
      "images": [
        [
          "assets/study/dive-motion/wash.webp",
          "UE5 特效测试关卡 · 地面加了黄色标线，方便辨认气流引起的折射",
          "UE5 effects test level · Yellow floor markings added to show refraction under a single rotor",
          "assets/study/dive-motion/wash-play.webp"
        ]
      ]
    },
    {
      "title": [
        "枪口闪光、激光与命中火花",
        "Muzzle flash, laser and impact sparks"
      ],
      "text": [
        "上方的枪管开火时只闪一下。枪口闪光、弹道和火花各用一个发射器，弹道粒子撞上墙面时，碰撞事件在命中点触发火花。下方的激光枪则用 Niagara 动态光束连接枪口与瞄准点，光束粗细可以单独调整。",
        "The upper barrel flashes with each shot. Three Niagara emitters handle the muzzle flash, projectiles and sparks. When a projectile hits the wall, its collision event spawns sparks at the impact point. The lower weapon uses a dynamic beam with an adjustable width to connect the muzzle to the aim point."
      ],
      "images": [
        [
          "assets/study/dive-motion/shot.webp",
          "UE5 特效测试关卡 · 两种武器对同一面墙开火，命中过程慢放",
          "UE5 effects test level · Projectile and laser test against the same wall, with impacts in slow motion",
          "assets/study/dive-motion/shot-play.webp"
        ]
      ]
    },
    {
      "title": [
        "传送门的展开与发光",
        "Opening and lighting the portal"
      ],
      "text": [
        "传送门张开时，亮边向外扩散，中央逐渐露出星空。星空、行星和裂纹贴图叠在同一个平面材质里。Niagara 一边放大网格，一边用动态参数改变材质。另一个发射器控制灯光，地面受光的亮度可以独立调整。",
        "As the rim expands, a star field appears at the center. The portal material layers textures for stars, a planet and fractures on a flat mesh. Niagara scales the mesh and drives the material through dynamic parameters. A separate light emitter controls how brightly the portal lights the floor."
      ],
      "images": [
        [
          "assets/study/dive-motion/portal.webp",
          "UE5 特效测试关卡 · 门边向外展开，光线照亮地面，停用特效后传送门消失",
          "UE5 effects test level · The portal opens and glows until the effect switches off",
          "assets/study/dive-motion/portal-play.webp"
        ]
      ]
    },
    {
      "title": [
        "射击、膨胀与捕获",
        "Hits, inflation and capture"
      ],
      "text": [
        "每个部位都单独记录膨胀量。这次射击先打中躯干，随后击中右腿，胸腹比腿更早鼓了起来。目标进入漂浮状态后，即使无人机停止射击，它也会继续上升，直到被传送门吸走。",
        "The shots catch the torso first, then a leg. The game tracks inflation separately for each body part, so the torso swells before the leg does. Once the target starts floating, it keeps rising toward the portal even after the drone stops firing."
      ],
      "images": [
        [
          "assets/study/dive-motion/capture.webp",
          "UE5 敌人测试关卡实录 · 侧面跟拍，升空途中加速播放",
          "UE5 enemy test level · A side view of the full capture, with the middle of the ascent sped up",
          "assets/study/dive-motion/capture-play.webp"
        ]
      ]
    },
    {
      "title": [
        "团队游戏画面与宣传片",
        "Gameplay and the team trailer"
      ],
      "text": [
        "枪火和传送门经常同时入镜。命中火花短促明亮，传送门持续发光，蓝紫色的中心在橙色天空下很醒目。玩家能分清刚才打中了哪里，也能看见目标正被吸往何处。",
        "Gunfire and the portal often share the screen. Sparks mark each hit with a brief flash, while the steady blue-violet glow of the portal stands out against the orange sky. Players can track both the impact and the path of the captured target."
      ],
      "images": [
        [
          "assets/full-dive-009.webp",
          "团队游戏画面 · 枪火与传送门",
          "Team gameplay image · Gunfire and the portal"
        ],
        [
          "assets/full-dive-004.webp",
          "团队游戏画面 · 膨胀后的目标升向传送门",
          "Team gameplay image · An inflated target rising toward the portal"
        ],
        [
          "assets/study/show-classic/dive-portal.webp",
          "Tripo Game Jam 团队宣传片 · UE5 序列渲染",
          "Shot from the team’s Tripo Game Jam trailer, rendered in UE5 Sequencer",
          "assets/study/show-classic/dive-portal-play.webp"
        ]
      ]
    },
    {
      "title": [
        "Niagara 设置与模型布线",
        "Niagara emitters and drone topology"
      ],
      "text": [
        "前三张图分别是激光、枪火和传送门的发射器设置。飞行控制、按部位膨胀和捕获判定由队友实现。",
        "The first three images show the emitters for the laser, gunfire and portal. Teammates implemented flight controls, per-part inflation and capture logic."
      ],
      "images": [
        [
          "assets/vfx-3.webp",
          "激光使用 Niagara 的动态光束，终点和宽度可以分别调整。",
          "The Niagara beam has separate controls for its endpoint and width."
        ],
        [
          "assets/vfx-1.webp",
          "枪口闪光、弹道和火花分为三个发射器。弹道粒子的碰撞事件在命中处触发火花。",
          "Separate emitters handle the muzzle flash, projectile and sparks. A particle collision event triggers the sparks at the point of impact."
        ],
        [
          "assets/vfx-2.webp",
          "传送门的网格和灯光由两个发射器分别控制。",
          "Separate emitters control the portal mesh and its light."
        ],
        [
          "assets/full-dive-007.webp",
          "无人机和配件的正交视图、布线与材质",
          "Orthographic views, topology and materials for the drone and its components"
        ],
        [
          "assets/full-dive-008.webp",
          "三组粒子特效的测试画面与 Niagara 设置",
          "Test captures and Niagara settings for all three effects"
        ],
        [
          "assets/full-dive-003.webp",
          "奇点律动 Vol. 2 的团队署名与玩法说明",
          "Team credits and gameplay overview for Initial Beat Vol. 2"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://drive.google.com/file/d/1KDLon7H6CF2sEFPR0qmqrWAkLr0_ZhSk/view?usp=drive_link",
      "下载试玩版",
      "Download the demo"
    ],
    [
      "https://www.bilibili.com/video/BV1xCFPzzEh7",
      "在哔哩哔哩观看演示",
      "Watch on Bilibili"
    ]
  ]
},
{
  "id": 14,
  "slug": "syneste",
  "title": [
    "Syneste 共感",
    "Syneste"
  ],
  "year": "2026.01–04",
  "role": [
    "兼职研究员",
    "Part-time researcher"
  ],
  "tools": "Vicon / Live Link / Unreal Engine 5",
  "intro": [
    "Syneste 是罗切斯特理工大学 MAGIC Spell Studios 的光学动捕研究项目。演员转身、抬手时，现场投影里的 UE5 角色也会跟着动。团队用 Vicon 采集全身、手指和道具的动作，通过 Live Link 驱动不同的角色骨架。",
    "Syneste is an optical motion capture study at RIT MAGIC Spell Studios. As the performer turns and raises a hand, a character on the studio screen follows in real time. The team captured body, finger and prop motion in Vicon and used Live Link to drive different character rigs in UE5."
  ],
  "credit": [
    "现场录像、照片和研究展板来自 Syneste 团队。两段录像拍摄于不同的动作测试，右侧均为各自画面中投影的局部放大。",
    "Studio footage, photos and research posters courtesy of the Syneste team. Each recording shows a different take. The inset on the right enlarges the projection from that same frame."
  ],
  "cover": "assets/study/classic/syneste-pair.webp",
  "sections": [
    {
      "title": [
        "Vicon 动作采集",
        "Vicon motion capture"
      ],
      "text": [
        "演员后仰、转身，再单手撑地。动捕室四周的相机从不同角度记录反光标记点，Vicon 根据标记点的三维轨迹还原骨架动作。手掌触地的瞬间很容易辨认，可以用它对照演员和投影里的角色是否同时撑住身体。",
        "The performer leans back, turns and catches their weight on one hand. Cameras around the studio track reflective markers, and Vicon reconstructs skeletal motion from their 3D paths. The moment the palm touches down gives a clear timing cue for comparing the performer with the projected figure."
      ],
      "images": [
        [
          "assets/study/syneste-motion/capture.webp",
          "单手撑地的现场实录，右侧放大了同一帧里的 Vicon 投影。",
          "A one-handed landing in the studio, with a closer view of the Vicon projection on the right.",
          "assets/study/syneste-motion/capture-loop.webp"
        ]
      ]
    },
    {
      "title": [
        "手指与道具追踪",
        "Finger and prop tracking"
      ],
      "text": [
        "手腕朝向不变，手指也能握紧或松开。团队用 Production 10 Fingers 记录手势，再把手和道具的轨迹放在同一条时间线上。转身时，如果道具轨迹突然中断，先看身体有没有挡住标记点。如果 Vicon 里握得很稳，到了 UE5 道具才偏离手掌，就检查 Live Link 传入的位置偏移。",
        "A hand can open or close without changing the wrist angle. The team captured finger motion with the Production 10 Fingers setup and compared the hand and prop tracks on the same timeline. A gap during a turn can mean the body blocked the prop markers. If the grip holds in Vicon but the prop shifts in UE5, the next step is to check the position offset in Live Link."
      ],
      "images": [
        [
          "assets/study/classic/syneste-tracking.webp",
          "Vicon 中的标记点与实时骨架",
          "Live marker positions and skeleton in Vicon"
        ],
        [
          "assets/study/syneste-motion/finger-rig.webp",
          "手部骨架显示每根手指的弯曲方向。",
          "The hand rig shows the bend of each finger."
        ],
        [
          "assets/study/syneste-motion/prop-track.webp",
          "俯视画面中，红色标记显示道具与演员身体的相对位置。",
          "The red marker shows where the prop sits relative to the performer’s body."
        ]
      ]
    },
    {
      "title": [
        "UE5 动画重定向",
        "Animation retargeting in UE5"
      ],
      "text": [
        "Live Link 把动作传入 UE5，再由重定向设置决定各个关节如何带动角色。转身时，先对照演员和 Vicon 骨架的朝向，再核对引擎里的坐标轴。测试 MetaHuman 时，身体已经能跟随演员，手指却没有动。团队排查重定向流程后，恢复了手指动画。",
        "Live Link streams the performance into UE5, where retargeting maps the motion to the character’s joints. For a turn, the team compared the performer’s facing direction with the Vicon skeleton, then checked the axes in UE5. In a separate MetaHuman test, the body followed the actor but the fingers stayed still. The team traced the issue to retargeting and restored finger motion."
      ],
      "images": [
        [
          "assets/study/syneste-motion/ue-turn.webp",
          "另一段转身和抬手测试，右侧是同帧放大的 UE5 角色。",
          "A separate take with a turn and a raised hand. The right side shows the UE5 character in the same frame.",
          "assets/study/syneste-motion/ue-turn-loop.webp"
        ]
      ]
    },
    {
      "title": [
        "动捕研究记录",
        "Research notes"
      ],
      "text": [
        "在后续的 MotionSpell 原型里，团队还用动作触发游戏事件。UE5 同时接收动作和语音识别结果，玩家可以边做动作边发出口令。下方是动捕测试的现场照片和研究展板。",
        "The team later used captured gestures to trigger game events in MotionSpell. The prototype combined gesture and speech recognition in UE5, so players could move and give voice commands at the same time. The photos and posters below document the capture tests."
      ],
      "images": [
        [
          "assets/study/classic/syneste-projection.webp",
          "动捕演员与现场投影",
          "Performer and live projection in the capture studio"
        ],
        [
          "assets/full-syneste-003.webp",
          "手指跟踪、骨架朝向与道具遮挡的排查记录",
          "Troubleshooting notes on finger tracking, skeleton orientation and prop occlusion"
        ],
        [
          "assets/full-syneste-004.webp",
          "采集现场、骨架预览与引擎测试",
          "Capture studio, live skeleton and engine tests"
        ],
        [
          "assets/full-syneste-005.webp",
          "Wenpeng 与 Moore 的身体、手指及道具采集记录",
          "Body, finger and prop capture notes by Wenpeng and Moore"
        ],
        [
          "assets/full-syneste-002.webp",
          "Vicon 采集配置与重定向流程",
          "Vicon capture setup and retargeting workflow"
        ],
        [
          "assets/full-syneste-001.webp",
          "2026 年 1 月至 4 月的研究进度",
          "Research timeline, January to April 2026"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://vimeo.com/1170550858/d29ceb8d70",
      "在 Vimeo 观看项目演示",
      "Watch on Vimeo"
    ]
  ]
},
{
  "id": 21,
  "slug": "star-and-dream",
  "title": [
    "Star and Dream",
    "Star and Dream"
  ],
  "year": "2024.11",
  "role": [
    "角色原画 · Spine 动画 · Unity 交互",
    "Character art, Spine animation and Unity interaction"
  ],
  "tools": "Photoshop / Spine / Unity 2D / C#",
  "intro": [
    "白天在咖啡店接单、调饮品，夜晚进入梦境，跳过悬空的平台，与鹿交手。Star and Dream 是一款结合店铺经营和横版冒险的 2D 原型。",
    "By day, the player takes orders and mixes drinks in a café. At night, they jump between floating platforms and fight a deer in a dream. Star and Dream is a 2D prototype that pairs café management with platforming."
  ],
  "credit": [
    "独立制作的 Unity 2D 原型。部分角色控制和交互逻辑使用 C# 编写。",
    "A solo Unity 2D prototype with C# scripts for parts of the character controller and interactions."
  ],
  "cover": "assets/study/classic/star-cover.webp",
  "sections": [
    {
      "title": [
        "角色原画与分层",
        "Character art and layer separation"
      ],
      "text": [
        "缩小到横版游戏的尺寸后，主角的头部比例稍大，鹿角和长发仍然能一眼认出。后发和裙摆各占一层，左右腿在膝盖处分开。绑定时，大腿和小腿可以围绕膝盖转动，裙摆的摆幅也能单独调整。",
        "The in-game sprite has a slightly larger head so the antlers and long hair still read at platformer scale. Each leg is split at the knee, with separate layers for the skirt and the hair behind the body. The rig can bend the legs and control the swing of the hem independently."
      ],
      "images": [
        [
          "assets/study/classic/star-art.webp",
          "主角配色与服装设计",
          "Color and costume studies for the protagonist"
        ],
        [
          "assets/full-star-005.webp",
          "早期角色转面、鹿的造型草图和咖啡店透视图",
          "Early character turnarounds, deer concepts and café perspective sketches"
        ],
        [
          "assets/study/classic/star-rig.webp",
          "角色比例、分层、骨骼绑定与序列帧导出",
          "Character proportions, layer separation, rigging and frame export"
        ]
      ]
    },
    {
      "title": [
        "Spine 骨骼动画",
        "Skeletal animation in Spine"
      ],
      "text": [
        "待机时，轻微的呼吸和眨眼就足够了。走动时，发梢和裙摆也跟着脚步摆动。这两组循环动画都在 Spine 中制作，导出序列帧后接入 Unity。",
        "A small breath and a blink keep the idle pose alive. In the walk cycle, the ends of the hair and the skirt swing with each step. Both loops were animated in Spine and exported as sprite sequences for Unity."
      ],
      "images": [
        [
          "assets/study/show-classic/star-idle.webp",
          "待机循环，呼吸与眨眼",
          "Idle loop with breathing and blinking",
          "assets/study/show-classic/star-idle-play.webp"
        ],
        [
          "assets/study/show-classic/star-walk.webp",
          "行走循环，发梢与裙摆的摆动",
          "Walk cycle with hair and skirt motion",
          "assets/study/show-classic/star-walk-play.webp"
        ]
      ]
    },
    {
      "title": [
        "三段攻击与命中判定",
        "Timing a three-hit combo"
      ],
      "text": [
        "挥击刚起手时，武器还碰不到敌人。三段攻击各有独立的判定区，Unity 动画片段在武器挥到位的关键帧打开对应区域，收招时关闭。每一击的攻击范围和生效时间都能单独调整。",
        "Each swing has its own hitbox. Keyframes in the Unity animation clip enable it as the weapon reaches the target and disable it on recovery. This keeps the windup harmless and gives each hit its own reach and timing."
      ],
      "images": [
        [
          "assets/study/show-classic/star-moves.webp",
          "主角的移动、三段攻击和受击动作",
          "Player movement, three attacks and hit reactions",
          "assets/study/show-classic/star-moves-play.webp"
        ],
        [
          "assets/study/show-classic/star-enemy.webp",
          "鹿的待机、行走、攻击和倒地动作。追击时速度加快，丢失目标一段时间后恢复巡逻。",
          "Idle, walk, attack and fall animations for the deer. It speeds up in pursuit and returns to patrol after losing the player for a while.",
          "assets/study/show-classic/star-enemy-play.webp"
        ]
      ]
    },
    {
      "title": [
        "重力反转与动画切换",
        "Jump animations under reversed gravity"
      ],
      "text": [
        "站在天花板上起跳，角色会朝屏幕下方移动。只看竖直速度，动画就会误切到下落。重力反转时，脚本同时反转传给 Animator 的竖直速度符号。角色朝哪个方向跳，都能沿用同一组起跳和下落条件。",
        "A character jumping off the ceiling initially moves down the screen. Reading world velocity directly would trigger a fall. When gravity flips, the script also flips the sign of the vertical speed passed to the Animator. Both orientations can then share the same jump and fall transitions."
      ],
      "images": [
        [
          "assets/study/classic/star-animator.webp",
          "Unity Animator · 移动、攻击和受击分层控制。水平速度决定步态，离地后的竖直速度决定起跳和下落。",
          "Unity Animator · Locomotion, attacks and hit reactions use separate layers. Horizontal speed controls gait. Vertical speed distinguishes ascent from descent."
        ],
        [
          "assets/study/classic/star-deer.webp",
          "实机中主角与鹿的相对位置",
          "The player and the deer in the game view."
        ],
        [
          "assets/study/classic/star-enemy.webp",
          "鹿的碰撞范围与动画状态",
          "Deer collider and animation states"
        ],
        [
          "assets/full-star-009.webp",
          "荒野关卡布局、动画状态机与实机画面",
          "Wilderness layout, Animator graphs and gameplay"
        ]
      ]
    },
    {
      "title": [
        "咖啡店与荒野",
        "The café and the wilderness"
      ],
      "text": [
        "咖啡店的饮品预览由杯子、基底、辅料和顶料四层图片叠成。换掉一种配料，只更新对应的图层，省去了给每种配方单独画图的工作。到了荒野，画面重点转到平台边缘。细亮线把落脚点和深蓝色远景分开。",
        "The café preview builds each drink from four sprites for the cup, base, mix-in and topping. Changing one ingredient swaps just that layer, so the art covers many recipes without a separate drawing for each. Out in the wilderness, a bright edge separates the landing surfaces from the dark blue background."
      ],
      "images": [
        [
          "assets/study/classic/star-platform.webp",
          "荒野平台与远景配色",
          "Wilderness platforms and background palette"
        ],
        [
          "assets/study/classic/star-map.webp",
          "Unity 中的平台位置与相机范围",
          "Platform placement and camera bounds in Unity"
        ],
        [
          "assets/full-star-007.webp",
          "咖啡店一楼与二楼的空间布局",
          "The ground and upper floors of the café"
        ],
        [
          "assets/full-star-008.webp",
          "配料、订单和装备界面",
          "Ingredient, order and equipment menus"
        ],
        [
          "assets/full-star-010.webp",
          "饮品组件与标题画面",
          "Drink components and title screen"
        ],
        [
          "assets/full-star-006.webp",
          "角色制作流程与场景衔接图",
          "Character production and scene flow"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://youtu.be/f3RWB94Ik7Q",
      "在 YouTube 观看演示",
      "Watch on YouTube"
    ]
  ]
},
{
  "id": 16,
  "slug": "pizza-saucer",
  "title": [
    "Pizza Saucer",
    "Pizza Saucer"
  ],
  "year": "2025.09–12",
  "role": [
    "角色设计 / 2D 美术 / 游戏设计",
    "Character design / 2D art / Game design"
  ],
  "tools": "Photoshop / Unity 2D",
  "intro": [
    "外星顾客点披萨时也会聊起自己的故事。玩家驾驶披萨飞船穿梭于不同星球，按每位顾客的喜好搭配馅料，慢慢拼出回家的线索。",
    "Customers share their stories while ordering pizza. The player flies a pizzeria between planets, learns each regular’s favorite toppings and picks up clues to the journey home."
  ],
  "credit": [
    "游戏由团队共同开发和整合。",
    "The team shared development and integration."
  ],
  "cover": "assets/study/classic/pizza-menu.webp",
  "sections": [
    {
      "title": [
        "15 名外星顾客",
        "15 alien customers"
      ],
      "text": [
        "火焰、花朵、树木、水生动物和故障图形各衍生出三名顾客。每位顾客有两种表情，随对话情绪切换。",
        "The 15 customers fall into five groups of three, inspired by flames, flowers, trees, aquatic creatures and digital glitches. Each customer has two expressions to match shifts in the conversation."
      ],
      "images": [
        [
          "assets/study/classic/pizza-roster.webp",
          "每行三名顾客，每位顾客的两种表情并排展示",
          "Three customers per row, each shown with two expressions"
        ],
        [
          "assets/full-pizza-002.webp",
          "顾客设定与菜单控件",
          "Character sheet and menu controls"
        ]
      ]
    },
    {
      "title": [
        "三种水生角色的轮廓",
        "Three silhouettes in blue"
      ],
      "text": [
        "水生组的三名顾客都是蓝色，缩小后很难靠颜色分辨。独角向上伸，触手向下垂，尾鳍从侧面突出。只看外轮廓，也能认出是哪位顾客。",
        "All three aquatic customers are blue, so color alone does little to distinguish them at game scale. A horn extends upward, tentacles hang down and a tail fin juts sideways. Each breaks the silhouette in a different place."
      ],
      "images": [
        [
          "assets/study/classic/pizza-water-01.webp",
          "独角和侧鳍",
          "Horn and side fins"
        ],
        [
          "assets/study/classic/pizza-water-02.webp",
          "下垂的触手",
          "Hanging tentacles"
        ],
        [
          "assets/study/classic/pizza-water-03.webp",
          "圆形身体与尾鳍",
          "Round body and tail fin"
        ],
        [
          "assets/study/classic/pizza-fire-01.webp",
          "火焰形头顶",
          "Flame-shaped crest"
        ],
        [
          "assets/study/classic/pizza-plant-03.webp",
          "树桩与新芽",
          "Tree stump and sprout"
        ],
        [
          "assets/study/classic/pizza-bug-03.webp",
          "错位的像素块",
          "Offset pixels"
        ]
      ]
    },
    {
      "title": [
        "菜单与配方书",
        "Menus and recipe book"
      ],
      "text": [
        "暂停按钮用两条竖线，暂停页则在 PAUSE 下画了一角披萨。配方书保留了书脊、纸页和书签，翻到不同订单时，同一套配料图可以按配方重新组合。",
        "Two bars mark the pause button. A slice of pizza sits below the word PAUSE on the pause screen. The recipe book has a visible spine, pages and a bookmark. Its recipes reuse the same topping illustrations in different combinations."
      ],
      "images": [
        [
          "assets/study/classic/pizza-ui.webp",
          "播放、暂停、关闭按钮和开合两种状态的垃圾桶。",
          "Play, pause and close buttons, plus the open and closed trash bin."
        ],
        [
          "assets/study/classic/pizza-recipe.webp",
          "配方书内页与书签",
          "Recipe book spread and bookmarks"
        ],
        [
          "assets/full-pizza-001.webp",
          "主菜单与团队撰写的玩法说明",
          "Main menu and the team’s written gameplay guide"
        ],
        [
          "assets/full-pizza-003.webp",
          "故事分镜与披萨配料纹理",
          "Storyboards and pizza topping textures"
        ]
      ]
    },
    {
      "title": [
        "开场与结尾分镜",
        "Opening and closing storyboards"
      ],
      "text": [
        "开场用八格漫画交代火箭升空、撞击和迫降。结尾，主角终于回到地球，听到敲门声，开门一看，门外站着那群外星熟客。",
        "Eight panels tell the story of the launch, collision and crash landing. In the closing comic, the protagonist finally makes it back to Earth. A knock at the door brings a visit from the regulars."
      ],
      "images": [
        [
          "assets/study/classic/pizza-opening.webp",
          "开场漫画，火箭迫降与初次相遇",
          "Opening comic with the crash landing and first encounter"
        ],
        [
          "assets/study/classic/pizza-ending.webp",
          "结尾漫画，外星熟客登门拜访",
          "Closing comic with the alien customers at the door"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://giahur.itch.io/pizza-saucer",
      "在 itch.io 查看项目",
      "View on itch.io"
    ]
  ]
},
{
  "id": 17,
  "slug": "awake-in-a-dream",
  "title": [
    "Awake in a Dream",
    "Awake in a Dream"
  ],
  "year": "2024.12",
  "role": [
    "关卡设计 / 交互程序",
    "Level design / Interaction programming"
  ],
  "tools": "Unity 3D / C# / Photoshop",
  "intro": [
    "熟悉的卧室变了样。玩家先搬动积木解开房间里的机关，再走进由书架、钟表和键盘组成的梦境。",
    "A familiar bedroom has changed overnight. Moving blocks unlocks a route through a dream built from bookshelves, clock faces and keys."
  ],
  "credit": [
    "独立制作的解谜原型。部分室内模型来自 Unity Asset Store 的 Big Pack Cozy Cartoon Profession Rooms Interiors。",
    "A solo puzzle prototype. Some interior models come from Big Pack Cozy Cartoon Profession Rooms Interiors on the Unity Asset Store."
  ],
  "cover": "assets/official-awake-banner.webp",
  "sections": [
    {
      "title": [
        "卧室解谜与物件拾取",
        "Room puzzles and object handling"
      ],
      "text": [
        "积木柜的机关要靠方块压住。视线前方的射线选中方块，拾起后，方块跟随手持点，由单独的相机渲染。松手时恢复刚体模拟，方块落下，压住按钮。",
        "A block must stay on the switch to hold it down. A raycast selects the block under the reticle. Once held, it follows a grip point and a separate camera draws it. Releasing it restores rigid-body physics so it can land on the switch."
      ],
      "images": [
        [
          "assets/awake-current-01.webp",
          "六关布局、情绪曲线与剧情流程。",
          "Six-level layout, emotional arc and story flow."
        ],
        [
          "assets/awake-current-02.webp",
          "卧室前后对照与积木机关，部分室内模型来自外部素材库",
          "Bedroom changes and the block puzzle, with third-party interior models"
        ]
      ]
    },
    {
      "title": [
        "旋转平台与键盘谜题",
        "Rotating platforms and the keyboard puzzle"
      ],
      "text": [
        "书架迷宫后面的钟面各自绕中心旋转。踏上钟面时，角色临时成为旋转平台的子物体，跟着平台转动。起跳离开触发区后，角色就能脱离平台，跳到转速或方向不同的下一个钟面。最后一关要按线索依次踩中正确的按键。",
        "Beyond the bookshelf maze, each clock face turns around its own pivot. Stepping onto a platform temporarily parents the player to its rotating transform. Jumping clear releases that link so the player can land on a clock turning at a different speed or in the opposite direction. The final puzzle uses a sequence of keys as platforms."
      ],
      "images": [
        [
          "assets/awake-current-03.webp",
          "书架迷宫的路线与旋转钟面",
          "Routes through the bookcase maze and rotating clock platforms"
        ],
        [
          "assets/awake-current-04.webp",
          "家具平台、键盘谜题与两种结局",
          "Furniture platforms, keyboard puzzle and two endings"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://youtu.be/ENX1x-Zb6Yk",
      "在 YouTube 观看演示",
      "Watch on YouTube"
    ]
  ]
},
{
  "id": 20,
  "slug": "orbiting",
  "title": [
    "ORBITING",
    "ORBITING"
  ],
  "year": "2025.11",
  "role": [
    "场景搭建 / 关卡布局 / 3D 美术",
    "Environment art / Level layout / 3D modeling"
  ],
  "tools": "Unity / Roll Your Fate Game Jam",
  "intro": [
    "在月面建筑和轨道设施之间切换时，玩家需要很快认出入口。这个 Game Jam 场景用地面标线串起通道，再用门框和设备标出转角。",
    "Players need to find an entrance quickly when the view shifts between the lunar outpost and the orbital facility. Floor markings guide them through the interior in this team entry for the Roll Your Fate Game Jam."
  ],
  "credit": [
    "Roll Your Fate Game Jam 团队作品。场景使用现有的科幻资产。角色、交互和实机画面由团队完成。",
    "The environments use existing sci-fi assets. The team created the characters, interactions and gameplay footage."
  ],
  "cover": "assets/orbiting-user-cover.webp",
  "sections": [
    {
      "title": [
        "室内通道与转角",
        "Corridors and junctions"
      ],
      "text": [
        "从俯视角度看，深色墙体之间的浅色地面标线最醒目。门框和设备靠转角摆放，靠近路口时，下一处入口刚好进入视野。",
        "Pale strips follow the seams in the floor, tracing a path between dark walls in the overhead view. Door frames and equipment near each turn help players spot the next entrance."
      ],
      "images": [
        [
          "assets/orbiting-gameplay-1.webp",
          "团队实机画面，通道两侧的设备布局",
          "Team gameplay capture showing equipment along the corridor"
        ],
        [
          "assets/orbiting-gameplay-3.webp",
          "团队实机画面，门框与地面引导线",
          "Door frames and floor markings in the team build"
        ]
      ]
    },
    {
      "title": [
        "月面建筑布局",
        "Lunar outpost layout"
      ],
      "text": [
        "建筑集中在岩壁之间较平坦的地带。俯视时可以核对建筑间距和连接通道，压低镜头后，才看得清设施与岩壁之间的高差。",
        "The outpost sits on flat ground between rock formations. An overhead view makes it easier to check building spacing and connecting paths. A lower angle shows how far the rock walls rise above the structures."
      ],
      "images": [
        [
          "assets/study/classic/orbit-level.webp",
          "月面地形与建筑分布",
          "Terrain and building placement seen from above"
        ],
        [
          "assets/orbiting-gameplay-2.webp",
          "团队标题画面中的月面设施",
          "Lunar outpost on the team’s title screen"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://sku11zz.itch.io/orbiting",
      "在 itch.io 查看项目",
      "View on itch.io"
    ]
  ]
},
{
  "id": 23,
  "slug": "link-echoes",
  "title": [
    "林克传说：泡泡的再现",
    "The Legend of Link: Echoes of Bubble"
  ],
  "year": "2025.01",
  "role": [
    "卡牌美术 / 游戏界面",
    "Card illustration / UI design"
  ],
  "tools": "2D / Global Game Jam 2025",
  "intro": [
    "这款非官方同人游戏围绕 Global Game Jam 2025 的主题「泡泡」展开。玩家先在地图上选关，再组合攻击牌、防御牌和角色牌与敌人战斗。",
    "This unofficial fan game was built around the Global Game Jam 2025 theme of bubbles. Players choose a stage on the map, then combine attack, defense and character cards in battle."
  ],
  "credit": [
    "实机画面来自团队版本，原作角色归各自的权利方所有。",
    "Gameplay captures come from the team build. The original characters belong to their respective rights holders."
  ],
  "cover": "assets/link-gameplay-3.webp",
  "sections": [
    {
      "title": [
        "卡牌与战斗界面",
        "Cards and battle UI"
      ],
      "text": [
        "手牌贴着屏幕下沿排列，给上方的战斗留出空间。浅色牌面衬着蓝色背景，剑、盾和爱心图标方便玩家快速辨认卡牌。",
        "Cards sit along the bottom edge, leaving room for combat above. Sword, shield and heart icons stand out on pale cards against a blue field."
      ],
      "images": [
        [
          "assets/study/classic/link-cards.webp",
          "同人卡牌、角色表情和界面按钮。",
          "Fan-made cards, character expressions and interface buttons."
        ],
        [
          "assets/link-gameplay-2.webp",
          "团队实机画面，角色与手牌的布局",
          "Combatants and hand layout in the team build"
        ]
      ]
    },
    {
      "title": [
        "标题与关卡地图",
        "Title screen and stage map"
      ],
      "text": [
        "标题画面用泡泡框住角色。到了选关地图，泡泡里换成了数字，正好标出每一关的入口。",
        "Bubbles frame the characters on the title screen. On the map, the same circular frames hold numbers and mark the entrance to each stage."
      ],
      "images": [
        [
          "assets/link-gameplay-3.webp",
          "非官方同人作品的团队标题画面",
          "Team title screen for the unofficial fan game"
        ],
        [
          "assets/link-gameplay-1.webp",
          "团队实机画面，泡泡中的关卡编号",
          "Numbered bubbles on the stage map in the team build"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://globalgamejam.org/games/2025/legend-link-echoes-bubble-1",
      "Global Game Jam 项目页",
      "View on Global Game Jam"
    ],
    [
      "https://www.gmhub.com/game/6947",
      "GMHub 项目页",
      "View on GMHub"
    ]
  ]
},
{
  "id": 25,
  "slug": "alta-centauri",
  "title": [
    "Alta Centauri",
    "Alta Centauri"
  ],
  "year": "2024.10",
  "role": [
    "桌游设计 / 棋盘与卡牌美术",
    "Game design / Board and card art"
  ],
  "tools": "Photoshop / Tabletop Simulator",
  "intro": [
    "这款回合制桌游支持两到四人对战。玩家在六边形棋盘上争夺领地、收集资源，利用角色的特殊能力赚取胜利点数。",
    "Two to four players compete for territory on a hex board. They gather resources and use character abilities to score victory points."
  ],
  "credit": [
    "独立设计的桌游，原型在 Tabletop Simulator 中搭建并试玩。",
    "Designed independently, with prototyping and playtesting in Tabletop Simulator."
  ],
  "cover": "assets/official-alta-banner.webp",
  "sections": [
    {
      "title": [
        "棋盘与领地标记",
        "Board and territory markers"
      ],
      "text": [
        "棋盘中央的六边格是玩家争夺的领地，卡槽和计分轨道排在外围。角色牌和领地标记共用同一套颜色与图案，隔着棋桌也能看清每块地属于谁。",
        "The contested hexes occupy the center of the board, with card slots and score tracks around the edges. Each player’s territory markers match the colors and symbols on their character card, so ownership is clear from across the table."
      ],
      "images": [
        [
          "assets/full-alta-003.webp",
          "六边格地图、卡槽与计分轨道",
          "Hex map, card slots and score tracks"
        ],
        [
          "assets/full-alta-002.webp",
          "角色能力牌与配套领地标记",
          "Character ability cards with matching territory markers"
        ]
      ]
    },
    {
      "title": [
        "每回合的两次行动",
        "Two actions per turn"
      ],
      "text": [
        "每回合可以从收集资源、占领地块和恢复资源地块中选两项行动。回合结束时结算胜利点数。事件牌和宝物牌用不同的牌背，洗牌和抽牌时也不会混淆。",
        "Each turn, players choose two actions from three options. They can collect resources, claim a hex or restore a resource hex. Victory points are tallied at the end of the round. Different card backs keep the event and treasure decks easy to tell apart."
      ],
      "images": [
        [
          "assets/full-alta-001.webp",
          "回合流程图与 Tabletop Simulator 原型",
          "Turn sequence and Tabletop Simulator prototype"
        ],
        [
          "assets/full-alta-004.webp",
          "事件牌与宝物牌的正反面",
          "Front and back designs for event and treasure cards"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://youtu.be/yP0R74RjKSQ",
      "在 YouTube 观看演示",
      "Watch on YouTube"
    ]
  ]
},
{
  "id": 18,
  "slug": "endmon",
  "title": [
    "EndMon",
    "EndMon"
  ],
  "year": "2026.03",
  "role": [
    "Q 版角色立绘 / 技能插画",
    "Chibi character art / Skill illustrations"
  ],
  "tools": "2D / Character Illustration",
  "intro": [
    "EndMon 是课程团队以《明日方舟：终末地》为灵感制作的非官方同人游戏。玩家收集角色和装备，组队上阵，在战斗中发动技能。",
    "EndMon is an unofficial student fan game inspired by Arknights: Endfield. Players collect characters and gear, assemble a party and trigger skills in battle."
  ],
  "credit": [
    "角色详情、抽卡和战斗画面来自团队原型。原作角色归各自的权利方所有。",
    "The character, recruitment and combat screens come from the team prototype. The original characters belong to their respective rights holders."
  ],
  "cover": "assets/official-endmon-banner.webp",
  "sections": [
    {
      "title": [
        "Q 版角色立绘",
        "Chibi character portraits"
      ],
      "text": [
        "六名角色共用一套头身比例。发型、武器和站姿拉开了轮廓差异，白帽、眼罩和发带则保留各自在原作里的辨识特征。",
        "All six characters share the same proportions. Hairstyles, weapons and poses distinguish their silhouettes. Accessories such as the white cap, eye patch and headband carry over from the original designs."
      ],
      "images": [
        [
          "assets/full-endmon-001.webp",
          "艾尔黛拉的侧坐姿势与发带",
          "Ardelia’s side-sitting pose and ribbons"
        ],
        [
          "assets/full-endmon-002.webp",
          "双角与深色长发",
          "Twin horns and long dark hair"
        ],
        [
          "assets/full-endmon-003.webp",
          "白帽与短靴",
          "White cap and ankle boots"
        ],
        [
          "assets/full-endmon-004.webp",
          "双枪与扬起的绿色发尾",
          "Twin pistols and swept-up green hair"
        ],
        [
          "assets/full-endmon-005.webp",
          "赛希的头饰与分层裙摆",
          "Xaihi’s headpiece and layered skirt"
        ],
        [
          "assets/full-endmon-006.webp",
          "黑色眼罩与张开的双臂",
          "Black eye patch and outstretched arms"
        ]
      ]
    },
    {
      "title": [
        "技能插画",
        "Skill cut-ins"
      ],
      "text": [
        "技能横幅很窄，只放得下眼睛和一部分头发。发色和眼神是辨认角色的关键，放射线、斜切色块和几何底纹则用来区分技能。",
        "The narrow skill banners leave room for little more than the eyes and a fringe of hair. Hair color and expression carry most of the character’s identity. Rays, diagonal blocks of color and geometric patterns distinguish the individual skills."
      ],
      "images": [
        [
          "assets/full-endmon-007.webp",
          "艾尔黛拉的彩色发带与绿色放射线",
          "Ardelia’s ribbons against green rays"
        ],
        [
          "assets/full-endmon-009.webp",
          "深色发丝与青绿色轮廓光",
          "Dark hair edged in teal light"
        ],
        [
          "assets/full-endmon-010.webp",
          "白帽、眨眼表情和蓝色斜纹",
          "White cap, wink and blue diagonals"
        ],
        [
          "assets/full-endmon-011.webp",
          "绿眼睛与高对比底纹",
          "Green eyes against a high-contrast pattern"
        ],
        [
          "assets/full-endmon-012.webp",
          "赛希的灰蓝色头发与几何底纹",
          "Xaihi’s blue-gray hair against a geometric pattern"
        ],
        [
          "assets/full-endmon-013.webp",
          "黑色眼罩与浅色背景",
          "Black eye patch against a pale background"
        ]
      ]
    },
    {
      "title": [
        "角色详情与战斗画面",
        "Character details and combat UI"
      ],
      "text": [
        "详情页只展示单个角色，服装上的细节都看得清。切到战斗画面，一支队伍同时出场，最先能认出的往往是武器和发型的轮廓。",
        "The detail screen gives one character enough space to show the costume up close. In battle, the whole party shares the screen. At that scale, weapons and hairstyles are quicker to recognize than small costume details."
      ],
      "images": [
        [
          "assets/official-endmon-gameplay-1.webp",
          "团队原型中的角色详情页",
          "Character details in the team prototype"
        ],
        [
          "assets/official-endmon-gameplay-2.webp",
          "角色与装备抽取结果",
          "Character and equipment draw results"
        ],
        [
          "assets/official-endmon-gameplay-3.webp",
          "战斗中的队伍站位",
          "Party formation in combat"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://koapower.itch.io/endmon",
      "在 itch.io 查看项目",
      "View on itch.io"
    ],
    [
      "https://www.youtube.com/watch?v=PJx_yQkRB7c",
      "在 YouTube 观看演示",
      "Watch on YouTube"
    ]
  ]
},
{
  "id": 19,
  "slug": "dig-too-deep",
  "title": [
    "Dig Too Deep",
    "Dig Too Deep"
  ],
  "year": "2026.04",
  "role": [
    "地形与资源 / 敌人与防御塔美术",
    "Terrain, enemy and tower art"
  ],
  "tools": "2D / Game Art",
  "intro": [
    "Dig Too Deep 是一款俯视角塔防游戏。玩家在洞穴里挖矿，用采来的资源建塔，守住不断扩大的基地。",
    "In Dig Too Deep, a top-down tower defense game, players mine resources in a cave and spend them on towers to defend a growing base."
  ],
  "credit": [
    "玩法系统和实机画面来自课程团队项目。",
    "The gameplay systems and screenshots come from the student team’s build."
  ],
  "cover": "assets/official-dig-banner.webp",
  "sections": [
    {
      "title": [
        "洞穴地块与矿藏",
        "Cave tiles and ore deposits"
      ],
      "text": [
        "岩石和泥土交界的地方用直边和转角两类地块拼接，拐弯时边缘也能接上。两种金矿都用明黄色，比灰色石块和棕色泥土亮，玩家扫一眼就能找到矿点。",
        "Straight and corner tiles keep the boundary between soil and rock continuous as it turns. Both gold deposits use a bright yellow that stands out against gray stone and brown earth, making ore easy to spot."
      ],
      "images": [
        [
          "assets/full-dig-018.webp",
          "岩土交界的左上角",
          "Upper-left corner of the soil and rock boundary"
        ],
        [
          "assets/full-dig-017.webp",
          "岩土交界的直边",
          "Straight edge between soil and rock"
        ],
        [
          "assets/full-dig-019.webp",
          "岩土交界的右上角",
          "Upper-right corner of the soil and rock boundary"
        ],
        [
          "assets/full-dig-034.webp",
          "基础岩石地块",
          "Base rock tile"
        ],
        [
          "assets/full-dig-031.webp",
          "零散的金矿石",
          "Scattered gold nuggets"
        ],
        [
          "assets/full-dig-032.webp",
          "大块金矿石",
          "Large gold deposits"
        ]
      ]
    },
    {
      "title": [
        "敌人与防御塔",
        "Enemies and towers"
      ],
      "text": [
        "法杖和短剑区分敌方兵种，王冠标出首领。防御塔的炮管指向攻击方向，塔身中央的图案和颜色代表各自的功能。缩小到俯视视角，玩家仍能辨认出是哪座塔在开火。",
        "Staffs and short swords distinguish enemy types. A crown marks the boss. From above, the barrel shows which way a tower is firing, while the emblem and color on its body identify its function."
      ],
      "images": [
        [
          "assets/full-dig-001.webp",
          "持杖敌人",
          "Enemy with a staff"
        ],
        [
          "assets/full-dig-002.webp",
          "持剑敌人",
          "Enemy with a short sword"
        ],
        [
          "assets/full-dig-003.webp",
          "戴王冠的首领",
          "Crowned boss"
        ],
        [
          "assets/full-dig-053.webp",
          "范围攻击塔",
          "Area damage tower"
        ],
        [
          "assets/full-dig-057.webp",
          "核心塔",
          "Core tower"
        ],
        [
          "assets/full-dig-063.webp",
          "资源塔",
          "Resource tower"
        ]
      ]
    },
    {
      "title": [
        "视野与建筑间距",
        "Visibility and tower spacing"
      ],
      "text": [
        "探索时，玩家只能看清角色身边的一小片地块。基地扩张后，防御塔经常紧挨着摆放。塔身外圈的粗描边让相邻建筑的边界仍然清楚。",
        "During exploration, only the tiles near the player are visible. As the base expands, towers often sit side by side. A heavy outline around each tower keeps its edges distinct from its neighbors."
      ],
      "images": [
        [
          "assets/official-dig-gameplay-1.webp",
          "团队实机画面，角色周围的可见范围",
          "Player visibility in the team build"
        ],
        [
          "assets/official-dig-gameplay-2.webp",
          "团队实机画面，防御塔与地块的尺寸对照",
          "Tower size relative to the grid in the team build"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://cereaz.itch.io/dig-too-deep",
      "在 itch.io 查看项目",
      "View on itch.io"
    ]
  ]
},
{
  "id": 22,
  "slug": "have-a-nice-sleep",
  "title": [
    "睡个好觉",
    "Have a Nice Sleep"
  ],
  "year": "2025.01",
  "role": [
    "角色美术 / 插画 / 游戏界面",
    "Character art / Illustration / UI design"
  ],
  "tools": "2D / Global Game Jam 2025",
  "intro": [
    "《睡个好觉》是 Global Game Jam 2025 的团队作品。玩家一路护送熟睡的角色和身边的泡泡，避开夜里的障碍。",
    "Have a Nice Sleep is a team project for Global Game Jam 2025. Players guide a sleeping character through the night, steering clear of obstacles to protect her bubble."
  ],
  "credit": [
    "项目美术包含两名主要角色、九件互动道具和五幅插画。实机画面来自团队版本。",
    "The artwork covers two main characters, nine interactive props and five illustrations. Screenshots come from the team build."
  ],
  "cover": "assets/sleep-gameplay-1.webp",
  "sections": [
    {
      "title": [
        "角色与夜景",
        "Characters and night lighting"
      ],
      "text": [
        "浅色睡衣在深蓝色的房间里很醒目。为了让玩家隔着泡泡也能看清障碍物，白色高光只画在边缘，中央保持透明。",
        "Pale pajamas stand out against the dark blue room. White highlights follow the bubble’s rim, leaving the center clear so players can see obstacles through it."
      ],
      "images": [
        [
          "assets/study/classic/sleep-cast.webp",
          "角色设定、互动道具与插画选稿",
          "Selected character designs, interactive props and illustrations"
        ],
        [
          "assets/study/classic/sleep-play.webp",
          "团队实机画面，夜景中的角色与泡泡",
          "The character and bubble at night in the team build"
        ]
      ]
    },
    {
      "title": [
        "竖屏游戏界面",
        "Portrait-mode interface"
      ],
      "text": [
        "睡帽和气泡围着标题，呼应夜里的场景。竖屏留给分数的空间有限，浅色的计分数字比字母更粗，缩小后也容易读。",
        "A nightcap and bubbles frame the title. Light lettering stands out against the night scene, and heavier strokes keep the score easy to read in the limited space of a portrait screen."
      ],
      "images": [
        [
          "assets/sleep-gameplay-1.webp",
          "团队标题画面中的睡帽与泡泡",
          "Nightcap and bubbles on the team’s title screen"
        ],
        [
          "assets/study/classic/sleep-icons.webp",
          "界面使用的字母、计分数字和符号",
          "Interface lettering, score numerals and symbols"
        ]
      ]
    }
  ],
  "links": [
    [
      "https://globalgamejam.org/games/2025/have-good-night-sleep-4",
      "Global Game Jam 项目页",
      "View on Global Game Jam"
    ],
    [
      "https://www.gmhub.com/game/6401",
      "GMHub 项目页",
      "View on GMHub"
    ]
  ]
}
);
