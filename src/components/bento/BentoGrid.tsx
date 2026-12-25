"use client";

import { AnimatedAvatar } from "@/components/ui/AnimatedAvatar";
import { GlobeWidget } from "@/components/bento/GlobeWidget";
import { ComponentErrorBoundary } from "@/components/ui/ComponentErrorBoundary";
import { useISTClock } from "@/hooks/useISTClock";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "../ui/MagneticButton";

export function BentoGrid() {
  const { time, greeting } = useISTClock();

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
      <div className="md:col-span-5 rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2 text-center sm:text-left">
          <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400">About</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">{greeting}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            I&apos;m <span className="font-semibold text-cyan-600 dark:text-twilight-cyan">{siteConfig.name}</span>, a Full-Stack Developer based in {siteConfig.location}.
          </p>
        </div>
        <MagneticButton>
          <AnimatedAvatar size="sm" />
        </MagneticButton>
      </div>

      <div className="md:col-span-7 relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 min-h-[240px] flex flex-col justify-between shadow-sm">
        <div className="relative z-10">
          <p className="text-xs font-mono uppercase tracking-widest text-slate-400">Global Reach</p>
          <p className="text-xs font-mono text-slate-500 mt-1">INDIA &bull; WORLDWIDE</p>
        </div>
        <div className="relative z-10 mt-8">
          <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400">Current Time (IST)</p>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-cyan-600 dark:text-twilight-cyan mt-1">{time}</p>
        </div>
        <div className="pointer-events-none absolute -right-12 -bottom-14 sm:-right-6 sm:-bottom-10 opacity-90">
          <ComponentErrorBoundary fallbackTitle="Globe preview unavailable">
            <GlobeWidget />
          </ComponentErrorBoundary>
        </div>
      </div>

      <div className="md:col-span-5 rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">Status</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Open to Startup Roles
          </span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Currently Learning</h3>
        <ul className="space-y-3">
          {siteConfig.currentlyLearning.map((item) => (
            <li key={item.topic} className="rounded-xl bg-slate-50 dark:bg-white/5 p-3 border border-slate-200/70 dark:border-white/5">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.topic}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-7 rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/90 backdrop-blur-md p-7 shadow-sm flex flex-col justify-between gap-5">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-twilight-sakura">Engineering Foundation</p>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">Resume Snapshot</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{siteConfig.summary}</p>
        </div>
        <div className="space-y-2.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Computer Science Core</p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.csFoundations.map((core) => (
              <span key={core} className="px-3 py-1 rounded-full text-xs font-mono border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300">
                {core}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
