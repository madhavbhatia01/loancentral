import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { CORE_GUIDE_SUBPAGES, GUIDE_HUBS, PSEO_GUIDE_PAGES } from "../src/data/guide-pages";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = path.join(root, "public", "assets", "pseo-guides");
const coreOutputDir = path.join(root, "public", "assets", "guide-core");
const palettes = [
  ["#0f3d8a", "#2f6fed", "#dbeafe"], ["#075985", "#0891b2", "#cffafe"],
  ["#166534", "#22c55e", "#dcfce7"], ["#6b21a8", "#a855f7", "#f3e8ff"],
  ["#9a3412", "#f97316", "#ffedd5"], ["#9f1239", "#e11d48", "#ffe4e6"],
];

const xml = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[char]!));
const hash = (value: string) => [...value].reduce((n, char) => ((n * 31 + char.charCodeAt(0)) >>> 0), 7);

function art(page: (typeof PSEO_GUIDE_PAGES)[number]) {
  const seed = hash(page.path);
  const [deep, accent, pale] = palettes[seed % palettes.length];
  const shapes = Array.from({ length: 12 }, (_, i) => {
    const height = 45 + ((seed >>> (i % 16)) + i * 37) % 165;
    const width = 36 + ((seed + i * 23) % 54);
    return `<rect x="${i * 104 - 10}" y="${548 - height}" width="${width}" height="${height}" rx="${5 + (i % 4) * 3}" fill="${i % 2 ? accent : deep}" opacity="${0.12 + (i % 5) * 0.06}"/>`;
  }).join("");
  const title = xml(page.title);
  const hub = xml(page.hubTitle.toUpperCase());
  const audience = xml(page.audience || "Borrowers");
  const city = xml(page.city || "India");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">Unique illustrated guide for ${audience} in ${city}</desc><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8fafc"/><stop offset="1" stop-color="${pale}"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="${deep}" flood-opacity=".16"/></filter></defs><rect width="1200" height="630" fill="url(#bg)"/><circle cx="1080" cy="80" r="210" fill="${accent}" opacity=".08"/><circle cx="80" cy="610" r="240" fill="${deep}" opacity=".06"/><g>${shapes}</g><g transform="translate(72 74)"><rect width="770" height="420" rx="42" fill="#fff" filter="url(#s)"/><text x="54" y="78" font-family="Inter,Arial,sans-serif" font-size="21" font-weight="800" fill="${accent}">${hub}</text><foreignObject x="54" y="112" width="650" height="164"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Inter,Arial,sans-serif;font-size:40px;line-height:1.12;font-weight:900;color:${deep}">${title}</div></foreignObject><rect x="54" y="318" width="300" height="58" rx="29" fill="${deep}"/><text x="204" y="355" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="19" font-weight="800" fill="#fff">Explore the local guide</text></g><g transform="translate(900 150)"><circle cx="110" cy="110" r="116" fill="#fff" filter="url(#s)"/><path d="M110 52a58 58 0 1 0 0 116 58 58 0 1 0 0-116Zm-24 61 17 17 34-42" fill="none" stroke="${accent}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><text x="110" y="260" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="28" font-weight="900" fill="${deep}">${city}</text><text x="110" y="294" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="17" fill="#475569">${audience}</text></g></svg>`;
}

async function main() {
  await mkdir(outputDir, { recursive: true });
  await mkdir(coreOutputDir, { recursive: true });
  for (const page of PSEO_GUIDE_PAGES) {
    const slug = page.path.slice(1);
    await writeFile(path.join(outputDir, `${slug}.svg`), art(page), "utf8");
  }
  const corePages = [...GUIDE_HUBS, ...CORE_GUIDE_SUBPAGES];
  for (const page of corePages) {
    const slug = page.path.slice(1).replaceAll("/", "-");
    await writeFile(path.join(coreOutputDir, `${slug}.svg`), art(page), "utf8");
  }
  console.log(`Generated ${PSEO_GUIDE_PAGES.length} pSEO and ${corePages.length} core guide artworks.`);
}

void main();
