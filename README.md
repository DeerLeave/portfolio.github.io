# 廖文鹏 · 技术美术与游戏美术

我喜欢设计角色，尤其喜欢画三视图、做头发和试穿服装。这里也收录了我的实时特效、动捕研究、游戏和美术工具实验。

## 浏览作品

- [首页](index.html) 展示五项精选和多游戏 AI 学习实验《游习室》。
- [项目作品](works.html) 可按游戏美术、游戏开发、动捕与工具、研发、画廊、Game Jam 和旧作筛选。
- [研发实验](lab.html) 收录游习室、Neko、Arbor Dynamics 和 UE5 体素破坏。每项实验保留测试条件和局限。
- [画廊](gallery.html) 收录插画、模型、特效与动画习作。
- [关于](about.html) 和 [联系](contact.html) 提供教育、经历、项目对应技能和公开联系方式。

## 素材与署名

个人作品、同人练习、团队项目及第三方素材的权利分别归原作者或权利方所有。项目图注和制作信息标明团队、外部资产和 AI 生成素材的来源。部分工具和实验使用了 AI 辅助编程。网页使用静帧和无声动图。动图进入视野后播放，可随时停止。偏好减少动态效果或开启浏览器省流量模式时，动图默认手动播放。请勿未经授权转载或商用。

## 本地维护

直接打开 index.html 即可使用，不需要服务器。默认中文，保存语言和明暗偏好。项目 URL 可带 ?lang=zh 或 ?lang=en，本次访问的指定语言不会改写访客已保存的选择。远星号使用 #jensyn、#garment、#motion-test、#scenes 四个章节。Arbor Dynamics 的交互模型可通过 arbor-dynamics.html?lang=zh#branch 打开。

首页和 farstar.html 使用独立排版，index-preview.html 与首页同步。其他案例与列表的静态 HTML 由 tools/build.cjs 生成。修改 assets/study 下的 classic.js、recent.js、tidebud.js 或 lab.js 以及 tools/art.json 后，在项目根目录运行 `node tools/build.cjs` 即可更新。新增素材的尺寸可补入 tools/dimensions.json。页面在浏览器内无需构建工具。小型双人街机的原逻辑保留在 app.js 中。
