// Draws the take of blocks/haircut-sections: the haircut of strands.html comes apart into its
// sections and goes back together while the camera walks once around the head.
// node scripts/art/sections.mjs <folder for the frames> [width] [every nth frame] [part/parts], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
// With "track" as the width it prints where the marked points are, ten times a second.
import { at, film, track } from "./figure.mjs";

const [out, width = "1080", step = "1", part = "0/1"] = process.argv.slice(2);
// [second, turn, rise, zoom, height the camera looks at]
const CAMERA = [
  [0, -0.8, 0.08, 1.02, 0.22], [1.5, 0.1, 0.1, 1.05, 0.22], [2.5, 0.5, 0.18, 0.82, 0.13], [4.2, 0.7, 0.2, 0.84, 0.13],
  [4.75, 0.98, 0.4, 0.84, 0.16], [5.9, 1.1, 0.42, 0.85, 0.16], [6.45, 1.45, 0.14, 0.86, 0.12], [7.6, 1.62, 0.14, 0.87, 0.12],
  [8.2, 2.84, 0.16, 0.85, 0.12], [9.3, 3.02, 0.16, 0.86, 0.12], [10.6, 6.5, 0.1, 1.02, 0.22], [11.5, 6.72, 0.08, 1.07, 0.22],
];
const OUT = [[0, 0.07, 0.34], [0, 0.32, 0], [-0.28, 0.02, 0], [0.28, 0.02, 0], [0, 0.03, -0.32]];
const LEAVE = [1.6, 1.68, 1.8, 1.8, 1.9], BACK = [10.02, 9.9, 9.72, 9.72, 9.6];
const TURN = [[2.5, 4.2], [4.2, 5.9], [5.9, 7.6], [5.9, 7.6], [7.6, 9.3]]; // when each section is talked about
const TINT = ["#dc5a3e", "#d9a845", "#5a98b4", "#5a98b4", "#86a46c"];
const clamp = (v) => Math.min(Math.max(v, 0), 1), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const apart = (i, t) => {
  const go = 1 - (1 - clamp((t - LEAVE[i]) / 0.8)) ** 4, home = clamp((t - BACK[i]) / 0.55);
  return go * (1 - home ** 3) * (1 + 0.16 * spot(i, t));
};
const spot = (i, t) => smooth(TURN[i][0] - 0.05, TURN[i][0] + 0.3, t) * (1 - smooth(TURN[i][1] - 0.05, TURN[i][1] + 0.25, t));
const MIDDLE = [[0.1, 0.84, 0.4], [0.06, 0.98, 0.02], [-0.4, 0.58, 0], [0.4, 0.58, 0.02], [0.02, 0.6, -0.46]];

const optionsAt = (t) => {
  const [turn, rise, zoom, height] = at(CAMERA, t);
  const away = OUT.map((v, i) => v.map((n) => n * apart(i, t)));
  const open = smooth(1.7, 2.3, t) * (1 - smooth(9.7, 10.1, t));
  return {
    turn, rise, zoom, aim: [0, height, 0], away, seam: open * 0.95, stubble: 0.85 * (1 - open), shade: 1 - 0.82 * open, tint: TINT, mark: OUT.map((_, i) => 0.46 * spot(i, t)),
    points: MIDDLE.map((p, i) => p.map((n, axis) => n + away[i][axis])),
  };
};

if (width === "track") {
  for (const [i, from, to] of TURN.slice(0, 5).map(([from], i) => [i, from, from + 1.7]).filter(([i]) => i !== 2)) {
    const seconds = Array.from({ length: Math.round((to - from) * 10) + 1 }, (_, k) => from + k / 10);
    console.log(i, from, (await track("strands.html", seconds, optionsAt)).map((points) => points[i].join(",")).join(" "));
  }
} else {
  await film({ out, width: Number(width), step: Number(step), frames: 345, scene: "strands.html", part: part.split("/").map(Number), optionsAt });
}
