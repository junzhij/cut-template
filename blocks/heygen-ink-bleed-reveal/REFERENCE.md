# 墨迹晕开店名

来源：HeyGen 的 HyperFrames 组件 [ink-bleed-reveal](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/ink-bleed-reveal)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

安静、有手作感的片头片尾，打出店名或章节名。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–2.0 | 墨滴晕开并融合 |
| 2.0–2.8 | 墨迹收缩，字变清晰 |
| 2.8–4.5 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。没有额外加图层。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的店名或标题、纸张颜色、墨水颜色。
- 店名 4 个汉字以内最大。
- 不要改：组合名 `heygen-ink-bleed-reveal`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
