import { ALL_GUIDE_PAGES } from "@/src/data/guide-pages";

export const dynamic = "force-static";

export function GET() {
  const base = "https://loancentral.in";
  const paths = ALL_GUIDE_PAGES.filter((guide) => !guide.isPseo).map((guide) => guide.path);
  const urls = [...new Set(paths)].map((path) => `<url><loc>${base}${path.endsWith("/") ? path : `${path}/`}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
