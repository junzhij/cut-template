// Renders preview/poster.webp and preview/preview.mp4 for every template, or for the names given.
// Needs `npm install` and ffmpeg. `--art` also redraws the sample picture and footage.
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const GSAP = join(dirname(require.resolve("gsap/package.json")), "dist/gsap.min.js");
const FONTS = dirname(require.resolve("@fontsource/noto-sans-sc/package.json"));
const ORIGIN = "http://templates.local";
const FPS = 30;
const MIME = { ".html": "text/html", ".css": "text/css", ".webp": "image/webp", ".woff2": "font/woff2" };

const args = process.argv.slice(2);
const names = args.filter((arg) => !arg.startsWith("--"));
const ffmpeg = (...rest) => execFileSync("ffmpeg", ["-v", "error", "-y", ...rest]);

const browser = await chromium.launch();

async function open(path, width, height, scale) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await context.newPage();
  page.on("pageerror", (err) => {
    throw err;
  });
  // Everything is answered from disk, so a preview never depends on the network
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith("/gsap.min.js")) return route.fulfill({ path: GSAP });
    const fonts = url.pathname.startsWith("/~fonts/");
    const base = fonts ? FONTS : ROOT;
    const file = resolve(base, `.${decodeURIComponent(fonts ? url.pathname.slice(7) : url.pathname)}`);
    if (url.origin !== ORIGIN || !file.startsWith(base + sep) || !existsSync(file)) return route.abort();
    return route.fulfill({ path: file, contentType: MIME[extname(file)] });
  });
  await page.goto(`${ORIGIN}/${path}`);
  for (const weight of [400, 700, 900]) await page.addStyleTag({ url: `${ORIGIN}/~fonts/${weight}.css` });
  await page.addStyleTag({ content: "body{margin:0}" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function record(page, duration, output, seek, extra) {
  const encoder = spawn(
    "ffmpeg",
    ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", ...extra, output],
    { stdio: ["pipe", "inherit", "inherit"] },
  );
  const done = new Promise((ok, fail) =>
    encoder.on("close", (code) => (code === 0 ? ok() : fail(new Error(`ffmpeg exited with ${code}`)))),
  );
  for (let frame = 0; frame < Math.round(duration * FPS); frame++) {
    await seek(frame / FPS, frame);
    const shot = await page.screenshot({ type: "jpeg", quality: 92 });
    if (!encoder.stdin.write(shot)) await new Promise((ok) => encoder.stdin.once("drain", ok));
  }
  encoder.stdin.end();
  await done;
}

const H264 = ["-c:v", "libx264", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart"];

async function drawArt() {
  const shot = await open("scripts/art/screenshot.html", 1280, 800, 1.5);
  const png = join(tmpdir(), "cut-template-shot.png");
  await shot.screenshot({ path: png });
  ffmpeg("-i", png, "-quality", "88", join(ROOT, "blocks/product-launch-hero/assets/screenshot.webp"));
  rmSync(png);
  await shot.context().close();

  const speaker = await open("scripts/art/speaker.html", 1080, 1920, 2 / 3);
  await record(
    speaker,
    15,
    join(ROOT, "blocks/talking-head-pack/assets/speaker.mp4"),
    (t) => speaker.evaluate((time) => window.seek(time), t),
    // A silent sound track, so that footage put in its place keeps its own voice
    ["-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-shortest", ...H264, "-crf", "27", "-g", "30", "-c:a", "aac", "-b:a", "32k"],
  );
  await speaker.context().close();
}

async function renderTemplate(name) {
  const dir = join(ROOT, "blocks", name);
  const { dimensions, duration } = JSON.parse(readFileSync(join(dir, "registry-item.json"), "utf8"));
  const { width, height } = dimensions;
  const page = await open(`blocks/${name}/${name}.html`, width, height, 960 / Math.max(width, height));

  // This browser may not decode H.264, so footage is swapped for stills taken by ffmpeg
  const frames = mkdtempSync(join(tmpdir(), "cut-template-"));
  const video = await page.evaluate(() => document.querySelector("video")?.getAttribute("src") ?? null);
  if (video) {
    ffmpeg("-i", join(dir, video), "-vf", `fps=${FPS}`, "-q:v", "3", join(frames, "%05d.jpg"));
    await page.evaluate(() => {
      const el = document.querySelector("video");
      const img = document.createElement("img");
      for (const { name: key, value } of [...el.attributes]) if (key !== "src") img.setAttribute(key, value);
      el.replaceWith(img);
    });
  }
  const stills = readdirSync(frames).sort();

  const seek = async (time, frame) => {
    const still = video ? readFileSync(join(frames, stills[Math.min(frame, stills.length - 1)]), "base64") : null;
    await page.evaluate(
      async ({ time, still, name }) => {
        const img = still && document.querySelector("img.clip");
        if (img) {
          img.src = `data:image/jpeg;base64,${still}`;
          await img.decode();
        }
        window.__timelines[name].time(time);
        for (const clip of document.querySelectorAll(".clip")) {
          const start = Number(clip.dataset.start);
          const shown = time >= start && time < start + Number(clip.dataset.duration);
          clip.style.visibility = shown ? "visible" : "hidden";
        }
      },
      { time, still, name },
    );
  };

  const posterTime = await page.evaluate(() => Number(document.querySelector("[data-poster-time]").dataset.posterTime));
  const png = join(frames, "poster.png");
  await seek(posterTime, Math.round(posterTime * FPS));
  await page.screenshot({ path: png });
  ffmpeg("-i", png, "-quality", "86", join(dir, "preview/poster.webp"));
  await record(page, duration, join(dir, "preview/preview.mp4"), seek, [...H264, "-crf", "25", "-g", "60"]);
  rmSync(frames, { recursive: true });
  await page.context().close();
}

try {
  if (args.includes("--art")) await drawArt();
  const all = JSON.parse(readFileSync(join(ROOT, "registry.json"), "utf8")).items.map((item) => item.name);
  for (const name of names.length > 0 ? names : all) {
    await renderTemplate(name);
    console.log(`rendered ${name}`);
  }
} finally {
  await browser.close();
}
