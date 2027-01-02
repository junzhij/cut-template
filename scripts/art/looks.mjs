// Draws the three sample pictures of blocks/looks-lineup: the stand-in of mannequin.html with three
// haircuts and outfits, cut out on transparent ground.
// node scripts/art/looks.mjs <folder for the pictures> [width], then
// ffmpeg -i <folder>/000.png -c:v libwebp -quality 88 look-1.webp
import { film } from "./figure.mjs";

const [out, width = "1080"] = process.argv.slice(2);
const LOOKS = [
  { pose: 0, yaw: -0.22, tilt: 0.1, cloth: [0.04, 0.046, 0.06], hair: [0.045, 0.04, 0.04] },
  {
    pose: -2, yaw: 0.12, tilt: -0.06, cloth: [0.36, 0.33, 0.28], hair: [0.1, 0.055, 0.032], lift: 0.4, fringe: 0.5, swing: -0.15,
    arm: { tip: [0.3, 0.2, 0.66], up: [-0.45, 0.8, 0.3], face: [0, 0.3, -1] },
  },
  { pose: 1, yaw: 0.25, tilt: -0.04, cloth: [0.045, 0.12, 0.085], hair: [0.3, 0.19, 0.09], lift: 1.1, fringe: -1 },
];
await film({
  out,
  width: Number(width),
  frames: LOOKS.length,
  cutout: true,
  optionsAt: (seconds) => ({ fold: 0.1, Z: 0.86, off: [0, -0.24], ...LOOKS[Math.round(seconds * 30)] }),
});
