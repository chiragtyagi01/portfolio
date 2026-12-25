"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

function getLocalGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export function PillNavbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [greeting, setGreeting] = useState("Welcome");

  useEffect(() => {
    setGreeting(getLocalGreeting());
    const timer = setTimeout(() => setShowGreeting(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto flex flex-col items-center">
        <AnimatePresence mode="wait">
          {showGreeting ? (
            <motion.div
              key="greeting-pill"
              initial={{ opacity: 0, y: -16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-twilight-cyan/40 bg-white/90 dark:bg-twilight-card/90 backdrop-blur-xl px-6 py-2.5 shadow-xl shadow-cyan-500/10"
            >
              <Sparkles className="w-4 h-4 text-twilight-sakura animate-pulse" aria-hidden="true" />
              <span className="text-sm font-medium text-slate-900 dark:text-white">
                {greeting}, welcome to{" "}
                <span className="font-serif italic text-base text-cyan-600 dark:text-twilight-cyan">
                  Chirag&apos;s space
                </span>
              </span>
            </motion.div>
          ) : (
            <motion.nav
              key="full-navbar"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              aria-label="Primary navigation"
              className="w-full flex items-center justify-between gap-2 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-twilight-card/80 backdrop-blur-xl px-3 sm:px-4 py-2 shadow-lg shadow-slate-900/5 dark:shadow-black/40"
            >
              <Link
                href="/"
                className="flex items-center gap-2 pl-1 pr-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
                aria-label={`${siteConfig.name} home`}
              >
                <span className="w-7 h-7 rounded-full bg-gradient-to-br from-twilight-cyan via-sky-500 to-twilight-sakura text-twilight-canvas font-mono font-bold text-xs flex items-center justify-center shadow-sm">
                  {siteConfig.monogram}
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-1">
                {siteConfig.navLinks.map((link) => {
                  const active =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan",
                        active
                          ? "bg-slate-900/5 dark:bg-white/10 text-slate-900 dark:text-white"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <Link
                  href="/contact"
                  className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
                >
                  Get in touch
                </Link>

                <button
                  type="button"
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  aria-label="Toggle color theme"
                  className="p-2 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
                >
                  <Sun className="w-4 h-4 hidden dark:block" aria-hidden="true" />
                  <Moon className="w-4 h-4 block dark:hidden" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenPalette}
                  aria-label="Open command palette (Cmd+K)"
                  className="p-2 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
                >
                  <Command className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileOpen((o) => !o)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  className="md:hidden p-2 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                >
                  {mobileOpen ? (
                    <X className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Menu className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {mobileOpen && !showGreeting && (
          <div className="w-full md:hidden mt-2 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/95 dark:bg-twilight-card/95 backdrop-blur-xl p-3 shadow-xl space-y-1">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
              >
                <span>{link.label}</span>
                <span className="text-[10px] font-mono text-slate-400">{link.shortcut}</span>
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-2 text-center px-3 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-twilight-cyan to-twilight-sakura text-twilight-canvas"
            >
              Get in touch
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
