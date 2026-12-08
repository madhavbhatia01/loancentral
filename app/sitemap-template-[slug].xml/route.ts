import { ALL_GUIDE_PAGES } from "@/src/data/guide-pages";

export const dynamic = "force-static";

function toTemplateSlug(basePath: string): string {
  return basePath.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  const slugs = [
    ...new Set(
      ALL_GUIDE_PAGES.filter((g) => g.isPseo).map((g) => toTemplateSlug(g.basePath ?? g.hubPath ?? "/other"))
    ),
  ];
  return slugs.map((slug) => ({ slug }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug?: string }> }
) {
  const { slug } = await params;
  const base = "https://loancentral.in";
  const day = "2026-12-07";
  const body = ALL_GUIDE_PAGES.filter(
    (g) => g.isPseo && toTemplateSlug(g.basePath ?? g.hubPath ?? "/other") === slug
  )
    .map(
      (g) =>
        `<url><loc>${base}${g.path}</loc><lastmod>${day}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>`
    )
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    }
  );
}
