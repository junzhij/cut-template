# 幕布揭晓

来源：HeyGen 的 HyperFrames 组件 [curtain-reveal](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/curtain-reveal)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

改造结果、新店开业、新品亮相前的揭晓。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–1.1 | 幕布向两侧收拢，暖光亮起 |
| 1.2–1.7 | 标题升起 |
| 1.7–4.0 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。标题是另外加的一层，在最上面。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的幕布后的照片、标题。
- 照片用 9:16，主体放在中间，两侧约 20% 会被收起的幕布挡住。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-curtain-reveal`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
