import { mkdir, writeFile } from "node:fs/promises";

const scores = [550, 600, 650, 700, 750];
const cities = [
  ["delhi", "Delhi"], ["mumbai", "Mumbai"], ["bengaluru", "Bengaluru"],
  ["hyderabad", "Hyderabad"], ["chennai", "Chennai"], ["kolkata", "Kolkata"],
  ["pune", "Pune"], ["ahmedabad", "Ahmedabad"], ["jaipur", "Jaipur"],
  ["lucknow", "Lucknow"], ["surat", "Surat"], ["kanpur", "Kanpur"],
  ["nagpur", "Nagpur"], ["indore", "Indore"], ["bhopal", "Bhopal"],
  ["patna", "Patna"], ["chandigarh", "Chandigarh"], ["kochi", "Kochi"],
  ["guwahati", "Guwahati"], ["varanasi", "Varanasi"],
];
const palettes = [
  ["#0f3d8a", "#2f6fed", "#dbeafe"], ["#075985", "#0891b2", "#cffafe"],
  ["#166534", "#22c55e", "#dcfce7"], ["#6b21a8", "#a855f7", "#f3e8ff"],
  ["#9a3412", "#f97316", "#ffedd5"],
];

function escapeXml(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[char]);
}

function artwork(score, citySlug, city, index) {
  const [deep, accent, pale] = palettes[(index + scores.indexOf(score)) % palettes.length];
  const skyline = Array.from({ length: 11 }, (_, i) => {
    const height = 52 + ((i * 37 + index * 19 + score) % 150);
    const width = 42 + ((i * 11 + index) % 30);
    return `<rect x="${i * 112 - 20}" y="${520 - height}" width="${width}" height="${height}" rx="${4 + (i % 3) * 3}" fill="${i % 2 ? accent : deep}" opacity="${0.18 + (i % 4) * 0.08}"/>`;
  }).join("");
  const ring = 188 + (score - 550) * 0.92;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">Personal loan with ${score} CIBIL score in ${escapeXml(city)}</title>
  <desc id="desc">Unique illustrated credit planning scene for ${escapeXml(city)}</desc>
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8fafc"/><stop offset="1" stop-color="${pale}"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="${deep}" flood-opacity=".16"/></filter></defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1030" cy="80" r="190" fill="${accent}" opacity=".08"/><circle cx="120" cy="570" r="230" fill="${deep}" opacity=".06"/>
  <g aria-hidden="true">${skyline}</g>
  <g transform="translate(92 82)"><rect width="650" height="400" rx="40" fill="#fff" filter="url(#shadow)"/><text x="54" y="86" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" fill="${accent}">CIBIL SCORE GUIDE • ${escapeXml(city).toUpperCase()}</text><text x="54" y="164" font-family="Inter,Arial,sans-serif" font-size="70" font-weight="900" fill="${deep}">${score}</text><text x="54" y="215" font-family="Inter,Arial,sans-serif" font-size="28" font-weight="700" fill="#334155">Personal loan planning</text><text x="54" y="264" font-family="Inter,Arial,sans-serif" font-size="21" fill="#64748b">Eligibility • documents • repayment comfort</text><rect x="54" y="310" width="330" height="58" rx="29" fill="${deep}"/><text x="219" y="347" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="20" font-weight="800" fill="#fff">Know your options</text></g>
  <g transform="translate(880 178)"><circle cx="110" cy="110" r="116" fill="#fff" filter="url(#shadow)"/><circle cx="110" cy="110" r="84" fill="none" stroke="#e2e8f0" stroke-width="24"/><circle cx="110" cy="110" r="84" fill="none" stroke="${accent}" stroke-width="24" stroke-linecap="round" stroke-dasharray="${ring} 528" transform="rotate(-90 110 110)"/><text x="110" y="103" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="18" font-weight="700" fill="#64748b">SCORE</text><text x="110" y="145" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="42" font-weight="900" fill="${deep}">${score}</text></g>
  <text x="990" y="484" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="30" font-weight="900" fill="${deep}">${escapeXml(city)}</text><text x="990" y="518" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="18" fill="#475569">Local credit planning guide</text>
  </svg>`;
}

const outputDir = new URL("../public/assets/pseo/", import.meta.url);
await mkdir(outputDir, { recursive: true });
let count = 0;
for (const score of scores) {
  for (const [citySlug, city] of cities) {
    const slug = `personal-loan-with-${score}-cibil-score-in-${citySlug}`;
    await writeFile(new URL(`${slug}.svg`, outputDir), artwork(score, citySlug, city, count), "utf8");
    count++;
  }
}
console.log(`Generated ${count} unique pSEO artworks.`);
