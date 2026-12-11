// Location and borrower-intent landing pages for the personal-loan comparison guide.
// These pages explain how to compare offers; they do not claim local availability or a particular tenure.
const regions = [
  "India", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh",
  "Lakshadweep", "Puducherry",
];

const cities = [
  "Mumbai", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad", "Jaipur",
  "Lucknow", "Surat", "Patna", "Indore", "Bhopal",
];

export const loanSiteLocations = [...regions, ...cities];

export const loanSiteIntents = [
  { id: "general", label: "Personal Loan", guidance: "Start with the lender identity, total borrowing cost and repayment fit." },
  { id: "salaried", label: "Personal Loan for Salaried People", guidance: "Compare a proposed monthly payment with take-home pay and existing obligations." },
  { id: "women", label: "Personal Loan for Women", guidance: "Check the actual offer terms rather than assuming a special rate or automatic eligibility." },
  { id: "short-term", label: "Short-Term Personal Loan", guidance: "Shorter repayment periods can raise each payment; compare the full repayment schedule." },
  { id: "one-month", label: "One-Month Personal Loan", guidance: "A one-month term may not be offered; verify the lender's actual available tenure before applying." },
  { id: "seven-days", label: "7-Day Personal Loan", guidance: "A seven-day term may not be available and can make repayment difficult; check the KFS and alternatives." },
  { id: "forty-days", label: "40-Day Personal Loan", guidance: "A 40-day term is not a standard promise; only the lender's written offer can confirm it." },
  { id: "fifty-days", label: "50-Day Personal Loan", guidance: "A 50-day term is not a standard promise; compare the actual due date and total amount payable." },
  { id: "first-time", label: "Personal Loan for First-Time Borrowers", guidance: "A limited credit history is only one factor; the lender will assess income and repayment capacity." },
  { id: "low-credit", label: "Personal Loan with a Low Credit Score", guidance: "Avoid guaranteed-approval claims and compare only written terms from an identifiable lender." },
] as const;

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const bestLoanSitePages = loanSiteLocations.flatMap((location) =>
  loanSiteIntents.map((intent) => ({
    slug: `${intent.id === "general" ? "best-site-for-personal-loan" : `best-site-for-${intent.id}-personal-loan`}-in-${slugify(location)}`,
    title: `Best Site for ${intent.label} in ${location}?`,
    location,
    intent,
    isCity: cities.includes(location),
  }))
);

export type BestLoanSitePage = (typeof bestLoanSitePages)[number];
