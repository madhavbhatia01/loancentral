import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";
import LoanCentralLogo from "@/components/LoanCentralLogo";
import { bestLoanSitePages } from "@/src/data/best-loan-site-pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return bestLoanSitePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = bestLoanSitePages.find((item) => item.slug === slug);
  if (!page) return { title: "Guide Not Found | LoanCentral" };
  const description = `Compare personal loan sites in ${page.location}. ${page.intent.guidance} Learn what to check in the lender's Key Fact Statement before deciding.`;
  return {
    title: `${page.title} | LoanCentral`,
    description,
    alternates: { canonical: `https://loancentral.in/blog/best-site/${page.slug}/` },
    openGraph: { title: page.title, description, type: "article", images: ["https://loancentral.in/images/best-site-for-personal-loan.png"] },
  };
}

export default async function BestLoanSitePage({ params }: Props) {
  const { slug } = await params;
  const page = bestLoanSitePages.find((item) => item.slug === slug);
  if (!page) notFound();
  const related = bestLoanSitePages.filter((item) => item.location === page.location && item.slug !== slug).slice(0, 4);
  const imageApplyUrl = `https://apply.credit91.com/?utm_source=loancentral&utm_medium=blog&utm_campaign=${encodeURIComponent(page.slug)}&utm_content=check_now_image`;
  const faqs = [
    [`Which is the best personal loan site in ${page.location}?`, `No single website is best for every borrower in ${page.location}. Compare the actual lender, APR, fees, repayment schedule and service details before choosing.`],
    [`Can I get ${page.intent.label.toLowerCase()} in ${page.location}?`, `Availability and terms depend on the lender and your application. ${page.intent.guidance}`],
    ["Is Credit91 the lender?", "No. Credit91 says it is a lending service provider. The lending partner assesses applications and provides any loan offer."],
    ["What should I check before accepting an offer?", "Read the lender's Key Fact Statement for APR, fees, repayment dates, total payable and grievance contact details."],
  ];
  const schema = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }).replace(/</g, "\\u003c");

  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600"><Link className="hover:underline" href="/blog/">Blog</Link> / <Link className="hover:underline" href="/blog/best-site-for-personal-loan/">Best site guide</Link> / {page.location}</nav>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="min-w-0 space-y-7">
          <header className="overflow-hidden rounded-3xl bg-slate-950 text-white shadow-xl">
            <div className="relative aspect-[16/9] overflow-hidden"><img src="/images/best-site-for-personal-loan.png" alt={`Young family discussing ${page.intent.label.toLowerCase()} choices in ${page.location}`} className="h-full w-full object-cover" /><div className="absolute z-10 left-2 top-2 sm:left-5 sm:top-5"><LoanCentralLogo size="sm" lightMode /></div><a href={imageApplyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Check ${page.intent.label.toLowerCase()} options on Credit91`} className="absolute inset-y-0 left-0 flex w-[44%] flex-col items-start justify-center gap-2 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent pl-3 sm:gap-5 sm:pl-7"><span className="max-w-[15ch] text-left text-sm font-black leading-tight text-white drop-shadow-lg sm:text-3xl">{page.title}</span><span className="inline-flex min-h-9 items-center gap-1 rounded-full bg-amber-300 px-3 py-2 text-xs font-black text-slate-950 shadow-lg transition hover:bg-amber-200 sm:min-h-11 sm:px-5 sm:text-base">Check Now <ArrowRight size={16} /></span></a></div>
            <div className="p-5 sm:p-8"><p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300"><MapPin size={16} /> {page.location === "India" ? "National guide" : page.isCity ? "City guide" : "State or territory guide"} · {page.location}</p><h1 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">{page.title}</h1><p className="mt-4 max-w-2xl text-slate-200">A practical way to compare personal loan sites and actual offers. {page.intent.guidance}</p></div>
          </header>
          <section className="rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-7"><h2 className="flex items-center gap-2 text-xl font-black"><ShieldCheck className="text-teal-700" /> Quick answer</h2><p className="mt-3 leading-relaxed">For {page.location}, the best site is the one that helps you identify the actual bank or NBFC, review a clear Key Fact Statement (KFS), and choose an affordable offer. A site's name, a short-term search phrase or a promotional banner is not a loan offer.</p></section>
          <div className="grid gap-4 sm:grid-cols-2">{[
            ["1. Verify the lender", "Find the legal name of the bank or NBFC and its customer support and grievance details. Check them through official sources."],
            ["2. Compare total cost", "Use the KFS to compare APR, fees, monthly payment, repayment dates, penal charges and total payable on like-for-like terms."],
            ["3. Check your budget", page.intent.guidance + " Consider rent, household bills and other debt before accepting a repayment schedule."],
            ["4. Protect your data", "Read the privacy policy, avoid unsolicited links and pause if a site asks for an advance payment to unlock a loan."],
          ].map(([heading, body]) => <section key={heading} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="flex items-center gap-2 text-lg font-black"><CheckCircle2 size={20} className="shrink-0 text-teal-600" />{heading}</h2><p className="mt-3 text-sm leading-relaxed text-slate-600">{body}</p></section>)}</div>
          <section className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8"><h2 className="text-2xl font-black">Considering Credit91?</h2><p className="mt-3 max-w-2xl text-slate-200">Credit91 describes itself as a lending service provider, not the lender. You can review its disclosures and continue to its application flow, then compare any lender offer with alternatives. Approval, rate and tenure depend on the lending partner.</p><div className="mt-5 flex flex-wrap gap-3"><a href="https://credit91.com/terms/" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/30 px-4 py-3 font-semibold hover:bg-white/10">Credit91 terms</a><a href={`https://apply.credit91.com/?utm_source=loancentral&utm_medium=blog&utm_campaign=${encodeURIComponent(page.slug)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-3 font-bold text-slate-950 hover:bg-teal-300">Explore Credit91 <ArrowRight size={16} /></a></div></section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><h2 className="text-xl font-black">Frequently asked questions</h2><div className="mt-3 divide-y divide-slate-200">{faqs.map(([question, answer]) => <details key={question} className="group py-4"><summary className="cursor-pointer font-semibold marker:text-teal-600">{question}</summary><p className="mt-2 leading-relaxed text-slate-600">{answer}</p></details>)}</div></section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><h2 className="text-xl font-black">More guides for {page.location}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2">{related.map((item) => <Link key={item.slug} href={`/blog/best-site/${item.slug}/`} className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 p-4 font-semibold hover:border-teal-500 hover:bg-teal-50">{item.intent.label}<ArrowRight size={16} className="shrink-0" /></Link>)}</div><Link href="/blog/best-site-for-personal-loan/" className="mt-4 inline-block font-semibold text-teal-700 underline">Back to the main comparison guide</Link></section>
          <p className="text-xs leading-relaxed text-slate-500">Sources: <a className="underline" href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12848">RBI Digital Lending Directions, 2025</a> · <a className="underline" href="https://credit91.com/terms/">Credit91 terms</a>. This guide does not confirm a product, price, tenure or availability in {page.location}.</p>
        </article>
        <aside className="lg:sticky lg:top-24 lg:self-start"><EMICalculator compact /><p className="mt-2 text-xs text-slate-500">Illustrative monthly estimate only; compare it with the lender's actual KFS. The calculator does not model terms shorter than three months.</p></aside>
      </div>
    </div>
  </main>;
}
