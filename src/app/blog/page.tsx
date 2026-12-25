import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { getUnifiedBlogPosts } from "@/lib/hashnode";
import { siteConfig } from "@/data/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog",
  description: `Engineering articles and Hashnode posts by ${siteConfig.name} on MERN, React, JavaScript, and architecture.`,
};

export default async function BlogPage() {
  const posts = await getUnifiedBlogPosts();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-twilight-cyan mb-2">Writing &amp; Insights</p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Engineering <span className="font-serif italic font-normal text-twilight-sakura">Blog</span>
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          Synced live with{" "}
          <a href={siteConfig.socials.hashnode} target="_blank" rel="noopener noreferrer" className="underline text-cyan-600 dark:text-twilight-cyan">
            Hashnode (Crackcode)
          </a>{" "}
          with a built-in architecture backup article.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0D111E]/95 p-6 sm:p-7 hover:border-twilight-cyan/60 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
          >
            <div>
              {post.coverImage && (
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 mb-5 no-drag">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    draggable={false}
                    className="object-cover transition-transform duration-500 group-hover:scale-105 no-drag"
                  />
                </div>
              )}

              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 uppercase">
                  <BookOpen className="w-3 h-3 text-twilight-cyan" aria-hidden="true" />
                  {post.source === "hashnode" ? "Hashnode" : "Featured Note"}
                </span>
                <span>{post.date} &bull; {post.readingTime}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-twilight-cyan transition-colors flex items-start justify-between gap-2">
                <span>{post.title}</span>
                <ArrowUpRight className="w-5 h-5 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
              </h2>

              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">{post.excerpt}</p>

              {post.insights.length > 0 && (
                <div className="mt-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.03] p-3.5 space-y-1.5">
                  <p className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-widest text-twilight-amber">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>Quick Insights</span>
                  </p>
                  <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {post.insights.map((ins) => (
                      <li key={ins} className="flex items-start gap-1.5">
                        <span className="text-twilight-cyan mt-0.5">&rsaquo;</span>
                        <span className="line-clamp-2">{ins}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-100 dark:border-white/10">
              {post.tags.slice(0, 4).map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
