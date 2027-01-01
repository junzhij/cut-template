# 圆形镜头揭晓

来源：HeyGen 的 HyperFrames 组件 [iris-reveal](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/iris-reveal)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

从一个点展开新画面，适合把注意力引到脸或产品上。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–0.5 | 前一张变暗褪色 |
| 0.5–1.5 | 圆形从脸部扩大 |
| 1.5–3.0 | 后一张停住 |

## 图层关系

核心动作来自原组件，没有改动。没有额外加图层。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的前一张、后一张、强调色。
- 圆心在脚本的 `iris_x`、`iris_y`，单位是画面百分比。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-iris-reveal`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
