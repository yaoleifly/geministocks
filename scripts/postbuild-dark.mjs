// vite build 之后：从打包好的 CSS（含 Tailwind 工具类）和 index.html 里的内联样式推出黑夜配色，
// 写成 dist/assets/dark-<指纹>.css，接在主样式后面。手工修正在 scripts/monk-dark-fix.css。（2026-12-04）
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
let html = readFileSync(resolve(dist, "index.html"), "utf8");
const link = html.match(/<link rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/);
if (!link) throw new Error("postbuild-dark: 没找到主样式表");
const inline = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
const tmpInline = resolve(dist, ".inline.css");
writeFileSync(tmpInline, inline);
const tmpOut = resolve(dist, "assets", ".dark.css");
execFileSync(process.execPath, [resolve(root, "scripts/gen-dark.mjs"), tmpOut, tmpInline, resolve(dist, "." + link[1])], { stdio: "inherit" });
const css = readFileSync(tmpOut, "utf8") + "\n" + readFileSync(resolve(root, "scripts/monk-dark-fix.css"), "utf8");
const name = `/assets/dark-${createHash("sha256").update(css).digest("hex").slice(0, 10)}.css`;
writeFileSync(resolve(dist, "." + name), css);
execFileSync("rm", ["-f", tmpOut, tmpInline]);
html = html.replace(link[0], `${link[0]}\n    <link rel="stylesheet" href="${name}">`);
writeFileSync(resolve(dist, "index.html"), html);
console.log(`postbuild-dark: ${name}`);
