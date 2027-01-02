// Shared by the scripts that film the stand-in of mannequin.html
import { existsSync, mkdirSync } from "node:fs";
import { chromium } from "playwright";

// Passes through every key without overshooting
export const at = (keys, t) => {
  const i = Math.max(0, Math.min(keys.length - 2, keys.findLastIndex((key) => key[0] <= t)));
  const [p, a, b, n] = [keys[Math.max(i - 1, 0)], keys[i], keys[i + 1], keys[Math.min(i + 2, keys.length - 1)]];
  const u = Math.min((t - a[0]) / (b[0] - a[0]), 1);
  const ease = (P, A, B, N) => {
    const slope = (l, lt, m, mt, r, rt) => {
      const left = (m - l) / (mt - lt || 1), right = (r - m) / (rt - mt || 1);
      return left * right <= 0 ? 0 : (2 * left * right) / (left + right);
    };
    const h = b[0] - a[0], s0 = slope(P, p[0], A, a[0], B, b[0]) * h, s1 = slope(A, a[0], B, b[0], N, n[0]) * h;
    return A * (2 * u ** 3 - 3 * u * u + 1) + s0 * (u ** 3 - 2 * u * u + u) + B * (3 * u * u - 2 * u ** 3) + s1 * (u ** 3 - u * u);
  };
  return a.slice(1).map((value, k) => Array.isArray(value)
    ? value.map((_, axis) => ease(p[k + 1][axis], value[axis], b[k + 1][axis], n[k + 1][axis]))
    : ease(p[k + 1], value, b[k + 1], n[k + 1]));
};

// Draws frame after frame into <folder>/000.png and on; frames that are already there are kept,
// so a stopped run goes on where it was. optionsAt(seconds) gives the options of draw().
// cutout leaves the wall out and keeps the ground transparent.
export async function film({ out, width, step = 1, frames, optionsAt, cutout = false }) {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
  });
  const page = await browser.newPage({ viewport: { width, height: (width * 16) / 9 } });
  page.setDefaultTimeout(0);
  await page.goto(`${new URL("mannequin.html", import.meta.url)}?w=${width}${cutout ? "&layer=cutout" : ""}`);
  await page.addStyleTag({ content: `#c{width:${width}px!important}` });
  for (let frame = 0; frame < frames; frame += step) {
    const path = `${out}/${String(frame).padStart(3, "0")}.png`;
    if (existsSync(path)) continue;
    await page.evaluate((options) => window.draw(options), optionsAt(frame / 30));
    await page.screenshot({ path, omitBackground: cutout });
  }
  await browser.close();
}
