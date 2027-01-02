// Draws the four sample takes of blocks/camera-relay: the stand-in of mannequin.html, each time with
// its own camera move. Slow, about ten minutes without a graphics card.
// node scripts/art/takes.mjs <folder for the frames>, then for each take N from 0 to 3:
// ffmpeg -framerate 30 -i <folder>/N_%02d.png -c:v libx264 -pix_fmt yuv420p take.mp4
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const FRAMES = 24;
const WIDTH = 720;
const out = process.argv[2];
const TAKES = [
  { Z: [0.9, 0.8], off: [[0.07, -0.2], [0.05, -0.17]], pose: 1, yaw: [-0.05, -0.28], tilt: [0.03, 0.08], cloth: [0.04, 0.046, 0.06], hair: [0.045, 0.04, 0.04] },
  { Z: [0.82, 0.68], off: [[-0.06, -0.13], [-0.02, -0.1]], pose: 0, yaw: [-0.3, -0.18], tilt: [0.12, 0.15], cloth: [0.3, 0.055, 0.035], hair: [0.045, 0.04, 0.04] },
  { Z: [0.67, 0.79], off: [[0.08, -0.13], [0.03, -0.17]], pose: 0, yaw: [0.1, 0.28], tilt: [-0.02, -0.07], cloth: [0.045, 0.12, 0.085], hair: [0.16, 0.085, 0.045] },
  { Z: [0.77, 0.9], off: [[-0.05, -0.22], [0, -0.2]], pose: 1, yaw: [0.25, 0.05], tilt: [-0.06, 0], cloth: [0.36, 0.33, 0.28], hair: [0.16, 0.085, 0.045] },
];

const mix = ([a, b], t) => a + (b - a) * t;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({ viewport: { width: WIDTH, height: (WIDTH * 16) / 9 } });
page.setDefaultTimeout(0);
await page.goto(`${new URL("mannequin.html", import.meta.url)}?w=${WIDTH}`);
await page.addStyleTag({ content: `#c{width:${WIDTH}px!important}` });
for (const [index, take] of TAKES.entries()) {
  for (let frame = 0; frame < FRAMES; frame++) {
    const t = frame / (FRAMES - 1);
    const options = {
      ...take,
      fold: 0.35,
      Z: mix(take.Z, t),
      off: [0, 1].map((axis) => mix([take.off[0][axis], take.off[1][axis]], t)),
      yaw: mix(take.yaw, t),
      tilt: mix(take.tilt, t),
    };
    await page.evaluate((o) => window.draw(o), options);
    await page.screenshot({ path: `${out}/${index}_${String(frame).padStart(2, "0")}.png` });
  }
}
await browser.close();
