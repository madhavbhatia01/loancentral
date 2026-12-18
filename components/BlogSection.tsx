"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/src/data/blog-posts";
import LoanCentralLogo from "@/components/LoanCentralLogo";

export default function BlogSection({ compact = false }: { compact?: boolean }) {
  const [visible, setVisible] = React.useState(5);
  const articles = BLOG_POSTS.filter(
    (p) =>
      !p.id.startsWith("personal-loan-for-low-cibil-score-in-") &&
      !/^personal-loan-for-\d+-cibil-score$/.test(p.id) &&

      !p.id.endsWith("-high-cibil-score") &&
      !p.id.endsWith("-personal-loan-online") &&
      !p.id.endsWith("-salaried-employees")
  ).sort((a, b) => {
    if (a.id === "personal-loan-for-low-cibil-score") return -1;
    if (b.id === "personal-loan-for-low-cibil-score") return 1;
    return 0;
  });

  return (
    <section
      id="blog"
      className={
        compact
          ? "py-2"
          : "py-14 sm:py-20 hm-bg-paper-soft border-b hm-border-rule"
      }
    >
      <div className={compact ? "w-full" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
        {/* Section Header */}
        <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 ${compact ? "mb-6" : "mb-10 sm:mb-12"}`}>
          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full hm-bg-blue-soft border hm-border-blue hm-text-blue text-xs font-bold ">
              Financial Guides &amp; Insights
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black hm-text-ink">
              Informed borrowing, simplified.
            </h2>
          </div>
          <p className="text-xs sm:text-sm hm-text-muted max-w-md">
            Clear, honest guides on salaried personal credit, salary cycles, and your rights under RBI lending regulations.
          </p>
        </div>

        {/* Blog Cards Grid: Strictly 1 card per row on mobile (<768px), 3 cols on desktop (>=1024px) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(0, visible).map((post) => {
            const imageCopy = ["personal-loan-up-to-75000-for-salaried-professionals", "best-site-for-personal-loan", "loancentral-app"].includes(post.id);
            const imageTitle = post.id === "best-site-for-personal-loan" ? "Best Site for a Personal Loan?" : post.id === "personal-loan-for-low-cibil-score" ? "Low CIBIL Score? We’re here to help" : post.id === "loancentral-app" ? "LoanCentral App" : "Personal Loan up to ₹75,000";
            return (
              <article
                key={post.id}
                className="group relative flex flex-col hm-bg-card rounded-2xl border hm-border-rule shadow-xs hm-hover-border-blue hover:shadow-lg transition-colors duration-300 overflow-hidden"
              >
                {/* 16:9 Image Area with Person happily showing phone with loan approval */}
                <div className="block relative aspect-[16/9] w-full hm-bg-paper-deep overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    loading={articles.indexOf(post) < 3 ? "eager" : "lazy"}
                    fetchPriority={articles.indexOf(post) === 0 ? "high" : "auto"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center"
                  />
                  {imageCopy ? <span className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent">
                    <img src="/logo-white.png" alt="LoanCentral logo" className="loan-blog-card-logo" style={{position:'absolute',top:8,left:10,width:100,height:28,objectFit:'contain',zIndex:2}} />
                    <a className="loan-blog-image-overlay" href={`https://apply.credit91.com/?utm_source=loancentral&utm_medium=blog_image&utm_campaign=youtube_personal_loan&utm_content=${post.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Check loan options: ${imageTitle}`}><strong>{imageTitle}</strong><span>Check Now →</span></a>
                  </span> : <>
                    {post.id === "personal-loan-for-low-cibil-score" && <img src="/logo-white.png" alt="LoanCentral logo" width="84" height="24" className="loan-blog-card-logo absolute left-2 top-2 z-[2] h-5 w-auto object-contain" />}
                    <a className="absolute inset-0" href={`https://apply.credit91.com/?utm_source=loancentral&utm_medium=blog_image&utm_campaign=youtube_personal_loan&utm_content=${post.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Check loan options: ${post.title}`} />
                  </>}
                </div>

                {/* Article Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Metadata row: Category & reading time */}
                    <div className="flex items-center gap-3 text-xs hm-text-muted font-medium">
                      <span className="font-bold hm-text-blue">
                        {post.category}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readingTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-bold hm-text-ink hm-group-text-blue transition-colors line-clamp-2 sm:line-clamp-3 leading-snug">
                      <Link href={`/blog/${post.id}/`} className="focus:outline-none hover:underline">
                        {post.title}
                      </Link>
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm hm-text-ink-soft leading-relaxed line-clamp-1">
                      {post.id === "best-site-for-personal-loan" ? "Compare lenders and costs · Explore 500 focused guides" : post.summary}
                    </p>
                  </div>

                  {/* Read Article Action */}
                  <Link href={`/blog/${post.id}/`} className="pt-3 border-t hm-border-rule flex items-center justify-between text-xs font-bold hm-text-blue hover:underline">
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        {visible < articles.length && <button type="button" onClick={() => setVisible(count => count + 5)} className="mt-6 rounded-full bg-emerald-700 px-5 py-3 text-sm font-bold text-white">Show 5 more guides</button>}
      </div>
    </section>
  );
}
