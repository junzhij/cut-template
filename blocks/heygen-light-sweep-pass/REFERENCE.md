# 灯光扫过亮相

来源：HeyGen 的 HyperFrames 组件 [light-sweep-pass](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/light-sweep-pass)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

产品、作品或空间的亮相，不需要镜头运动。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–1.0 | 画面很暗 |
| 1.0–2.3 | 光带扫过，照片提亮 |
| 2.3–2.8 | 标题 |
| 2.8–4.5 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。标题是另外加的一层，在最上面。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的照片、标题、强调色。
- 深色背景的照片效果最好。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-light-sweep-pass`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
