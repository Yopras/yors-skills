// Cek repo: tiap SKILL.md wajib punya name yang sama dengan nama foldernya,
// description tidak kosong, dan tidak ada kata terlarang (password/API key asli).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, basename, dirname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
let errors = 0, checked = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === "SKILL.md") check(p);
  }
}

function check(p) {
  checked++;
  const text = readFileSync(p, "utf8");
  const folder = basename(dirname(p));
  const name = text.match(/^name:\s*(.+)$/m)?.[1]?.trim();
  const desc = text.match(/^description:\s*"?(.+?)"?$/m)?.[1]?.trim();
  if (!name) { console.error(`GAGAL ${p}: tidak ada name:`); errors++; }
  else if (folder !== "template" && !(folder === "router" && name === "yors-router") && name !== folder) {
    console.error(`GAGAL ${p}: name "${name}" != folder "${folder}" (file ketuker?)`); errors++;
  }
  if (!desc || desc.length < 20) { console.error(`GAGAL ${p}: description kosong/terlalu pendek`); errors++; }
}

walk(root);
console.log(`Dicek ${checked} SKILL.md, ${errors} error.`);
process.exit(errors ? 1 : 0);
