// Pasang skill YORS ke folder skill agent.
// Contoh: node scripts/install.mjs --target ~/.claude/skills --only edit-media-jernih,video-edukasi-fb
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, basename } from "node:path";
import { homedir } from "node:os";

const args = process.argv.slice(2);
const get = (flag) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : null; };
const target = (get("--target") || "~/.claude/skills").replace(/^~/, homedir());
const only = get("--only")?.split(",").map(s => s.trim()).filter(Boolean);
const root = new URL("..", import.meta.url).pathname;

const found = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === "SKILL.md" && !p.includes("/template/")) found.push(dirnameOf(p));
  }
}
const dirnameOf = (p) => p.slice(0, p.lastIndexOf("/"));
walk(join(root, "skills"));
found.push(join(root, "router"));

let installed = 0;
for (const dir of found) {
  const name = dir.endsWith("/router") ? "yors-router" : basename(dir);
  if (only && !only.includes(name)) continue;
  const dest = join(target, name);
  mkdirSync(dest, { recursive: true });
  cpSync(join(dir, "SKILL.md"), join(dest, "SKILL.md"));
  console.log(`Terpasang: ${name} -> ${dest}`);
  installed++;
}
if (!installed) { console.error("Tidak ada skill yang cocok. Cek nama di --only."); process.exit(1); }
console.log(`Selesai: ${installed} skill terpasang.`);
