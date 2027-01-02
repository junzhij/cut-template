// Draws the sample take of blocks/hair-sweep-ramp: the stand-in of mannequin.html runs a hand through
// its hair, already retimed with the curve of recipes/speed-ramp-gesture (2x, 0.3x, 2x). Slow, about
// half an hour without a graphics card.
// node scripts/art/sweep.mjs <folder for the frames> [width] [every nth frame], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
import { at, film } from "./figure.mjs";

const [out, width = "900", step = "1"] = process.argv.slice(2);

// Seconds as filmed: the slow window, the speeds outside and inside it, and how soft its edges are
const FROM = 1.0, TO = 1.7, FAST = 2, SLOW = 0.3, EDGE = 0.05;
const soft = (t, at) => EDGE * Math.log(1 + Math.exp((t - at) / EDGE));
const shown = (t) => t / FAST + (1 / SLOW - 1 / FAST) * (soft(t, FROM) - soft(t, TO));
const filmed = (at) => {
  let low = 0, high = 9;
  for (let i = 0; i < 40; i++) shown((low + high) / 2) < at ? (low = (low + high) / 2) : (high = (low + high) / 2);
  return low;
};

// [second as filmed, fingertips, where they point, where the palm looks, head turn, head tilt]
const ARM = [
  [0.0, [0.08, 0.16, 0.68], [-0.45, 0.8, 0.3], [0, 0.3, -1], -0.2, 0.1],
  [0.3, [0.08, 0.17, 0.68], [-0.45, 0.8, 0.3], [0, 0.3, -1], -0.18, 0.09],
  [0.8, [-0.16, 0.56, 0.7], [-0.45, 0.9, 0.05], [0, -0.1, -1], -0.06, 0.01],
  [1.0, [-0.19, 0.74, 0.66], [-0.45, 0.9, -0.05], [0, -0.1, -1], -0.03, -0.02],
  [1.2, [-0.05, 1.02, 0.5], [-0.4, 0.85, -0.25], [0, -0.3, -1], 0.05, -0.08],
  [1.38, [0.2, 1.1, 0.24], [-0.3, 0.8, -0.45], [-0.2, -0.4, -1], 0.14, -0.12],
  [1.55, [0.46, 0.86, 0.24], [-0.1, 0.95, -0.2], [-1, 0, -0.5], 0.13, -0.09],
  [1.8, [0.54, 0.42, 0.5], [-0.15, 0.95, 0.1], [-1, 0, -0.4], 0.04, -0.03],
  [2.15, [0.34, 0.16, 0.68], [-0.35, 0.85, 0.25], [-0.5, 0.1, -1], -0.04, 0.02],
  [2.6, [0.24, 0.1, 0.7], [-0.4, 0.8, 0.3], [-0.2, 0.2, -1], -0.06, 0.03],
  [3.0, [0.24, 0.1, 0.7], [-0.4, 0.8, 0.3], [-0.2, 0.2, -1], -0.06, 0.03],
];
// [second as filmed, volume, how low the fringe hangs, how far its locks swing]
const HAIR = [
  [0.0, 0, 0.6, -0.22], [0.95, 0, 0.6, -0.2], [1.05, 0.15, 0.3, 0.3], [1.2, 0.85, -0.6, 1.45],
  [1.38, 1.15, -1, 1.75], [1.52, 1.05, -0.8, 1.6], [1.64, 0.75, -0.3, 0.9], [1.74, 0.55, 0.05, 0.15],
  [1.84, 0.5, 0.15, 0.38], [1.96, 0.5, 0.1, 0.24], [2.1, 0.5, 0.1, 0.3], [3.0, 0.5, 0.1, 0.3],
];
await film({
  out,
  width: Number(width),
  step: Number(step),
  frames: 99,
  optionsAt: (seconds) => {
    const t = filmed(seconds);
    const [tip, up, face, yaw, tilt] = at(ARM, t);
    const [lift, fringe, swing] = at(HAIR, t);
    return {
      pose: -1, fold: 0.35, Z: 0.8, off: [0.02, -0.16], cloth: [0.045, 0.12, 0.085], hair: [0.1, 0.055, 0.032],
      arm: { tip, up, face }, lock: [tip[0], 0.85, 0.2], yaw, tilt, lift, fringe, swing,
    };
  },
});
