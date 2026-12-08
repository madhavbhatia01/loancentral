export const dynamic = "force-static";

export function GET() {
  const base = "https://loancentral.in";
  const body = [
    `${base}/sitemap-pages.xml`,
    `${base}/sitemap-blog.xml`,
    `${base}/sitemap-app-topics.xml`,
    `${base}/sitemap-guides.xml`,
  ]
    .map((loc) => `<sitemap><loc>${loc}</loc></sitemap>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`,
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    }
  );
}
