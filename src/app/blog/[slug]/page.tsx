import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getUnifiedPostBySlug } from "@/lib/hashnode";
import { ReadingProgressCord } from "@/components/ui/ReadingProgressCord";
import { ComponentErrorBoundary } from "@/components/ui/ComponentErrorBoundary";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getUnifiedPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getUnifiedPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <ReadingProgressCord />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-twilight-cyan">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>
          {post.hashnodeUrl && (
            <a href={post.hashnodeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-600 dark:text-twilight-cyan hover:underline">
              <span>Read on Hashnode</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <header className="space-y-3 border-b border-slate-200 dark:border-twilight-border pb-6">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
            <span>{post.date}</span>
            <span>&bull;</span>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">{post.title}</h1>
          <p className="text-base text-slate-600 dark:text-slate-400">{post.excerpt}</p>
        </header>

        <ComponentErrorBoundary fallbackTitle="Could not render article content.">
          {post.source === "hashnode" && post.htmlContent ? (
            <div
              className="prose-custom"
              dangerouslySetInnerHTML={{ __html: post.htmlContent }}
            />
          ) : (
            <div className="prose-custom">
              <MDXRemote source={post.markdownContent || post.excerpt} />
            </div>
          )}
        </ComponentErrorBoundary>
      </article>
    </>
  );
}
