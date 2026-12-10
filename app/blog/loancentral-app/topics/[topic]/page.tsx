import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import topics from '@/src/data/app-topics.json';
import { AppTopicPage } from '@/src/components/AppTopicContent';

type Props = { params: Promise<{ topic: string }> };
export function generateStaticParams() { return topics.map((topic) => ({ topic: topic.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) return {};
  const title = `LoanCentral App: ${topic.title}`;
  const url = `https://loancentral.in/blog/loancentral-app/topics/${slug}/`;
  const image = 'https://loancentral.in/images/loancentral-app-guide.jpg';
  return { title, description: topic.answer, alternates: { canonical: url }, openGraph: { title, description: topic.answer, type: 'article', url, images: [{ url: image, width: 1672, height: 941, alt: 'LoanCentral App illustration' }] }, twitter: { card: 'summary_large_image', title, description: topic.answer, images: [image] } };
}

export default async function LoanCentralAppTopic({ params }: Props) {
  const { topic: slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) notFound();
  return <AppTopicPage topic={topic} topics={topics} brand="LoanCentral" base="/blog/loancentral-app" image="/images/loancentral-app-guide.jpg" siteUrl="https://loancentral.in" siteContext="For a salaried household, compare proposed repayment dates with salary credits and existing commitments." applyUrl={`https://apply.credit91.com/login?utm_source=loancentral&utm_medium=blog&utm_campaign=loancentral_app_topic_${slug}`} official="https://loancentral.in/" />;
}
