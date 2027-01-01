# 人物定格抠像登场

观众看到的是：视频正放着，人物在姿势最好的一刻停住，身后的墙变成品牌色，人带着白边从墙上站出来，报出身份，然后接着动。好不好看取决于三件事：停在哪一帧、墙还是不是那面真墙、接回去时有没有跳。

## 适合什么画面

- 半身或近景，一个人，正脸或微侧，手臂没有甩动。
- 头顶上方至少有画面高度的 15% 是空墙，用来放标题。
- 停住之后的半秒到一秒里，人物最好有表情或动作变化，例如从严肃到笑。接回原视频时，这个变化就是收尾。
- 不适合：多人；人物贴着画面上边；快速摇镜时的画面，停住会是糊的。

## 需要的素材

- 一段人物实拍，停住之前至少 0.7 秒，之后至少 1 秒。
- 一个身份，3 到 5 个字，例如职位或名字。一句不超过 10 个字的补充。两样都要用户确认，不要替真人编名字、年限或头衔。
- 一个品牌色，偏深，白字放上去要看得清。没有的话，从人物的衣服上取。
- 特粗的中文字体。

## 预处理

1. 用 `studio_media_info` 看尺寸、帧率和色彩。手机拍的 HDR 视频（`arib-std-b67`）要先转成普通色彩，否则截图和视频颜色对不上，停住的瞬间会变色：

   ```bash
   ffmpeg -i assets/source.mp4 -an -vf "scale=1080:1920:flags=lanczos,zscale=tin=bt709:t=bt709:pin=bt2020:p=bt709:min=bt2020nc:m=bt709:rin=tv:r=tv,format=yuv420p" -c:v libx264 -crf 14 -g 15 -colorspace bt709 -color_primaries bt709 -color_trc bt709 assets/clip.mp4
   ```

   调色也在这一步做完，后面所有素材都从 `clip.mp4` 出。

2. 选停住的那一帧。用 `studio_frames` 看一遍，挑三五帧放大比较：眼睛睁开、手和头发边缘不糊、表情明确。下面以 30 帧每秒、第 22 帧（从 0 数）为例。

3. 把视频从这一帧切成两段，再导出这一帧。第二段的第一帧必须就是停住的那一帧：

   ```bash
   ffmpeg -i assets/clip.mp4 -vf "trim=end_frame=22,setpts=PTS-STARTPTS" -an -c:v libx264 -crf 14 -g 15 assets/before.mp4
   ffmpeg -i assets/clip.mp4 -vf "trim=start_frame=22,setpts=PTS-STARTPTS" -an -c:v libx264 -crf 14 -g 15 assets/after.mp4
   ffmpeg -i assets/clip.mp4 -vf "select=eq(n\,22)" -frames:v 1 assets/still.png
   ```

4. 只抠这一张，普通 CPU 约 1 秒。需要电脑上有 Node 和网络，第一次会下载模型：

   ```bash
   npx --yes hyperframes@0.10.85 remove-background assets/still.png -o assets/cutout.png
   ```

5. 用抠像的轮廓做一张白边图，宽约 14 像素。这样做的白边在画面边缘是断开的，不会把人框成一圈。`1080x1920` 换成实际尺寸：

   ```bash
   ffmpeg -i assets/cutout.png -filter_complex "[0]alphaextract,format=gray,geq=lum='if(gt(lum(X,Y),110),255,0)',dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,dilation=coordinates=255,dilation=coordinates=90,gblur=6,geq=lum='clip((lum(X,Y)-118)*12,0,255)'[m];color=white:s=1080x1920,format=rgb24[w];[w][m]alphamerge" -frames:v 1 assets/outline.png
   ```

6. 打开 `cutout.png` 看一眼：耳朵、发尾、手臂之间的空隙对不对。发丝边缘有一点脏没关系，白边会盖住；缺一块就换一帧重抠。

## 图层顺序

从下到上：

1. `before.mp4`、停住的 `still.png`、`after.mp4`，时间首尾相接。
2. 变色的墙：还是 `still.png`，去色后用品牌色正片叠底，再盖一层 22% 的品牌色提亮。
3. 标题，在人物后面，底边被头发压住一点。
4. 人物组：压黑的抠像当影子、白边、抠像，三张一起缩放。
5. 补充的一句，放在人物前面。

墙用停住的这一帧，不要换成纯色或网上找的纹理。真墙的凹凸和光影还在，人才像站在那里。墙里本来的人不用擦掉：人物组放大后正好盖住。

## 步骤

画面是 9:16、人物半身时，先用模板「人物定格登场」（`person-freeze-intro`）：做完预处理第 1 到 4 步，把 `still.png` 和 `cutout.png` 放进模板的 `assets/`，改两个图片参数和两句话，插在 `before.mp4` 和 `after.mp4` 之间。白边由模板自动生成。画幅或构图不合适时，再照下面自己搭。

1. 先摆停住时的静帧，不做动画。人物放大到 1.08，标题放头顶上方，让头发盖住标题底边的一成左右。盖多了中间的字会认不出。
2. 定缩放中心。放在胸口偏下，人物和墙用同一个点。放大后人物的每一边都要盖住墙里原来的人，被画面切掉的手臂和下摆也要继续顶到画面外。
3. 定颜色。墙的纹理要看得见；看不见就加大去色后的对比度，不要加渐变或光效。
4. 定时间。停 2.2 秒左右：0.4 秒变色和站出来，0.5 秒标题，0.4 秒补充句，留 0.6 秒以上给人读，最后 0.4 秒收回。有音乐时，让停住的那一帧落在重拍上，时间点用 `studio_audio_markers` 取。
5. 加动画，见下一节。停住期间人和墙都要有很慢的推近，否则像视频卡住了。
6. 收回时，所有东西先回到停住那一帧的原位，再接 `after.mp4`。

## 交给代码的部分

`example.html` 是可以运行的写法，能照抄的是：

- **墙变色。** 一个圆从人物胸口扩大到整个画面，0.4 秒，`power2.out`。人物本身始终不变色，看上去就是世界变了而人没变。
- **人物站出来。** 比变色晚 0.03 秒，`back.out(2.2)`，0.42 秒。影子同时往左下移 34、20 像素。白边 0.1 秒内出现，不做生长动画。
- **标题。** 逐字从下往上露出，每字错开 0.045 秒，`expo.out`。
- **停住期间。** 人物从 1.08 匀速推到 1.1，墙从 1 推到 1.035。人比墙动得多，才有前后距离。
- **收回。** 标题和补充句先走，人物和墙回到 1，圆缩回去，全部在接回的那一帧之前结束。

`T` 和 `OUT` 是停住和接回的时间，必须是整帧：第 22 帧就是 22 ÷ 30 = 0.7333。

要由你看画面决定、不能照抄的是：停在哪一帧、缩放中心、圆心、标题高度、补充句放在哪里。补充句不要盖住手和脸。

## 检查

- 用 `studio_frames` 看停住前后各两帧、接回前后各两帧。除了刻意的变化，人物的位置、大小、颜色不能跳。
- 变色刚开始的两三帧里，人物边缘外面不能露出原来的人。
- 停住时放大看头发、耳朵、画面边缘：白边连续，被画面切掉的地方没有白线。
- 标题每个字都认得出来，包括被头发压住的那个。
- 用 `studio_render_preview` 看整段。如果停住时觉得像卡顿，说明推近太慢或没有推近。

## 做不到时

按顺序退一步，并告诉用户用了哪一种、为什么：

1. **这一帧抠不干净：** 在前后 5 帧里换一帧，停住的时间跟着改。
2. **抠像命令用不了：** 请用户提供同一帧的透明底图片。拿不到就不抠：画面停住，整体压暗，标题和补充句放在人物旁边的空处，不做变色、白边和放大。
3. **头顶没有空墙：** 标题改放在人物身体前面的下三分之一处，和补充句上下排，人物后面只留变色的墙。
4. **停住之后的素材不足 1 秒：** 不接回原视频，停住的画面直接切到下一个镜头。
