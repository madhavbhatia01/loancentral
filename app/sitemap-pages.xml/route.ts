import{CITIES}from"@/src/data/cities";
import { CITY_SALARY_SLUGS } from "@/src/data/city-salary-routes";
export const dynamic="force-static";
export function GET(){const base="https://loancentral.in",paths=["/","/personal-loan","/loans-by-cities",...CITIES.map(c=>`/personal-loan-in-${c.slug}`),...CITY_SALARY_SLUGS.map(slug=>`/${slug}`)];const body=paths.map(p=>`<url><loc>${base}${p==="/"?"/":`${p}/`}</loc></url>`).join("");return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,{headers:{"Content-Type":"application/xml; charset=utf-8"}})}
