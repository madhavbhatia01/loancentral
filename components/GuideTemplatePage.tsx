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
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
            {page.description}
          </p>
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
              "Fast digital application",
              "Simple eligibility review",
              "Secure document verification",
              "Clear terms before confirmation",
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
              Short-Term Salaried Loan Overview
            </h2>
            <p className="text-sm text-slate-600">
              Designed exclusively for salaried Indian residents seeking transparent short-term credit:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li><strong>Loan amount range:</strong> ₹10,000 to ₹60,000</li>
              <li><strong>Repayment tenure:</strong> 7 to 40 days</li>
              <li><strong>Eligible applicants:</strong> Salaried professionals only (regular monthly salary credited to bank account)</li>
              <li><strong>Final terms:</strong> Exact APR, processing fee, and due date are provided by the RBI-regulated lending partner in your Key Fact Statement (KFS) before confirmation</li>
            </ul>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
              <h2 className="text-lg font-black text-slate-900">Eligibility Information</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Indian resident aged 21 to 58 years</li>
                <li>Regular salaried income credited to a bank account</li>
                <li>Valid PAN and Aadhaar linked with an active mobile number</li>
                <li>Credit history and repayment capacity evaluated by the regulated lender</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
              <h2 className="text-lg font-black text-slate-900">Documents Required</h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>PAN Card for identity and bureau verification</li>
                <li>Aadhaar e-KYC for paperless address verification</li>
                <li>Latest 3 months&apos; salary slips or income proof</li>
                <li>3 to 6 months&apos; bank statement showing salary credits</li>
              </ul>
            </section>
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-2">
            <h2 className="text-lg font-black text-slate-900">Affordability Guidance</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Borrow only what you can comfortably repay within your upcoming 7 to 40 day salary cycle. Always review the lender&apos;s Key Fact Statement (KFS) for exact APR, fees, and repayment date before accepting an offer, and never pay any advance cash deposit.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
            <h2 className="text-lg font-black text-slate-900">Frequently Asked Questions</h2>
            <div className="divide-y divide-slate-200">
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  Will checking eligibility affect my CIBIL score?
                </summary>
                <p className="text-sm text-slate-600 mt-2">
                  Initial eligibility checks are generally soft checks. A formal lender application may involve a hard enquiry, so review the lender disclosure before proceeding.
                </p>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  Do I need to pay an advance fee before disbursal?
                </summary>
                <p className="text-sm text-slate-600 mt-2">
                  No legitimate RBI-regulated lender asks for an advance cash deposit before disbursal. Never share OTPs or transfer upfront money to unlock a loan offer.
                </p>
              </details>
              <details className="py-3">
                <summary className="font-bold text-sm text-slate-900 cursor-pointer">
                  Who decides my final interest rate and loan approval?
                </summary>
                <p className="text-sm text-slate-600 mt-2">
                  Final approval, APR, interest rate, fees, and tenure are decided solely by the RBI-regulated lending partner after KYC and credit verification.
                </p>
              </details>
            </div>
          </section>
        </article>

        {related.length > 0 && (
          <section className="pt-8 border-t border-slate-200 space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Top {page.hubTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore detailed guides and tools before applying.
              </p>
            </div>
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
