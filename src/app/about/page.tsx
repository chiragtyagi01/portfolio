import type { Metadata } from "next";
import { Award, GraduationCap } from "lucide-react";
import { BentoGrid } from "@/components/bento/BentoGrid";
import { AnimatedToolbox } from "@/components/home/AnimatedToolbox";
import { HobbiesBento } from "@/components/bento/HobbiesBento";
import { PhotoStack } from "@/components/about/PhotoStack";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — Full-Stack Developer, B.Tech CSE (7.53 CGPA), tech stack, achievements, chess, music, and cinema.`,
};

export default function AboutPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-xs font-mono uppercase tracking-widest text-twilight-sakura">About Me</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Developer <span className="font-serif italic font-normal text-cyan-600 dark:text-twilight-cyan">Bento</span>
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            {siteConfig.tagline}
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
            {siteConfig.summary}
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <PhotoStack />
        </div>
      </div>

      <BentoGrid />
      <AnimatedToolbox compact />

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 space-y-5">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-twilight-cyan" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Education</h2>
          </div>
          <div className="space-y-5 border-l-2 border-twilight-cyan/30 pl-5">
            {siteConfig.education.map((edu) => (
              <div key={edu.degree} className="relative">
                <span aria-hidden="true" className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-twilight-cyan" />
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{edu.period}</p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">{edu.degree}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{edu.institution}</p>
                <span className="inline-block mt-1.5 text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-700 dark:text-twilight-cyan">{edu.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 space-y-5">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-twilight-sakura" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Achievements &amp; Certifications</h2>
          </div>
          <ul className="space-y-3.5">
            {siteConfig.achievements.map((item) => (
              <li key={item.title} className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-slate-50/90 dark:bg-white/5 p-4">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <HobbiesBento />
    </section>
  );
}
