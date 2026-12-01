import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideTemplatePage from "@/components/GuideTemplatePage";
import { SAFETY_PAGES, buildGuideMetadata, getGuidePage } from "@/src/data/guide-pages";

export function generateStaticParams() {
  return SAFETY_PAGES.map((p) => ({ slug: p.path.replace("/loan-app-safety/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuidePage(`/loan-app-safety/${slug}`);
  if (!page) return { title: "Not Found" };
  return buildGuideMetadata(page);
}

export default async function SafetyGuideRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGuidePage(`/loan-app-safety/${slug}`);
  if (!page) notFound();
  return <GuideTemplatePage page={page} />;
}
