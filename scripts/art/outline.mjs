// Draws the take of blocks/before-cut-line: on the grown-out hair of strands.html three lines
// measure the head, three strands show their length, and the lines close on the cut to come.
// node scripts/art/outline.mjs <folder for the frames> [width] [every nth frame] [part/parts], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
import { at, film } from "./figure.mjs";

const [out, width = "1080", step = "1", part = "0/1"] = process.argv.slice(2);
// [second, turn, rise, zoom]
const CAMERA = [[0, -0.5, 0.1, 1.04], [2.2, 0.35, 0.14, 1.0], [4.2, 0.95, 0.16, 1.0], [6.6, 1.35, 0.14, 1.0], [8.5, 0.45, 0.1, 1.04]];
const smooth = (a, b, v) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const INK = "#2a2420", RED = "#d9482b";
const STRANDS = [[0.06, 0.8, 0.2], [0.29, 0.62, 0.02], [0.16, 0.6, -0.3]];

await film({
  out, width: Number(width), step: Number(step), frames: 255, scene: "strands.html?hair=grown", part: part.split("/").map(Number),
  optionsAt: (t) => {
    const [turn, rise, zoom] = at(CAMERA, t), shut = smooth(4.3, 5.5, t), over = smooth(4.4, 5.5, t) * (1 - smooth(7.0, 7.9, t));
    const drawn = [], dots = [], line = { soft: 0, paint: 1, ink: INK, thick: 4 };
    [[{ shape: "over", at: 0 }, 0.5], [{ shape: "over", at: 0.25 }, 1.0], [{ shape: "round", at: 0.62, level: 0.44 }, 1.5]].forEach(([shape, wait], i) => {
      const to = smooth(wait, wait + 1.3, t), from = smooth(6.7 + i * 0.12, 7.6 + i * 0.12, t), m = { ...shape, cut: shut, gap: 0.02 };
      if (to > from) drawn.push({ ...line, ...m, from, to, lift: 0.006 * shut });
      if (to > 0 && to < 1) dots.push({ ...m, t: to, size: 22, ink: INK });
    });
    STRANDS.forEach((from3, i) => {
      const to = smooth(2.5 + i * 0.28, 3.5 + i * 0.28, t), from = smooth(6.5 + i * 0.1, 7.3 + i * 0.1, t), m = { shape: "hair", from3, over: 1 };
      if (to <= from) return;
      // What stays of the strand turns to ink, what goes stays red
      drawn.push({ ...line, ...m, from, to, lose: shut, thick: 8, ink: RED });
      if (shut) drawn.push({ ...line, ...m, from, to, keep: 1, thick: 8, alpha: shut });
      dots.push({ ...m, t: from, size: 20, ink: "#ffffff" }, { ...m, t: to, size: 26, ink: RED });
      if (shut && from < 0.25) dots.push({ ...m, size: 26 * shut, ink: INK });
    });
    return { turn, rise, zoom, aim: [0, 0.2, 0], excess: over, thin: 0.975 * over, hot: "#ff6a4c", drawn, dots };
  },
});
