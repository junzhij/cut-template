# 一字换一词

来源：HeyGen 的 HyperFrames 组件 [kinetic-type-swap](https://github.com/heygen-com/hyperframes/tree/v0.10.85/registry/components/kinetic-type-swap)，版本 0.10.85，Copyright 2026 HeyGen, Inc.，Apache License 2.0。cut-template 做的改动：改成 9:16 竖屏，换成示例图片和中文，加上可改参数，给元素编号加前缀。

## 适用场景

一句话里只换一个词，列举人群、场景或卖点。

## 时间节拍

| 时间 | 画面 |
| --- | --- |
| 0.0–0.3 | 句子出现 |
| 1.1、2.3 | 换词 |
| 2.9–4.5 | 停住 |

## 图层关系

核心动作来自原组件，没有改动。没有额外加图层。

## 缓动和错峰

- 动作时长和缓动沿用原组件；改总时长时只会拉长停住的部分。

## 能改和不能改

- 能改：参数面板里的前半句、轮换的词、强调色。
- 轮换的词最多 6 个字，字数相近最好看。
- 不要改：组合名 `heygen-kinetic-type-swap`、时间线的登记名，以及文件开头的 HeyGen 版权说明。
