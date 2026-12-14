import { CITIES } from "@/src/data/cities";
import type { CityPageVariant } from "@/src/lib/city-guide-page";

export const CITY_SALARY_TIERS = [30000, 40000, 45000, 50000, 60000, 70000, 90000, 100000];
export const CITY_SALARY_INTENTS: Array<{ prefix: string; variant: CityPageVariant }> = [
  { prefix: "personal-loan", variant: "personal" },
  { prefix: "instant-personal-loan", variant: "instant-personal" },
  { prefix: "instant-loan", variant: "instant" },
  { prefix: "salary-loan", variant: "salary" },
  { prefix: "emergency-loan", variant: "emergency" },
  { prefix: "digital-personal-loan", variant: "digital-personal" },
];

export const CITY_SALARY_SLUGS = CITIES.flatMap((city) =>
  CITY_SALARY_INTENTS.flatMap(({ prefix }) =>
    CITY_SALARY_TIERS.map((salary) => `${prefix}-in-${city.slug}-for-${salary}-salary`)
  )
);
