"use client";

import { useEffect, useState, useCallback } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { PillNavbar } from "@/components/layout/PillNavbar";
import { AnimatedFooter } from "@/components/layout/AnimatedFooter";
import { MobileStickyCTA } from "@/components/layout/MobileStickyCTA";
import { CommandPalette } from "@/components/cmdk/CommandPalette";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { CometSkyCanvas } from "@/components/hero/CometSkyCanvas";
import { ComponentErrorBoundary } from "@/components/ui/ComponentErrorBoundary";
function Shell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);

  useKeyboardShortcuts(openPalette);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col text-daylight-ink dark:text-slate-100 transition-colors duration-300">
      {/* Global twilight sky, stars, shooting stars & clouds across every page/section */}
      <ComponentErrorBoundary fallbackTitle="">
        <CometSkyCanvas
          mode="sky-only"
          className="fixed inset-0 z-0 w-full h-full pointer-events-none"
        />
      </ComponentErrorBoundary>

      <CursorGlow />
      <div className="relative z-10 flex min-h-screen flex-col">
        <PillNavbar onOpenPalette={openPalette} />
        <main className="flex-1 pt-24 pb-20 md:pb-0">{children}</main>
        <AnimatedFooter />
        <MobileStickyCTA />
      </div>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <MotionConfig reducedMotion="user">
        <Shell>{children}</Shell>
      </MotionConfig>
    </ThemeProvider>
  );
}
