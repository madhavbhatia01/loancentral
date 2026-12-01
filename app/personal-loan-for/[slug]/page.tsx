import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideTemplatePage from "@/components/GuideTemplatePage";
import { PURPOSE_PAGES, buildGuideMetadata, getGuidePage } from "@/src/data/guide-pages";

export function generateStaticParams() {
  return PURPOSE_PAGES.map((p) => ({ slug: p.path.replace("/personal-loan-for/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuidePage(`/personal-loan-for/${slug}`);
  if (!page) return { title: "Not Found" };
  return buildGuideMetadata(page);
}

export default async function PurposeGuideRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGuidePage(`/personal-loan-for/${slug}`);
  if (!page) notFound();
  return <GuideTemplatePage page={page} />;
}
