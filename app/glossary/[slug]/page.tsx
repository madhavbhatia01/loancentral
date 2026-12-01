import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideTemplatePage from "@/components/GuideTemplatePage";
import { GLOSSARY_PAGES, buildGuideMetadata, getGuidePage } from "@/src/data/guide-pages";

export function generateStaticParams() {
  return GLOSSARY_PAGES.map((p) => ({ slug: p.path.replace("/glossary/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getGuidePage(`/glossary/${slug}`);
  if (!page) return { title: "Not Found" };
  return buildGuideMetadata(page);
}

export default async function GlossaryGuideRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGuidePage(`/glossary/${slug}`);
  if (!page) notFound();
  return <GuideTemplatePage page={page} />;
}
