import Link from "next/link";
import { ArrowRight, FileDown, ArrowUpRight, BookOpen,Sparkles } from "lucide-react";
import { CometSkyCanvas } from "@/components/hero/CometSkyCanvas";
import { ComponentErrorBoundary } from "@/components/ui/ComponentErrorBoundary";
import { AnimatedAvatar } from "@/components/ui/AnimatedAvatar";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { BentoShowcase } from "@/components/home/BentoShowcase";
import { AnimatedToolbox } from "@/components/home/AnimatedToolbox";
import { featuredProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import Image from "next/image";
import { getUnifiedBlogPosts } from "@/lib/hashnode";

export const revalidate = 300;

const latestPosts = (await getUnifiedBlogPosts()).slice(0, 3);
export default function HomePage() {
  return (
    <>
      <section className="relative overflow-x-clip -mt-24 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <ComponentErrorBoundary fallbackTitle="Background animation disabled">
          <CometSkyCanvas mode="comet-only" />
        </ComponentErrorBoundary>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium backdrop-blur-md">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                  aria-hidden="true"
                />
                <span>Available for new Opportunities</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
                Crafting fast, scalable{" "}
                <span className="font-serif italic font-normal text-5xl sm:text-6xl lg:text-7xl bg-gradient-to-r from-twilight-cyan via-sky-400 to-twilight-sakura bg-clip-text text-transparent">
                  web products
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                I&apos;m{" "}
                <strong className="text-slate-900 dark:text-white">
                  {siteConfig.name}
                </strong>{" "}
                — a Full-Stack Developer proficient in Java, JavaScript, and the
                MERN stack, focused on clean architecture and responsive
                interfaces.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
                <MagneticButton strength={0.18} maxOffset={8} className="z-10">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-twilight-cyan to-sky-500 text-twilight-canvas shadow-lg shadow-cyan-500/25 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan whitespace-nowrap"
                  >
                    <span>View Featured Work</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <MagneticButton strength={0.18} maxOffset={8} className="z-10">
                  <a
                    href={siteConfig.resumePath}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-slate-300 dark:border-white/20 bg-white/80 dark:bg-twilight-card/80 text-slate-900 dark:text-white hover:border-twilight-sakura transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan whitespace-nowrap"
                  >
                    <FileDown
                      className="w-4 h-4 text-twilight-sakura"
                      aria-hidden="true"
                    />
                    <span>Download Resume</span>
                  </a>
                </MagneticButton>

                <CopyEmailButton />
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end py-4">
              <MagneticButton strength={0.14} maxOffset={14} className="p-4">
                <AnimatedAvatar size="xl" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <BentoShowcase />
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-twilight-cyan mb-2">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-twilight-cyan inline-flex items-center gap-1"
          >
            <span>Explore all Projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {featuredProjects.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatedToolbox />
      </section>

      {/* Latest Blog Posts Showcase */}
      {latestPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-twilight-sakura mb-2">
                Writing &amp; Notes
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Latest from the{" "}
                <span className="font-serif italic font-normal text-cyan-600 dark:text-twilight-cyan">
                  Blog
                </span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-twilight-cyan inline-flex items-center gap-1 transition-colors"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-3xl border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-[#0D111E]/90 backdrop-blur-md p-5 sm:p-6 hover:border-twilight-cyan/50 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
              >
                <div>
                  {post.coverImage && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 mb-4 no-drag">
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
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 uppercase">
                      <BookOpen
                        className="w-3 h-3 text-twilight-cyan"
                        aria-hidden="true"
                      />
                      {post.source === "hashnode" ? "Hashnode" : "Note"}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-twilight-cyan transition-colors flex items-start justify-between gap-2 leading-snug">
                    <span className="line-clamp-2">{post.title}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 mt-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>

                  {post.insights[0] && (
                    <div className="mt-3.5 rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-3 py-2">
                      <p className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-twilight-amber">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        <span>Insight</span>
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                        {post.insights[0]}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 mt-5 pt-3.5 border-t border-slate-100 dark:border-white/10 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{post.date}</span>
                  <div className="flex flex-wrap gap-1 justify-end">
                    {post.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full text-[10px] bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-7 sm:p-9 grid md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <p className="text-xs font-mono uppercase tracking-widest text-twilight-sakura">
              Currently Learning
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Always leveling up
            </h2>
          </div>
          <div className="md:col-span-8 grid sm:grid-cols-3 gap-4">
            {siteConfig.currentlyLearning.map((item) => (
              <div
                key={item.topic}
                className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-slate-50/90 dark:bg-white/5 p-4 hover:border-twilight-cyan/40 transition-colors"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.topic}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
