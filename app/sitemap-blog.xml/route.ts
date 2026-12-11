import { BLOG_POSTS } from "@/src/data/blog-posts";
import { bestLoanSitePages } from "@/src/data/best-loan-site-pages";

export const dynamic = "force-static";

export function GET() {
  const base = "https://loancentral.in";
  const paths = ["/blog/", ...BLOG_POSTS.map((post) => `/blog/${post.id}/`)];
  const body = [
    ...paths.map((path) => `<url><loc>${base}${path}</loc><lastmod>2026-12-08</lastmod></url>`),
    ...bestLoanSitePages.map((page) => `<url><loc>${base}/blog/best-site/${page.slug}/</loc><lastmod>2026-12-10</lastmod></url>`),
  ].join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
