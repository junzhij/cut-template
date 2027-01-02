// Draws the two sample takes of blocks/same-spot-reveal: the stand-in of mannequin.html turns its
// head with grown-out hair, and goes on turning with the haircut. The second take is framed a
// little differently on purpose, as two real shots would be. Slow, about fifteen minutes without
// a graphics card.
// node scripts/art/reveal.mjs <folder for the frames> [width] [every nth frame], then for before and after
// ffmpeg -framerate 30 -i <folder>/before/%03d.png -c:v libx264 -pix_fmt yuv420p before.mp4
// It prints where the eyes are at the cut, in 1080 x 1920, the way the template takes them.
import { at, film } from "./figure.mjs";

const [out, width = "720", step = "1"] = process.argv.slice(2);
const CUT = 1.5;
const FRAMING = { before: { Z: 0.7, off: [-0.03, -0.02] }, after: { Z: 0.76, off: [0.03, -0.06] } };

// [second, head turn, head tilt, how far the long hair trails]
const TURN = [
  [0.0, 0.04, 0.02, 0], [0.55, -0.04, 0.03, 0], [1.05, -0.4, 0.09, 0.06], [1.22, -0.46, 0.09, 0.02],
  [1.5, 0, 0, -0.3], [1.78, 0.48, -0.08, 0], [1.95, 0.46, -0.07, 0], [2.45, 0.1, -0.02, 0], [3.1, 0, 0.01, 0], [4.1, -0.06, 0.02, 0],
];
for (const [name, { Z, off }] of Object.entries(FRAMING)) {
  const near = 540 / (Z * (1 + 0.133 * 4.7));
  console.log(name, [540 + (-0.05 - off[0]) * near, 960 - (0.48 - off[1]) * near, 0.275 * near].map(Math.round).join(","));
}
const look = { pose: 1, fold: 0.1, cloth: [0.045, 0.07, 0.13], hair: [0.06, 0.045, 0.038] };
const take = (name, from, frames, options) => film({
  out: `${out}/${name}`, width: Number(width), step: Number(step), frames,
  optionsAt: (seconds) => {
    const [yaw, tilt, sway] = at(TURN, from + seconds);
    return { ...look, ...FRAMING[name], yaw, tilt, sway, ...options };
  },
});
await take("before", 0, CUT * 30, { grown: 1, fringe: 1.1 });
await take("after", CUT, (4 - CUT) * 30, { lift: 1.1, fringe: -0.8 });
