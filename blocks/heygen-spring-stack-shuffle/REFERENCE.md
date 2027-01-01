# 照片叠牌轮播

来源：HeyGen 的 HyperFrames 组件 [spring-stack-shuffle](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/spring-stack-shuffle)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

一次展示四张作品，例如发型作品集、菜品、房间。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–0.9 | 四张照片叠起来，标题出现 |
| 1.3、2.3、3.3 | 最后一张甩到最前 |
| 4.1–5.5 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。标题是另外加的一层，在最上面。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的照片一、照片二、照片三、照片四、标题、强调色。
- 切换时间在脚本的 `cues`，可以改成音乐的拍点。
- 换图片：先把文件放进项目里这个模板的 `assets/` 文件夹，再把参数改成 `assets/文件名`。示例图片是插图，发布前换成自己的。
- 不要改：组合名 `heygen-spring-stack-shuffle`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
