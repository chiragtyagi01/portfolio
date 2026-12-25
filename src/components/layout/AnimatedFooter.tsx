"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const wordmarkContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

const wordmarkLetterVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

interface TwilightLetterProps {
  char: string;
  index: number;
  hoveredIdx: number | null;
  onHover: (idx: number | null) => void;
}

function TwilightLetter({
  char,
  index,
  hoveredIdx,
  onHover,
}: TwilightLetterProps) {
  const isHovered = hoveredIdx === index;
  const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - index) === 1;

  return (
    <motion.span
      variants={wordmarkLetterVariants}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      className="relative inline-block cursor-default no-drag px-[0.01em]"
    >
      {/* Subtle, smooth ambient glow behind active letter */}
      <motion.span
        aria-hidden="true"
        animate={{
          opacity: isHovered ? 0.55 : isNeighbor ? 0.18 : 0,
          scale: isHovered ? 1.05 : 0.9,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-16 rounded-full bg-gradient-to-r from-twilight-cyan/25 via-sky-400/20 to-twilight-sakura/20 blur-2xl"
      />

      {/* Base resting letter */}
      <motion.span
        animate={{
          y: isHovered ? -5 : isNeighbor ? -2 : 0,
        }}
        transition={{ type: "spring", stiffness: 210, damping: 26, mass: 0.7 }}
        className="relative z-10 inline-block"
      >
        <span className="block bg-gradient-to-b from-slate-400/55 via-slate-300/20 to-transparent dark:from-white/20 dark:via-white/[0.06] dark:to-transparent bg-clip-text text-transparent">
          {char}
        </span>

        {/* Smooth twilight sheen overlay that crossfades in on hover */}
        <motion.span
          aria-hidden="true"
          animate={{
            opacity: isHovered ? 1 : isNeighbor ? 0.35 : 0,
          }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 block bg-gradient-to-b from-cyan-500/80 via-sky-400/50 to-transparent dark:from-twilight-cyan/85 dark:via-twilight-sakura/45 dark:to-transparent bg-clip-text text-transparent"
        >
          {char}
        </motion.span>
      </motion.span>
    </motion.span>
  );
}

export function AnimatedFooter() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Subtle ambient glass sheen tracking the cursor smoothly
  const mouseX = useMotionValue(360);
  const mouseY = useMotionValue(140);
  const auraBg = useMotionTemplate`radial-gradient(480px circle at ${mouseX}px ${mouseY}px, rgba(92, 225, 255, 0.065), rgba(255, 107, 157, 0.025) 45%, transparent 72%)`;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const letters = siteConfig.firstName.toUpperCase().split("");

  return (
    <footer className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
      <div
        onMouseMove={handleCardMouseMove}
        className="group/footer relative overflow-hidden rounded-[2rem] border border-slate-200/85 dark:border-white/10 bg-white/85 dark:bg-[#090D1C]/90 backdrop-blur-xl p-8 sm:p-12 shadow-2xl"
      >
        {/* Subtle static twilight hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-twilight-cyan/40 to-transparent"
        />

        {/* Soft cursor-following glass sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: auraBg }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/footer:opacity-100 transition-opacity duration-700"
        />

        {/* Soft ambient twilight orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-8 w-80 h-80 rounded-full bg-twilight-cyan/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-10 w-72 h-72 rounded-full bg-twilight-sakura/[0.06] blur-3xl"
        />

        {/* Main Columns */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-twilight-cyan via-sky-500 to-twilight-sakura text-twilight-canvas font-mono font-bold text-sm flex items-center justify-center shadow-sm">
                {siteConfig.monogram}
              </div>
              <span className="text-lg font-extrabold tracking-tight uppercase text-slate-900 dark:text-white">
                {siteConfig.name}
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              {siteConfig.tagline}
            </p>

            <div className="flex items-center gap-2 pt-1">
              {[
                {
                  href: siteConfig.socials.github,
                  label: "GitHub",
                  icon: <Github className="w-4 h-4" aria-hidden="true" />,
                },
                {
                  href: siteConfig.socials.linkedin,
                  label: "LinkedIn",
                  icon: <Linkedin className="w-4 h-4" aria-hidden="true" />,
                },
                {
                  href: siteConfig.socials.x,
                  label: "X (Twitter)",
                  icon: <XIcon className="w-3.5 h-3.5" />,
                },
                {
                  href: `mailto:${siteConfig.email}`,
                  label: "Email",
                  icon: <Mail className="w-4 h-4" aria-hidden="true" />,
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    s.href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] flex items-center justify-center text-slate-600 dark:text-slate-400 hover:-translate-y-0.5 hover:border-twilight-cyan/50 hover:text-cyan-600 dark:hover:text-twilight-cyan transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-slate-700 dark:text-slate-300">
                <li>
                  <Link
                    href="/"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/work"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    Work
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-4">
                Projects
              </h3>
              <ul className="space-y-2.5 text-slate-700 dark:text-slate-300">
                {featuredProjects.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      className="hover:text-twilight-sakura transition-colors"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={siteConfig.resumePath}
                    download
                    className="hover:text-twilight-amber transition-colors"
                  >
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500 mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-slate-700 dark:text-slate-300">
                <li>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-twilight-cyan transition-colors"
                  >
                    X (Twitter)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.socials.chess}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-twilight-amber transition-colors"
                  >
                    Chess.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Viewport-Triggered Smooth Per-Letter Wordmark */}
        <motion.div
          variants={wordmarkContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          aria-hidden="true"
          className="relative z-10 mt-10 mb-4 py-3 flex items-center justify-center overflow-visible no-drag"
        >
          <div className="flex items-center justify-center font-extrabold tracking-tight leading-none text-[clamp(3.6rem,14.5vw,10.2rem)]">
            {letters.map((char, index) => (
              <TwilightLetter
                key={`${char}-${index}`}
                char={char}
                index={index}
                hoveredIdx={hoveredIdx}
                onHover={setHoveredIdx}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="relative z-10 border-t border-slate-200/75 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/terms-of-service"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="w-9 h-9 rounded-full border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/5 flex items-center justify-center hover:-translate-y-0.5 hover:border-twilight-cyan/60 hover:text-twilight-cyan transition-all duration-300"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
