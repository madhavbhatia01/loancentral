import { CITIES } from "./cities";

export const SALARY_75000_BANDS = [30000, 40000, 50000, 60000, 75000] as const;
export const SALARY_75000_GUIDES = CITIES.slice(0, 20).flatMap((city) => SALARY_75000_BANDS.map((salary) => ({
  slug: `personal-loan-up-to-75000-for-salaried-professionals-in-${city.slug}-on-${salary}-salary`,
  city,
  salary,
  title: `Personal Loan up to ₹75,000 for Salaried Professionals in ${city.name}`,
  description: `Compare a personal loan up to ₹75,000 on a ₹${salary.toLocaleString("en-IN")} monthly salary in ${city.name}. Review lender criteria, repayment comfort and documents; approval is never guaranteed.`,
})));

export function getSalary75000Guide(slug: string) {
  return SALARY_75000_GUIDES.find((guide) => guide.slug === slug);
}
