import type { Metadata } from "next";

const destination = "/blog/loancentral-app/";

export const metadata: Metadata = {
  title: "LoanCentral App",
  robots: { index: false, follow: true },
  alternates: { canonical: destination },
};

export default function PreviousLoanCentralAppUrl() {
  return <main style={{ padding: 32 }}><meta httpEquiv="refresh" content={`0;url=${destination}`} /><p>The article has moved to <a href={destination}>LoanCentral App</a>.</p></main>;
}
