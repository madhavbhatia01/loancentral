import React from "react";
import Link from "next/link";
import LoanCentralLogo from "./LoanCentralLogo";
import { ShieldCheck, Scale, Zap } from "lucide-react";
import AnalyticsSettingsButton from "@/components/AnalyticsSettingsButton";

export default function Footer() {
  const loanTypes = [
    { label: "Personal Loan", href: "/personal-loan/" },
    { label: "Loans by Cities", href: "/loans-by-cities/" },
    { label: "Medical Emergency Loan", href: "/medical-emergency-loan/" },
    { label: "Wedding Loan", href: "/wedding-loan/" },
    { label: "Education Loan", href: "/education-loan/" },
    { label: "Home Repair Loan", href: "/home-repair-loan/" },
  ];

  const guidesAndTools = [
    { label: "Loan by amount", href: "/loan-by-amount/" },
    { label: "Purpose guides", href: "/loan-purpose/" },
    { label: "CIBIL guides", href: "/cibil-guides/" },
    { label: "Calculators", href: "/calculators/" },
    { label: "Borrower guides", href: "/borrower-guides/" },
    { label: "Glossary", href: "/loan-glossary/" },
    { label: "Lender comparisons", href: "/lender-comparisons/" },
    { label: "Loan-app safety reviews", href: "/loan-app-safety/" },
  ];

  const helpAndSupport = [
    { label: "Loan on ₹30K Salary", href: "/personal-loan-for-30k-salary/" },
    { label: "Loan on ₹50K Salary", href: "/personal-loan-for-50k-salary/" },
    { label: "Eligibility Information", href: "/#eligibility" },
    { label: "Contact Support", href: "/contact/" },
    { label: "HTML Sitemap", href: "/sitemap/" },
  ];

  const legalLinks = [
    { label: "Privacy Policy (DPDP)", href: "/privacy/" },
    { label: "Terms & Conditions", href: "/terms/" },
    { label: "LSP Regulatory Disclaimer", href: "/disclaimer/" },
    { label: "About LoanCentral", href: "/about/" },
    { label: "Careers & Team", href: "/careers/" },
  ];

  const columns = [
    { heading: "Loan Types", links: loanTypes },
    { heading: "Guides & Tools", links: guidesAndTools },
    { heading: "Help & Support", links: helpAndSupport },
    { heading: "Legal", links: legalLinks },
  ];

  return (
    <footer
      className="bg-slate-50 text-slate-600 border-t border-slate-200 pt-12 pb-24"
      style={{ backgroundColor: "#f8fafc", color: "#475569" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_repeat(4,minmax(0,1fr))] gap-x-5 gap-y-7 sm:gap-x-6 sm:gap-y-8 lg:gap-x-8 lg:gap-y-12 items-start">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 space-y-3">
            <Link href="/" aria-label="LoanCentral - Home" className="inline-block py-1">
              <LoanCentralLogo lightMode={false} size="lg" />
            </Link>
            <p className="text-xs sm:text-[13px] font-semibold text-slate-800">
              Transparent short-term credit for salaried professionals.
            </p>
            <p className="text-slate-600 text-xs sm:text-[13px] max-w-sm leading-relaxed">
              Digital credit discovery connecting salaried Indian residents with RBI-regulated lending partners.
            </p>
            <ul className="space-y-2 pt-1 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Regulated NBFC Partners</span>
              </li>
              <li className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>Paperless Digital KYC</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Zero Advance Fees</span>
              </li>
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h3 className="text-[13px] sm:text-[15px] font-semibold text-slate-900 tracking-[0.2px] mb-3 sm:mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2 sm:space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] sm:text-[14px] leading-[1.4] text-slate-700 hover:text-blue-600 transition-colors min-h-[32px] sm:min-h-0 flex items-center"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 sm:mt-9 pt-5 sm:pt-6 border-t border-slate-200 text-[11px] sm:text-xs leading-[1.6] text-slate-500">
          <p>
            <strong>Disclaimer:</strong> LoanCentral is a digital Loan Service Provider (LSP) connecting salaried Indian residents with RBI-regulated NBFC lending partners. Submitting an application is not an approval. Final approval, APR, interest rates, fees, and terms are decided by the lending partner after KYC verification. We never charge advance cash fees.
          </p>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} LoanCentral Technologies. All rights reserved.</p>
          <p>
            <AnalyticsSettingsButton /> &middot;{" "}
            <Link href="/sitemap/" className="hover:text-blue-600">HTML Sitemap</Link> &middot;{" "}
            <Link href="/privacy/" className="hover:text-blue-600">Privacy</Link> &middot;{" "}
            <Link href="/terms/" className="hover:text-blue-600">Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
