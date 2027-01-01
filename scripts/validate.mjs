// Checks every template against the rules Cut's template market applies, plus this repository's
// own: fixed timing, parameters that the panel can really change, previews and REFERENCE.md.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HEADINGS = ["适用场景", "时间节拍", "图层关系", "缓动和错峰", "能改和不能改"];
const TEXT = new Set([".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".md", ".glsl"]);
const LIBRARY =
  /^https:\/\/(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/(?:gsap|three|d3|lottie-web)@\d+\.\d+\.\d+\/[\w./-]+\.js$/;
const UNSTABLE =
  /Math\.random|Date\.now|new Date|performance\.now|setTimeout|setInterval|requestAnimationFrame|repeat:\s*-1|\binfinite\b/;
const NETWORK = /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b|<\s*(?:iframe|object|embed|base)\b/i;

const problems = [];
const registry = JSON.parse(readFileSync(join(ROOT, "registry.json"), "utf8"));

for (const { name, type } of registry.items) {
  const problem = (text) => problems.push(`${name}: ${text}`);
  const dir = join(ROOT, "blocks", name);
  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(name)) problem("name may use a-z, 0-9 and - only");
  if (!existsSync(join(dir, "registry-item.json"))) {
    problem("registry-item.json is missing");
    continue;
  }
  const item = JSON.parse(readFileSync(join(dir, "registry-item.json"), "utf8"));
  if (item.name !== name || item.type !== type) problem("name or type differs from registry.json");
  for (const field of ["title", "description", "author", "license"]) {
    if (!item[field]) problem(`${field} is missing`);
  }
  if (!(item.duration > 0) || !(item.dimensions?.width > 0) || !(item.dimensions?.height > 0)) {
    problem("duration or dimensions are missing");
  }
  if (item.registryDependencies?.length) problem("a template may not depend on another");

  const listed = new Set(item.files.map((file) => file.path));
  for (const path of [...listed, item.preview?.poster, item.preview?.video]) {
    if (!path || !existsSync(join(dir, path))) {
      problem(`file is missing: ${path ?? "preview"}`);
      continue;
    }
    const limit = TEXT.has(extname(path)) ? 4 : 30;
    if (statSync(join(dir, path)).size > limit * 1024 * 1024) problem(`${path} is over ${limit} MB`);
  }
  if (!listed.has("REFERENCE.md")) problem("REFERENCE.md is not in files");
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = posix.relative(dir, join(entry.parentPath, entry.name));
    if (path !== "registry-item.json" && !path.startsWith("preview/") && !listed.has(path)) {
      problem(`${path} is not in files`);
    }
  }

  const page = join(dir, `${name}.html`);
  if (!existsSync(page)) {
    problem(`${name}.html is missing`);
    continue;
  }
  const html = readFileSync(page, "utf8");
  for (const [address] of html.matchAll(/https?:\/\/[^\s"'<>)]+/g)) {
    if (!LIBRARY.test(address)) problem(`external address: ${address}`);
  }
  for (const pattern of [UNSTABLE, NETWORK]) {
    const found = pattern.exec(html);
    if (found) problem(`not allowed in a template: ${found[0]}`);
  }
  for (const [, path] of html.matchAll(/\s(?:src|href|poster)="(?!https:)([^"]+)"/g)) {
    if (!listed.has(path)) problem(`uses a file that is not in files: ${path}`);
  }
  if (!html.includes(`data-composition-id="${name}"`) || !html.includes(`__timelines["${name}"]`)) {
    problem("composition id and timeline key must both be the template's name");
  }
  const { width, height } = item.dimensions ?? {};
  if (!html.includes(`data-width="${width}"`) || !html.includes(`data-height="${height}"`)) {
    problem("data-width or data-height differs from dimensions");
  }

  // Cut changes a parameter by replacing its default in the page, so it must be there exactly once
  for (const { key, default: value } of item.params ?? []) {
    const literal = String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const count = html.match(new RegExp(`(?<![-\\w#])${literal}(?![-\\w])`, "g"))?.length ?? 0;
    if (!value || count !== 1) problem(`default of ${key} is in the page ${count} times, not once`);
  }

  const reference = existsSync(join(dir, "REFERENCE.md"))
    ? readFileSync(join(dir, "REFERENCE.md"), "utf8")
    : "";
  for (const heading of HEADINGS) {
    if (!reference.includes(`## ${heading}`)) problem(`REFERENCE.md has no section ${heading}`);
  }
}

for (const entry of readdirSync(join(ROOT, "blocks"))) {
  if (!registry.items.some((item) => item.name === entry)) problems.push(`${entry}: not in registry.json`);
}
console.log(problems.join("\n") || `${registry.items.length} templates passed`);
process.exit(problems.length > 0 ? 1 : 0);
