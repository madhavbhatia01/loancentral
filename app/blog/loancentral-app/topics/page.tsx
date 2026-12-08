import type { Metadata } from 'next';
import topics from '@/src/data/app-topics.json';
import { AppTopicHub } from '@/src/components/AppTopicContent';

export const metadata: Metadata = {
  title: 'LoanCentral App Questions',
  description: 'Focused answers about the LoanCentral App, safety, lender information, costs and repayment.',
  alternates: { canonical: 'https://loancentral.in/blog/loancentral-app/topics/' },
  openGraph: { title: 'LoanCentral App Questions', description: 'Browse focused LoanCentral App answers.', url: 'https://loancentral.in/blog/loancentral-app/topics/', images: [{ url: 'https://loancentral.in/images/loancentral-app-guide.png', width: 1672, height: 941, alt: 'LoanCentral App illustration' }] },
  twitter: { card: 'summary_large_image', images: ['https://loancentral.in/images/loancentral-app-guide.png'] },
};

export default function LoanCentralAppTopics() {
  return <AppTopicHub topics={topics} brand="LoanCentral" base="/blog/loancentral-app" />;
}
