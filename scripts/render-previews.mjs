// Renders preview/poster.webp and preview/preview.mp4 for every template, or for the names given.
// Needs `npm install` and ffmpeg. `--art` also redraws the sample pictures and footage,
// `--salon` and `--scenes` only the salon and the general templates' pictures,
// of the templates named if there are any.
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

const wanted = ([file]) => names.length === 0 || names.includes(file.split("/")[0]);

async function drawSalon() {
  for (const [file, query, width, height] of SALON.filter(wanted)) await salon(query, width, height, join(ROOT, "blocks", file));
}

async function drawScenes() {
  for (const [file, query, width, height] of SCENES.filter(wanted)) await salon(query, width, height, join(ROOT, "blocks", file));
}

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

// The salon templates' sample pictures: [file, query of salon.html, width, height]
const SALON = [
  ["mirror-wipe-reveal/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["chair-spin-reveal/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=324&y=330&s=0.85", 648, 808],
  ["chair-spin-reveal/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=warm&x=324&y=350&s=0.85", 648, 808],
  ["stylist-card/assets/stylist.webp", "hair=crop&tone=black&shirt=olive&wall=green&x=430&y=640&s=1.1&smile=1", 1080, 1920],
  ["before-after-slider/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["before-after-slider/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["hair-detail-zoom/assets/detail.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=330&y=900&s=3", 800, 800],
  ["hairstyle-picks/assets/style-1.webp", "hair=curtain&tone=brown&shirt=denim&wall=warm&x=300&y=330&s=0.95", 600, 800],
  ["hairstyle-picks/assets/style-2.webp", "hair=crop&tone=ash&shirt=rust&wall=blue&x=300&y=330&s=0.95", 600, 800],
  ["hairstyle-picks/assets/style-3.webp", "hair=curly&tone=copper&shirt=olive&wall=green&x=300&y=350&s=0.95", 600, 800],
  ["hairstyle-picks/assets/style-4.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=290&y=380&s=0.95", 600, 800],
  ["reference-card/assets/reference.webp", "hair=quiff&tone=brown&shirt=denim&wall=warm&x=370&y=480&s=1.15", 760, 1013],
  ["heygen-curtain-reveal/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-torn-paper-rip/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-torn-paper-rip/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-halftone-dissolve/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-halftone-dissolve/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-focus-rack/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-focus-rack/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-iris-reveal/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-iris-reveal/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-spring-stack-shuffle/assets/work-1.webp", "hair=curtain&tone=brown&shirt=denim&wall=warm&x=360&y=420&s=1.1", 720, 1000],
  ["heygen-spring-stack-shuffle/assets/work-2.webp", "hair=crop&tone=ash&shirt=rust&wall=blue&x=360&y=420&s=1.1", 720, 1000],
  ["heygen-spring-stack-shuffle/assets/work-3.webp", "hair=curly&tone=copper&shirt=olive&wall=green&x=360&y=440&s=1.1", 720, 1000],
  ["heygen-spring-stack-shuffle/assets/work-4.webp", "hair=bob&tone=black&shirt=knit&wall=grey&x=360&y=420&s=1.1&smile=1", 720, 1000],
  ["heygen-whip-pan-cut/assets/before.webp", "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25", 1080, 1920],
  ["heygen-whip-pan-cut/assets/after.webp", "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25", 1080, 1920],
];
// The general templates' sample pictures: [file, query of scenes.html, width, height]
const SCENES = [
  ["heygen-paper-collage-reveal/assets/photo.webp", "scene=cup&tone=red", 1080, 1920],
  ["heygen-light-sweep-pass/assets/photo.webp", "scene=cup&tone=dark&wall=%23807566&floor=%23443629", 1080, 1920],
];

// A transparent template is previewed over a drawn client: the picture, and the one that
// replaces it at `cut` seconds
const BEFORE = "hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25";
const CURTAIN = "hair=curtain&tone=black&shirt=tank&wall=grey&x=540&y=702&s=1.25";
const SPEAKER = "hair=crop&tone=brown&shirt=denim&wall=green&x=540&y=690&s=1&smile=1";
const AFTER = "hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=702&s=1.25";
const BACKDROPS = {
  "hair-flow-lines": [CURTAIN],
  "face-shape-analysis": [CURTAIN],
  "hair-problem-marks": [BEFORE],
  "hair-length-lines": [BEFORE],
  "hair-detail-zoom": ["hair=quiff&tone=blond&shirt=knit&wall=dark&x=540&y=620&s=1"],
  "hairstyle-picks": ["hair=bowl&tone=black&shirt=tank&wall=grey&x=540&y=640&s=0.9"],
  "reference-card": [BEFORE],
  "makeover-flash": [BEFORE, AFTER, 1.6],
  "scissors-cut": [BEFORE, AFTER, 1],
  "elevator-floors": ["hair=curly&tone=brown&shirt=rust&wall=blue&x=540&y=690&s=0.95", "hair=bob&tone=brown&shirt=denim&wall=warm&x=540&y=690&s=1&smile=1", 1.4],
  "side-keywords": ["hair=curly&tone=brown&shirt=rust&wall=blue&x=540&y=690&s=0.95"],
  "inner-voice": [BEFORE],
  "door-ajar-title": ["scene=home&tone=yellow"],
  "sticky-note-point": [SPEAKER],
  "term-explain-card": [SPEAKER],
  "aside-brackets": [SPEAKER],
  "hair-meter": [CURTAIN],
  "client-review": ["hair=bob&tone=brown&shirt=denim&wall=warm&x=540&y=620&s=1&smile=1"],
};

async function salon(query, width, height, output) {
  const page = await open(`scripts/art/${query.startsWith("scene=") ? "scenes" : "salon"}.html?` + query, width, height, 1);
  const png = `${output}.png`;
  await page.screenshot({ path: png });
  ffmpeg("-i", png, "-quality", "84", output);
  rmSync(png);
  await page.context().close();
}

async function renderTemplate(name) {
  const dir = join(ROOT, "blocks", name);
  const { dimensions, duration } = JSON.parse(readFileSync(join(dir, "registry-item.json"), "utf8"));
  const { width, height } = dimensions;
  const page = await open(`blocks/${name}/${name}.html`, width, height, 960 / Math.max(width, height));

  // This browser may not decode H.264, so all footage is swapped for stills taken by ffmpeg
  const frames = mkdtempSync(join(tmpdir(), "cut-template-"));
  const videos = await page.evaluate(() =>
    [...document.querySelectorAll("video")].map((el) => ({ src: el.getAttribute("src"), start: Number(el.dataset.start) })),
  );
  const footage = videos.map(({ src, start }, index) => {
    const folder = mkdtempSync(join(frames, `${index}-`));
    ffmpeg("-i", join(dir, src), "-vf", `fps=${FPS}`, "-q:v", "3", join(folder, "%05d.jpg"));
    return { start, stills: readdirSync(folder).sort().map((file) => join(folder, file)) };
  });
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("video")) {
      const img = document.createElement("img");
      for (const { name: key, value } of [...el.attributes]) if (key !== "src") img.setAttribute(key, value);
      img.dataset.footage = "";
      el.replaceWith(img);
    }
  });

  const backdrop = BACKDROPS[name];
  if (backdrop) {
    const pictures = [];
    for (const query of backdrop.slice(0, 2)) {
      const file = join(tmpdir(), `cut-template-${process.pid}.webp`);
      await salon(query, width, height, file);
      pictures.push(`data:image/webp;base64,${readFileSync(file, "base64")}`);
      rmSync(file);
    }
    await page.evaluate(async ({ pictures, name }) => {
      for (const src of pictures.reverse()) {
        const img = document.createElement("img");
        img.src = src;
        img.className = "preview-backdrop";
        img.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1";
        await img.decode();
        const root = document.querySelector(`[data-composition-id="${name}"]`);
        root.style.isolation = "isolate";
        root.prepend(img);
      }
    }, { pictures, name });
  }

  const seek = async (time, frame) => {
    const pictures = footage.map(({ start, stills }) => {
      const index = frame - Math.round(start * FPS);
      return index < 0 ? null : readFileSync(stills[Math.min(index, stills.length - 1)], "base64");
    });
    await page.evaluate(
      async ({ time, pictures, name, cut }) => {
        const [, second] = document.querySelectorAll(".preview-backdrop");
        if (second) second.style.visibility = time >= cut ? "visible" : "hidden";
        for (const [index, img] of document.querySelectorAll("img[data-footage]").entries()) {
          if (!pictures[index]) continue;
          img.src = `data:image/jpeg;base64,${pictures[index]}`;
          await img.decode();
        }
        window.__timelines[name].time(time);
        for (const clip of document.querySelectorAll(".clip")) {
          const start = Number(clip.dataset.start);
          const shown = time >= start && time < start + Number(clip.dataset.duration);
          clip.style.visibility = shown ? "visible" : "hidden";
        }
      },
      { time, pictures, name, cut: backdrop?.[2] ?? 0 },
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
  if (args.includes("--art") || args.includes("--salon")) await drawSalon();
  if (args.includes("--art") || args.includes("--scenes")) await drawScenes();
  const all = JSON.parse(readFileSync(join(ROOT, "registry.json"), "utf8")).items.map((item) => item.name);
  for (const name of names.length > 0 ? names : all) {
    await renderTemplate(name);
    console.log(`rendered ${name}`);
  }
} finally {
  await browser.close();
}
