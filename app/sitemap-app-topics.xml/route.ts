import topics from '@/src/data/app-topics.json';

export const dynamic = 'force-static';

export function GET() {
  const base = 'https://loancentral.in/blog/loancentral-app/topics/';
  const urls = [base, ...topics.map((topic) => `${base}${topic.slug}/`)];
  const body = urls.map((url) => `<url><loc>${url}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
