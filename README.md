# cut-template

[Cut](https://github.com/junzhij/cut) 的官方动效模板库。每个模板是一段由多个图层和动作编排好的完整画面，插入时间轴就能用，也附一份写给 Agent 看的编排说明。

| 模板 | 画幅和时长 | 内容 |
| --- | --- | --- |
| [产品发布开场](blocks/product-launch-hero) | 16:9，8 秒 | 光效、产品截图入场、逐字标题、三个卖点 |
| [口播包装](blocks/talking-head-pack) | 9:16，15 秒 | 开头问题、人名条、两个关键词，留出字幕位置 |
| [数据论证](blocks/data-argument) | 16:9，10 秒 | 大数字、柱状图、重点标注、结论 |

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

`product-launch-hero` 的截图和 `talking-head-pack` 的人物都是为本仓库画的示例，源文件在 `scripts/art/`，用 `npm run previews -- --art` 重新生成。

## 许可证

[Apache-2.0](LICENSE)
