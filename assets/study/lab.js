// Project notes and figure credits. The paired task and single-level experiments use different samples.
window.workList.push(
{
  "id": 11,
  "slug": "game-lab",
  "title": [
    "游习室 · 多游戏 AI 学习实验",
    "Game Lab · Learning to Play Across Games"
  ],
  "year": "2026",
  "role": [
    "教学与回放功能设计 · 试玩评估",
    "Teaching and replay design, playtesting"
  ],
  "tools": "Python / PyTorch / Pygame",
  "intro": [
    "游习室可以在本机记录玩家的画面和按键，供 AI 模仿、练习。换一款游戏，模型能否更快学会走位，还能不能记得原来的操作？封面的六场回放使用同一组权重，每款游戏独立运行。",
    "Game Lab records gameplay and key presses locally so a model can learn from a player. Does practice in one game help it learn another, and what does it remember? The six replays show one set of weights running independently in six games."
  ],
  "credit": [
    "教学版、六游戏共享权重实验和第三代实机测试分别运行，成绩按各自的游戏和测试条件统计。",
    "The teaching build, the six-game shared-weights experiment and the third-generation combat tests ran separately. Each result belongs to its own game and test conditions."
  ],
  "cover": "assets/study/show-lab/six-games.webp",
  "sections": [
    {
      "title": [
        "玩家示范与接管",
        "Teaching the model by taking control"
      ],
      "text": [
        "在单独的教学版里，按 F9 接管方向键，绕开敌人，再按一次就能交还给 AI。对局结束后，可以选用刚才那段示范来纠正走位，也可以另外录制。",
        "In the separate teaching build, press F9 to take over the controls, steer around an enemy and press F9 again to hand control back. After the run, save that stretch of play as a correction or record a new demonstration."
      ],
      "images": [
        [
          "assets/study/show-lab/console.webp",
          "控制中心 · 录制示范、启动训练和回看对局。",
          "Control panel for recording demonstrations, training and replaying runs."
        ],
        [
          "assets/study/show-lab/teach.webp",
          "接管片段与单独录制的示范都保存在本机。",
          "Takeovers and standalone demonstrations are saved locally."
        ]
      ]
    },
    {
      "title": [
        "混合训练与旧技能复测",
        "Training on new examples and retesting old skills"
      ],
      "text": [
        "新示范会和旧策略在六款游戏里的操作记录混合训练。训练完成后，候选模型逐款重玩，和上一版及正式版比成绩。只有各项都保留至少九成得分，示范游戏和总体成绩也有提高，才另存为个人模型。",
        "Training mixes the new demonstration with replays of the previous policy across six games. A candidate replays each game against two baselines, the previous model and the release model. It is saved separately only if it retains at least 90% of both scores in every game and improves the demonstrated games and the overall score."
      ],
      "images": [
        [
          "assets/study/show-lab/coach.webp",
          "用示范训练候选模型，原有权重单独保留。",
          "Corrections train a new candidate without overwriting the original weights."
        ],
        [
          "assets/study/show-lab/review.webp",
          "CoinRun · 两段独立回放，分别记录模型在不同地图上的跳跃时机。",
          "CoinRun · Separate replays show the timing of jumps on two different maps.",
          "assets/study/show-lab/review.gif"
        ]
      ]
    },
    {
      "title": [
        "目标消失后的走位",
        "Tracking a hidden target"
      ],
      "text": [
        "《雾中信标》的目标只亮一瞬。六游戏实验用卷积网络提取每帧的画面特征，再把上一次按键和帧的先后顺序交给 Transformer。目标消失后，模型还能参考它最后一次出现的位置，结合刚才的移动判断下一步。",
        "The beacon appears only briefly. In the six-game experiment, a convolutional network extracts visual features from each frame. A Transformer combines them with the previous input and the order of the frames. Once the beacon vanishes, its last visible position and the recent movement still inform the next turn."
      ],
      "images": [
        [
          "assets/study/show-lab/beacon.webp",
          "同一开局和初始权重，训练总量相同。平均分配练习时过了 1 波，增加《雾中信标》的练习后，这一局通过全部 6 波。",
          "Both runs start with the same weights and opening, with equal training budgets. Even allocation cleared one wave. Giving the beacon task extra practice cleared all six in this run.",
          "assets/study/show-lab/beacon.gif"
        ]
      ]
    },
    {
      "title": [
        "跨游戏迁移",
        "Transferring a skill"
      ],
      "text": [
        "先练「定向护盾」，再学「惯性收集」，最后回去重玩护盾。两款游戏也按相反顺序测了一遍。模型尝试九种方向输入，根据画面位移判断按键的作用。键位相同时，练过护盾有时能更快学会收集。但算上先练护盾的时间，优势并不稳定。",
        "The model starts with Directional Shield, learns Inertial Collection and returns to the first task. The test also runs in reverse. It tries nine directional inputs and uses screen movement to infer what each one does. With matching controls, shield practice sometimes speeds up collection training. Counting the initial practice cost removes any consistent advantage."
      ],
      "images": [
        [
          "assets/study/lab/game-transfer.svg",
          "惯性收集 · 七个练习阶段的平均成功率。练完第二项再重玩第一项，检查原有动作和成绩是否保留。",
          "Inertial Collection · Mean success over seven practice checkpoints. A return to the first task tests whether earlier actions and scores persist."
        ]
      ]
    },
    {
      "title": [
        "真人示范与按键记录",
        "Player demonstrations and inputs"
      ],
      "text": [
        "SNKRX 里的队伍越长，掉头需要的空间越大，转弯也要更早。《土豆兄弟》里的武器会自动开火，走位的关键是找到预警区之间的空隙。同步记录画面和按键，才能看清玩家在哪一刻决定转向。",
        "A long squad in SNKRX needs room to turn, so players start steering early. In Brotato, weapons fire automatically and the player threads between danger zones. Recording the inputs alongside each frame shows exactly when the player changes course."
      ],
      "images": [
        [
          "assets/study/show-lab/snkrx-human.webp",
          "SNKRX 第 7 关 · 玩家绕开敌群后过关。",
          "SNKRX level 7 · A player circles the enemies and clears the arena.",
          "assets/study/show-lab/snkrx-human.gif"
        ],
        [
          "assets/study/show-lab/brotato-human.webp",
          "《土豆兄弟》第 20 波 · 早期真人示范，玩家用 WASD 绕开红色预警区。",
          "Brotato, wave 20 · An early human demonstration of steering around red warning zones with WASD.",
          "assets/study/show-lab/brotato-human.gif"
        ]
      ]
    },
    {
      "title": [
        "同一套权重下的实机走位",
        "Testing one model in two games"
      ],
      "text": [
        "第三代模型共用一组基础权重，结合画面、局部运动和最近 24 步操作选择方向。SNKRX 使用独立源码环境，《土豆兄弟》在 Steam 上运行。后者从新开局起最好连过 5 波，战斗移动由模型控制，购物和升级按规则执行。",
        "The third-generation model uses screen features, local motion and the last 24 steps to choose a direction. The same base weights ran in an isolated source build of SNKRX and the Steam version of Brotato. The best fresh run in Brotato cleared five waves. The model steered during combat while rules handled purchases and upgrades."
      ],
      "images": [
        [
          "assets/study/show-lab/snkrx-20b.webp",
          "SNKRX 第 9 关 · 连续画面来自模型视野，队伍在敌群之间转向。",
          "SNKRX, level 9 · The model’s view as the formation turns between enemies.",
          "assets/study/show-lab/snkrx-20b.gif"
        ]
      ]
    },
    {
      "title": [
        "SNKRX 转向路线对照",
        "Comparing turns in SNKRX"
      ],
      "text": [
        "同一个开局可以回到关键路口，尝试不同的转向组合。36 场单关测试留下 11 个失败样本，提前几秒搜索路线能救回其中 3 场。关闭搜索后，原模型从相同位置接手，结果为 0/11。这个对照区分了搜索找到的路线和模型自己学会的操作。",
        "The replay system can rewind to a turning point and try alternative sequences. Of 36 single-level trials, 11 ended in defeat. Searching a few seconds earlier recovered three of those runs. With search disabled, the unchanged policy recovered none from the same starting states. This isolates the effect of search from the policy’s learned behavior."
      ],
      "images": [
        [
          "assets/study/lab/game-trajectory.svg",
          "第 9 关 · 在关键转弯处搜索八步，再交还原模型，这一局顺利过关。路线按操作日志绘制。",
          "Level 9 · An eight-step search at the critical turn found a route the original policy could finish. Paths are drawn from the input logs."
        ],
        [
          "assets/study/lab/game-matched.svg",
          "独立对照 · 同一组 80 个起点，模型和随机操作各过关 64 次。两者转向频率相同，均未启用搜索。",
          "Separate comparison · The model and random steering each cleared 64 of 80 trials from the same starting states. Both steered at the same frequency with search off."
        ]
      ]
    }
  ],
  "coverMotion": "assets/study/show-lab/six-games.gif",
  "coverAlt": [
    "共享权重的六款离线游戏，独立评估首局同步回放",
    "First evaluation runs in six offline games sharing one set of weights"
  ]
},
{
  "id": 9,
  "slug": "neko",
  "title": [
    "Neko · 猫猫模型",
    "Neko"
  ],
  "year": "2026",
  "role": [
    "AI 辅助角色制作与动作测试",
    "AI-assisted character art and motion testing"
  ],
  "tools": "Tripo / Blender / VRM / PMX / MMD",
  "intro": [
    "Neko 的头发、衣服和配饰分开生成，再装到同一副骨架上。跳舞时，最难处理的是宽袖。双臂一交叉，手指就容易藏进袖口。",
    "Neko’s hair, clothes and accessories were generated separately and fitted to a shared rig. The wide sleeves were the hardest part to animate. When the arms crossed, the sleeves could hide the fingers."
  ],
  "credit": [
    "设定及部件参考含 AI 生成图。《CH4NGE》舞蹈动作由 mobiusP 制作。",
    "The reference sheets include AI-generated art. CH4NGE motion by mobiusP."
  ],
  "cover": "assets/study/show/neko.webp",
  "sections": [
    {
      "title": [
        "舞蹈测试",
        "Testing the rig in motion"
      ],
      "text": [
        "转身时，裙摆和尾巴要跟上身体。手臂从脸前掠过，镜头正好能看清指尖和袖口的位置，也能检查发饰与铃铛会不会滑动。",
        "Turns reveal how the skirt and tail follow the body. As the arms pass the face, the camera catches the position of the fingertips and cuffs, as well as any sliding in the hair ornaments and bells."
      ],
      "images": [
        [
          "assets/study/lab/neko-dance.webp",
          "Blender 舞台预览，采用 mobiusP 制作的《CH4NGE》动作。",
          "Blender stage renders using mobiusP’s CH4NGE motion."
        ]
      ]
    },
    {
      "title": [
        "用 Tripo 分件生成模型",
        "Generating parts in Tripo"
      ],
      "text": [
        "前后发、上衣、袖子、裙子、鞋和配饰等十组部件各有一套三视图。修改后发厚度或铃铛大小时，只用重新生成对应的部件。",
        "Ten sets of front, side and back views cover the bangs, back hair, top, sleeves, skirt, shoes, tail, bow, flowers and tail ornament. Changing the volume of the hair or the size of a bell only requires regenerating that part."
      ],
      "images": [
        [
          "assets/study/lab/neko-hair.webp",
          "后发正面，AI 辅助生成的参考图。",
          "AI-assisted front reference for the back section of hair."
        ],
        [
          "assets/study/lab/neko-flower.webp",
          "头部花饰的 Tripo 输入图。",
          "Tripo reference for the floral hair ornament."
        ],
        [
          "assets/study/lab/neko-bell.webp",
          "尾饰参考图，花朵下方悬着铃铛。",
          "Tail ornament reference with the bell suspended below the flower."
        ]
      ]
    },
    {
      "title": [
        "在 Blender 里拼合部件",
        "Fitting the parts in Blender"
      ],
      "text": [
        "先对照三视图统一比例，再看接缝。肩膀与袖子之间只露出一小截手臂，正面看着贴合，转到侧面才容易发现缝隙。",
        "The turnaround sets the scale for each piece. Only a short section of arm shows between shoulder and sleeve, so gaps that disappear from the front can still show up in profile."
      ],
      "images": [
        [
          "assets/study/lab/neko-concept.webp",
          "角色三视图，含 AI 生成内容。",
          "Character turnaround with AI-generated imagery."
        ],
        [
          "assets/study/lab/neko-views.webp",
          "Tripo 分件模型整合后的三视图。",
          "Three views of the assembled character using parts generated with Tripo."
        ],
        [
          "assets/study/lab/neko-shoulders.webp",
          "袖子上缘与肩部的接缝。",
          "The seam where the sleeve meets the shoulder."
        ],
        [
          "assets/study/lab/neko-details.webp",
          "发饰、铃铛、裙摆和袖口细节。",
          "Hair ornaments, bells, skirt hem and cuffs."
        ]
      ]
    },
    {
      "title": [
        "骨骼与表情适配",
        "Adapting the rig for MMD"
      ],
      "text": [
        "VRM 转成 PMX 后，双腿用脚踝和脚尖 IK 控制落脚，手臂增加扭转骨，分摊转腕时的旋转。五种元音口型和左右眨眼可以单独控制。测试动作把抬手、抬脚、眨眼和张嘴放在一起，便于核对骨架和表情能否同时工作。",
        "The PMX rig uses foot and toe IK for planting the feet and twist bones to distribute forearm rotation. Five vowel shapes and separate blinks for each eye remain independently adjustable. A short pose test combines a raised arm and foot with a wink and an open mouth to check the rig and expressions together."
      ],
      "images": [
        [
          "assets/study/lab/neko-rig.webp",
          "抬腿和转身时的重心变化。",
          "Weight shifts during leg lifts and turns."
        ],
        [
          "assets/study/lab/neko-mouth.webp",
          "闭口和两种张口幅度。",
          "Closed mouth and two open-mouth shapes."
        ]
      ]
    },
    {
      "title": [
        "宽袖与手势",
        "Keeping the hand gesture"
      ],
      "text": [
        "双臂交叉时，强行让袖口避开每根手指会扭曲手臂。先隐藏袖子核对手腕和指尖，再恢复布料，以原动作的手势为准。袖边保留少量穿插。舞蹈专用修正留在 Blender 里，通用 PMX 可以继续套用其他动作。",
        "Forcing the cuffs clear of every finger twisted the arms in the crossed pose. Hiding the sleeves revealed the original wrist angles and fingertip positions. The final pass preserves the gesture with slight clipping at the cuff. Dance-specific adjustments stay in Blender so the PMX rig remains reusable."
      ],
      "images": [
        [
          "assets/study/lab/neko-213-sleeve.webp",
          "第 213 帧 · 宽袖遮住了部分交叉手势。",
          "Frame 213 · The cuffs obscure part of the crossed-arm gesture."
        ],
        [
          "assets/study/lab/neko-213-arm.webp",
          "同一帧隐藏袖子，核对手腕角度和指尖位置。",
          "Sleeves hidden in the same frame to check wrist angles and fingertip positions."
        ],
        [
          "assets/study/lab/neko-213-side.webp",
          "侧面能看清两只手腕的间距。",
          "Side view of the gap between the wrists."
        ],
        [
          "assets/study/lab/neko-213-cuff.webp",
          "袖口局部 · 保留手腕角度后，交叉手势的轮廓更清楚。",
          "Cuff detail · The original wrist angle keeps the crossed gesture readable."
        ]
      ]
    }
  ],
  "coverMotion": "assets/study/show/neko-play.webp",
  "coverAlt": [
    "Neko 舞台动作 · mobiusP 制作的《CH4NGE》舞蹈",
    "Neko on stage with CH4NGE motion by mobiusP"
  ]
},
{
  "id": 1,
  "slug": "arbor-dynamics",
  "title": [
    "Arbor Dynamics",
    "Arbor Dynamics"
  ],
  "year": "2026",
  "role": [
    "Blender 工具交互设计与效果测试",
    "Blender tool design and simulation review"
  ],
  "tools": "Blender 5.2  /  Arbor Dynamics 0.12.1",
  "intro": [
    "在 Blender 里选中一根侧枝，指定它在哪一帧折断。枝条脱离树冠后，插件接着计算它的翻转和落点。石路上的叶子也会被鞋尖掀起，或被滚动的木桶推到路边。",
    "Pick a branch in Blender and set the frame when it breaks. The simulation takes over as the branch tumbles to the ground. Below the canopy, a passing boot lifts loose leaves and a rolling barrel pushes them aside."
  ],
  "cover": "assets/study/arbor/cover.webp",
  "coverMotion": "assets/study/arbor/foot-play.webp",
  "sections": [
    {
      "title": [
        "定时断枝",
        "Timing a branch break"
      ],
      "text": [
        "镜头需要跟拍一根侧枝从断裂到落地的全过程。动画师选中枝点 #1917，指定在第 302 帧折断。插件在这一帧解除它和上游枝段的连接，保留末端分枝和挂叶，整根侧枝随之翻落。",
        "The shot follows one branch all the way to the road. The animator marks point #1917 to break at frame 302. At that frame the plugin releases the link to the parent while keeping the smaller branches and attached leaves together as they tumble."
      ]
    },
    {
      "title": [
        "风中的树枝和藤蔓",
        "Branches and vines in the wind"
      ],
      "text": [
        "同一阵风吹过，树冠各处的反应有先后。枝条的迎风位置和它到树根的路径决定了延迟，弹性和阻尼控制回摆。藤蔓只固定上端，各段在摆动时逐节恢复原长，末端就能自然甩开。",
        "Different parts of the canopy respond to a gust at different times. The delay depends on exposure and the path back to the root. Stiffness and damping shape the rebound. Vines stay pinned at the top, with each segment returning to its resting length as the tip swings freely."
      ]
    },
    {
      "title": [
        "脚步、滚桶与落叶",
        "Leaves underfoot"
      ],
      "text": [
        "同一片落叶落在台阶上还是台阶下，取决于脚下是哪一块三角面。插件按地表网格计算支撑高度，再用随鞋底转动的碰撞盒和贴合木桶的圆柱推开叶片。脚和木桶沿原动画运动，叶片单独响应。",
        "The triangle beneath each leaf sets its resting height, so leaves settle on individual steps. Oriented boxes follow the boot soles and a cylinder follows the barrel. The leaves respond to contact while the boots and barrel keep their original animation."
      ]
    }
  ]
},
{
  "id": 2,
  "slug": "voxel-destruction",
  "title": [
    "UE5 体素破坏",
    "UE5 Voxel Destruction"
  ],
  "year": "2026",
  "role": [
    "破坏交互设计与效果测试",
    "Destruction interaction design and testing"
  ],
  "tools": "Unreal Engine 5.8 / Chaos / C++",
  "intro": [
    "瞄准齿轮按 V，弧形轮缘会变成能逐块切开的体素，辐条和配色都保留下来。拆房时，开一个洞和切断一根立柱的结果不同。关键在于屋顶还有没有支撑。",
    "Press V to turn a gear into cuttable voxels while keeping its spokes and paintwork. On a building, opening a hole in a wall and cutting through a post can have very different effects. What matters is whether the roof still has a path to the foundation."
  ],
  "credit": [
    "齿轮和房屋录自 UE 5.8.4 游戏模式。演示脚本在工程副本中调用原有的转换和破坏功能。大量碎块同时重建时帧率会有波动。",
    "The gear and house were captured in UE 5.8.4 game mode. A script ran the existing conversion and destruction tools in a project copy. Rebuilding many fragments at once can affect frame pacing."
  ],
  "cover": "assets/study/voxel/fall.webp",
  "coverAlt": [
    "实机回放 · 支撑断裂后，屋顶和楼板一起下坠",
    "Gameplay replay · The roof and upper floor drop as the supports give way"
  ],
  "coverMotion": "assets/study/voxel/fall-play.webp",
  "sections": [
    {
      "title": [
        "静态网格转体素",
        "From mesh to voxels"
      ],
      "text": [
        "从六个方向采集深度和材质底色后，插件再检查哪些格子与模型的三角面相交，补齐被遮挡的表面。实心模式下，从网格边界出发，沿共用一个面的空格向内搜索。辐条之间的孔与外界相通，所以保留。只有被表面封住的空间才填实。",
        "Six orthographic views capture depth and base color. Triangle–cell intersection tests fill gaps where the mesh hides its own surface. For solid objects, a flood fill starts at the grid boundary and visits empty cells that share a face. It reaches the gaps between spokes, leaving them open. Only enclosed regions become solid."
      ],
      "images": [
        [
          "assets/study/voxel/gear.webp",
          "实机录制 · 只给尚未采到颜色的表面格子补色。轮圈保持橙色，切开后露出灰色内芯。",
          "Gameplay capture · Sampled colors spread to neighboring surface cells only. Cutting the orange rim exposes the gray core.",
          "assets/study/voxel/gear-play.webp"
        ],
        [
          "assets/study/voxel/section.webp",
          "立方体剖面示意 · 左侧填实，右侧只留一层外壳。百分比表示剖开前有多少格子被占用。网格越细，外壳占比越小。",
          "Cube cutaway · Solid fill (left) and a one-cell shell (right). The percentages show grid occupancy before slicing. A finer grid reduces the fraction occupied by the shell.",
          "assets/study/voxel/section-play.webp"
        ]
      ]
    },
    {
      "title": [
        "切口形状与碎块生成",
        "Cut shapes and fragments"
      ],
      "text": [
        "滚轮调整切削范围。球形工具开圆孔，立方体切出直边。方向爆破的切口越往里越宽，冲击模式则向内收窄。每个被切下的体素先归到最近的种子点。组内如果有两块互不相连，就拆成两块独立的碎片。",
        "The mouse wheel sets the reach of the tool. Spheres cut round holes and boxes leave straight edges. A directional blast widens with depth, while an impact cut tapers. Each removed voxel joins its nearest seed. Splitting disconnected regions in each group produces irregular fragments."
      ],
      "images": [
        [
          "assets/study/voxel/profiles.webp",
          "切削剖面 · 箭头指向切入方向。四种工具依次为方向爆破、球形、冲击和立方体。",
          "Cut profiles · The arrows show the cutting direction. Left to right, directional blast, sphere, impact and box.",
          "assets/study/voxel/profiles-play.webp"
        ],
        [
          "assets/study/voxel/panels.webp",
          "实机截取 · 同样的作用范围，四块测试墙留下不同的切口。",
          "Gameplay stills · The same tool radius leaves four different openings in the test panels."
        ]
      ]
    },
    {
      "title": [
        "开洞与结构坍塌",
        "How a building loses support"
      ],
      "text": [
        "二楼墙上开了洞，屋顶仍有立柱支撑。每次切削后，插件从地基出发，沿构件之间的连接查找支撑。大片墙板如果只剩很小的接触面，连接也会断开。失去支撑后，楼板和屋顶交给 Chaos 做刚体模拟，连在一起的构件下落时仍会相互牵动。",
        "An opening upstairs leaves the roof supported by columns. After each cut, the plugin traces intact connections from the foundation. A narrow contact patch can also give way under a large panel. Chaos takes over unsupported pieces as rigid bodies, with constraints keeping connected pieces together as they fall."
      ],
      "images": [
        [
          "assets/study/voxel/house.webp",
          "实机录制 · 墙脚和立柱陆续断开，楼板倾斜，屋顶随后下坠。拆墙段加快播放，坍塌段放慢。",
          "Gameplay capture · The floor tilts as the supports give way, then the roof falls. The cuts play faster and the collapse is slowed down.",
          "assets/study/voxel/house-play.webp"
        ]
      ]
    },
    {
      "title": [
        "碎块拾取与蓄力投掷",
        "Picking up and throwing debris"
      ],
      "text": [
        "切下来的墙块落地后仍然可以互动。准星变绿时点按右键，物理手柄会抓住碎块，让它跟着视线移动。再次按住右键蓄力，松开时沿瞄准方向投出。短按可以直接放下。",
        "Broken wall sections stay interactive after landing. When the reticle turns green, a right-click grabs a piece with a physics handle that follows your aim. Hold again to charge and release to throw. A tap sets it down."
      ],
      "images": [
        [
          "assets/study/voxel/pickup.webp",
          "实机回放 · 碎块在手中蓄力，投出后演示自动重置。按 R 可修复体素模型，按 X 可恢复原网格。",
          "Gameplay replay · The throw charges while the piece is held. The demo resets after release. R rebuilds the voxels and X restores the original mesh.",
          "assets/study/voxel/pickup-play.webp"
        ]
      ]
    },
    {
      "title": [
        "撞击破坏与网格更新",
        "Impact damage and mesh updates"
      ],
      "text": [
        "碎块撞上墙面时，插件根据接触点的冲量决定是否再次切削。切口附近的网格在后台重建。原来的表面会保留到新网格和碰撞体准备好，再一起替换，避免墙上先闪出一个空洞。",
        "When a fragment hits a wall, the impulse at the contact point determines whether it cuts into the surface. The plugin rebuilds the affected mesh sections in the background. It keeps the old surface visible until the new geometry and collision shapes can appear together."
      ],
      "images": [
        [
          "assets/study/voxel/impact.webp",
          "投掷慢放 · 脱落的碎块撞上另一面墙，在接触处打出新的缺口。",
          "Slow-motion replay · A loose chunk knocks a new hole in a second wall at the point of contact.",
          "assets/study/voxel/impact-play.webp"
        ],
        [
          "assets/study/voxel/threshold.webp",
          "冲量测试示意 · 竖线标出触发阈值。左侧墙板保持完整，右侧超过阈值后，撞击点周围的方块脱落。",
          "Impulse test · The white tick marks the damage threshold. The left panel stays intact. On the right, the impact passes the threshold and frees a cluster of cells.",
          "assets/study/voxel/threshold-play.webp"
        ]
      ]
    }
  ],
  "cardCover": "assets/study/voxel/gear-preview.webp",
  "cardMotion": "assets/study/voxel/gear-preview-play.webp",
  "cardAlt": [
    "蓝橙齿轮转为体素，轮缘被切开",
    "A blue and orange gear converted to voxels and cut along the rim"
  ]
}
);
