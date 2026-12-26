"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
// import { TimezoneCard } from "@/components/home/TimezoneCard";
import { ComponentErrorBoundary } from "@/components/ui/ComponentErrorBoundary";

import dynamic from "next/dynamic";

const TimezoneCard = dynamic(
  () => import("@/components/home/TimezoneCard").then((m) => m.TimezoneCard),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-3xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-twilight-card/60 min-h-[370px] animate-pulse" />
    ),
  },
);

const stackLayers = [
  { id: "05", label: "SCALING", side: "right", color: "from-twilight-cyan/30 to-sky-500/20" },
  { id: "04", label: "DEPLOYED", side: "left", color: "from-sky-500/25 to-indigo-500/20" },
  { id: "03", label: "AUTH & GUARDRAILS", side: "right", color: "from-twilight-sakura/30 to-twilight-cyan/25" },
  { id: "02", label: "TYPED END TO END", side: "left", color: "from-indigo-500/25 to-twilight-card" },
  { id: "01", label: "SYSTEM DESIGN", side: "right", color: "from-twilight-amber/25 to-twilight-card" },
];

export function BentoShowcase() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <SpotlightCard className="p-6 sm:p-7 flex flex-col justify-between min-h-[370px] overflow-hidden">
        {/* Header */}
        <div className="relative z-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-600 dark:text-twilight-cyan">
            WHAT YOU GET
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-white mt-2 leading-snug">
            System design, typed end to end, auth &amp; APIs, deployed &amp;
            scaling
          </h3>
        </div>

        {/* Interactive Isometric Stack */}
        <div className="relative mt-6 h-56 flex items-center justify-center">
          {/* Ambient reactive glow behind stack */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: activeLayer !== null ? 0.9 : 0.35,
              scale: activeLayer !== null ? 1.12 : 0.95,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pointer-events-none absolute w-40 h-40 rounded-full bg-twilight-cyan/20 dark:bg-twilight-cyan/15 blur-3xl"
          />

          <div
            onMouseLeave={() => setActiveLayer(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setActiveLayer(null);
              }
            }}
            className="relative w-52 h-48 flex items-center justify-center"
          >
            {stackLayers.map((layer, idx) => {
              const mid = (stackLayers.length - 1) / 2;
              const baseOffset = (idx - mid) * 24;
              const hasActive = activeLayer !== null;
              const isActive = activeLayer === idx;

              // True 3D exploded-view offset: spread layers above & below the hovered plate
              let explodedOffset = 0;
              if (hasActive) {
                if (idx < activeLayer) explodedOffset = -16;
                else if (idx > activeLayer) explodedOffset = 16;
                else explodedOffset = -3;
              }

              const isRight = layer.side === "right";

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onMouseEnter={() => setActiveLayer(idx)}
                  onFocus={() => setActiveLayer(idx)}
                  onClick={() =>
                    setActiveLayer((prev) => (prev === idx ? null : idx))
                  }
                  animate={{
                    y: baseOffset + explodedOffset,
                    scale: isActive ? 1.08 : hasActive ? 0.97 : 1,
                    opacity: hasActive && !isActive ? 0.55 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 24,
                    mass: 0.8,
                  }}
                  style={{ zIndex: stackLayers.length - idx }}
                  className="group absolute w-32 h-16 flex items-center justify-center cursor-pointer focus-visible:outline-none"
                  aria-label={`Highlight architecture layer: ${layer.label}`}
                >
                  {/* Isometric 3D Plate */}
                  <div
                    className={`relative w-24 h-24 rounded-2xl border bg-gradient-to-br ${layer.color} backdrop-blur-md transition-all duration-300 flex items-center justify-center ${
                      isActive
                        ? "border-twilight-cyan shadow-[5px_5px_0_rgba(92,225,255,0.45),0_0_28px_rgba(92,225,255,0.4)]"
                        : "border-slate-300/75 dark:border-white/15 shadow-[3px_3px_0_rgba(148,163,184,0.35)] dark:shadow-[3px_3px_0_rgba(255,255,255,0.08)]"
                    }`}
                    style={{ transform: "rotateX(60deg) rotateZ(45deg)" }}
                  >
                    {/* Subtle glass highlight sheen */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-white/20 to-white/40 transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-30"
                      }`}
                    />
                    <span
                      className={`relative z-10 font-mono text-[10px] font-bold tracking-wider transition-colors ${
                        isActive
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-700 dark:text-white/80"
                      }`}
                    >
                      {layer.id}
                    </span>
                  </div>

                  {/* Callout Connector Line + Label (Desktop) */}
                  <div
                    className={`hidden sm:flex items-center gap-2 absolute pointer-events-none ${
                      isRight
                        ? "left-[96%] flex-row"
                        : "right-[96%] flex-row-reverse"
                    }`}
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        isActive
                          ? "w-7 bg-cyan-500 dark:bg-twilight-cyan"
                          : "w-4 bg-slate-300 dark:bg-white/15"
                      }`}
                    />
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 ${
                        isActive
                          ? "bg-cyan-500 dark:bg-twilight-cyan scale-125 shadow-[0_0_8px_rgba(92,225,255,0.8)]"
                          : "bg-slate-300 dark:bg-white/25"
                      }`}
                    />
                    <span
                      className={`whitespace-nowrap text-[10px] font-mono tracking-wider transition-all duration-300 ${
                        isActive
                          ? "text-cyan-600 dark:text-twilight-cyan font-semibold translate-x-0"
                          : "text-slate-400 dark:text-slate-400/80"
                      }`}
                    >
                      {layer.label}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active Layer Readout Pill (Bottom Left — helpful on mobile & desktop) */}
          <div className="absolute bottom-0 left-0 flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                activeLayer !== null
                  ? "bg-cyan-500 dark:bg-twilight-cyan shadow-[0_0_8px_rgba(92,225,255,0.8)]"
                  : "bg-slate-300 dark:bg-white/25"
              }`}
            />
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {activeLayer !== null
                ? stackLayers[activeLayer]?.label
                : "Hover layers to inspect"}
            </span>
          </div>

          {/* Projects Link Button */}
          <Link
            href="/projects"
            aria-label="Explore projects architecture"
            className="group absolute bottom-0 right-0 w-10 h-10 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-twilight-cyan hover:text-cyan-600 dark:hover:text-twilight-cyan hover:shadow-[0_0_16px_rgba(92,225,255,0.25)] transition-all duration-300"
          >
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </SpotlightCard>

      <ComponentErrorBoundary fallbackTitle="Timezone map unavailable">
        <TimezoneCard />
      </ComponentErrorBoundary>
    </div>
  );
}
