import {
  ALL_GUIDE_PAGES,
  AMOUNT_PAGES,
  COMPARE_PAGES,
  GLOSSARY_PAGES,
  PURPOSE_PAGES,
  SAFETY_PAGES,
  TOP_LEVEL_GUIDE_SLUGS,
} from "@/src/data/guide-pages";
import { SALARY_75000_GUIDES } from "@/src/data/salary-75000-guides";

export const dynamic = "force-static";

export function GET() {
  const base = "https://loancentral.in";
  const exportedPaths = new Set([
    ...TOP_LEVEL_GUIDE_SLUGS.filter((slug) => !slug.includes("/")).map((slug) => `/${slug}`),
    ...AMOUNT_PAGES.map((guide) => guide.path),
    ...COMPARE_PAGES.map((guide) => guide.path),
    ...GLOSSARY_PAGES.map((guide) => guide.path),
    ...PURPOSE_PAGES.map((guide) => guide.path),
    ...SAFETY_PAGES.map((guide) => guide.path),
  ]);
  const paths = [...ALL_GUIDE_PAGES.filter((guide) => exportedPaths.has(guide.path)).map((guide) => guide.path), ...SALARY_75000_GUIDES.map((guide) => `/${guide.slug}`)];
  const urls = [...new Set(paths)].map((path) => `<url><loc>${base}${path.endsWith("/") ? path : `${path}/`}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
