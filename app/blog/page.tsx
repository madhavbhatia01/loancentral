import type { Metadata } from "next";
import BlogSection from "@/components/BlogSection";
import EMICalculator from "@/components/EMICalculator";

export const metadata: Metadata = {
  title: "Blog | Financial Guides & RBI Compliance | LoanCentral",
  description:
    "Read LoanCentral articles on RBI digital lending compliance, salaried personal loans, salary-cycle budgeting, and borrower safety.",
  alternates: {
    canonical: "https://loancentral.in/blog/",
  },
  openGraph: {
    title: "Blog | Financial Guides & RBI Compliance | LoanCentral",
    description:
      "Read LoanCentral articles on RBI digital lending compliance, salaried personal loans, salary-cycle budgeting, and borrower safety.",
    url: "https://loancentral.in/blog/",
    siteName: "LoanCentral",
    type: "website",
    images: [{ url: "https://loancentral.in/images/salaried-loan-approved-75000.png", alt: "LoanCentral guide for salaried personal loan borrowers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Financial Guides & RBI Compliance | LoanCentral",
    description:
      "Read LoanCentral articles on RBI digital lending compliance, salaried personal loans, salary-cycle budgeting, and borrower safety.",
    images: ["https://loancentral.in/images/salaried-loan-approved-75000.png"],
  },
};

export default function BlogPage() {
  const blogIndexSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://loancentral.in/#organization",
        name: "LoanCentral Technologies",
        url: "https://loancentral.in/",
      },
      {
        "@type": "WebSite",
        "@id": "https://loancentral.in/#website",
        name: "LoanCentral",
        url: "https://loancentral.in/",
        publisher: { "@id": "https://loancentral.in/#organization" },
      },
      {
        "@type": "Blog",
        "@id": "https://loancentral.in/blog/#blog",
        name: "LoanCentral Blog",
        url: "https://loancentral.in/blog/",
        description: "Clear guides to loan costs, eligibility, repayment and borrower safety for salaried borrowers.",
        publisher: { "@id": "https://loancentral.in/#organization" },
        inLanguage: "en-IN",
      },
      {
        "@type": "CollectionPage",
        "@id": "https://loancentral.in/blog/#webpage",
        name: "Personal Loan Guides for Salaried Borrowers | LoanCentral",
        url: "https://loancentral.in/blog/",
        description: "Clear guides to loan costs, eligibility, repayment and borrower safety for salaried borrowers.",
        isPartOf: { "@id": "https://loancentral.in/#website" },
        mainEntity: { "@id": "https://loancentral.in/blog/#blog" },
        breadcrumb: { "@id": "https://loancentral.in/blog/#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://loancentral.in/blog/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://loancentral.in/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://loancentral.in/blog/" },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogIndexSchema }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <header className="lg:col-span-12 mb-1">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Personal Loan Guides for Salaried Borrowers
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Clear guides to loan costs, eligibility, repayment and borrower safety.
          </p>
        </header>
        <div className="lg:col-span-8">
          <BlogSection compact />
        </div>
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <EMICalculator compact />
        </aside>
      </div>
    </main>
  );
}
