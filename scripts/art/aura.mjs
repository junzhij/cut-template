// Draws the take of blocks/before-cut-aura: the grown-out hair of strands.html is scanned, lights
// up, is caged, and the cage closes on the cut to come while the hair outside it glows.
// node scripts/art/aura.mjs <folder for the frames> [width] [every nth frame] [part/parts], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
import { at, film } from "./figure.mjs";

const [out, width = "1080", step = "1", part = "0/1"] = process.argv.slice(2);
// [second, turn, rise, zoom]
const CAMERA = [[0, -0.75, 0.16, 0.9], [1.2, -0.45, 0.12, 0.98], [3, 0.55, 0.12, 1.02], [5, 1.9, 0.3, 0.96], [7, 4.4, 0.26, 0.96], [8.6, 5.95, 0.1, 1.02], [10, 6.55, 0.08, 1.06]];
const smooth = (a, b, v) => { const t = Math.min(Math.max((v - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const GOLD = "#ffc878", PEARL = "#e6ecff", ICE = "#6fb4e8", ROSE = "#ff7a66";

await film({
  out, width: Number(width), step: Number(step), frames: 300, scene: "strands.html?hair=grown", part: part.split("/").map(Number),
  optionsAt: (t) => {
    const [turn, rise, zoom] = at(CAMERA, t);
    const scanned = smooth(1.1, 2.9, t), leave = smooth(8.1, 9.2, t), scan = leave > 0 ? mix(-0.2, 1.1, leave) : mix(1.05, -0.2, scanned);
    const shut = smooth(5.2, 6.5, t), over = smooth(5.3, 6.4, t) * (1 - smooth(7.9, 8.8, t)), close = smooth(7.7, 8.5, t);
    const drawn = [];
    // The scanner: a bright ring with a fainter one on either side
    const beam = smooth(0.9, 1.2, t) * (1 - smooth(2.75, 3.05, t));
    if (beam) [[0, 0.6, 7, 1], [0.035, 0.57, 3, 0.5], [-0.035, 0.57, 3, 0.5]].forEach(([y, size, thick, alpha]) => drawn.push({ shape: "ring", y: scan + y, size, thick, alpha: alpha * beam, ink: GOLD }));
    // Three slow orbits
    [[0.25, 0.1, 0.72, 0], [-0.35, 0.25, 0.79, 0.4], [0.1, -0.4, 0.86, 0.7]].forEach(([tilt, roll, size, spin], i) => {
      const to = smooth(0.2 + i * 0.25, 1.9 + i * 0.25, t), from = smooth(8.2 + i * 0.1, 9.5, t);
      if (to > from) drawn.push({ shape: "ring", y: 0.45, size, tilt, roll, spin: spin + t * 0.11 * (i % 2 ? -1 : 1), from, to, thick: 3.5, alpha: 0.55, spark: 1, ink: i ? PEARL : GOLD });
    });
    // The cage: first around the hair as it is, then around the cut
    for (let i = 0; i < 28; i++) {
      const wait = 3.3 + ((i * 11) % 28) * 0.035, to = smooth(wait, wait + 1, t), from = smooth(0, 1, close);
      if (to > from) drawn.push({ shape: "down", at: i / 28, cut: shut, gap: 0.02, from, to, thick: 3.5, alpha: mix(0.5, 0.8, shut), spark: to < 1 ? 1.4 : 0, lift: 0.006 * shut, ink: i % 4 ? ICE : GOLD });
    }
    for (let i = 1; i < 8; i++) {
      const wait = 3.5 + i * 0.13, to = smooth(wait, wait + 0.9, t), from = smooth(0, 1, close);
      if (to > from) drawn.push({ shape: "round", at: i * 0.13, level: 0.09 + i * 0.075, cut: shut, gap: 0.02, from, to, thick: 3.5, alpha: mix(0.45, 0.7, shut), spark: to < 1 ? 1.4 : 0, lift: 0.006 * shut, ink: ICE });
    }
    return {
      turn, rise, zoom, aim: [0, 0.2, 0], inner: "#1c2436", outer: "#05070c", skin: "#59627a", sun: [-0.7, 0.5, 0.7], dim: mix(0.75, 0.35, leave) ,
      scan, wake: t > 1 ? 1 : 0, comb: 0.5 * smooth(2.8, 3.3, t) * (1 - smooth(4.6, 5.2, t)), run: t > 2.9 && t < 5.3 ? ((t - 2.9) / 1.2) % 1 * 1.25 : -1,
      excess: over, ember: 1, thin: 0.965 * over, cool: "#2a78c8", warm: "#ffc070", hot: ROSE,
      dust: { ink: shut > 0.5 ? "#ffb89a" : "#ffd79a", time: t, gather: smooth(0, 1.8, t) * (1 - smooth(8.3, 10, t)), alpha: smooth(0, 0.5, t) * (1 - smooth(8.8, 9.9, t)), fall: smooth(6, 8.4, t) },
      drawn, bloom: 0.65,
    };
  },
});
