import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";
import { BLOG_POSTS } from "@/src/data/blog-posts";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) return { title: "Blog Not Found | LoanCentral" };
  return {
    title: `${post.title} | LoanCentral`,
    description: post.summary,
    alternates: { canonical: `https://loancentral.in/blog/${post.id}/` },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.id === slug);
  if (!post) notFound();

  const applyUrl = `https://apply.credit91.com/?utm_source=loancentral&utm_medium=website&utm_campaign=${encodeURIComponent(post.id)}`;

  return (
    <main className="min-h-screen bg-slate-50 py-10 sm:py-14 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 space-y-6">
        <Link href="/blog/" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all blogs</span>
        </Link>

        <header className="space-y-3">
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">{post.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
            <span>{post.date}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">{post.title}</h1>
          <p className="text-base text-slate-600 leading-relaxed">{post.summary}</p>
        </header>

        <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
          <img src={post.image} alt={post.title} className="w-full h-auto max-h-[460px] object-cover block" />
        </div>

        <div className="space-y-5">
          {post.sections.map((sec) => (
            <section key={sec.heading} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-3">
              <h2 className="text-lg sm:text-xl font-black text-slate-900">{sec.heading}</h2>
              <ul className="space-y-2.5">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-base">Need a short-term salaried personal loan?</p>
            <p className="text-xs sm:text-sm text-slate-300">Paperless digital KYC · Zero advance fees · Transparent KFS</p>
          </div>
          <a
            href={applyUrl}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors"
          >
            <span>Apply now</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        </article>
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <EMICalculator compact />
        </aside>
      </div>
    </main>
  );
}
