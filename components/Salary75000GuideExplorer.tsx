"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SALARY_75000_BANDS, SALARY_75000_GUIDES } from "@/src/data/salary-75000-guides";

export default function Salary75000GuideExplorer() {
  const [query, setQuery] = useState("");
  const [salary, setSalary] = useState<number | "all">("all");
  const matches = useMemo(() => SALARY_75000_GUIDES.filter((guide) =>
    (salary === "all" || guide.salary === salary) &&
    (!query.trim() || `${guide.city.name} ${guide.city.state}`.toLowerCase().includes(query.trim().toLowerCase()))
  ), [query, salary]);

  return <section className="my-8 rounded-3xl border border-teal-200 bg-gradient-to-br from-white to-teal-50 p-5 shadow-sm sm:p-7" aria-labelledby="salary-guide-explorer-title">
    <p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">100 local guide pages</p>
    <h2 id="salary-guide-explorer-title" className="mt-2 text-xl font-black sm:text-2xl">Explore ₹75,000 loan planning by city and salary</h2>
    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">Choose your city and monthly take-home salary to find a focused guide. Eligibility and rates depend on the lender’s assessment; these pages are educational, not approval promises.</p>
    <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
      <label className="sr-only" htmlFor="salary-guide-city">Search a city</label>
      <input id="salary-guide-city" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search city or state" className="min-h-11 min-w-0 rounded-xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100" />
      <div className="flex flex-wrap gap-2" aria-label="Filter by monthly salary">
        <button type="button" onClick={() => setSalary("all")} aria-pressed={salary === "all"} className={`min-h-10 rounded-full px-3 text-xs font-bold ${salary === "all" ? "bg-teal-800 text-white" : "border border-teal-200 bg-white text-teal-900"}`}>All salaries</button>
        {SALARY_75000_BANDS.map((amount) => <button type="button" key={amount} onClick={() => setSalary(amount)} aria-pressed={salary === amount} className={`min-h-10 rounded-full px-3 text-xs font-bold ${salary === amount ? "bg-teal-800 text-white" : "border border-teal-200 bg-white text-teal-900"}`}>₹{amount / 1000}k</button>)}
      </div>
    </div>
    <p className="mt-4 text-xs font-semibold text-slate-600" aria-live="polite">Showing {matches.length} of 100 guides</p>
    <ul className="mt-3 grid gap-2 pr-1 sm:grid-cols-2 lg:grid-cols-3">
      {matches.map((guide) => <li key={guide.slug}><Link href={`/${guide.slug}/`} className="flex min-h-12 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-teal-900 transition hover:border-teal-500 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500"><span className="min-w-0">{guide.city.name} · ₹{guide.salary.toLocaleString("en-IN")}</span><span aria-hidden="true">→</span></Link></li>)}
    </ul>
    {matches.length === 0 && <p className="mt-4 rounded-xl bg-white p-4 text-sm text-slate-600">No matching guides. Try another city or clear the search.</p>}
  </section>;
}
