# 网点换画面

来源：HeyGen 的 HyperFrames 组件 [halftone-dissolve](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/halftone-dissolve)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

时尚、复古、印刷感的转场。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–1.0 | 前一张停住 |
| 1.0–2.0 | 网点铺满再退去 |
| 2.0–3.2 | 后一张停住 |

## 图层关系

核心动作来自原组件，没有改动。没有额外加图层。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的前一张、后一张、强调色。
- 换画面的时间写在脚本的 `dissolve_at`。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-halftone-dissolve`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
