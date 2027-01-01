# 甩镜转场

来源：HeyGen 的 HyperFrames 组件 [whip-pan-cut](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/whip-pan-cut)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

快节奏视频里连接两个镜头。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–0.4 | 前一张 |
| 0.4–0.9 | 甩到后一张 |
| 0.9–1.6 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。没有额外加图层。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的前一张、后一张、强调色。
- 音乐重拍对在第 0.6 秒左右。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-whip-pan-cut`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
