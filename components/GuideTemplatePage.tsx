"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import CityEmiCalculator from "./CityEmiCalculator";
import {
  type GuidePageEntry,
  guideImageForPath,
  getRelatedGuides,
} from "@/src/data/guide-pages";

interface GuideTemplatePageProps {
  page: GuidePageEntry;
}

export default function GuideTemplatePage({ page }: GuideTemplatePageProps) {
  const related = getRelatedGuides(page.hubPath, page.path);
  const [limit, setLimit] = useState(5);
  const heroImg = guideImageForPath(page.path);
  const isScoreCityPage = Boolean(page.score && page.city);
  const isContextualPage = Boolean(page.isPseo && page.city && page.audience);
  const visibleRelated = related.slice(0, limit);
  const remaining = Math.max(0, related.length - visibleRelated.length);
  const applyUrl = `https://apply.credit91.com?utm_source=loancentral&utm_medium=website&utm_campaign=${encodeURIComponent(
    page.path.replace(/^\/+|\/+$/g, "").replace(/\//g, "_") || "guide"
  )}`;

  return (
    <div className="w-full bg-slate-50 text-slate-900">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-8">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="text-blue-600 hover:underline font-medium">Home</Link>
          <span>&rsaquo;</span>
          {page.hubPath !== page.path && (
            <>
              <Link href={`${page.hubPath}/`} className="text-blue-600 hover:underline font-medium">
                {page.hubTitle}
              </Link>
              <span>&rsaquo;</span>
            </>
          )}
          <span className="text-slate-700 font-semibold">{page.title}</span>
        </nav>

        <header className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            {page.title}
          </h1>
        </header>

        <article className="space-y-6">
          <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
            <img
              src={heroImg}
              alt={page.title}
              className="w-full h-auto max-h-[420px] object-cover block"
            />
          </div>

          <a
            href={applyUrl}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
          >
            <span>Apply now</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              "Fast application",
              "Simple review",
              "Secure KYC",
              "Clear terms",
            ].map((point) => (
              <div key={point} className="flex items-center gap-2.5 text-sm sm:text-base font-bold text-slate-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <CityEmiCalculator />

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              {isScoreCityPage
                ? `${page.score} CIBIL Score Loan Options in ${page.city}`
                : isContextualPage
                  ? `${page.shortLabel} for ${page.audience}`
                  : "Short-Term Salaried Loan Overview"}
            </h2>
            {isScoreCityPage && (
              <p className="text-sm text-slate-600 leading-relaxed">
                A {page.score} score does not create automatic approval or rejection. Lenders serving {page.city} also review recent repayment behaviour, stable salary credits, existing obligations, requested amount, and document quality. Compare the APR and total repayment shown in the Key Fact Statement before accepting any offer.
              </p>
            )}
            {isContextualPage && (
              <p className="text-sm text-slate-600 leading-relaxed">
                This version is designed for {page.audience?.toLowerCase()} in {page.city}. It keeps the same trusted calculator and safety framework while adding local context for income verification, documentation, affordability, and lender assessment. Final eligibility and pricing always depend on the regulated lender&apos;s policy and your verified profile.
              </p>
            )}
            <p className="text-sm text-slate-600">
              Designed exclusively for salaried Indian residents seeking transparent short-term credit:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>For salaried Indian residents with regular bank-credited income</li>
              <li>Collateral-free digital personal loan application</li>
              <li>Loan amount, APR, fees, and tenure set by the RBI-regulated lender</li>
              <li>All terms shared in your Key Fact Statement (KFS) before confirmation</li>
            </ul>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
              <h2 className="text-lg font-black text-slate-900">Eligibility Key Points</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Adult Indian resident with regular salaried income</li>
                <li>Salary credited directly to an Indian bank account</li>
                <li>Valid PAN and Aadhaar for digital e-KYC</li>
                <li>Credit profile evaluated by the regulated lender</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
              <h2 className="text-lg font-black text-slate-900">Documents Required</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>PAN Card for identity verification</li>
                <li>Aadhaar e-KYC for paperless address verification</li>
                <li>Recent salary slips or income proof</li>
                <li>Recent bank statements showing salary credits</li>
              </ul>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
            <h2 className="text-lg font-black text-slate-900">Safety Checks Before Accepting</h2>
            {page.hubPath === "/loan-app-safety" && (
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>Direct Verification Answer:</strong> LoanCentral (loancentral.in) is a genuine digital Lending Service Provider (LSP) partnering with RBI-registered NBFCs under RBI Digital Lending Guidelines. Loans include a written Key Fact Statement (KFS), direct bank-to-bank disbursal, and zero upfront cash charges.
              </p>
            )}
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>Verify the lending partner is registered with the RBI</li>
              <li>Read the Key Fact Statement (KFS) for APR, fees, and repayment dates</li>
              <li>Never pay any advance cash deposit or fee before disbursal</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
            <h2 className="text-lg font-black text-slate-900">Frequently Asked Questions</h2>
            <div className="divide-y divide-slate-200">
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  {isScoreCityPage
                    ? `Can I get a personal loan in ${page.city} with a ${page.score} CIBIL score?`
                    : isContextualPage
                      ? `Is this guide relevant for ${page.audience?.toLowerCase()} in ${page.city}?`
                      : "Will checking eligibility affect my CIBIL score?"}
                </summary>
                <p className="text-sm text-slate-600 mt-2">
                  {isScoreCityPage
                    ? `Possibly, but approval is never guaranteed. A regulated lender will assess income stability, current obligations, recent repayment history, requested amount, and its own policy alongside your ${page.score} score.`
                    : isContextualPage
                      ? `Yes. The page adapts the core topic for ${page.audience?.toLowerCase()} in ${page.city}, but it is educational guidance rather than a promise of approval or a lender offer.`
                      : "Initial eligibility checks are generally soft checks. A formal lender application may involve a hard enquiry, so review the lender disclosure before proceeding."}
                </p>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  Do I need to pay an advance fee before disbursal?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>No regulated lender asks for an upfront cash deposit</li>
                  <li>Never share OTPs or transfer money before sanction</li>
                </ul>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  Who decides my final interest rate and approval?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>Final approval, APR, fees, and tenure are set by the regulated lender</li>
                  <li>Full terms appear in your Key Fact Statement (KFS)</li>
                </ul>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  How does RBI registration work for digital loan apps?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>The RBI registers banks and NBFCs, not standalone app brand names</li>
                  <li>Every compliant digital platform names its RBI-registered NBFC partner in the KFS</li>
                </ul>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  What documents are required for paperless digital KYC?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>Valid PAN Card and Aadhaar for OTP-based e-KYC verification</li>
                  <li>Recent salary slips and bank statements showing regular salary credits</li>
                </ul>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  What is a Key Fact Statement (KFS) and why does it matter?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>An RBI-mandated upfront summary of APR, processing fees, tenure, and total repayment</li>
                  <li>Lets you compare true borrowing cost before giving digital consent</li>
                </ul>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  How is the loan disbursed and how can I escalate a complaint?
                </summary>
                <ul className="space-y-1 text-sm text-slate-600 mt-2 list-disc pl-5">
                  <li>Funds are credited directly from the regulated NBFC to your verified bank account</li>
                  <li>Unresolved issues can be escalated to the lender&apos;s grievance officer or RBI CMS</li>
                </ul>
              </details>
            </div>
          </section>
        </article>

        {related.length > 0 && (
          <section className="pt-8 border-t border-slate-200 space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Related {page.hubTitle}
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {visibleRelated.map((item, idx) => (
                <Link
                  key={item.path}
                  href={`${item.path}/`}
                  className="flex min-h-[92px] border border-slate-200 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow"
                >
                  <div className="w-28 flex-shrink-0">
                    <img
                      src={guideImageForPath(item.path, idx + 1)}
                      alt={item.shortLabel}
                      loading="lazy"
                      className="w-28 h-full min-h-[92px] object-cover block"
                    />
                  </div>
                  <div className="p-3 flex flex-col justify-center gap-0.5 min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                      {item.hubTitle}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                      {item.shortLabel}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">{item.shortSub}</p>
                    <span className="text-xs font-bold text-blue-600 mt-1">Read Guide &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
            {remaining > 0 && (
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 5)}
                className="w-full min-h-[48px] rounded-xl border border-blue-600 bg-white text-blue-600 font-bold text-sm hover:bg-blue-50 transition-colors"
              >
                See {Math.min(5, remaining)} more
              </button>
            )}
          </section>
        )}

        <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> Final approval, APR, interest rates, fees, and repayment terms are decided by the RBI-regulated lending partner. LoanCentral does not guarantee loan approval and never charges advance cash fees.
          </p>
        </div>
      </section>
    </div>
  );
}
