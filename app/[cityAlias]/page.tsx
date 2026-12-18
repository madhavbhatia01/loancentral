import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES, getCityBySlug } from "@/src/data/cities";
import { buildCityMetadata, CityGuidePage, type CityPageVariant } from "@/src/lib/city-guide-page";
import { TOP_LEVEL_GUIDE_SLUGS, buildGuideMetadata, getGuidePage } from "@/src/data/guide-pages";
import GuideTemplatePage from "@/components/GuideTemplatePage";
import { CITY_SALARY_INTENTS, CITY_SALARY_SLUGS, CITY_SALARY_TIERS } from "@/src/data/city-salary-routes";
import { SALARY_75000_GUIDES, getSalary75000Guide } from "@/src/data/salary-75000-guides";
import Salary75000GuidePage, { salary75000GuideMetadata } from "@/components/Salary75000GuidePage";

export function generateStaticParams() {
  const cityParams = [
    ...CITIES.flatMap((city) => [
      { cityAlias: `instant-personal-loan-in-${city.slug}` },
      { cityAlias: `instant-loan-in-${city.slug}` },
    ]),
    ...CITY_SALARY_SLUGS.map((cityAlias) => ({ cityAlias })),
  ];
  const guideParams = [...new Set(TOP_LEVEL_GUIDE_SLUGS)].filter((slug) => !slug.includes("/")).map((slug) => ({ cityAlias: slug }));
  const salary75000Params = SALARY_75000_GUIDES.map(({ slug }) => ({ cityAlias: slug }));
  return [...cityParams, ...guideParams, ...salary75000Params];
}

function parseAlias(cityAlias: string): { slug: string; variant: CityPageVariant; salary?: number } | null {
  for (const { prefix, variant } of CITY_SALARY_INTENTS) {
    const salaryPage = cityAlias.match(new RegExp(`^${prefix}-in-(.+)-for-(${CITY_SALARY_TIERS.join("|")})-salary$`));
    if (salaryPage) return { slug: salaryPage[1], variant, salary: Number(salaryPage[2]) };
  }
  const instantPersonal = cityAlias.match(/^instant-personal-loan-in-(.+)$/);
  if (instantPersonal) return { slug: instantPersonal[1], variant: "instant-personal" };
  const instant = cityAlias.match(/^instant-loan-in-(.+)$/);
  if (instant) return { slug: instant[1], variant: "instant" };
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ cityAlias: string }> }): Promise<Metadata> {
  const { cityAlias } = await params;
  const salaryGuide = getSalary75000Guide(cityAlias);
  if (salaryGuide) return salary75000GuideMetadata(salaryGuide);
  const guide = getGuidePage(`/${cityAlias}`);
  if (guide) return buildGuideMetadata(guide);
  const parsed = parseAlias(cityAlias);
  if (!parsed || !getCityBySlug(parsed.slug)) return { title: "Page Not Found" };
  return buildCityMetadata(parsed.slug, parsed.variant, parsed.salary);
}

export default async function CitySearchAlias({
  params,
}: {
  params: Promise<{ cityAlias: string }>;
}) {
  const { cityAlias } = await params;
  const salaryGuide = getSalary75000Guide(cityAlias);
  if (salaryGuide) return <Salary75000GuidePage guide={salaryGuide} />;
  const guide = getGuidePage(`/${cityAlias}`);
  if (guide) return <GuideTemplatePage page={guide} />;
  const parsed = parseAlias(cityAlias);
  if (!parsed || !getCityBySlug(parsed.slug)) notFound();
  return <CityGuidePage slug={parsed.slug} variant={parsed.variant} salary={parsed.salary} />;
}
