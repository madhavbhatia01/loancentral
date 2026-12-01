import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideTemplatePage from "@/components/GuideTemplatePage";
import { AMOUNT_PAGES, buildGuideMetadata, getGuidePage } from "@/src/data/guide-pages";

export function generateStaticParams() {
  return AMOUNT_PAGES.map((p) => ({ slug: p.path.replace("/personal-loan/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuidePage(`/personal-loan/${slug}`);
  if (!page) return { title: "Not Found" };
  return buildGuideMetadata(page);
}

export default async function AmountGuideRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGuidePage(`/personal-loan/${slug}`);
  if (!page) notFound();
  return <GuideTemplatePage page={page} />;
}
