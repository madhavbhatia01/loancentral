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
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
