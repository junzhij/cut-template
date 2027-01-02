// Draws the take of blocks/hair-flow: on the haircut of strands.html, lines run from the crown to
// the hairline, then the hair is coloured by its length, then it is simply hair again.
// node scripts/art/flow.mjs <folder for the frames> [width] [every nth frame] [part/parts], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
// With "track" as the width it prints where the marked points are, ten times a second.
import { at, film, track } from "./figure.mjs";

const [out, width = "1080", step = "1", part = "0/1"] = process.argv.slice(2);
// [second, turn, rise, zoom, height the camera looks at]
const CAMERA = [
  [0, 2.75, 0.62, 1.1, 0.4], [1.3, 2.9, 0.78, 1.2, 0.42], [2.6, 4.1, 0.6, 1.08, 0.32], [3.8, 5.55, 0.3, 1.02, 0.22], [5.0, 5.95, 0.16, 1.02, 0.18],
  [6.2, 7.2, 0.14, 1.0, 0.18], [7.4, 7.75, 0.14, 1.0, 0.18], [8.4, 6.95, 0.1, 1.06, 0.2], [9.5, 6.75, 0.08, 1.1, 0.2],
];
const smooth = (a, b, v) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const MARKS = [[0.08, 0.84, -0.3], [0.12, 0.84, 0.35], [-0.385, 0.56, 0.02], [0.37, 0.48, 0.0], [0.14, 0.7, 0.39]];
const optionsAt = (t) => {
  const [turn, rise, zoom, height] = at(CAMERA, t);
  return {
    turn, rise, zoom, aim: [0, height, 0], points: MARKS, inner: "#2c2622", outer: "#0e0c0b", line: "#e8953a", line2: "#fff1d6",
    dim: 0.8 * smooth(0, 0.5, t) * (1 - smooth(4.9, 5.5, t)), heat: smooth(5.1, 5.8, t) * (1 - smooth(7.5, 8.2, t)) * 0.92,
    flow: 1.02 * smooth(1.1, 4.0, t), flowFrom: -0.1 + 1.25 * smooth(4.5, 5.5, t), flowAlpha: 0.95, pulse: t * 0.55,
  };
};

if (width === "track") {
  for (const [i, from, to] of [[0, 0.3, 1.9], [1, 3.2, 4.8], [2, 3.2, 4.8], [3, 5.6, 7.5], [4, 5.6, 7.5]]) {
    const seconds = Array.from({ length: Math.round((to - from) * 10) + 1 }, (_, k) => from + k / 10);
    console.log(i, from, (await track("strands.html", seconds, optionsAt)).map((points) => points[i].join(",")).join(" "));
  }
} else {
  await film({ out, width: Number(width), step: Number(step), frames: 285, scene: "strands.html", part: part.split("/").map(Number), optionsAt });
}
