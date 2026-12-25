import type { Metadata } from "next";
import Link from "next/link";
import { Award, GraduationCap, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work & Credentials",
  description: `Education, certifications, DSA achievements, and featured builds by ${siteConfig.name}.`,
};

export default function WorkPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-twilight-cyan mb-2">
          Track Record
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Work &amp;{" "}
          <span className="font-serif italic font-normal text-twilight-amber">
            Credentials
          </span>
        </h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/90 dark:bg-twilight-card/90 p-7 space-y-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-twilight-cyan" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Education</h2>
          </div>
          <div className="space-y-6 border-l-2 border-twilight-cyan/30 pl-5">
            {siteConfig.education.map((edu) => (
              <div key={edu.degree} className="relative">
                <span aria-hidden="true" className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-twilight-cyan" />
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{edu.period}</p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">{edu.degree}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{edu.institution}</p>
                <span className="inline-block mt-1.5 text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-twilight-cyan">
                  {edu.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/90 dark:bg-twilight-card/90 p-7 space-y-6">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-twilight-sakura" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Achievements &amp; Certifications
            </h2>
          </div>
          <ul className="space-y-4">
            {siteConfig.achievements.map((item) => (
              <li key={item.title} className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/90 dark:bg-twilight-card/90 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Explore {featuredProjects.length} Featured Case Studies
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Architecture notes, technical highlights, and placeholder links ready for deployment.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas text-sm font-semibold shrink-0"
        >
          <span>View Projects</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
