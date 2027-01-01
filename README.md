# cut-template

[Cut](https://github.com/junzhij/cut) 的官方动效模板库。每个模板是一段由多个图层和动作编排好的完整画面，插入时间轴就能用，也附一份写给 Agent 看的编排说明。

| 模板 | 画幅和时长 | 内容 |
| --- | --- | --- |
| [产品发布开场](blocks/product-launch-hero) | 16:9，8 秒 | 光效、产品截图入场、逐字标题、三个卖点 |
| [口播包装](blocks/talking-head-pack) | 9:16，15 秒 | 开头问题、人名条、两个关键词，留出字幕位置 |
| [数据论证](blocks/data-argument) | 16:9，10 秒 | 大数字、柱状图、重点标注、结论 |
| [人物定格登场](blocks/person-freeze-intro) | 9:16，2.6 秒 | 人物停在一帧，墙变品牌色，人带白边站出来报身份；自带通用人物占位 |

前三个模板是示例内容加纯动画，质感还没有打磨，都带「仅供参考」标签：借鉴节奏、构图和做法，用自己的实拍素材重做。「人物定格登场」用实拍试过，换上自己的两张图就能直接用。

| 做法 | 需要 | 内容 |
| --- | --- | --- |
| [字幕穿过人物](recipes/text-behind-person) | 人物实拍、抠像 | 大字从人物身后平移经过，中段变慢 |
| [人物定格抠像登场](recipes/freeze-cutout-intro) | 人物实拍、抠像 | 停在最好的一帧，墙变品牌色，人物带白边站出来报身份，再接回原视频 |

「做法」是写给 Agent 的文字步骤，用于光靠代码说不清的效果，没有可以直接插入的画面。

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

`product-launch-hero` 的截图和 `talking-head-pack` 的人物都是为本仓库画的示例，源文件在 `scripts/art/`，用 `npm run previews -- --art` 重新生成。`person-freeze-intro` 的通用人物也是画出来的，不是真人，源文件是 `scripts/art/mannequin.html`。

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
