import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";
import LoanCentralLogo from "@/components/LoanCentralLogo";
import BestLoanSiteExplorer from "@/components/BestLoanSiteExplorer";
import { bestLoanSitePages } from "@/src/data/best-loan-site-pages";
import { BLOG_POSTS } from "@/src/data/blog-posts";
import RelatedMarketingGuides from "@/components/RelatedMarketingGuides";
import Salary75000GuideExplorer from "@/components/Salary75000GuideExplorer";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

function conciseSeoTitle(title: string): string {
  const suffix = " | LoanCentral";
  if (title.length + suffix.length <= 60) return `${title}${suffix}`;
  const maxTitleLength = 59 - suffix.length;
  const candidate = title.slice(0, maxTitleLength);
  const wordBoundary = candidate.lastIndexOf(" ");
  const shortened = candidate.slice(0, wordBoundary > 28 ? wordBoundary : candidate.length).replace(/[,:;–—-]+$/, "");
  return `${shortened}…${suffix}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) return { title: "Blog Not Found | LoanCentral" };
  return {
    title: slug === "loancentral-app" ? "LoanCentral App | Official Source, Safety & FAQs" : conciseSeoTitle(post.title),
    description: post.summary,
    alternates: { canonical: `https://loancentral.in/blog/${post.id}/` },
    openGraph: { title: post.title, description: post.summary, url: `https://loancentral.in/blog/${post.id}/`, type: "article", images: [{ url: `https://loancentral.in${post.image}`, width: slug === "loancentral-app" ? 1672 : 1200, height: slug === "loancentral-app" ? 941 : 630, alt: post.title }] },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images: [`https://loancentral.in${post.image}`] },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) notFound();

  const applyUrl = `https://apply.credit91.com/?utm_source=loancentral&utm_medium=website&utm_campaign=youtube_personal_loan&utm_content=${encodeURIComponent(post.id)}`;
  const imageApplyUrl = `https://apply.credit91.com/?utm_source=loancentral&utm_medium=blog_image&utm_campaign=youtube_personal_loan&utm_content=${encodeURIComponent(post.id)}`;
  const isBestSiteGuide = post.id === "best-site-for-personal-loan";
  const isSalary75000Guide = post.id === "personal-loan-up-to-75000-for-salaried-professionals";
  const bestSiteRelatedSlugs = [
    "best-site-for-personal-loan-in-india", "best-site-for-personal-loan-in-delhi", "best-site-for-personal-loan-in-mumbai",
    "best-site-for-short-term-personal-loan-in-india", "best-site-for-one-month-personal-loan-in-india",
    "best-site-for-seven-days-personal-loan-in-india", "best-site-for-forty-days-personal-loan-in-india",
    "best-site-for-fifty-days-personal-loan-in-india", "best-site-for-salaried-personal-loan-in-india",
    "best-site-for-women-personal-loan-in-india",
  ];
  const bestSiteRelated = bestSiteRelatedSlugs.map((relatedSlug) => bestLoanSitePages.find((page) => page.slug === relatedSlug)).filter((page) => page !== undefined);

  if (slug === "loancentral-app") {
    const url = "https://loancentral.in/blog/loancentral-app/";
    const faqs = [
      ["Where can I continue?", "Use Apply Now on this page to continue through the application flow."],
      ["Is the picture a real app screenshot?", "No. It is a conceptual illustration."],
      ["Is LoanCentral App real or a fraud?", "The name alone cannot prove authenticity. Verify the official site, publisher, lender identity, privacy policy and KFS; avoid unsolicited links."],
      ["Is the app itself RBI registered?", "RBI regulates lenders such as banks and NBFCs. Check the named lender independently."],
      ["Is approval guaranteed?", "No. The lender evaluates each application and determines any offer."],
      ["What is a KFS?", "The Key Fact Statement summarises key borrowing costs and terms before you accept."],
      ["What permissions should I check?", "Review each requested permission and the privacy policy before consenting."],
      ["Does the calculator show an actual offer?", "No. It is a hypothetical estimate to compare with the actual KFS."]
    ];
    const schema = JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "BlogPosting", headline: post.title, description: post.summary, mainEntityOfPage: url, datePublished: "2026-12-08", image: `https://loancentral.in${post.image}`, author: { "@type": "Organization", name: "LoanCentral Editorial Team" } },
      { "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }
    ] }).replace(/</g, "\\u003c");
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`;
    return <main className="min-h-screen bg-slate-50 text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="text-sm mb-8"><Link href="/">Home</Link> / <Link href="/blog/">Blog</Link> / LoanCentral App</nav>
        <header className="grid md:grid-cols-2 gap-8 items-center">
          <div><span className="text-xs uppercase tracking-widest font-bold text-teal-700">App information</span><h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-none mt-3">LoanCentral App</h1><p className="text-xl font-semibold leading-snug mt-5">Review the app, lender and terms before you decide.</p><p className="text-slate-600 leading-relaxed mt-4">{post.summary}</p><div className="grid grid-cols-2 gap-2 sm:gap-3 mt-6"><a data-app-cta className="inline-flex min-w-0 min-h-11 items-center justify-center text-center px-2 sm:px-5 text-xs sm:text-base rounded-full bg-teal-800 text-white font-bold" href="https://apply.credit91.com/login?utm_source=loancentral&utm_medium=blog&utm_campaign=loancentral_app&utm_content=apply_now" target="_blank" rel="noopener noreferrer">Apply Now</a><a className="inline-flex min-w-0 min-h-11 items-center justify-center text-center px-2 sm:px-5 text-xs sm:text-base rounded-full bg-teal-50 text-teal-900 font-bold" href={shareUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></div></div>
          <figure className="relative overflow-hidden rounded-3xl shadow-xl"><img src={post.image} width="1200" height="630" alt="Illustration of a professional holding a phone with a conceptual LoanCentral interface" fetchPriority="high" decoding="async" className="w-full h-auto aspect-[16/10] object-cover" /><span className="absolute left-0 bottom-0 flex w-[72%] flex-col items-start gap-3 bg-gradient-to-r from-slate-950/90 via-slate-950/55 to-transparent p-4 pt-12 sm:p-7"><span className="max-w-[13ch] text-2xl font-black leading-tight text-white drop-shadow-lg sm:text-4xl">LoanCentral App</span><a href="https://apply.credit91.com/login?utm_source=loancentral&utm_medium=blog_image&utm_campaign=loancentral_app&utm_content=check_now" className="inline-flex min-h-10 items-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-black text-white sm:text-base">Check Now →</a></span><figcaption className="absolute bottom-1 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white">Illustration only</figcaption></figure>
        </header>
        <section className="bg-teal-50 border-l-4 border-teal-700 rounded-2xl p-6 my-9"><strong>Quick answer</strong><p className="leading-relaxed mt-2">Use <b>Apply Now</b> to continue through the application flow. Check the publisher, lender and Key Fact Statement before proceeding.</p></section>
        <div className="grid md:grid-cols-3 gap-4">
          <section className="rounded-2xl bg-blue-50 p-6"><span className="font-bold text-blue-700">01 · Source</span><h2 className="font-black text-xl mt-3">Check the publisher</h2><ul className="list-disc pl-5 leading-relaxed mt-3 space-y-2"><li>Use the buttons above to continue through the application flow.</li><li>Review permissions and privacy policy.</li><li>Avoid unsolicited download links.</li></ul></section>
          <section className="rounded-2xl bg-emerald-50 p-6"><span className="font-bold text-emerald-700">02 · Identity</span><h2 className="font-black text-xl mt-3">Find the lender</h2><ul className="list-disc pl-5 leading-relaxed mt-3 space-y-2"><li>Check its legal name in disclosures and KFS.</li><li>Verify lender status independently.</li><li>Pause if the information is unclear.</li></ul></section>
          <section className="rounded-2xl bg-amber-50 p-6"><span className="font-bold text-amber-800">03 · Cost</span><h2 className="font-black text-xl mt-3">Review all terms</h2><ul className="list-disc pl-5 leading-relaxed mt-3 space-y-2"><li>Compare annual percentage rate and fees.</li><li>Read the repayment schedule and total cost.</li><li>An application does not guarantee an offer.</li></ul></section>
        </div>
        <section className="bg-white border border-slate-200 rounded-2xl p-6 mt-8"><h2 className="text-2xl font-black">Sources</h2><ul className="list-disc pl-5 mt-3 space-y-2"><li><a className="underline" href="https://loancentral.in/">LoanCentral official website</a></li><li><a className="underline" href="https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12848">RBI Digital Lending Directions, 2025</a></li><li><a className="underline" href="https://rbi.org.in/commonman/images/FAME202426022024.pdf">RBI financial awareness guidance</a></li></ul></section>
        <section className="bg-white border border-slate-200 rounded-2xl p-6 mt-8"><h2 className="text-2xl font-black">Explore a repayment scenario</h2><p className="mt-2 text-slate-600">Hypothetical inputs only; compare with the actual lender KFS.</p><div className="mt-5"><EMICalculator compact /></div></section>
        <section className="bg-white border border-slate-200 rounded-2xl p-6 mt-8"><h2 className="text-2xl font-black">LoanCentral App questions</h2><div className="mt-4 divide-y divide-slate-200">{faqs.map(([question, answer]) => <details key={question} className="py-3"><summary className="cursor-pointer min-h-11 font-bold">{question}</summary><p className="text-slate-600 leading-relaxed mt-2">{answer}</p></details>)}</div></section>
        <section className="bg-white border border-slate-200 rounded-2xl p-6 mt-8"><h2 className="text-2xl font-black">Explore more questions</h2><p className="mt-2 text-slate-600">Browse focused answers about safety, lender details, costs and repayment.</p><Link className="inline-flex mt-3 text-teal-800 font-bold underline" href="/blog/loancentral-app/topics/">View all LoanCentral App topics</Link></section>
        <RelatedMarketingGuides />
        <footer className="bg-teal-900 text-white rounded-2xl p-6 mt-8"><p className="font-semibold">Ready to continue or share this page?</p><div className="grid grid-cols-2 gap-2 sm:gap-3 mt-4"><a data-app-cta className="inline-flex min-w-0 min-h-11 items-center justify-center text-center px-2 sm:px-5 text-xs sm:text-base rounded-full bg-white text-teal-900 font-bold" href="https://apply.credit91.com/login?utm_source=loancentral&utm_medium=blog&utm_campaign=loancentral_app&utm_content=apply_now" target="_blank" rel="noopener noreferrer">Apply Now</a><a className="inline-flex min-w-0 min-h-11 items-center justify-center text-center px-2 sm:px-5 text-xs sm:text-base rounded-full bg-teal-50 text-teal-900 font-bold" href={shareUrl} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></div></footer>
        <script dangerouslySetInnerHTML={{__html:"document.querySelectorAll('[data-app-cta]').forEach(function(link){link.addEventListener('click',function(){var url=new URL(link.href);var query=new URLSearchParams(location.search);var campaign=query.get('utm_campaign')||query.get('campaignid')||query.get('campaign_id');if(campaign)url.searchParams.set('utm_campaign',campaign);['utm_term','gclid'].forEach(function(key){var value=query.get(key);if(value)url.searchParams.set(key,value)});link.href=url.toString()})})"}} />
      </article>
    </main>;
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 sm:py-14 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 space-y-6">
        <Link href="/blog/" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all blogs</span>
        </Link>

        <header className="space-y-3">
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">{post.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
            <span>{post.date}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-slate-900 via-teal-800 to-emerald-700 bg-clip-text text-transparent leading-tight">{post.title}</h1>
          <p className="text-base text-slate-600 leading-relaxed">{post.summary}</p>
        </header>

        {isSalary75000Guide && <Salary75000GuideExplorer />}

        <a
          href={imageApplyUrl}
          className="block relative group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs"
          aria-label={isBestSiteGuide ? "Check options on Credit91" : `Apply on Credit91 — ${post.title}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src={post.image} alt={isBestSiteGuide ? "Young family comparing personal loan information together at home" : post.title} loading="eager" fetchPriority="high" decoding="async" width="1200" height="675" className="w-full h-auto max-h-[460px] object-cover block group-hover:scale-[1.01] transition-transform duration-300" />
          {post.id !== "best-site-for-personal-loan" && <span className="absolute top-3 left-3 inline-flex items-center">
            <LoanCentralLogo size="sm" lightMode />
          </span>}
          {["personal-loan-up-to-75000-for-salaried-professionals", "loancentral-app"].includes(post.id) && <span className="absolute inset-y-0 left-0 flex w-[70%] flex-col items-start justify-end gap-3 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-transparent p-4 pt-14 sm:p-7"><span className="max-w-[13ch] text-left text-2xl font-black leading-[1.04] text-white drop-shadow-lg sm:text-5xl">{post.id === "personal-loan-for-low-cibil-score" ? "Low CIBIL Score? We’re here to help" : post.id === "loancentral-app" ? "LoanCentral App" : post.title}</span><span className="inline-flex min-h-10 items-center gap-1 rounded-full bg-emerald-600 px-4 py-2 text-sm font-black text-white shadow-lg transition group-hover:scale-105 group-hover:bg-emerald-500 sm:min-h-12 sm:px-6 sm:text-base">Check Now <ArrowRight className="h-4 w-4" /></span></span>}
        </a>

        {isBestSiteGuide && <section className="overflow-hidden rounded-3xl border border-teal-200 bg-gradient-to-br from-white via-teal-50 to-blue-50 p-5 text-slate-900 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">Featured platform to consider</p>
          <h2 className="mt-2 text-2xl font-black leading-tight sm:text-3xl">Could Credit91 be your best option?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">Credit91 offers a digital application journey through lending partners. It publishes its platform role, partner disclosures and loan terms to review before deciding. Your actual offer depends on the lender’s assessment.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ["No upfront deposit", "Credit91 says it does not charge upfront membership fees or security deposits."],
              ["Digital process", "Applications, verification and documents can be handled online; timing depends on the lender."],
              ["Check the KFS", "The lending partner provides the actual APR, fees, tenure and repayment terms before acceptance."],
            ].map(([heading, body]) => <div key={heading} className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm"><CheckCircle2 className="h-5 w-5 text-teal-600" /><h3 className="mt-3 font-bold">{heading}</h3><p className="mt-2 text-xs leading-relaxed text-slate-600">{body}</p></div>)}
          </div>
          <details className="mt-5 rounded-xl border border-teal-200 bg-white p-4"><summary className="cursor-pointer font-semibold">Will Credit91 check my CIBIL score?</summary><p className="mt-2 text-sm leading-relaxed text-slate-600">Credit91’s terms say it or its lending partner may verify information through credit information companies with applicable consent. A formal lender assessment may include a credit check; never assume “no CIBIL check.”</p></details>
          <div className="mt-5 flex flex-wrap items-center gap-3"><a href={imageApplyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-300 px-5 py-3 font-black text-slate-950 hover:bg-amber-200">Check Now <ArrowRight className="h-4 w-4" /></a><a href="https://credit91.com/disclaimer/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-teal-700 underline hover:text-teal-900">Read Credit91 disclosures</a></div>
        </section>}

        <div className="space-y-5">
          {post.sections.map((sec, idx) => (
            <section key={sec.heading} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 border-l-4 border-blue-600 pl-3">{sec.heading}</h2>
              <ul className="space-y-2.5">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 rounded-xl border border-teal-200/80 border-l-4 border-l-teal-600 bg-gradient-to-br from-emerald-50/80 to-teal-50/70 p-3.5 shadow-xs hover:-translate-y-0.5 transition-all duration-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {idx === 0 && post.id !== "best-site-for-personal-loan" && (
                <div className="pt-2 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>RBI Digital Lending &amp; KFS Compliance Score</span>
                    <span className="text-emerald-600">100%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" />
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {post.id === "best-site-for-personal-loan" && <>
          <BestLoanSiteExplorer />
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
            <h2 className="text-xl font-black text-slate-900">What to compare before choosing</h2>
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[480px] text-left text-sm"><thead><tr className="border-b border-slate-200 text-slate-600"><th className="py-3 pr-4">Check</th><th className="py-3">Where to find it</th></tr></thead><tbody className="divide-y divide-slate-100">{[["Actual lender", "Legal disclosures and KFS"], ["APR and fees", "KFS, not a banner rate"], ["Monthly and total repayment", "KFS repayment schedule"], ["Complaint contact", "Lender and platform support pages"], ["Data use", "Privacy policy and consent screen"]].map(([label, where]) => <tr key={label}><th className="py-3 pr-4 font-semibold">{label}</th><td className="py-3 text-slate-600">{where}</td></tr>)}</tbody></table></div>
            <p className="mt-4 text-sm text-slate-600">Credit91 says it is a lending service provider, not a bank or NBFC. You can <a className="font-semibold text-teal-700 underline" href="https://credit91.com/terms/" target="_blank" rel="noopener noreferrer">review its terms</a> and compare any actual lender offer with alternatives. No independent ranking establishes a single best site for everyone.</p>
          </section>
        </>}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 border-l-4 border-teal-600 pl-3">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200">
            {(post.id === "best-site-for-personal-loan" ? [
              ["Is there one best site for a personal loan?", "No. The right choice depends on the actual lender offer, total cost, repayment capacity and service information."],
              ["Is Credit91 itself a lender?", "No. Credit91 describes itself as a lending service provider; its lending partners decide whether to make an offer and on what terms."],
              ["What matters more than a low advertised rate?", "Compare the APR, fees, repayment schedule and total payable in the lender's Key Fact Statement (KFS)."],
              ["Can a personal loan site guarantee approval or a short tenure?", "No. Eligibility and available tenures depend on the lending partner's assessment and written offer."],
            ] : [
              ["How does RBI registration work for LoanCentral?", "LoanCentral (loancentral.in) is a digital Lending Service Provider (LSP) partnering with RBI-registered NBFCs. The exact NBFC name is disclosed in your Key Fact Statement (KFS)."],
              ["What is a Key Fact Statement (KFS)?", "An RBI-mandated upfront summary showing your exact APR, processing fee, tenure, and total repayment before you give consent."],
              ["Does checking eligibility affect my credit score?", "Initial soft eligibility checks do not reduce your credit score; only a formal lender application triggers a hard enquiry."],
              ["What documents are required for paperless digital KYC?", "Valid PAN card, Aadhaar for OTP e-KYC, and recent bank statements showing regular salary credits."],
              ["Does LoanCentral charge any upfront or advance fee?", "No. Regulated NBFC lenders never ask for advance cash deposits or upfront fees prior to loan disbursal."],
              ["How is the loan disbursed and how can I escalate a complaint?", "Funds are credited directly from the regulated NBFC to your verified bank account, and unresolved issues can be escalated to the lender's grievance officer or RBI CMS."],
            ]).map(([q, a]) => (
              <details key={q} className="py-3 group">
                <summary className="font-bold text-sm sm:text-base text-slate-900 cursor-pointer flex items-center justify-between gap-3">
                  <span>{q}</span>
                  <span className="text-teal-600 font-black flex-shrink-0">+</span>
                </summary>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3 shadow-sm">
          <h2 className="text-lg sm:text-xl font-black text-slate-900 border-l-4 border-teal-600 pl-3">
            {isBestSiteGuide ? "Explore by location and need" : "Related Guides & References"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(isBestSiteGuide ? bestSiteRelated.map((page) => ({ href: `/blog/best-site/${page.slug}/`, label: page.title })) : [
              { href: "/blog/instant-loan-for-low-cibil-score", label: "Instant Loan for Low CIBIL Score" },
              { href: "/blog/emergency-loan-for-low-cibil-score", label: "Emergency Loan for Low CIBIL Score" },
              { href: "/blog/personal-loan-for-low-cibil-score-in-delhi", label: "Personal Loan for Low CIBIL Score in Delhi" },
              { href: "/blog/personal-loan-for-511-cibil-score", label: "Personal Loan for 511 CIBIL Score" },
              { href: "/blog/personal-loan-for-512-cibil-score", label: "Personal Loan for 512 CIBIL Score" },
              { href: "/blog/personal-loan-for-513-cibil-score", label: "Personal Loan for 513 CIBIL Score" },
            ]).map((ref) => (
              <Link
                key={ref.href}
                href={ref.href}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-sm font-semibold text-slate-800 hover:border-teal-500 hover:bg-teal-50/50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0 text-teal-700" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                  </span>
                  <span className="truncate">{ref.label}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-teal-600 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-base">Need a short-term salaried personal loan?</p>
            <p className="text-xs sm:text-sm text-slate-300">Paperless digital KYC · Zero advance fees · Transparent KFS</p>
          </div>
          <a
            href={applyUrl}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors"
          >
            <span>Apply now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        </article>
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <EMICalculator compact />
        </aside>
      </div>
    </main>
  );
}
