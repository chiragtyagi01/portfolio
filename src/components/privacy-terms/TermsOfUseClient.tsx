"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  Copyright,
  ExternalLink,
  FileText,
  Gavel,
  Handshake,
  Scale,
  ShieldAlert,
  Sparkles,
  Terminal,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import Link from "next/link";


type ViewMode = "short" | "long";

const shortCards = [
  {
    icon: Code2,
    title: "Get Inspired, Don't Clone",
    badge: "Intellectual Property",
    color: "text-cyan-600 dark:text-twilight-cyan",
    bg: "bg-cyan-500/10 border-cyan-500/25",
    description:
      "Feel free to explore the code and get inspired. Just don't copy-paste the entire portfolio, swap the name, and call it yours.",
  },
  {
    icon: Handshake,
    title: "Play Nice",
    badge: "Fair Use",
    color: "text-pink-600 dark:text-twilight-sakura",
    bg: "bg-pink-500/10 border-pink-500/25",
    description:
      "No spamming the contact form, scraping emails, or trying to break the site. Browse, test the demos, and reach out like a human.",
  },
  {
    icon: Terminal,
    title: 'Demos Are "As Is"',
    badge: "No Warranties",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/25",
    description:
      "Live project demos are built to showcase my engineering work. Some run on free-tier backends and may occasionally sleep or update.",
  },
  {
    icon: ExternalLink,
    title: "External Links",
    badge: "Third-Party Sites",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/25",
    description:
      "Clicking out to GitHub, LinkedIn, or external live apps takes you to their platforms, where their own terms and policies apply.",
  },
];

const longSections = [
  {
    id: "01",
    icon: Handshake,
    title: "Acceptance of Terms",
    content: (
      <>
        By accessing or using{" "}
        <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10">
          {siteConfig.siteUrl}
        </span>
        , operated by <strong>{siteConfig.name}</strong>, you agree to be bound
        by these Terms of Use. If you do not agree with any part of these terms,
        please discontinue use of this website.
      </>
    ),
  },
  {
    id: "02",
    icon: Copyright,
    title: "Intellectual Property & Open Source",
    content: (
      <ul className="space-y-3 list-none pl-0">
        <li className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-twilight-cyan" />
          <span>
            <strong>Portfolio Content:</strong> All original text, branding,
            custom illustrations, layout designs, and case studies on this site
            are the intellectual property of <strong>{siteConfig.name}</strong>{" "}
            unless otherwise stated. You may not reproduce or redistribute the
            site as a template or claim it as your own work.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-twilight-sakura" />
          <span>
            <strong>Open-Source Repositories:</strong> Code hosted publicly on
            my GitHub profile is governed by the specific open-source license
            (such as MIT) included in each respective repository.
          </span>
        </li>
      </ul>
    ),
  },
  {
    id: "03",
    icon: ShieldAlert,
    title: "Acceptable Use",
    content: (
      <>
        You agree to use this website solely for lawful purposes—such as
        reviewing my work, exploring project demos, or contacting me regarding
        professional opportunities. You may not attempt to disrupt site
        availability, inject malicious code, automate spam submissions through
        the contact form, or scrape personal contact details for unsolicited
        marketing.
      </>
    ),
  },
  {
    id: "04",
    icon: ExternalLink,
    title: "Project Demos & Third-Party Links",
    content: (
      <>
        This portfolio links to external websites, repositories, and live
        application demos hosted on third-party platforms (including Vercel,
        GitHub, and LinkedIn). I do not control and am not responsible for the
        availability, content, or practices of external services.
      </>
    ),
  },
  {
    id: "05",
    icon: AlertTriangle,
    title: "Disclaimer & Limitation of Liability",
    content: (
      <>
        This website and all linked project demos are provided on an{" "}
        <strong>&ldquo;as is&rdquo;</strong> and{" "}
        <strong>&ldquo;as available&rdquo;</strong> basis without warranties of
        any kind, express or implied. To the fullest extent permitted by law,{" "}
        <strong>{siteConfig.name}</strong> shall not be liable for any direct,
        indirect, or incidental damages arising from your use of this website or
        any linked demos.
      </>
    ),
  },
  {
    id: "06",
    icon: Gavel,
    title: "Modifications & Governing Law",
    content: (
      <>
        These Terms of Use may be updated periodically to reflect new projects
        or site changes. Continued use of the website after updates constitutes
        acceptance of the revised terms. These terms are governed by and
        construed in accordance with the laws of{" "}
        <strong>{siteConfig.jurisdiction}</strong>.
      </>
    ),
  },
];

export function TermsOfUseClient() {
  const [mode, setMode] = useState<ViewMode>("short");

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-64 w-64 sm:w-96 rounded-full bg-twilight-sakura/15 dark:bg-twilight-sakura/10 blur-3xl -z-10"
      />

      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-twilight-border bg-white/80 dark:bg-twilight-card/80 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-pink-600 dark:text-twilight-sakura mb-4">
          <Scale className="w-3.5 h-3.5" />
          <span>Legal &bull; Updated December 2026</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Terms of Use
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Simple ground rules for exploring my portfolio and projects.
        </p>

        {/* Interactive Mode Switcher */}
        <div className="mt-7 inline-flex p-1.5 rounded-2xl border border-slate-200 dark:border-twilight-border bg-slate-100/80 dark:bg-twilight-card/90 backdrop-blur-md shadow-sm">
          {[
            {
              id: "short" as const,
              label: "TL;DR (Human Mode)",
              icon: Sparkles,
            },
            {
              id: "long" as const,
              label: "Full Terms (Formal)",
              icon: FileText,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-slate-900 dark:text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="terms-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/15 shadow-sm"
                  />
                )}
                <Icon
                  className={`relative z-10 w-4 h-4 ${
                    active ? "text-pink-600 dark:text-twilight-sakura" : ""
                  }`}
                />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Animated Content Switch */}
      <AnimatePresence mode="wait">
        {mode === "short" ? (
          <motion.section
            key="short"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Fun Animated Terms Status Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-lg">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-pink-600 dark:text-twilight-sakura">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-twilight-sakura opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-twilight-sakura" />
                    </span>
                    GROUND RULES: FAIR &amp; SIMPLE
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Respect the work, enjoy the demos.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    No hidden traps or 40-page legalese. Just standard common
                    sense for browsing a developer&rsquo;s portfolio.
                  </p>
                </div>

                {/* Custom Animated Code-Contract SVG Illustration */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="shrink-0 self-center sm:self-auto"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 sm:w-28 sm:h-28"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      className="stroke-twilight-sakura/25"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="38"
                      className="fill-twilight-sakura/10 stroke-twilight-sakura/40"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="38"
                      y="32"
                      width="44"
                      height="56"
                      rx="8"
                      className="fill-white dark:fill-slate-900 stroke-twilight-sakura"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M48 48H72M48 58H66M48 68H60"
                      className="stroke-slate-400 dark:stroke-slate-500"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="74"
                      cy="74"
                      r="11"
                      className="fill-twilight-cyan stroke-white dark:stroke-slate-900"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M70 74L73 77L79 71"
                      className="stroke-slate-950"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>
            </div>

            {/* Interactive Bento Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shortCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.35 }}
                    whileHover={{ y: -4 }}
                    className="group rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 shadow-sm hover:border-twilight-sakura/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.bg}`}
                      >
                        <Icon className={`w-5 h-5 ${card.color}`} />
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Prompt to Switch to Formal Version */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-300 dark:border-white/15 px-5 py-4 bg-white/50 dark:bg-twilight-card/40">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Scale className="w-4 h-4 text-twilight-cyan shrink-0" />
                <span>Looking for the complete formal Terms of Use?</span>
              </div>
              <button
                type="button"
                onClick={() => setMode("long")}
                className="shrink-0 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Read Full Terms &rarr;
              </button>
            </div>
          </motion.section>
        ) : (
          <motion.article
            key="long"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {longSections.map((section, idx) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className="rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 sm:p-7 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-9 h-9 rounded-xl bg-twilight-sakura/10 border border-twilight-sakura/25 flex items-center justify-center text-pink-600 dark:text-twilight-sakura">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        SECTION {section.id}
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                        {section.title}
                      </h2>
                    </div>
                  </div>
                  <div className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed sm:pl-12">
                    {section.content}
                  </div>
                </motion.div>
              );
            })}
          </motion.article>
        )}
      </AnimatePresence>

      {/* Bottom Contact Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="mt-8 rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Questions about these terms? Email me at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-cyan-600 dark:text-twilight-cyan hover:underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
          Jurisdiction: {siteConfig.jurisdiction}
        </span>
      </motion.div>
      {/* Cross-link to Privacy Policy */}
      <div className="mt-6 flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-2">
        <Link
          href="/"
          className="hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          &larr; Back to Portfolio
        </Link>
        <Link
          href="/privacy-policy"
          className="group inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-twilight-cyan transition-colors"
        >
          <span>Privacy Policy</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
