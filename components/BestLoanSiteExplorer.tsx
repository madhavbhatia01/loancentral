"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { bestLoanSitePages, loanSiteIntents } from "@/src/data/best-loan-site-pages";

export default function BestLoanSiteExplorer() {
  const [query, setQuery] = useState("");
  const [intent, setIntent] = useState<string>("general");
  const [visibleCount, setVisibleCount] = useState(5);
  const results = useMemo(() => bestLoanSitePages.filter((page) =>
    page.intent.id === intent && page.location.toLowerCase().includes(query.trim().toLowerCase())
  ), [intent, query]);

  return <section className="rounded-3xl border border-teal-200 bg-gradient-to-br from-white to-teal-50 p-5 shadow-sm sm:p-7">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Explore by location and need</p><h2 className="mt-1 text-2xl font-black text-slate-900">Find a comparison guide</h2><p className="mt-2 text-sm text-slate-600">Browse 500 focused guides across Indian states, territories and major cities. Availability and terms always depend on the lender.</p></div><span className="rounded-full bg-teal-100 px-3 py-1 text-sm font-bold text-teal-800">500 guides</span></div>
    <div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="relative block"><span className="sr-only">Search locations</span><Search size={18} className="absolute left-3 top-3.5 text-slate-500" /><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setVisibleCount(5); }} placeholder="Search city or state" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" /></label><label className="block"><span className="sr-only">Guide topic</span><select value={intent} onChange={(event) => { setIntent(event.target.value); setVisibleCount(5); }} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100">{loanSiteIntents.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}</select></label></div>
    <p aria-live="polite" className="mt-4 text-xs font-semibold text-slate-500">Showing {Math.min(visibleCount, results.length)} of {results.length} locations</p>
    <div className="mt-2 grid gap-2 sm:grid-cols-2">{results.slice(0, visibleCount).map((page) => <Link key={page.slug} href={`/blog/best-site/${page.slug}/`} className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm font-semibold text-slate-800 transition hover:border-teal-500 hover:bg-teal-50"><span>{page.location}</span><ArrowRight size={16} className="shrink-0 text-teal-700 transition group-hover:translate-x-1" /></Link>)}</div>
    {visibleCount < results.length && <button type="button" onClick={() => setVisibleCount((count) => count + 5)} className="mt-4 rounded-full bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800">Show 5 more</button>}
  </section>;
}
