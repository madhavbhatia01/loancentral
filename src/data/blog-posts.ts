export interface LoanCentralBlogPost {
  id: string;
  category: string;
  readingTime: string;
  title: string;
  summary: string;
  image: string;
  badge: string;
  date: string;
  sections: { heading: string; points: string[] }[];
}

export const BLOG_POSTS: LoanCentralBlogPost[] = [
  {
    id: "minimum-credit-score-required-for-personal-loan",
    category: "Credit Score",
    readingTime: "5 min read",
    title: "Minimum Credit Score Required for a Personal Loan in India",
    summary:
      "Check the minimum credit score required for a salaried personal loan (typically 650–670+), score bands (300–900), and how LoanCentral partners evaluate eligibility.",
    image: "/images/minimum-credit-score-required-for-personal-loan.jpg",
    badge: "670+ Score Guide",
    date: "Dec 2026",
    sections: [
      {
        heading: "Minimum Credit Score & Score Ranges (300–900)",
        points: [
          "Most banks and RBI-registered NBFCs prefer a credit score of 650 to 700+ for unsecured personal loans; salaried borrowers around 600–670+ may still qualify based on income stability.",
          "750–900 (Excellent): Highest approval confidence and faster paperless verification.",
          "650–749 (Good to Very Good): Strong salaried eligibility when existing EMIs (FOIR) stay below 40%–50% of take-home pay.",
          "550–649 (Fair / Low): Assessed case-by-case on bank-credited salary (₹30,000+ monthly) and recent repayment discipline.",
        ],
      },
      {
        heading: "Salaried Eligibility, KFS & Zero Advance Fees",
        points: [
          "Designed for salaried Indian residents earning at least ₹30,000/month with short-term loans up to ₹60,000.",
          "Requires valid PAN, Aadhaar e-KYC, and recent bank statements — never pay any upfront cash deposit before disbursal.",
          "Review your Key Fact Statement (KFS) for exact APR, fees, and EMI schedule, or test numbers on our EMI Calculator (/emi-calculator/), ₹50,000 Loan Guide (/personal-loan/50000/), and Delhi Guide (/personal-loan-in-delhi/).",
        ],
      },
    ],
  },
  {
    id: "is-loancentral-app-registered-with-rbi",
    category: "RBI Compliance",
    readingTime: "4 min read",
    title: "Is LoanCentral App Registered with RBI?",
    summary:
      "Verify how LoanCentral operates as a digital Lending Service Provider (LSP) with RBI-registered NBFC partners, KFS disclosures, and zero advance fees.",
    image: "/images/is-loancentral-app-registered-with-rbi.jpg",
    badge: "RBI-Verified LSP",
    date: "Dec 2026",
    sections: [
      {
        heading: "How RBI Registration Works for LoanCentral",
        points: [
          "LoanCentral (loancentral.in) is a digital Lending Service Provider (LSP) brand name rather than a separately registered RBI entity; the RBI registers banks and NBFCs, not standalone app brand names.",
          "LoanCentral connects salaried Indian residents with RBI-registered Non-Banking Financial Company (NBFC) lending partners.",
          "Every loan is originated and disbursed directly from the regulated NBFC to your bank account, with the exact NBFC name, APR, and fees disclosed in your Key Fact Statement (KFS).",
        ],
      },
      {
        heading: "Safety & Eligibility Checklist",
        points: [
          "Salaried Indian residents with regular monthly bank-credited salary.",
          "Paperless PAN and Aadhaar e-KYC with explicit OTP consent.",
          "Zero advance cash deposits or upfront fees before disbursal.",
        ],
      },
    ],
  },
  {
    id: "is-loan-central-loan-app-safe",
    category: "Personal Loans",
    readingTime: "5 min read",
    title: "Is Loan Central App Safe?",
    summary:
      "Verified RBI Digital Lending LSP status for LoanCentral (loancentral.in). Consent-first OTP credit checks, ₹0 upfront fees, transparent APR & instant NBFC disbursal.",
    image: "/images/is-loan-central-loan-app-safe.jpg",
    badge: "App Safety",
    date: "Dec 2026",
    sections: [
      {
        heading: "Why LoanCentral Is Safe to Use",
        points: [
          "Consent-first digital KYC and credit checks with no hidden permissions.",
          "Direct bank-to-bank disbursal and repayment with RBI-registered NBFC partners.",
          "Strict zero advance fee policy — never pay upfront cash deposits.",
        ],
      },
      {
        heading: "Before You Accept Any Offer",
        points: [
          "Review the Key Fact Statement (KFS) for total repayment and APR.",
          "Verify lender details and grievance redressal contact information.",
        ],
      },
    ],
  },
  {
    id: "salaried-loans-salary-cycle",
    category: "Borrowing Guide",
    readingTime: "4 min read",
    title: "Understanding 30, 40, and 50-Day Loans: How Bullet Repayment Works",
    summary:
      "Explore how single-repayment salaried credit differs from multi-year EMIs and keeps your finances aligned with salary schedule.",
    image: "/images/hum-documents-verified.png",
    badge: "Loan Approved Screen",
    date: "Nov 2026",
    sections: [
      {
        heading: "Aligned with Your Monthly Salary",
        points: [
          "Designed for salaried professionals bridging short-term expenses up to ₹60,000.",
          "Clear due date and total repayment disclosed upfront in your Key Fact Statement (KFS).",
        ],
      },
    ],
  },
  {
    id: "salary-gap-financial-planning",
    category: "Salary Planning",
    readingTime: "5 min read",
    title: "Family Budgeting & Mid-Month Cash Flow Gaps Without Multi-Year Debt",
    summary:
      "Actionable budgeting strategies for salaried families facing unexpected medical or emergency expenses before month-end.",
    image: "/images/hum-money-received.png",
    badge: "Family Sanctioned",
    date: "Nov 2026",
    sections: [
      {
        heading: "Managing Unexpected Mid-Month Expenses",
        points: [
          "Borrow only what you can comfortably repay from your next salary credit.",
          "Use the EMI calculator to check monthly affordability before applying.",
        ],
      },
    ],
  },
  {
    id: "rbi-digital-lending-consent",
    category: "Borrower Rights",
    readingTime: "3 min read",
    title: "Consent-First Borrowing: What RBI Digital Lending Norms Mean for You",
    summary:
      "Understand why explicit OTP consent, upfront fee disclosure, and regulated NBFC origination protect you from predatory apps.",
    image: "/images/hum-loan-approved.png",
    badge: "e-KYC Verified",
    date: "Nov 2026",
    sections: [
      {
        heading: "Your Rights Under RBI Digital Lending Norms",
        points: [
          "Mandatory Key Fact Statement (KFS) before loan execution.",
          "Cooling-off / look-up period and transparent grievance redressal.",
        ],
      },
    ],
  },
];
