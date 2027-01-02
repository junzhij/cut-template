// Draws the sample take of blocks/gesture-cards: the stand-in of mannequin.html moves a hand across
// the frame and ends with an open palm. Slow, about twenty minutes without a graphics card.
// node scripts/art/deal.mjs <folder for the frames> [width] [every nth frame], then
// ffmpeg -framerate 30 -i <folder>/%03d.png -c:v libx264 -pix_fmt yuv420p take.mp4
// It prints where the palm is in every frame, in 1080 x 1920; the template needs three of those.
import { at, film } from "./figure.mjs";

const [out, width = "720", step = "1"] = process.argv.slice(2);
const Z = 0.84, OFF = [0.02, -0.2];

// [second, fingertips, where they point, where the palm looks, head turn, head tilt]
const ARM = [
  [0.0, [0.0, -0.66, 0.88], [-0.9, 0.2, 0.2], [0, -0.4, -1], -0.05, 0.02],
  [0.38, [-0.62, -0.5, 0.86], [-0.95, 0.2, 0.1], [0, -0.5, -1], -0.3, 0.08],
  [0.5, [-0.64, -0.49, 0.87], [-0.95, 0.22, 0.12], [0, -0.5, -1], -0.31, 0.085],
  [0.8, [-0.05, -0.44, 1.0], [-0.7, 0.5, 0.35], [0.3, -0.7, -0.5], -0.1, 0.03],
  [0.98, [0.45, -0.4, 1.0], [-0.15, 0.6, 0.6], [0.3, 0.4, -0.6], 0.06, -0.02],
  [1.2, [1.0, -0.4, 0.78], [0.7, 0.35, 0.5], [-0.1, 0.9, 0.3], 0.2, -0.07],
  [1.4, [1.08, -0.45, 0.74], [0.78, 0.26, 0.5], [-0.1, 0.9, 0.3], 0.2, -0.07],
  [1.75, [1.04, -0.48, 0.75], [0.76, 0.24, 0.5], [-0.1, 0.9, 0.3], 0.08, -0.03],
  [2.7, [1.02, -0.46, 0.76], [0.74, 0.27, 0.5], [-0.1, 0.9, 0.3], -0.02, 0.01],
  [4.2, [1.04, -0.49, 0.75], [0.76, 0.24, 0.5], [-0.1, 0.9, 0.3], 0.02, 0],
];
const palm = (seconds) => {
  const [tip, up] = at(ARM, seconds);
  const long = Math.hypot(...up);
  const [x, y, z] = tip.map((value, axis) => value - (0.3 * up[axis]) / long);
  const near = 540 / (Z * (1 + 0.133 * (5.2 - z)));
  return [540 + (x - OFF[0]) * near, 960 - (y - OFF[1]) * near].map(Math.round);
};
for (let frame = 0; frame < 45; frame += 3) console.log((frame / 30).toFixed(2), palm(frame / 30).join(","));

await film({
  out,
  width: Number(width),
  step: Number(step),
  frames: 120,
  optionsAt: (seconds) => {
    const [tip, up, face, yaw, tilt] = at(ARM, seconds);
    return {
      pose: -2, fold: 0.35, Z, off: OFF, cloth: [0.05, 0.07, 0.13], hair: [0.045, 0.04, 0.04],
      arm: { tip, up, face }, yaw, tilt, lift: 0.3, fringe: 0.1, swing: 0.3 - yaw * 0.25,
    };
  },
});
