# cut-template

[Cut](https://github.com/junzhij/cut) 的官方动效模板库。每个模板是一段由多个图层和动作编排好的完整画面，插入时间轴就能用，也附一份写给 Agent 看的编排说明。

| 模板 | 画幅和时长 | 内容 |
| --- | --- | --- |
| [产品发布开场](blocks/product-launch-hero) | 16:9，8 秒 | 光效、产品截图入场、逐字标题、三个卖点 |
| [口播包装](blocks/talking-head-pack) | 9:16，15 秒 | 开头问题、人名条、两个关键词，留出字幕位置 |
| [数据论证](blocks/data-argument) | 16:9，10 秒 | 大数字、柱状图、重点标注、结论 |
| [人物定格登场](blocks/person-freeze-intro) | 9:16，2.6 秒 | 人物停在一帧，墙变品牌色，人带白边站出来报身份；自带通用人物占位 |
| [运镜接运镜](blocks/camera-relay) | 9:16，3.2 秒 | 四段推拉镜头接成一镜到底，切点上头部对齐，造型一下换掉；自带通用人物占位 |
| [拨头发变速](blocks/hair-sweep-ramp) | 9:16，3.3 秒 | 手碰到头发时速度慢下来，镜头推近，报出发型名，再一起弹回；自带通用人物占位 |
| [手势带出项目卡](blocks/gesture-cards) | 9:16，4 秒 | 手划过哪里就落下一张项目卡，三张摆好后主推的一张抬起变色；自带通用人物占位 |
| [多个造型同框](blocks/looks-lineup) | 9:16，5 秒 | 三款发型一秒一款接连登场，大字名称压在人身后，最后并排站在一起；自带通用人物占位 |
| [剪前剪后同位切换](blocks/same-spot-reveal) | 9:16，4 秒 | 人物一甩头，长发变成新发型，眼睛的位置不动；自带通用人物占位 |
| [发型分区拆解](blocks/haircut-sections) | 9:16，11.5 秒 | 短碎盖在头模上拆成四块，绕头一圈逐块讲长度和剪法，再合回去 |
| [发流走向解析](blocks/hair-flow) | 9:16，9.5 秒 | 从发旋画出发流线，再用颜色显示长短分布，最后回到成品 |
| [剪前发型分析（华丽）](blocks/before-cut-aura) | 9:16，10 秒 | 光环扫过、发丝发亮，光网收到剪后的轮廓，该剪掉的变成玫红细丝；几乎不用文字 |
| [剪前发型分析（简约）](blocks/before-cut-line) | 9:16，8.5 秒 | 三条细线量头型，三根发丝标长度，红色是要剪掉的部分；几乎不用文字 |

「人物定格登场」「运镜接运镜」「拨头发变速」都用实拍试过，「手势带出项目卡」「多个造型同框」「剪前剪后同位切换」只用占位人物试过。六个换上自己的素材就能用，不属于「仅供参考」。「发型分区拆解」「发流走向解析」和两个「剪前发型分析」改文字就能用；画面里的发型是固定的，换发型要重画，办法写在各自的说明里。

### 做法

「做法」是写给 Agent 的文字步骤，用于光靠代码说不清的效果，没有可以直接插入的画面。

| 做法 | 需要 | 内容 |
| --- | --- | --- |
| [字幕穿过人物](recipes/text-behind-person) | 人物实拍、抠像 | 大字从人物身后平移经过，中段变慢 |
| [人物定格抠像登场](recipes/freeze-cutout-intro) | 人物实拍、抠像 | 停在最好的一帧，墙变品牌色，人物带白边站出来报身份，再接回原视频 |
| [运镜接运镜](recipes/match-move-chain) | 人物实拍，镜头有推或拉 | 挑方向一致的切点，头部对齐，几个造型像一镜到底 |
| [动作变速](recipes/speed-ramp-gesture) | 人物动作实拍，帧率越高越好 | 快、慢、快：慢在手碰到头发的那一刻，镜头和文字跟着速度走 |
| [手势带出画面元素](recipes/gesture-driven-cards) | 人物手势实拍，机位稳定 | 量三个时刻的手掌位置，卡片从手里出来再落位；不用抠像和逐帧跟踪 |
| [多个造型同框](recipes/multi-look-lineup) | 每款一张人像，去背 | 统一头的大小和高度，配底色，让不同时间拍的人像站在一起 |
| [剪前剪后同位切换](recipes/same-spot-haircut) | 同一位顾客剪前、剪后各一段 | 拍两段一样的甩头，切在转得最快的时候，按眼睛对齐 |

### 理发工作室

这一组仅供参考：纯动画示例，没有实拍画面，适合借鉴节奏和编排，不建议原样用作成片。30 个模板都是 9:16（1080×1920）。画面下方留出字幕位置；讲解类模板背景透明，叠在实拍视频上使用。

| 模板 | 时长 | 内容 |
| --- | --- | --- |
| [发型走向手绘线](blocks/hair-flow-lines) | 7 秒 | 画面压暗后，用红色和米白色的手绘线画出两侧头发的走向，并配上两句讲解 |
| [脸型分析](blocks/face-shape-analysis) | 7.5 秒 | 沿脸颊画出轮廓，用箭头标出宽窄和高低，再给出“别往上堆、宽度留两侧”这样的结论 |
| [问题圈画](blocks/hair-problem-marks) | 7.5 秒 | 用红圈、括号线和编号依次指出现在这个发型的三个问题 |
| [修剪长度标线](blocks/hair-length-lines) | 6.5 秒 | 剪刀沿虚线走过，标出头顶、刘海和两侧分别留到哪里 |
| [细节放大镜](blocks/hair-detail-zoom) | 5 秒 | 从头发上的一个小圈拉出圆形放大镜，展示纹理、层次或发色的细节照片 |
| [换什么发型](blocks/hairstyle-picks) | 6 秒 | 四张参考发型从四角飞入围住人物，中间打出问题，最后选中其中一张 |
| [参考图飞入](blocks/reference-card) | 4.5 秒 | 一张参考图从过曝模糊中显影，红圈标出重点，箭头指向它，配一句“像这样” |
| [染发色卡](blocks/hair-color-swatches) | 6.5 秒 | 一把发束色卡像扇子一样展开，选中的颜色抽出来，并说明漂发次数和掉色后的样子 |
| [前后对比滑动](blocks/before-after-slider) | 6.5 秒 | 分界线从左扫到右再回到中间，同一个位置对比剪前和剪后 |
| [变身卡点闪白](blocks/makeover-flash) | 4.5 秒 | 取景框收紧，节拍三连闪，快门闪白后换成改造后的画面，打出结果标题 |
| [剪刀剪开转场](blocks/scissors-cut) | 3 秒 | 一张纸盖住画面，剪刀沿中线剪开，两半落下，露出下一个镜头 |
| [人物两侧大字](blocks/side-keywords) | 7.5 秒 | 三组花字连用：大字从人物身后弹到两边、竖排词贴在一侧、黄色标题压在头顶 |
| [弹幕和内心独白](blocks/inner-voice) | 6.5 秒 | 几条弹幕从右往左滚过，随后画面压暗，括号里冒出一句内心独白 |
| [发质血条](blocks/hair-meter) | 6 秒 | 游戏血条的样子，用像素心一格格显示发量、受损程度和打理难度，最后给一句结论 |
| [价目表](blocks/salon-price-menu) | 7 秒 | 深色价目板，虚线把项目连到价格，逐行出现，最后用手绘红圈圈出主推项目 |
| [服务流程和用时](blocks/salon-service-steps) | 7.5 秒 | 理发店灯柱条纹从上往下生长，经过每一步，显示名称和分钟数，最后给出总时长 |
| [发型师名片](blocks/stylist-card) | 5.5 秒 | 发型师照片铺满画面，名字竖排从上落下，底部依次列出擅长项目 |
| [顾客评价](blocks/client-review) | 6 秒 | 五颗星依次点亮，顾客原话逐行出现，关键一句用荧光笔划过 |
| [限时优惠券](blocks/salon-coupon) | 6 秒 | 优惠券滑入，剪刀沿虚线剪下票根，票根掉落，露出领取方式 |
| [回家打理三步](blocks/hair-care-tips) | 9 秒 | 吹风机、发蜡、梳子三个线条图标依次一笔画成，配上大编号和做法 |
| [发型维持周期](blocks/haircut-cycle) | 6.5 秒 | 五束头发按周数越长越长，碰到“该修了”的红线，提醒什么时候回来补剪 |
| [适合谁、不适合谁](blocks/hairstyle-fit-list) | 7 秒 | 画面上下分成两半，上面逐条打勾列出适合的人，下面逐条打叉列出不适合的人 |
| [到店信息和预约](blocks/salon-visit-info) | 6.5 秒 | 街道线条画成一张小地图，定位针落下，随后列出地址、营业时间和预约方式 |
| [工作室片尾](blocks/salon-logo-outro) | 4.5 秒 | 店名被一刀剪开错位，再合回原处，灯柱条纹从下方划过，留下一句口号 |
| [头部分区俯视图](blocks/head-section-map) | 8 秒 | 从头顶往下看，分区线把头发分成四块并依次上色，说明每一块怎么处理 |
| [推子号数渐层尺](blocks/fade-guard-scale) | 7 秒 | 侧面头像上，推子从脖子往上走，留下由短到长的渐层，每一段标出留发长度 |
| [碎发落成标题](blocks/falling-hair-title) | 6 秒 | 剪下的碎发从上方飘落，越积越多，聚成一句两行标题，最后被刷子扫掉 |
| [吹风机吹开标题](blocks/blow-dry-title) | 5 秒 | 吹风机从左侧进来，热风扫过，东倒西歪的字被依次吹直立正，变成标题 |
| [擦镜子揭晓](blocks/mirror-wipe-reveal) | 5.5 秒 | 镜面蒙着水汽，手擦过三下，露出改造后的样子，水珠顺着镜子流下 |
| [理发椅转身揭晓](blocks/chair-spin-reveal) | 5.5 秒 | 理发椅越转越快，再慢慢停下，转过来时照片已经从剪前换成剪后 |

### 各行业通用

同样仅供参考。都是 9:16（1080×1920）。「电梯到层转场」背景透明，叠在两个镜头的剪辑点上。

| 模板 | 时长 | 内容 |
| --- | --- | --- |
| [搜索框提问](blocks/search-box-question) | 6 秒 | 搜索框里逐字打出问题，联想词一条条掉下来，最后选中今天要讲的那一条 |
| [划掉常识](blocks/myth-strike) | 6 秒 | 一句大家相信的话被粗笔划掉、往下沉，新的说法重重落在上面 |
| [跟读高亮](blocks/read-along-highlight) | 8 秒 | 整段话先以淡色铺满画面，读到哪个字哪个字亮起，重点一行换成强调色并放大 |
| [小人点阵比例](blocks/people-dots-ratio) | 6.5 秒 | 一百个小人排成方阵，其中一部分依次变色跳起，大数字同步数上去 |
| [硬币堆高比花费](blocks/coin-stack-compare) | 6.5 秒 | 硬币一枚枚落下，左右两摞越堆越高，最后量出差价 |
| [天平称重二选一](blocks/balance-scale-choice) | 8 秒 | 两边轮流放上理由，天平来回倾斜，最后停在更重的一边 |
| [地铁线路图讲流程](blocks/metro-line-steps) | 8.5 秒 | 步骤变成地铁站点，列车沿线路开过去，每到一站亮起名称和说明 |
| [分层拆解](blocks/layer-explode) | 7.5 秒 | 一件物品沿垂直方向拆成四层悬浮，逐层标出名称，最后重新合上 |
| [聊天记录放大一句](blocks/chat-proof) | 7.5 秒 | 聊天消息逐条弹出，讲到关键一句时其余变淡，这一句放大到画面中间 |
| [小票算账](blocks/receipt-math) | 7 秒 | 小票从出纸口往上逐行打印，合计被划掉，盖上到手价 |
| [电梯到层转场](blocks/elevator-floors) | 3.6 秒 | 电梯门合上，楼层数字跳动，到站后门打开就是下一个画面 |
| [二选一投票片尾](blocks/vote-split-ending) | 6 秒 | 画面斜着分成两半，两个选项互相推挤，最后停在中间，请观众在评论区选一边 |

### 来自 HeyGen

仅供参考。改编自 [HeyGen HyperFrames](https://github.com/heygen-com/hyperframes) 0.10.85（Apache-2.0），改成了 9:16 竖屏、中文和可改参数。动作本身来自 HeyGen，版权说明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

| 模板 | 时长 | 原组件 |
| --- | --- | --- |
| [幕布揭晓（HeyGen）](blocks/heygen-curtain-reveal) | 4 秒 | curtain-reveal |
| [撕纸换画面（HeyGen）](blocks/heygen-torn-paper-rip) | 2.4 秒 | torn-paper-rip |
| [墨迹晕开店名（HeyGen）](blocks/heygen-ink-bleed-reveal) | 4.5 秒 | ink-bleed-reveal |
| [网点换画面（HeyGen）](blocks/heygen-halftone-dissolve) | 3.2 秒 | halftone-dissolve |
| [碎纸拼贴揭晓（HeyGen）](blocks/heygen-paper-collage-reveal) | 3.6 秒 | paper-collage-reveal |
| [灯光扫过亮相（HeyGen）](blocks/heygen-light-sweep-pass) | 4.5 秒 | light-sweep-pass |
| [焦点切换对比（HeyGen）](blocks/heygen-focus-rack) | 4 秒 | focus-rack |
| [圆形镜头揭晓（HeyGen）](blocks/heygen-iris-reveal) | 3 秒 | iris-reveal |
| [照片叠牌轮播（HeyGen）](blocks/heygen-spring-stack-shuffle) | 5.5 秒 | spring-stack-shuffle |
| [甩镜转场（HeyGen）](blocks/heygen-whip-pan-cut) | 1.6 秒 | whip-pan-cut |
| [一字换一词（HeyGen）](blocks/heygen-kinetic-type-swap) | 4.5 秒 | kinetic-type-swap |

## 使用

在 Cut 里打开「模板市场」，选中模板并插入，然后在右侧参数面板里改文字、颜色和素材。

- 换截图或实拍视频：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。
- 「配色」选「跟随项目配色」时，模板使用项目的背景色、文字色和强调色。
- 插入后的模板是项目里的一份副本，之后更新模板库不会改动它。

## 给 Agent 参考

每个模板的 `REFERENCE.md` 写明适用场景、时间节拍、图层关系、缓动和错峰规则，以及哪些能改、哪些不能改。它会随模板一起插入项目。

## 添加模板

1. 新建 `blocks/<名称>/`，放入 `<名称>.html`、`registry-item.json`、`REFERENCE.md` 和用到的素材，并在 `registry.json` 里登记。
2. 运行 `npm install`，再运行 `npm run previews -- <名称>` 生成封面和预览视频（需要 ffmpeg；首次使用还要运行 `npx playwright install chromium`）。
3. 运行 `npm run validate`。

需要遵守的规则：

- 不改任何参数也能完整播放，时长固定，不用随机数、当前时间、计时器或无限循环。
- 素材都放在模板自己的文件夹里；外部地址只允许 jsdelivr 或 unpkg 上写明版本号的 gsap、three、d3、lottie-web。
- 每个参数的默认值在页面里只能出现一次，Cut 的参数面板靠它找到要改的位置。
- 横屏和竖屏做成两个模板，模板之间不互相依赖。

`product-launch-hero` 的截图和 `talking-head-pack` 的人物都是为本仓库画的示例，源文件在 `scripts/art/`，用 `npm run previews -- --art` 重新生成。理发模板里的人物也是画出来的示例，不是真人，用 `npm run previews -- --salon` 重新生成；换成自己店里的照片再发布。`person-freeze-intro` 和 `camera-relay` 的通用人物也是画出来的，源文件是 `scripts/art/mannequin.html`、`scripts/art/takes.mjs`；`hair-sweep-ramp`、`gesture-cards`、`looks-lineup` 和 `same-spot-reveal` 的分别用同一文件夹里的 `sweep.mjs`、`deal.mjs`、`looks.mjs` 和 `reveal.mjs`。`haircut-sections`、`hair-flow`、`before-cut-aura` 和 `before-cut-line` 的头模和头发由 `strands.html` 画出，镜头在 `sections.mjs`、`flow.mjs`、`aura.mjs` 和 `outline.mjs`。

### 「仅供参考」标签

画面没有打磨到可以直接交付时，把 `"仅供参考"` 放在 `registry-item.json` 的 `tags` 第一项。Cut 会在市场里标出，并让 Agent 用用户的素材重做，而不是原样插入。

## 添加做法

1. 新建 `recipes/<名称>/`，放入 `registry-item.json` 和 `REFERENCE.md`，示例代码可以有也可以没有。参照 [text-behind-person](recipes/text-behind-person)。
2. 在 `registry.json` 的 `recipes` 里登记名称，不要放进 `items`。
3. 运行 `npm run validate`。

`registry-item.json` 的 `type` 写 `hyperframes:recipe`，`needs` 列出需要的素材和处理，例如 `["人物实拍视频", "抠像"]`；不写尺寸、时长和参数。

`REFERENCE.md` 依次写八节：适合什么画面、需要的素材、预处理、图层顺序、步骤、交给代码的部分、检查、做不到时。写的时候注意：

- 先自己照着做一遍再提交，数值写实际用过的。
- 分清哪些能照抄代码，哪些要看画面决定，并说明怎么判断。
- 只写确实存在的工具：Cut 的 MCP 工具、ffmpeg，以及 `npx --yes hyperframes@<版本> remove-background`（抠人物）和 `measure`（测量）。后两个不随 Cut 自带，要写明需要 Node 和网络。
- 「做不到时」按顺序给出退一步的方案，并要求告诉用户用了哪一种。

## 许可证

[Apache-2.0](LICENSE)
