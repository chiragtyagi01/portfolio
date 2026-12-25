"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cookie,
  Database,
  EyeOff,
  FileText,
  Globe,
  Lock,
  Mail,
  Moon,
  Scale,
  Server,
  ShieldCheck,
  Sparkles,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import Link from "next/link";


type ViewMode = "short" | "long";

const shortCards = [
  {
    icon: EyeOff,
    title: "Zero Creepy Tracking",
    badge: "0 Trackers",
    color: "text-cyan-600 dark:text-twilight-cyan",
    bg: "bg-cyan-500/10 border-cyan-500/25",
    description:
      "No ad pixels, no invasive analytics, and no following you around the internet trying to sell you shoes.",
  },
  {
    icon: Cookie,
    title: "No Cookie Banners Needed",
    badge: "0 Marketing Cookies",
    color: "text-pink-600 dark:text-twilight-sakura",
    bg: "bg-pink-500/10 border-pink-500/25",
    description:
      "The only thing saved in your browser is your Light/Dark mode preference in local storage so your eyes don't get flashbanged.",
  },
  {
    icon: Mail,
    title: "Contact Form Only",
    badge: "Via Formspree",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/25",
    description:
      "If you message me, Formspree delivers your name, email, and message to my inbox. I only use it to reply to you.",
  },
  {
    icon: Server,
    title: "Hosted on Vercel",
    badge: "Edge Network",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-500/10 border-indigo-500/25",
    description:
      "Vercel serves this site and temporarily logs basic technical data (like IP & request status) just to keep the site fast and safe from bots.",
  },
];

const longSections = [
  {
    id: "01",
    icon: ShieldCheck,
    title: "Overview & Scope",
    content: (
      <>
        This Privacy Policy explains how <strong>{siteConfig.name}</strong>{" "}
        (&ldquo;I&rdquo;, &ldquo;me&rdquo;, or &ldquo;my&rdquo;) collects, uses,
        and protects information when you visit{" "}
        <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-white/10">
          {siteConfig.siteUrl}
        </span>
        . This website is a personal software engineering portfolio designed
        with a privacy-first approach. No third-party advertising networks,
        behavioral tracking scripts, or data brokers are active on this site.
      </>
    ),
  },
  {
    id: "02",
    icon: Database,
    title: "Information Collected",
    content: (
      <ul className="space-y-3 list-none pl-0">
        <li className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-twilight-cyan" />
          <span>
            <strong>Contact Form Submissions:</strong> When you voluntarily
            submit the contact form, your name, email address, topic, and
            message are transmitted and processed via <strong>Formspree</strong>
            . This data is used solely to read and respond to your inquiry.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-twilight-sakura" />
          <span>
            <strong>Browser Local Storage:</strong> Your preferred visual theme
            (light or dark mode) is stored locally on your device via browser{" "}
            <code className="text-xs font-mono">localStorage</code>. This
            preference never leaves your browser and is not transmitted to any
            server.
          </span>
        </li>
        <li className="flex gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
          <span>
            <strong>Hosting &amp; Infrastructure Logs (Vercel):</strong> This
            website is hosted on <strong>Vercel Inc.</strong> Like all standard
            web hosts, Vercel may automatically collect limited server-level
            technical logs (such as IP address, browser type, requested URL, and
            timestamp) to maintain security, prevent DDoS attacks, and ensure
            reliable uptime.
          </span>
        </li>
      </ul>
    ),
  },
  {
    id: "03",
    icon: Lock,
    title: "How Your Information Is Used & Shared",
    content: (
      <>
        I do <strong>not</strong> sell, rent, trade, or monetize your personal
        information. Information submitted through the contact form is only
        shared with the essential infrastructure providers required to deliver
        the message (Formspree and my email provider) and is strictly used for
        direct communication regarding your inquiry, collaboration, or
        professional opportunities.
      </>
    ),
  },
  {
    id: "04",
    icon: Globe,
    title: "Third-Party Links",
    content: (
      <>
        This portfolio contains links to external platforms such as GitHub,
        LinkedIn, and live project demos. Once you leave this website, this
        Privacy Policy no longer applies, and I encourage you to review the
        privacy policies of those respective third-party services.
      </>
    ),
  },
  {
    id: "05",
    icon: Trash2,
    title: "Data Retention & Your Rights",
    content: (
      <>
        Contact form emails are retained only as long as necessary to maintain
        our conversation or professional correspondence. You may request access
        to, correction of, or permanent deletion of any personal correspondence
        you have sent me at any time by emailing{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-cyan-600 dark:text-twilight-cyan underline underline-offset-4 hover:opacity-80 transition-opacity"
        >
          {siteConfig.email}
        </a>
        .
      </>
    ),
  },
  {
    id: "06",
    icon: Scale,
    title: "Updates & Governing Jurisdiction",
    content: (
      <>
        This policy may be updated occasionally if new features or tools are
        added to the portfolio. Any changes will be reflected by the &ldquo;Last
        updated&rdquo; date at the top of this page. This Privacy Policy is
        governed by the laws of <strong>{siteConfig.jurisdiction}</strong>.
      </>
    ),
  },
];

export function PrivacyPolicyClient() {
  const [mode, setMode] = useState<ViewMode>("short");

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-64 w-64 sm:w-96 rounded-full bg-twilight-cyan/15 dark:bg-twilight-cyan/10 blur-3xl -z-10"
      />

      {/* Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-twilight-border bg-white/80 dark:bg-twilight-card/80 backdrop-blur-md text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-twilight-cyan mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Legal &bull; Updated December 2026</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Plain-English promises first. Formal legal details right behind it.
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
              label: "Full Policy (Formal)",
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
                    layoutId="privacy-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-white dark:bg-white/10 border border-slate-200/80 dark:border-white/15 shadow-sm"
                  />
                )}
                <Icon
                  className={`relative z-10 w-4 h-4 ${
                    active ? "text-cyan-600 dark:text-twilight-cyan" : ""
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
            {/* Fun Animated Privacy Status Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="space-y-2 max-w-lg">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    PRIVACY STATUS: 100% CHILL
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Your data stays yours.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    I&rsquo;m a developer showcasing my work, not an ad agency.
                    Browse freely without pop-ups, trackers, or surprise emails.
                  </p>
                </div>

                {/* Custom Animated Shield SVG Illustration */}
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
                      className="stroke-twilight-cyan/25"
                      strokeWidth="1.5"
                      strokeDasharray="6 6"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="38"
                      className="fill-twilight-cyan/10 stroke-twilight-cyan/40"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M60 32L82 41V58C82 72.5 72.5 85 60 90C47.5 85 38 72.5 38 58V41L60 32Z"
                      className="fill-white dark:fill-slate-900 stroke-twilight-cyan"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M51 60L57 66L70 53"
                      className="stroke-emerald-500"
                      strokeWidth="3.5"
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
                    className="group rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 shadow-sm hover:border-twilight-cyan/50 transition-colors"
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
                <Moon className="w-4 h-4 text-twilight-sakura shrink-0" />
                <span>
                  Need the complete formal version for compliance or peace of
                  mind?
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMode("long")}
                className="shrink-0 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Read Full Policy &rarr;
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
                    <span className="w-9 h-9 rounded-xl bg-twilight-cyan/10 border border-twilight-cyan/25 flex items-center justify-center text-cyan-600 dark:text-twilight-cyan">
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
            Questions about your privacy? Reach out directly at{" "}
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
      {/* Cross-link to Terms of Use */}
      <div className="mt-6 flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-2">
        <Link
          href="/"
          className="hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          &larr; Back to Portfolio
        </Link>
        <Link
          href="/terms-of-service"
          className="group inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-pink-600 dark:hover:text-twilight-sakura transition-colors"
        >
          <span>Terms of Use</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
