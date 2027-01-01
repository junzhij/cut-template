# 碎纸拼贴揭晓

来源：HeyGen 的 HyperFrames 组件 [paper-collage-reveal](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/paper-collage-reveal)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

手账、复古风的开场，或者揭晓成片。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–1.35 | 纸片依次飞走 |
| 1.35–1.85 | 标题升起 |
| 1.85–3.6 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。标题是另外加的一层，在最上面。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的照片、标题。
- 标题在画面上方，照片的上三分之一留干净一点。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-paper-collage-reveal`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
