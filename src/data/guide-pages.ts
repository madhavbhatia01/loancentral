import type { Metadata } from "next";

export interface GuidePageEntry {
  path: string;
  title: string;
  description: string;
  hubPath: string;
  hubTitle: string;
  shortLabel: string;
  shortSub: string;
  score?: number;
  city?: string;
  citySlug?: string;
  image?: string;
  isPseo?: boolean;
  basePath?: string;
  audience?: string;
}

export const GUIDE_IMAGES = [
  "/assets/guides/loan-amount.jpg",
  "/assets/guides/loan-purpose.jpg",
  "/assets/guides/delhi-hero.webp",
  "/assets/guides/mumbai-hero.webp",
  "/assets/guides/bengaluru-hero.webp",
  "/assets/guides/pune-hero.webp",
  "/assets/guides/hyderabad-hero.webp",
  "/assets/guides/chennai-hero.webp",
] as const;

export function guideImageForPath(pagePath: string, offset = 0): string {
  const page = GUIDE_PAGE_MAP.get(pagePath);
  if (page) return page.image ?? `/images/core-ai/${flattenedSlug(page.basePath ?? pagePath)}.png`;
  let hash = offset;
  for (let i = 0; i < pagePath.length; i++) {
    hash = (hash * 31 + pagePath.charCodeAt(i)) >>> 0;
  }
  return GUIDE_IMAGES[hash % GUIDE_IMAGES.length];
}

export const PSEO_CITIES = [
  ["delhi", "Delhi"], ["mumbai", "Mumbai"], ["bengaluru", "Bengaluru"],
  ["hyderabad", "Hyderabad"], ["chennai", "Chennai"], ["kolkata", "Kolkata"],
  ["pune", "Pune"], ["ahmedabad", "Ahmedabad"], ["jaipur", "Jaipur"],
  ["lucknow", "Lucknow"], ["surat", "Surat"], ["kanpur", "Kanpur"],
  ["nagpur", "Nagpur"], ["indore", "Indore"], ["bhopal", "Bhopal"],
  ["patna", "Patna"], ["chandigarh", "Chandigarh"], ["kochi", "Kochi"],
  ["guwahati", "Guwahati"], ["varanasi", "Varanasi"],
] as const;

export const PSEO_AUDIENCES = [
  ["salaried-employees", "Salaried Employees"],
  ["government-employees", "Government Employees"],
  ["private-employees", "Private Employees"],
  ["first-time-borrowers", "First-Time Borrowers"],
  ["working-women", "Working Women"],
] as const;

export const GUIDE_HUBS: GuidePageEntry[] = [
  { path: "/loan-by-amount", title: "Personal Loans by Amount", description: "Compare personal loan amounts, repayment planning, eligibility requirements, and safer borrowing steps.", hubPath: "/loan-by-amount", hubTitle: "Personal Loans by Amount", shortLabel: "Personal Loans by Amount", shortSub: "Explore loan amounts & eligibility" },
  { path: "/loan-purpose", title: "Loan Purpose Guides", description: "Practical guides for choosing a loan purpose, estimating costs, and preparing the right documents.", hubPath: "/loan-purpose", hubTitle: "Loan Purpose Guides", shortLabel: "Loan Purpose Guides", shortSub: "Medical, wedding, education & more" },
  { path: "/cibil-guides", title: "CIBIL Score Guides", description: "Understand CIBIL scores, loan eligibility, credit checks, and ways to build a stronger credit profile.", hubPath: "/cibil-guides", hubTitle: "CIBIL Score Guides", shortLabel: "CIBIL Score Guides", shortSub: "Credit score & enquiry insights" },
  { path: "/calculators", title: "Financial Calculators", description: "Use clear loan and EMI calculations to estimate repayments before applying.", hubPath: "/calculators", hubTitle: "Financial Calculators", shortLabel: "Financial Calculators", shortSub: "Interactive sliders & planning tools" },
  { path: "/borrower-guides", title: "Borrower Guides", description: "Helpful borrowing checklists covering eligibility, KYC, repayment planning, and lender safety.", hubPath: "/borrower-guides", hubTitle: "Borrower Guides", shortLabel: "Borrower Guides", shortSub: "Profession & borrower checklists" },
  { path: "/loan-glossary", title: "Loan Glossary", description: "Plain-language explanations of common loan, interest, APR, fee, and repayment terms.", hubPath: "/loan-glossary", hubTitle: "Financial Glossary Guides", shortLabel: "Loan Glossary", shortSub: "Key credit and loan terms" },
  { path: "/lender-comparisons", title: "Lender Comparisons", description: "Compare lender features, costs, eligibility criteria, and customer protections before choosing.", hubPath: "/lender-comparisons", hubTitle: "Lender & Rate Comparisons", shortLabel: "Lender Comparisons", shortSub: "Banks vs NBFCs, rates & tenures" },
  { path: "/loan-app-safety", title: "Loan-App Safety Reviews", description: "Learn how to check loan apps, verify regulated lenders, and avoid advance-fee scams.", hubPath: "/loan-app-safety", hubTitle: "Loan-App Safety Reviews", shortLabel: "Loan-App Safety Reviews", shortSub: "RBI checks & scam prevention" },
];

const AMOUNT_PAGES: GuidePageEntry[] = [30000, 50000, 60000].map((amount) => ({
  path: `/personal-loan/${amount}`,
  title: `Personal Loan ₹${amount.toLocaleString("en-IN")}`,
  description: `Explore repayment planning, eligibility checks, documents, affordability guidance, and safer borrowing steps for a ₹${amount.toLocaleString("en-IN")} personal loan.`,
  hubPath: "/loan-by-amount",
  hubTitle: "Personal Loans by Amount",
  shortLabel: `Personal Loan ₹${amount.toLocaleString("en-IN")}`,
  shortSub: `Eligibility & docs for ₹${amount.toLocaleString("en-IN")}`,
}));

const SALARIED_GUIDE_PAGES: GuidePageEntry[] = [
  ["salary-loan-on-30000-monthly-income", "Personal Loan on ₹30,000 Monthly Salary", "Eligibility, documents, and repayment planning up to ₹60,000 for ₹30,000+ salaried applicants.", "₹30,000 Salary Loan Guide", "Minimum salary tier overview"],
  ["salary-loan-on-40000-monthly-income", "Personal Loan on ₹40,000 Monthly Salary", "Eligibility checks, EMI planning, and documentation for ₹40,000 monthly salary earners.", "₹40,000 Salary Loan Guide", "Salaried repayment planning"],
  ["salary-loan-on-50000-monthly-income", "Personal Loan on ₹50,000 Monthly Salary", "Compare tenure comfort and total cost for salaried applicants earning ₹50,000 per month.", "₹50,000 Salary Loan Guide", "Balanced tenure & affordability"],
  ["salary-loan-on-60000-monthly-income", "Personal Loan on ₹60,000 Monthly Salary", "Understand lender review, KYC, and safe borrowing up to ₹60,000 on a ₹60,000 salary.", "₹60,000 Salary Loan Guide", "Up to ₹60,000 short-term credit"],
  ["personal-loan-for-salaried-women", "Personal Loan for Salaried Women", "Transparent personal loan checklist and RBI-safety guide for salaried women applicants.", "Salaried Women Guide", "Women salary & KYC checklist"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/${slug}`,
  title,
  description,
  hubPath: "/borrower-guides",
  hubTitle: "Borrower Guides",
  shortLabel,
  shortSub,
}));

const PURPOSE_PAGES: GuidePageEntry[] = [
  ["medical-emergency", "Medical Emergency Loan", "Plan urgent healthcare expenses with transparent terms and a lender-safety checklist.", "Urgent hospital & clinic bills"],
  ["wedding", "Wedding Loan Guide", "Compare wedding-loan costs, documents, repayment terms, and affordability before applying.", "Plan celebration budgets"],
  ["education", "Education Loan Guide", "Understand education-loan planning, eligibility, documents, and repayment comfort.", "Tuition, courses & upskilling"],
  ["home-renovation", "Home Renovation Loan Guide", "Estimate renovation funding needs and compare repayment options responsibly.", "Repairs, interiors & upgrades"],
  ["travel", "Travel Loan Guide", "Build a travel budget and review loan costs before booking a trip.", "Compare trip financing costs"],
  ["debt-consolidation", "Debt Consolidation Guide", "Review consolidation costs, affordability, and repayment discipline before proceeding.", "Combine high-cost dues cleanly"],
  ["rent-deposit", "Rent Deposit Loan Guide", "Plan a rent deposit without taking on an unaffordable repayment burden.", "Rental security deposit guide"],
  ["family-emergency", "Family Emergency Loan Guide", "Prepare for urgent family expenses with transparent terms and a safety checklist.", "Transparent urgent funding"],
].map(([slug, title, description, shortSub]) => ({
  path: `/personal-loan-for/${slug}`,
  title,
  description,
  hubPath: "/loan-purpose",
  hubTitle: "Loan Purpose Guides",
  shortLabel: title,
  shortSub,
}));

const CIBIL_PAGES: GuidePageEntry[] = [
  ["personal-loan-with-550-cibil-score", "Personal Loan with 550 CIBIL Score", "Understand lender assessment, documents, and realistic options for a lower score.", "550 CIBIL Score Guide", "Realistic options & checks"],
  ["personal-loan-with-600-cibil-score", "Personal Loan with 600 CIBIL Score", "Learn how a 600 CIBIL score may affect eligibility, pricing, and documentation.", "600 CIBIL Score Guide", "Eligibility & documentation"],
  ["personal-loan-with-650-cibil-score", "Personal Loan with 650 CIBIL Score", "Review affordability and lender criteria for applicants around a 650 score.", "650 CIBIL Score Guide", "Pricing & affordability"],
  ["personal-loan-with-700-cibil-score", "Personal Loan with 700 CIBIL Score", "Understand how a 700 score fits into lender eligibility and repayment planning.", "700 CIBIL Score Guide", "Standard lender criteria"],
  ["personal-loan-with-750-cibil-score", "Personal Loan with 750 CIBIL Score", "Compare stronger-credit options while checking total cost and lender terms.", "750 CIBIL Score Guide", "Strong credit score planning"],
  ["how-to-improve-cibil-score", "How to Improve CIBIL Score", "Practical, sustainable actions for improving credit health over time.", "How to Improve CIBIL Score", "Actionable credit-health habits"],
  ["does-loan-application-affect-cibil", "Does a Loan Application Affect CIBIL?", "Learn the difference between soft eligibility checks and formal hard enquiries.", "Loan Application & CIBIL", "Impact of multiple enquiries"],
  ["soft-vs-hard-credit-enquiry", "Soft vs Hard Credit Enquiry", "A plain-language guide to credit enquiries and their effect on your report.", "Soft vs Hard Enquiry", "Know the credit-report difference"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/${slug}`,
  title,
  description,
  hubPath: "/cibil-guides",
  hubTitle: "CIBIL Score Guides",
  shortLabel,
  shortSub,
}));

const CALCULATOR_PAGES: GuidePageEntry[] = [
  ["emi-calculator", "EMI Calculator", "Estimate monthly instalments, total interest, and affordability before applying.", "EMI Calculator", "Estimate monthly instalments"],
  ["personal-loan-emi-calculator", "Personal Loan EMI Calculator", "Adjust loan amount, rate, and tenure to compare repayment scenarios.", "Personal Loan EMI Calculator", "Compare rate & tenure scenarios"],
  ["loan-affordability-calculator", "Loan Affordability Calculator", "Estimate a responsible borrowing range from income and existing obligations.", "Affordability Calculator", "Borrow within monthly comfort"],
  ["salary-to-loan-eligibility-calculator", "Salary to Loan Eligibility Calculator", "Explore an indicative loan range from monthly salary and repayment comfort.", "Salary to Eligibility", "Indicative range by income"],
  ["prepayment-calculator", "Prepayment Calculator", "Understand how extra payments can change interest and tenure.", "Prepayment Calculator", "See early-closure impact"],
  ["interest-cost-calculator", "Interest Cost Calculator", "See the total cost of borrowing across different rates and tenures.", "Interest Cost Calculator", "Total borrowing cost breakdown"],
  ["flat-vs-reducing-rate-calculator", "Flat vs Reducing Rate Calculator", "Compare common interest-rate presentations before accepting an offer.", "Flat vs Reducing Rate", "Compare true interest methods"],
  ["debt-to-income-calculator", "Debt-to-Income Calculator", "Check how existing obligations affect monthly repayment capacity.", "Debt-to-Income Calculator", "Check existing EMI burden"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/${slug}`,
  title,
  description,
  hubPath: "/calculators",
  hubTitle: "Financial Calculators",
  shortLabel,
  shortSub,
}));

const BORROWER_PAGES: GuidePageEntry[] = [
  ["personal-loan-for-government-employees", "Personal Loan for Government Employees", "Eligibility and document guidance for government employees.", "Government Employees", "Eligibility & salary docs"],
  ["personal-loan-for-private-employees", "Personal Loan for Private Employees", "Eligibility and affordability guidance for private-sector employees.", "Private Employees", "Corporate salaried checklist"],
  ["personal-loan-for-teachers", "Personal Loan for Teachers", "A practical borrowing checklist for teachers and education professionals.", "Teachers & Educators", "School & college staff guide"],
  ["personal-loan-for-doctors", "Personal Loan for Doctors", "Review documentation, affordability, and lender checks for doctors.", "Doctors & Clinicians", "Medical professional checklist"],
  ["personal-loan-for-nurses", "Personal Loan for Nurses", "A transparent guide for nurses planning personal borrowing.", "Nurses & Healthcare Staff", "Transparent repayment planning"],
  ["personal-loan-for-it-employees", "Personal Loan for IT Employees", "Compare repayment comfort and documentation for technology professionals.", "IT & Tech Employees", "Digital e-KYC & salary proof"],
  ["personal-loan-for-first-time-borrowers", "Personal Loan for First-Time Borrowers", "Understand the application journey, costs, and safety checks from the start.", "First-Time Borrowers", "Step-by-step application safety"],
  ["personal-loan-for-low-credit-score", "Personal Loan for Low Credit Score", "Set realistic expectations and avoid unsafe or advance-fee lenders.", "Low Credit Score Guide", "Avoid advance-fee traps"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/${slug}`,
  title,
  description,
  hubPath: "/borrower-guides",
  hubTitle: "Borrower Guides",
  shortLabel,
  shortSub,
}));

const GLOSSARY_PAGES: GuidePageEntry[] = [
  ["emi", "What is EMI (Equated Monthly Instalment)?", "Plain-language guide to how EMI is calculated from principal, interest rate, and tenure.", "EMI (Equated Monthly Instalment)", "Loan repayment formula"],
  ["apr", "What is APR (Annual Percentage Rate)?", "Understand how APR reflects the true annual cost of borrowing including fees.", "APR (Annual Percentage Rate)", "True annual cost including fees"],
  ["kyc", "What is Digital KYC for Personal Loans?", "Learn how Aadhaar/PAN e-KYC verification works for paperless personal loans.", "Digital e-KYC", "Aadhaar & PAN verification"],
  ["nbfc", "What is an NBFC (Non-Banking Financial Company)?", "Understand how RBI-registered NBFCs work and how to verify their registration.", "NBFC (Non-Banking Finance)", "RBI-registered lending partners"],
  ["cibil-score", "What is a CIBIL Score?", "Learn how your 300–900 credit score is calculated and how lenders use it.", "CIBIL Score", "300–900 credit score guide"],
  ["processing-fee", "What is a Loan Processing Fee?", "Understand upfront vs deducted processing fees and why advance cash deposits are a red flag.", "Processing Fee", "Upfront vs deducted charges"],
  ["prepayment", "What is Loan Prepayment & Foreclosure?", "Learn how paying off a personal loan early affects interest savings and charges.", "Prepayment & Foreclosure", "Closing a loan early"],
  ["loan-tenure", "What is Loan Tenure?", "Compare shorter vs longer repayment tenures on monthly payment and total interest.", "Loan Tenure", "Repayment duration impact"],
  ["credit-utilization", "What is Credit Utilization Ratio?", "See how keeping credit card usage below 30% supports a healthier credit profile.", "Credit Utilization Ratio", "Card usage vs total limit"],
  ["debt-to-income-ratio", "What is Debt-to-Income (DTI) Ratio?", "Calculate how existing obligations affect your eligibility for a new personal loan.", "Debt-to-Income Ratio", "Monthly obligation burden ratio"],
  ["principal-amount", "What is Principal Amount?", "Understand the base loan amount borrowed before interest and fees are added.", "Principal Amount", "Base borrowed loan amount"],
  ["interest-rate", "What is Interest Rate?", "Learn how interest rates determine your borrowing cost.", "Interest Rate", "Borrowing rate overview"],
  ["reducing-balance-rate", "What is Reducing Balance Interest Rate?", "See how interest is calculated only on the remaining principal balance.", "Reducing Balance Rate", "Interest on remaining balance"],
  ["flat-interest-rate", "What is Flat Interest Rate?", "Understand why flat rates look lower but often cost more than reducing balance rates.", "Flat Interest Rate", "Fixed rate on full principal"],
  ["foreclosure-charges", "What are Foreclosure Charges?", "Learn what fees lenders may charge when you close a personal loan early.", "Foreclosure Charges", "Early loan closure fee"],
  ["part-prepayment", "What is Part-Prepayment?", "See how paying a lump sum toward principal reduces future interest.", "Part-Prepayment", "Lump-sum principal reduction"],
  ["sanction-letter", "What is a Loan Sanction Letter?", "Understand the formal approval document stating your loan amount, rate, and terms.", "Loan Sanction Letter", "Written lender offer terms"],
  ["disbursal", "What is Loan Disbursal?", "Learn what happens between loan approval and funds arriving in your bank account.", "Loan Disbursal", "Direct bank account credit"],
  ["nach-mandate", "What is e-NACH Mandate?", "Understand how automated repayment debit authorization works securely.", "e-NACH Mandate", "Automated bank debit"],
  ["e-mandate", "What is e-Mandate?", "Learn how digital auto-debit setup helps avoid missed repayments.", "e-Mandate", "Digital auto-debit setup"],
  ["bounce-charges", "What are Bounce Charges?", "Understand penalties and credit impact when an auto-debit fails.", "Bounce Charges", "Failed auto-debit penalty"],
  ["late-payment-fee", "What is a Late Payment Fee?", "Learn how overdue payment fees are calculated and how to avoid them.", "Late Payment Fee", "Overdue payment charge"],
  ["moratorium", "What is a Loan Moratorium?", "Understand temporary repayment pause options and how interest continues to accrue.", "Loan Moratorium", "Temporary pause period"],
  ["credit-bureau", "What is a Credit Bureau?", "Learn how CIBIL, Experian, Equifax, and CRIF High Mark track credit history.", "Credit Bureau", "CIBIL, Experian, Equifax, CRIF"],
  ["hard-enquiry", "What is a Hard Credit Enquiry?", "Understand when a formal loan application triggers a hard check on your credit report.", "Hard Credit Enquiry", "Formal application bureau pull"],
  ["soft-enquiry", "What is a Soft Credit Enquiry?", "Learn why checking your own score or indicative eligibility does not hurt CIBIL.", "Soft Credit Enquiry", "Non-impact eligibility check"],
  ["credit-history", "What is Credit History?", "See how past repayments, credit age, and defaults shape lender decisions.", "Credit History", "Past repayment track record"],
  ["default", "What is Loan Default?", "Understand the consequences of missed payments and how to prevent default.", "Loan Default", "Consequences of missed dues"],
  ["npa", "What is NPA (Non-Performing Asset)?", "Learn when an overdue loan is classified as an NPA after 90 days.", "NPA (Non-Performing Asset)", "90-day overdue classification"],
  ["collateral", "What is Collateral?", "Understand why personal loans are unsecured and require no collateral.", "Collateral", "Why personal loans need none"],
  ["unsecured-loan", "What is an Unsecured Loan?", "Learn how unsecured personal loans work without pledging property or gold.", "Unsecured Loan", "No-asset-pledge personal loan"],
  ["secured-loan", "What is a Secured Loan?", "Compare secured loans backed by assets against unsecured personal loans.", "Secured Loan", "Asset-backed loan comparison"],
  ["guarantor", "What is a Loan Guarantor?", "Understand the legal and credit responsibility of guaranteeing a loan.", "Loan Guarantor", "Third-party repayment liability"],
  ["co-applicant", "What is a Co-Applicant?", "Learn how adding a co-applicant affects loan eligibility and repayment.", "Co-Applicant", "Joint borrower eligibility"],
  ["foir", "What is FOIR (Fixed Obligation to Income Ratio)?", "See how lenders use FOIR to measure how much repayment your salary can support.", "FOIR Ratio", "Fixed obligation to income"],
  ["net-monthly-income", "What is Net Monthly Income?", "Understand take-home salary vs gross salary in personal loan eligibility.", "Net Monthly Income", "Take-home salary assessment"],
  ["salary-slip", "Why Do Lenders Ask for Salary Slips?", "Learn how recent salary slips verify income stability and deductions.", "Salary Slip Proof", "Income verification document"],
  ["bank-statement", "Why is a Bank Statement Required?", "Understand how 3–6 months of bank statements verify cash flow and salary credits.", "Bank Statement Proof", "Cash-flow & salary verification"],
  ["pan-card", "Why is PAN Card Mandatory for Loans?", "Learn how PAN links your loan application to your credit bureau profile.", "PAN Card Requirement", "Credit bureau identity link"],
  ["aadhaar-ekyc", "What is Aadhaar e-KYC?", "Understand paperless OTP-based identity verification for instant loans.", "Aadhaar e-KYC", "Paperless OTP verification"],
  ["ckyc", "What is CKYC (Central KYC)?", "Learn how your centralized KYC record speeds up regulated lender onboarding.", "CKYC (Central KYC)", "Centralized KYC registry"],
  ["kfs", "What is Key Fact Statement (KFS)?", "Understand the RBI-mandated summary of APR, fees, and repayment terms.", "Key Fact Statement (KFS)", "RBI-mandated loan summary"],
  ["rbi-guidelines", "What are RBI Digital Lending Guidelines?", "Learn how RBI rules protect borrowers from hidden fees and unsafe apps.", "RBI Digital Lending Rules", "Borrower protection framework"],
  ["grievance-redressal", "What is Grievance Redressal?", "Know your rights and how to escalate unresolved lender complaints.", "Grievance Redressal", "Escalating lender issues"],
  ["ombudsman", "What is the RBI Integrated Ombudsman?", "Learn how to file a formal complaint if a regulated lender does not resolve an issue.", "RBI Integrated Ombudsman", "Regulatory complaint channel"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/glossary/${slug}`,
  title,
  description,
  hubPath: "/loan-glossary",
  hubTitle: "Financial Glossary Guides",
  shortLabel,
  shortSub,
}));

const COMPARE_PAGES: GuidePageEntry[] = [
  ["personal-loan-interest-rates", "Compare Personal Loan Interest Rates", "Understand how APR, credit profile, and tenure affect personal loan interest rates.", "Compare Personal Loan Interest Rates", "APR, tenure & credit profile"],
  ["bank-vs-nbfc-personal-loan", "Bank vs NBFC Personal Loan Comparison", "Compare bank and RBI-registered NBFC personal loans on speed, documentation, and pricing.", "Bank vs NBFC Personal Loan", "Speed, paperwork & pricing"],
  ["flat-vs-reducing-interest", "Flat vs Reducing Interest Rate Comparison", "See why reducing-balance rates and flat rates produce very different total interest costs.", "Flat vs Reducing Interest Rate", "True interest cost comparison"],
  ["short-vs-long-loan-tenure", "Short vs Long Loan Tenure Comparison", "Compare shorter vs extended loan tenures on repayment comfort and total cost.", "Short vs Long Loan Tenure", "Repayment comfort vs total cost"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/compare/${slug}`,
  title,
  description,
  hubPath: "/lender-comparisons",
  hubTitle: "Lender & Rate Comparisons",
  shortLabel,
  shortSub,
}));

const SAFETY_PAGES: GuidePageEntry[] = [
  ["how-to-check-rbi-registration", "How to Check RBI Registration of a Loan App", "Verify whether a digital lender or NBFC partner is genuinely registered with the RBI before sharing documents.", "Check RBI Registration", "Verify regulated NBFC status"],
  ["fake-loan-app-warning-signs", "Fake Loan App Warning Signs", "Spot predatory permissions, guaranteed-approval claims, and unverified APK download links early.", "Fake Loan App Warning Signs", "Spot unsafe apps early"],
  ["advance-fee-scam", "Advance-Fee Loan Scam Warning", "Why legitimate RBI-regulated lenders never ask for upfront security deposits or cash transfers before disbursal.", "Advance-Fee Scam Warning", "Never pay upfront cash deposits"],
  ["data-privacy-checklist", "Loan App Data Privacy Checklist", "Review contact, gallery, and SMS permission rules under RBI Digital Lending Guidelines.", "Data Privacy Checklist", "RBI digital lending permissions"],
  ["report-a-loan-app", "How to Report an Unsafe Loan App", "Step-by-step channels to file complaints via RBI Sachet, Cyber Crime portal, and lender grievance officers.", "Report an Unsafe Loan App", "RBI Sachet & grievance steps"],
].map(([slug, title, description, shortLabel, shortSub]) => ({
  path: `/loan-app-safety/${slug}`,
  title,
  description,
  hubPath: "/loan-app-safety",
  hubTitle: "Loan-App Safety Reviews",
  shortLabel,
  shortSub,
}));

export const CORE_GUIDE_SUBPAGES: GuidePageEntry[] = [
  ...AMOUNT_PAGES,
  ...PURPOSE_PAGES,
  ...CIBIL_PAGES,
  ...CALCULATOR_PAGES,
  ...BORROWER_PAGES,
  ...GLOSSARY_PAGES,
  ...COMPARE_PAGES,
  ...SAFETY_PAGES,
  ...SALARIED_GUIDE_PAGES,
];

function flattenedSlug(path: string): string {
  return path.replace(/^\//, "").replaceAll("/", "-");
}

/** Exactly 100 contextual pages per core guide: 20 cities × 5 borrower audiences. */
export const PSEO_GUIDE_PAGES: GuidePageEntry[] = CORE_GUIDE_SUBPAGES.flatMap((base) =>
  PSEO_CITIES.flatMap(([citySlug, city]) =>
    PSEO_AUDIENCES.map(([audienceSlug, audience]) => {
      const slug = `${flattenedSlug(base.path)}-for-${audienceSlug}-in-${citySlug}`;
      return {
        ...base,
        path: `/${slug}`,
        title: `${base.title} for ${audience} in ${city}`,
        description: `${base.description} This local guide is tailored for ${audience.toLowerCase()} in ${city}, with contextual eligibility, documentation, safety, and repayment guidance.`,
        shortLabel: `${base.shortLabel} — ${city}`,
        shortSub: `${audience} local guide`,
        city,
        citySlug,
        audience,
        isPseo: true,
        basePath: base.path,
        image: `/images/core-ai/${flattenedSlug(base.path)}.png`,
      };
    })
  )
);

/** Granular CIBIL score (550–900) + low-CIBIL city, salary, purpose, and salaried pSEO pages. */
const EXISTING_CIBIL_SCORES = new Set([550, 600, 650, 700, 750]);
const ALL_CIBIL_SCORES = Array.from({ length: 36 }, (_, i) => 550 + i * 10);
const EXTRA_CIBIL_SCORES = ALL_CIBIL_SCORES.filter((s) => !EXISTING_CIBIL_SCORES.has(s));
const LOW_CIBIL_SALARIES = [30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000, 100000, 150000] as const;
const LOW_CIBIL_PURPOSES = [
  ["medical-emergency", "Medical Emergency"],
  ["wedding", "Wedding"],
  ["education", "Education"],
  ["home-renovation", "Home Renovation"],
  ["travel", "Travel"],
  ["debt-consolidation", "Debt Consolidation"],
  ["rent-deposit", "Rent Deposit"],
  ["family-emergency", "Family Emergency"],
] as const;
const LOW_CIBIL_INTENTS = [
  ["instant-loan", "Instant Loan"],
  ["instant-personal-loan", "Instant Personal Loan"],
  ["urgent-loan", "Urgent Loan"],
  ["emergency-loan", "Emergency Loan"],
  ["salary-loan", "Salary Loan"],
] as const;

function cibilBaseImage(_score?: number): string {
  return "/assets/guides/loan-amount.jpg";
}

export const EXTRA_CIBIL_PSEO_PAGES: GuidePageEntry[] = [
  ...EXTRA_CIBIL_SCORES.map((score) => ({
    path: `/personal-loan-with-${score}-cibil-score`,
    title: `Personal Loan with ${score} CIBIL Score`,
    description: `Eligibility checks, documents, affordability, and safer borrowing steps up to ₹60,000 for salaried applicants with a ${score} CIBIL score.`,
    hubPath: "/cibil-guides",
    hubTitle: "CIBIL Score Guides",
    shortLabel: `${score} CIBIL Score Guide`,
    shortSub: `Salaried eligibility for ${score} score`,
    score,
    image: cibilBaseImage(score),
  })),
  {
    path: "/personal-loan-for-salaried-with-low-cibil-score",
    title: "Personal Loan for Salaried Persons with Low CIBIL Score",
    description: "Practical eligibility, salary-slip verification, and RBI-safe borrowing steps up to ₹60,000 for salaried applicants with a low CIBIL score.",
    hubPath: "/cibil-guides",
    hubTitle: "CIBIL Score Guides",
    shortLabel: "Salaried Low CIBIL Guide",
    shortSub: "Salaried low-score checklist",
    image: cibilBaseImage(),
  },
  ...PSEO_CITIES.flatMap(([citySlug, city]) => [
    {
      path: `/personal-loan-in-${citySlug}-for-low-cibil-score`,
      title: `Personal Loan in ${city} for Low CIBIL Score`,
      description: `Explore low-CIBIL personal loan options up to ₹60,000 for salaried residents in ${city}, with KYC and lender safety checks.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `Low CIBIL Loan in ${city}`,
      shortSub: `Salaried low-score guide in ${city}`,
      city,
      citySlug,
      isPseo: true,
      audience: "Salaried Employees",
      image: cibilBaseImage(),
    },
    {
      path: `/personal-loan-for-salaried-with-low-cibil-score-in-${citySlug}`,
      title: `Personal Loan for Salaried with Low CIBIL Score in ${city}`,
      description: `Salaried personal loan guide up to ₹60,000 in ${city} for applicants with a low CIBIL score, covering salary credits and KFS checks.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `Salaried Low CIBIL — ${city}`,
      shortSub: `Salaried local guide in ${city}`,
      city,
      citySlug,
      isPseo: true,
      audience: "Salaried Employees",
      image: cibilBaseImage(),
    },
    {
      path: `/personal-loan-for-women-with-low-cibil-score-in-${citySlug}`,
      title: `Personal Loan for Women with Low CIBIL Score in ${city}`,
      description: `Salaried women personal loan guide up to ₹60,000 in ${city} for applicants with a low CIBIL score.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `Women Low CIBIL — ${city}`,
      shortSub: `Working women guide in ${city}`,
      city,
      citySlug,
      isPseo: true,
      audience: "Working Women",
      image: cibilBaseImage(),
    },
    ...ALL_CIBIL_SCORES.flatMap((score) => [
      {
        path: `/personal-loan-with-${score}-cibil-score-in-${citySlug}`,
        title: `Personal Loan with ${score} CIBIL Score in ${city}`,
        description: `Review eligibility, documents, and repayment planning up to ₹60,000 for a ${score} CIBIL score in ${city}.`,
        hubPath: "/cibil-guides",
        hubTitle: "CIBIL Score Guides",
        shortLabel: `${score} CIBIL in ${city}`,
        shortSub: `${city} CIBIL ${score} guide`,
        score,
        city,
        citySlug,
        isPseo: true,
        audience: "Salaried Employees",
        image: cibilBaseImage(score),
      },
      {
        path: `/personal-loan-for-salaried-with-${score}-cibil-score-in-${citySlug}`,
        title: `Personal Loan for Salaried with ${score} CIBIL Score in ${city}`,
        description: `Salaried personal loan guide up to ₹60,000 in ${city} for applicants with a ${score} CIBIL score.`,
        hubPath: "/cibil-guides",
        hubTitle: "CIBIL Score Guides",
        shortLabel: `Salaried ${score} CIBIL — ${city}`,
        shortSub: `Salaried ${score} score in ${city}`,
        score,
        city,
        citySlug,
        isPseo: true,
        audience: "Salaried Employees",
        image: cibilBaseImage(score),
      },
    ]),
    ...LOW_CIBIL_SALARIES.map((salary) => ({
      path: `/personal-loan-in-${citySlug}-on-${salary}-salary-for-low-cibil-score`,
      title: `Personal Loan in ${city} on ₹${salary.toLocaleString("en-IN")} Salary for Low CIBIL Score`,
      description: `Explore personal loan options up to ₹60,000 in ${city} on a ₹${salary.toLocaleString("en-IN")} monthly salary with a low CIBIL score.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `₹${salary.toLocaleString("en-IN")} Low CIBIL — ${city}`,
      shortSub: `Salaried ${city} low-CIBIL guide`,
      city,
      citySlug,
      isPseo: true,
      audience: "Salaried Employees",
      image: cibilBaseImage(),
    })),
    ...LOW_CIBIL_PURPOSES.map(([purposeSlug, purposeLabel]) => ({
      path: `/personal-loan-for-${purposeSlug}-with-low-cibil-score-in-${citySlug}`,
      title: `${purposeLabel} Loan with Low CIBIL Score in ${city}`,
      description: `Plan a ${purposeLabel.toLowerCase()} personal loan up to ₹60,000 in ${city} with a low CIBIL score.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `${purposeLabel} Low CIBIL — ${city}`,
      shortSub: `${purposeLabel} guide in ${city}`,
      city,
      citySlug,
      isPseo: true,
      audience: "Salaried Employees",
      image: cibilBaseImage(),
    })),
    ...LOW_CIBIL_INTENTS.map(([intentSlug, intentLabel]) => ({
      path: `/${intentSlug}-in-${citySlug}-with-low-cibil-score`,
      title: `${intentLabel} in ${city} with Low CIBIL Score`,
      description: `Check eligibility and RBI-safe steps for an ${intentLabel.toLowerCase()} up to ₹60,000 in ${city} with a low CIBIL score.`,
      hubPath: "/cibil-guides",
      hubTitle: "CIBIL Score Guides",
      shortLabel: `${intentLabel} Low CIBIL — ${city}`,
      shortSub: `${city} low-CIBIL guide`,
      city,
      citySlug,
      isPseo: true,
      audience: "Salaried Employees",
      image: cibilBaseImage(),
    })),
  ]),
];

const TRUST_IMAGE = "/images/core-ai/loan-app-safety-how-to-check-rbi-registration.png";

export const TRUST_PSEO_PAGES: GuidePageEntry[] = [
  ["/is-loancentral-genuine", "Is LoanCentral Genuine? RBI NBFC Verification & Review", "Check whether LoanCentral (loancentral.in) is a genuine digital Lending Service Provider (LSP) partnering with RBI-registered NBFCs and zero advance fees.", "Is LoanCentral Genuine?", "RBI NBFC partner & safety check"],
  ["/is-loancentral-real", "Is LoanCentral Real or Fake? Official Legitimacy Check", "Verify if LoanCentral is real, how consent-first OTP checks work, and how RBI-regulated NBFC disbursal protects salaried borrowers.", "Is LoanCentral Real?", "Official platform verification"],
  ["/is-loancentral-real-or-fake", "Is LoanCentral Real or Fake? Facts, NBFC Partner & Safety", "Compare official RBI Digital Lending rules, Key Fact Statement (KFS) disclosures, and fake-app red flags before applying via LoanCentral.", "LoanCentral Real or Fake?", "Facts, NBFC & KFS checklist"],
  ["/is-loancentral-legit", "Is LoanCentral Legit? Digital Lending LSP & KFS Guide", "Learn why LoanCentral is a compliant digital Lending Service Provider connecting salaried applicants to regulated NBFC lenders.", "Is LoanCentral Legit?", "Compliant LSP & KFS guide"],
  ["/is-loancentral-safe", "Is LoanCentral Safe? Privacy, KYC & Zero Advance Fee Policy", "Review LoanCentral data privacy rules, zero contact/gallery harvesting policy, KFS transparency, and direct bank disbursal.", "Is LoanCentral Safe?", "Privacy, KYC & zero advance fee"],
  ["/is-loancentral-rbi-approved", "Is LoanCentral RBI Approved? How Regulated NBFC Lending Works", "Understand how RBI registers NBFC lending partners under LoanCentral's LSP architecture and how to verify the lender in your KFS.", "Is LoanCentral RBI Approved?", "How RBI NBFC lending works"],
  ["/is-loancentral-rbi-registered", "Is LoanCentral Registered with RBI? Official LSP Role", "Understand the regulatory difference between RBI-registered NBFCs and digital Lending Service Providers like LoanCentral.", "LoanCentral RBI Status", "NBFC vs LSP architecture"],
  ["/is-loancentral-trustworthy", "Is LoanCentral Trustworthy for Salaried Personal Loans?", "Evaluate LoanCentral transparency: OTP-based soft eligibility checks, full APR disclosure, and grievance redressal.", "Is LoanCentral Trustworthy?", "Transparency & borrower rights"],
  ["/loancentral-nbfc-partner", "LoanCentral NBFC Partner Details & RBI Directory Check", "Learn how to confirm the exact RBI-registered NBFC name on your sanction letter and Key Fact Statement before accepting.", "LoanCentral NBFC Partner", "Verify regulated lender details"],
  ["/loancentral-reviews-and-safety", "LoanCentral Reviews, Safety Checklist & Borrower Rights", "Practical borrower review checklist covering LoanCentral KYC, repayment schedules, and advance-fee scam prevention.", "LoanCentral Reviews & Safety", "Borrower verification checklist"],
  ["/loancentral-customer-care-and-grievance", "LoanCentral Grievance Redressal, Support & RBI Ombudsman", "How to contact support, locate your regulated lender's nodal officer, and escalate unresolved complaints to RBI CMS.", "LoanCentral Grievance Support", "Support & RBI CMS escalation"],
  ["/does-loancentral-charge-upfront-fee", "Does LoanCentral Charge Any Upfront Fee? Zero-Deposit Rule", "LoanCentral maintains a strict ₹0 upfront cash deposit policy. Never pay anyone promising pre-disbursal loan release.", "Does LoanCentral Charge Upfront?", "Zero advance deposit policy"],
  ["/is-credit91-genuine", "Is Credit91 Genuine? RBI NBFC Verification & Review", "Check whether Credit91 is genuine: operates with RBI-registered NBFC lending partners, paperless KYC, KFS disclosures, and zero advance fees.", "Is Credit91 Genuine?", "RBI NBFC partner & safety check"],
  ["/is-credit91-real", "Is Credit91 Real or Fake? Official Legitimacy Check", "Verify if Credit91 is real, how its regulated NBFC lending flow works, and what KFS details to review before accepting.", "Is Credit91 Real?", "Official platform verification"],
  ["/is-credit91-real-or-fake", "Is Credit91 Real or Fake? Facts, NBFC Partner & Safety", "Review Credit91 RBI Digital Lending compliance checks, transparent APR disclosures, and direct bank disbursal process.", "Credit91 Real or Fake?", "Facts, NBFC & KFS checklist"],
  ["/is-credit91-legit", "Is Credit91 Legit? Digital Lending LSP & KFS Guide", "Learn how Credit91 connects salaried borrowers to RBI-registered NBFC partners with zero hidden charges or advance deposits.", "Is Credit91 Legit?", "Compliant LSP & KFS guide"],
  ["/is-credit91-rbi-approved", "Is Credit91 RBI Approved? Regulated NBFC Partner Guide", "Understand how Credit91 loans are funded by RBI-registered NBFCs and verified through the official Key Fact Statement.", "Is Credit91 RBI Approved?", "How RBI NBFC lending works"],
].map(([path, title, description, shortLabel, shortSub]) => ({
  path,
  title,
  description,
  hubPath: "/loan-app-safety",
  hubTitle: "Loan-App Safety Reviews",
  shortLabel,
  shortSub,
  image: TRUST_IMAGE,
}));

export const TRUST_CITY_PSEO_PAGES: GuidePageEntry[] = PSEO_CITIES.flatMap(([citySlug, city]) => [
  {
    path: `/is-loancentral-genuine-in-${citySlug}`,
    title: `Is LoanCentral Genuine in ${city}? RBI Verification & Safety Guide`,
    description: `Check whether LoanCentral is genuine for salaried borrowers in ${city}, how RBI-registered NBFC disbursal works, and how to verify KFS terms.`,
    hubPath: "/loan-app-safety",
    hubTitle: "Loan-App Safety Reviews",
    shortLabel: `Is LoanCentral Genuine — ${city}`,
    shortSub: `${city} RBI safety check`,
    city,
    citySlug,
    isPseo: true,
    audience: "Salaried Employees",
    image: TRUST_IMAGE,
  },
  {
    path: `/is-loancentral-real-in-${citySlug}`,
    title: `Is LoanCentral Real or Fake in ${city}? Legitimacy & Lender Check`,
    description: `Verify LoanCentral legitimacy in ${city} before applying: paperless e-KYC, regulated NBFC partner disclosure, and ₹0 advance-fee rule.`,
    hubPath: "/loan-app-safety",
    hubTitle: "Loan-App Safety Reviews",
    shortLabel: `Is LoanCentral Real — ${city}`,
    shortSub: `${city} lender verification`,
    city,
    citySlug,
    isPseo: true,
    audience: "Salaried Employees",
    image: TRUST_IMAGE,
  },
  {
    path: `/is-loancentral-rbi-approved-in-${citySlug}`,
    title: `Is LoanCentral RBI Approved in ${city}? Regulated NBFC Guide`,
    description: `Learn how LoanCentral operates with RBI-registered NBFC lenders for salaried employees in ${city} with direct bank credit.`,
    hubPath: "/loan-app-safety",
    hubTitle: "Loan-App Safety Reviews",
    shortLabel: `LoanCentral RBI Status — ${city}`,
    shortSub: `${city} regulated NBFC guide`,
    city,
    citySlug,
    isPseo: true,
    audience: "Salaried Employees",
    image: TRUST_IMAGE,
  },
]);

const TRENDING_GUIDE_IMAGE = "/images/core-ai/personal-loan-for-private-employees.png";

export const TRENDING_FINTECH_PSEO_PAGES: GuidePageEntry[] = [
  ["/rbi-approved-loan-app", "RBI Approved Loan Apps in India: How to Verify Digital Lenders", "Compare how RBI-registered NBFC lending apps verify KYC digitally, share transparent KFS disclosures, and avoid advance-fee scams.", "RBI Approved Loan Apps", "Verify regulated NBFC apps", "/loan-app-safety", "Loan-App Safety Reviews", TRUST_IMAGE],
  ["/safe-personal-loan-apps-india", "Safe Personal Loan Apps in India: Privacy & Zero Advance Fee Check", "Checklist for choosing safe RBI-compliant personal loan apps in India without contact harvesting or upfront deposit traps.", "Safe Personal Loan Apps", "Privacy & zero upfront fee", "/loan-app-safety", "Loan-App Safety Reviews", TRUST_IMAGE],
  ["/key-fact-statement-kfs-loan-guide", "Key Fact Statement (KFS) in Loan Apps: Check APR & Fees Upfront", "Learn how to inspect RBI-mandated Key Fact Statements for exact APR, processing fee, tenure, and total repayment before e-signing.", "Key Fact Statement Guide", "Check APR & fees upfront", "/loan-app-safety", "Loan-App Safety Reviews", TRUST_IMAGE],
  ["/instant-loan-online", "Instant Loan Online in India: Fast Paperless Approval Guide", "Understand how instant digital personal loans up to ₹60,000 work for salaried individuals using Aadhaar e-KYC and PAN verification.", "Instant Loan Online", "Fast paperless salaried guide", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/small-ticket-personal-loan", "Small Ticket Personal Loan (Up to ₹60,000) for Salaried Employees", "Compare short-term small-ticket personal loans up to ₹60,000 designed for unexpected month-end expenses and medical needs.", "Small Ticket Loan", "Up to ₹60,000 salaried guide", "/loan-by-amount", "Personal Loans by Amount", TRENDING_GUIDE_IMAGE],
  ["/emergency-cash-loan-india", "Emergency Cash Loan in India: Safe Same-Day Disbursal Checklist", "Steps to get an emergency personal loan quickly with direct bank disbursal while avoiding predatory instant-cash apps.", "Emergency Cash Loan", "Safe urgent funding checklist", "/loan-purpose", "Loan Purpose Guides", TRENDING_GUIDE_IMAGE],
  ["/quick-disbursal-personal-loan", "Quick Disbursal Personal Loan via Direct Bank Transfer", "See what speeds up digital loan verification—clean salary-credit bank statements, verified PAN-Aadhaar, and clear e-NACH setup.", "Quick Disbursal Loan", "Direct bank transfer checklist", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/aadhaar-pan-personal-loan", "Personal Loan Using PAN & Aadhaar e-KYC: Process & Rules", "Learn how paperless Aadhaar OTP e-KYC and PAN verification streamline salaried loan applications without physical visits.", "Aadhaar & PAN Loan Guide", "Paperless e-KYC process", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/account-aggregator-instant-loan", "Paperless Personal Loan via Account Aggregator & Bank Statement", "How RBI-licensed Account Aggregator consent lets salaried applicants share encrypted bank statements securely in seconds.", "Account Aggregator Loan", "Consent-based bank verification", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/salary-advance-loan-india", "Salary Advance Personal Loan for Corporate & Salaried Staff", "Bridge month-end cash flow gaps safely with regulated short-term salary advance personal loans up to ₹60,000.", "Salary Advance Loan", "Month-end cash gap planning", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/pre-approved-personal-loan-check", "Pre-Approved Personal Loan Offers: Soft Enquiry vs Hard CIBIL Check", "Understand how indicative soft checks differ from formal hard credit bureau enquiries before accepting any pre-approved offer.", "Pre-Approved Loan Guide", "Soft vs hard bureau checks", "/cibil-guides", "CIBIL Score Guides", TRENDING_GUIDE_IMAGE],
  ["/personal-loan-without-physical-paperwork", "100% Paperless Digital Personal Loan Without Physical Documents", "How digital KYC, CKYC, and net-banking salary verification eliminate physical branch visits for salaried borrowers.", "100% Paperless Loan", "Zero physical branch paperwork", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/personal-loan-apply-online-india", "Personal Loan Apply Online in India: Step-by-Step Digital Guide", "Complete application walkthrough covering eligibility checks, KFS review, e-NACH mandate setup, and bank disbursal.", "Apply Personal Loan Online", "Step-by-step digital flow", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/short-term-salaried-loan-india", "Short-Term Personal Loan for Salaried Professionals in India", "Evaluate short-tenure salaried loans responsibly—balancing EMI affordability, APR transparency, and timely repayment.", "Short-Term Salaried Loan", "Transparent tenure & APR", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["/instant-loan-for-salaried-employees", "Instant Loan for Salaried Employees: Eligibility & Bank Credit Rules", "Check income stability, salary-account verification, and digital KYC requirements for salaried personal credit.", "Loan for Salaried Staff", "Income & digital KYC guide", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
].map(([path, title, description, shortLabel, shortSub, hubPath, hubTitle, image]) => ({
  path,
  title,
  description,
  hubPath,
  hubTitle,
  shortLabel,
  shortSub,
  image,
}));

const TRENDING_CITY_INTENTS = [
  ["instant-loan-online", "Instant Loan Online", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["rbi-approved-loan-app", "RBI Approved Loan App", "/loan-app-safety", "Loan-App Safety Reviews", TRUST_IMAGE],
  ["small-ticket-personal-loan", "Small Ticket Personal Loan", "/loan-by-amount", "Personal Loans by Amount", TRENDING_GUIDE_IMAGE],
  ["emergency-cash-loan", "Emergency Cash Loan", "/loan-purpose", "Loan Purpose Guides", TRENDING_GUIDE_IMAGE],
  ["salary-advance-loan", "Salary Advance Loan", "/borrower-guides", "Borrower Guides", TRENDING_GUIDE_IMAGE],
  ["minimum-credit-score-required-for-personal-loan", "Minimum Credit Score Required for a Personal Loan", "/credit-score-guides", "Credit Score Guides", "/assets/guides/loan-amount.jpg"],
] as const;

export const TRENDING_CITY_PSEO_PAGES: GuidePageEntry[] = PSEO_CITIES.flatMap(([citySlug, city]) =>
  TRENDING_CITY_INTENTS.map(([slug, label, hubPath, hubTitle, image]) => ({
    path: `/${slug}-in-${citySlug}`,
    title: `${label} in ${city} — Digital KYC & KFS Guide`,
    description: `Check eligibility, digital e-KYC, KFS transparency, and regulated NBFC safety checks for ${label.toLowerCase()} in ${city}.`,
    hubPath,
    hubTitle,
    shortLabel: `${label} — ${city}`,
    shortSub: `${city} digital guide`,
    city,
    citySlug,
    isPseo: true,
    audience: "Salaried Employees",
    image,
  }))
);

const CREDIT_SCORE_HUB: GuidePageEntry = {
  path: "/credit-score-guides",
  title: "Credit Score Guides",
  description: "Understand credit scores, personal loan eligibility, soft vs hard credit checks, and ways to build a stronger credit profile.",
  hubPath: "/credit-score-guides",
  hubTitle: "Credit Score Guides",
  shortLabel: "Credit Score Guides",
  shortSub: "Credit score & eligibility insights",
  image: "/images/core-ai/cibil-guides.png",
};

function toCreditScoreVariant(page: GuidePageEntry): GuidePageEntry | null {
  const newPath = page.path.replace(/cibil(?:-score)?/gi, "credit-score");
  if (newPath === page.path) return null;
  const swapText = (s: string) => s.replace(/CIBIL\s*Score|CIBIL/g, "Credit Score");
  const baseSlug = flattenedSlug(page.basePath ?? page.path);
  return {
    ...page,
    path: newPath,
    title: swapText(page.title),
    description: swapText(page.description),
    shortLabel: swapText(page.shortLabel),
    shortSub: swapText(page.shortSub),
    hubPath: page.hubPath === "/cibil-guides" ? "/credit-score-guides" : page.hubPath,
    hubTitle: page.hubTitle === "CIBIL Score Guides" ? "Credit Score Guides" : page.hubTitle,
    image: page.image ?? `/images/core-ai/${baseSlug}.png`,
  };
}

const NEW_BLOG_PSEO_TOPICS = [
  ["minimum-credit-score-required-for-personal-loan", "Minimum Credit Score Required for a Personal Loan", "/credit-score-guides", "Credit Score Guides"],
  ["how-to-check-if-loan-app-is-rbi-approved", "How to Check If a Loan App Is RBI Approved", "/loan-app-safety", "Loan-App Safety Reviews"],
  ["what-is-key-fact-statement-kfs-in-personal-loans", "What Is Key Fact Statement (KFS) in Personal Loans", "/loan-app-safety", "Loan-App Safety Reviews"],
  ["account-aggregator-for-instant-personal-loans", "Account Aggregator for Instant Personal Loans", "/borrower-guides", "Borrower Guides"],
  ["soft-enquiry-vs-hard-enquiry-credit-score", "Soft Enquiry vs Hard Enquiry on Credit Score", "/credit-score-guides", "Credit Score Guides"],
  ["how-to-avoid-fake-instant-loan-app-scams", "How to Avoid Fake Instant Loan App Scams", "/loan-app-safety", "Loan-App Safety Reviews"],
  ["personal-loan-with-low-credit-score-options", "Personal Loan with Low Credit Score Options", "/credit-score-guides", "Credit Score Guides"],
  ["pan-aadhaar-ekyc-for-personal-loans", "PAN & Aadhaar e-KYC for Personal Loans", "/borrower-guides", "Borrower Guides"],
  ["personal-loan-rejection-reasons-and-fixes", "Personal Loan Rejection Reasons & Fixes", "/borrower-guides", "Borrower Guides"],
  ["flat-vs-reducing-interest-rate-personal-loan", "Flat vs Reducing Balance Interest Rate", "/lender-comparisons", "Lender & Rate Comparisons"],
  ["what-is-foir-in-personal-loan-eligibility", "What Is FOIR in Personal Loan Eligibility", "/borrower-guides", "Borrower Guides"],
] as const;

export const BLOG_100_PSEO_PAGES: GuidePageEntry[] = NEW_BLOG_PSEO_TOPICS.flatMap(([slug, title, hubPath, hubTitle]) =>
  PSEO_CITIES.flatMap(([citySlug, city]) =>
    PSEO_AUDIENCES.map(([audienceSlug, audience]) => ({
      path: `/${slug}-for-${audienceSlug}-in-${citySlug}`,
      title: `${title} for ${audience} in ${city}`,
      description: `${title} tailored for ${audience.toLowerCase()} in ${city} with RBI-compliant digital KYC, KFS clarity, and zero upfront fees.`,
      hubPath,
      hubTitle,
      shortLabel: `${title} — ${city}`,
      shortSub: `${audience} local guide`,
      city,
      citySlug,
      audience,
      isPseo: true,
      image: `/images/${slug}.jpg`,
    }))
  )
);

const NON_CITY_PSEO_MODIFIERS = [
  ["for-it-employees", "IT & Tech Employees"],
  ["for-teachers", "Teachers & Educators"],
  ["for-doctors", "Doctors & Clinicians"],
  ["for-nurses", "Nurses & Healthcare Staff"],
  ["for-bank-employees", "Bank Employees"],
  ["for-corporate-staff", "Corporate Salaried Staff"],
  ["for-medical-emergency", "Medical Emergency"],
  ["for-wedding-expenses", "Wedding Expenses"],
  ["for-education-fees", "Education Fees"],
  ["for-debt-consolidation", "Debt Consolidation"],
  ["for-home-renovation", "Home Renovation"],
  ["for-600-credit-score", "600 Credit Score"],
  ["for-650-credit-score", "650 Credit Score"],
  ["for-700-credit-score", "700 Credit Score"],
  ["for-750-credit-score", "750 Credit Score"],
  ["for-first-time-applicants", "First-Time Applicants"],
] as const;

export const BLOG_NON_CITY_PSEO_PAGES: GuidePageEntry[] = NEW_BLOG_PSEO_TOPICS.flatMap(([slug, title, hubPath, hubTitle]) =>
  NON_CITY_PSEO_MODIFIERS.map(([modSlug, modLabel]) => ({
    path: `/${slug}-${modSlug}`,
    title: `${title} (${modLabel})`,
    description: `${title} tailored for ${modLabel.toLowerCase()} with RBI-compliant digital KYC, KFS clarity, and zero upfront fees.`,
    hubPath,
    hubTitle,
    shortLabel: `${title} — ${modLabel}`,
    shortSub: `${modLabel} guide`,
    isPseo: true,
    audience: modLabel,
    image: `/images/${slug}.jpg`,
  }))
);

const BASE_SUBPAGES_FOR_CREDIT_VARIANTS: GuidePageEntry[] = [
  ...CORE_GUIDE_SUBPAGES,
  ...PSEO_GUIDE_PAGES,
  ...EXTRA_CIBIL_PSEO_PAGES,
  ...TRUST_PSEO_PAGES,
  ...TRUST_CITY_PSEO_PAGES,
  ...TRENDING_FINTECH_PSEO_PAGES,
  ...TRENDING_CITY_PSEO_PAGES,
  ...BLOG_100_PSEO_PAGES,
  ...BLOG_NON_CITY_PSEO_PAGES,
];
const BASE_PATH_SET = new Set(BASE_SUBPAGES_FOR_CREDIT_VARIANTS.map((p) => p.path));

export const CREDIT_SCORE_CORE_PAGES: GuidePageEntry[] = CIBIL_PAGES.map(toCreditScoreVariant).filter((p): p is GuidePageEntry => p !== null);

export const CREDIT_SCORE_PSEO_PAGES: GuidePageEntry[] = BASE_SUBPAGES_FOR_CREDIT_VARIANTS
  .map(toCreditScoreVariant)
  .filter((p): p is GuidePageEntry => {
    if (!p || BASE_PATH_SET.has(p.path)) return false;
    BASE_PATH_SET.add(p.path);
    return true;
  });

export const GUIDE_SUBPAGES: GuidePageEntry[] = [...BASE_SUBPAGES_FOR_CREDIT_VARIANTS, ...CREDIT_SCORE_PSEO_PAGES];

export const ALL_GUIDE_PAGES: GuidePageEntry[] = [...GUIDE_HUBS, CREDIT_SCORE_HUB, ...GUIDE_SUBPAGES];
const GUIDE_PAGE_MAP = new Map(ALL_GUIDE_PAGES.map((page) => [page.path, page]));

export const TOP_LEVEL_GUIDE_SLUGS = [
  ...GUIDE_HUBS.map((p) => p.path.slice(1)),
  CREDIT_SCORE_HUB.path.slice(1),
  ...CIBIL_PAGES.map((p) => p.path.slice(1)),
  ...CALCULATOR_PAGES.map((p) => p.path.slice(1)),
  ...BORROWER_PAGES.map((p) => p.path.slice(1)),
  ...SALARIED_GUIDE_PAGES.map((p) => p.path.slice(1)),
  ...PSEO_GUIDE_PAGES.map((p) => p.path.slice(1)),
  ...EXTRA_CIBIL_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...TRUST_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...TRUST_CITY_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...TRENDING_FINTECH_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...TRENDING_CITY_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...BLOG_100_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...BLOG_NON_CITY_PSEO_PAGES.map((p) => p.path.slice(1)),
  ...CREDIT_SCORE_PSEO_PAGES.map((p) => p.path.slice(1)),
];

export function getGuidePage(pagePath: string): GuidePageEntry | undefined {
  const norm = pagePath.endsWith("/") && pagePath.length > 1 ? pagePath.slice(0, -1) : pagePath;
  return GUIDE_PAGE_MAP.get(norm);
}

export function getRelatedGuides(hubPath: string, currentPath: string): GuidePageEntry[] {
  if (hubPath === "/credit-score-guides") {
    return CREDIT_SCORE_CORE_PAGES.filter((p) => p.path !== currentPath);
  }
  return CORE_GUIDE_SUBPAGES.filter((p) => p.hubPath === hubPath && p.path !== currentPath);
}

/** Build shared SEO, Open Graph, and Twitter metadata for LoanCentral guide pages. */
export function buildGuideMetadata(page: GuidePageEntry): Metadata {
  const fullTitle = `${page.title} | LoanCentral`;
  const url = `https://loancentral.in${page.path}/`;
  const imageUrl = `https://loancentral.in${guideImageForPath(page.path)}`;
  return {
    title: fullTitle,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: page.description,
      url,
      siteName: "LoanCentral",
      locale: "en_IN",
      type: "article",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: page.description,
      images: [imageUrl],
    },
  };
}

export { AMOUNT_PAGES, PURPOSE_PAGES, CIBIL_PAGES, CALCULATOR_PAGES, BORROWER_PAGES, GLOSSARY_PAGES, COMPARE_PAGES, SAFETY_PAGES, SALARIED_GUIDE_PAGES };
