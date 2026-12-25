"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import DottedMap from "dotted-map";

type RegionTab = "LOCAL" | "US" | "UK";

const HOME_TZ = "Asia/Kolkata";
const NEW_DELHI = { lat: 28.6139, lng: 77.209 };

const REGION_CONFIG: Record<
  Exclude<RegionTab, "LOCAL">,
  { tz: string; label: string; lat: number; lng: number; glowPos: string }
> = {
  US: {
    tz: "America/New_York",
    label: "New York",
    lat: 40.7128,
    lng: -74.006,
    glowPos: "left-[24%] top-[33%]",
  },
  UK: {
    tz: "Europe/London",
    label: "London",
    lat: 51.5072,
    lng: -0.1276,
    glowPos: "left-[47%] top-[24%]",
  },
};

function getTimezoneParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const map: Record<string, number> = {};
  for (const p of parts) {
    if (p.type !== "literal") map[p.type] = Number(p.value);
  }
  return map;
}

function getTimezoneOffsetMinutes(date: Date, timeZone: string): number {
  const map = getTimezoneParts(date, timeZone);
  const asUTC = Date.UTC(
    map.year,
    map.month - 1,
    map.day,
    map.hour,
    map.minute,
    map.second,
  );
  return Math.round((asUTC - date.getTime()) / 60000);
}

function isDaytimeHour(hour: number): boolean {
  return hour >= 6 && hour < 18;
}

export function TimezoneCard() {
  const { resolvedTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<RegionTab>("LOCAL");
  const [mounted, setMounted] = useState(false);
  const [visitorTz, setVisitorTz] = useState<string>(HOME_TZ);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    setMounted(true);
    try {
      const resolved = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (resolved) setVisitorTz(resolved);
    } catch {
      setVisitorTz(HOME_TZ);
    }

    setNow(new Date());
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  const isDark = mounted ? resolvedTheme !== "light" : true;

  const selectedTz =
    activeTab === "LOCAL" ? visitorTz : REGION_CONFIG[activeTab].tz;

  const { isDay, homeIsDay, statusText } = useMemo(() => {
    if (!mounted) {
      return {
        isDay: true,
        homeIsDay: true,
        statusText: "DETECTING TIMEZONE...",
      };
    }

    const selectedHour = getTimezoneParts(now, selectedTz).hour;
    const homeHour = getTimezoneParts(now, HOME_TZ).hour;

    const formattedTime = new Intl.DateTimeFormat("en-US", {
      timeZone: selectedTz,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
      .format(now)
      .toUpperCase();

    const homeOffset = getTimezoneOffsetMinutes(now, HOME_TZ);
    const targetOffset = getTimezoneOffsetMinutes(now, selectedTz);
    const diffHours = Math.round(((targetOffset - homeOffset) / 60) * 2) / 2;

    let label: string;
    if (diffHours === 0) {
      label = `SAME TIMEZONE · ${formattedTime}`;
    } else {
      const absHours = Math.abs(diffHours);
      const direction = diffHours < 0 ? "BEHIND" : "AHEAD";
      label = `${absHours}H ${direction} · ${formattedTime}`;
    }

    return {
      isDay: isDaytimeHour(selectedHour),
      homeIsDay: isDaytimeHour(homeHour),
      statusText: label,
    };
  }, [mounted, now, selectedTz]);

  const svgMap = useMemo(() => {
    const map = new DottedMap({ height: 55, grid: "diagonal" });

    // Home pin (New Delhi) — warm amber-sky tint in daytime, cool cyan in nighttime
    map.addPin({
      lat: NEW_DELHI.lat,
      lng: NEW_DELHI.lng,
      svgOptions: {
        color: homeIsDay
          ? isDark
            ? "#38bdf8"
            : "#0284c7"
          : isDark
            ? "#5ce1ff"
            : "#2563eb",
        radius: 0.65,
      },
    });

    // Selected region pin — golden sun color if daytime there, indigo moon color if night
    if (activeTab === "US" || activeTab === "UK") {
      const target = REGION_CONFIG[activeTab];
      map.addPin({
        lat: target.lat,
        lng: target.lng,
        svgOptions: {
          color: isDay
            ? isDark
              ? "#facc15"
              : "#d97706"
            : isDark
              ? "#a78bfa"
              : "#6366f1",
          radius: 0.65,
        },
      });
    }

    return map.getSVG({
      radius: 0.24,
      color: isDark ? "#475569" : "#94a3b8",
      shape: "circle",
      backgroundColor: "transparent",
    });
  }, [activeTab, isDark, isDay, homeIsDay]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md p-6 flex flex-col justify-between min-h-[370px] text-slate-900 dark:text-zinc-100 shadow-sm dark:shadow-xl transition-colors duration-500">
      {/* Live Day / Night Atmospheric Sky Wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl transition-all duration-700 ${
          isDay
            ? "bg-amber-400/25 dark:bg-amber-400/15"
            : "bg-indigo-500/20 dark:bg-indigo-500/25"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full blur-3xl transition-all duration-700 ${
          isDay
            ? "bg-sky-400/20 dark:bg-sky-400/10"
            : "bg-violet-500/15 dark:bg-twilight-cyan/10"
        }`}
      />

      {/* Header + Live Day/Night Badge */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-600 dark:text-twilight-cyan">
            REMOTE, WORLDWIDE
          </p>
          <h3 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100 leading-snug">
            Based in India, overlapping with your hours
          </h3>
        </div>

        {/* Dynamic Day / Night Pill */}
        {mounted && (
          <div
            className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono uppercase tracking-wider transition-colors duration-500 ${
              isDay
                ? "border-amber-400/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                : "border-indigo-400/40 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300"
            }`}
          >
            {isDay ? (
              <Sun
                className="w-3 h-3 text-amber-500 dark:text-amber-300"
                aria-hidden="true"
              />
            ) : (
              <Moon
                className="w-3 h-3 text-indigo-500 dark:text-indigo-300"
                aria-hidden="true"
              />
            )}
            <span>{isDay ? "Day" : "Night"}</span>
          </div>
        )}
      </div>

      {/* Dotted World Map */}
      <div className="relative my-5 flex items-center justify-center w-full overflow-hidden">
        {/* New Delhi Pin Glow & Label */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[69%] top-[44%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 z-10"
        >
          <span
            className={`w-6 h-6 rounded-full blur-md absolute -left-2 transition-colors duration-500 ${
              homeIsDay
                ? "bg-sky-400/35 dark:bg-sky-400/25"
                : "bg-indigo-400/35 dark:bg-twilight-cyan/30"
            }`}
          />
          <span className="ml-3 text-[9px] font-mono font-semibold tracking-widest text-sky-700 dark:text-sky-300/95 drop-shadow-[0_0_8px_rgba(56,189,248,0.45)]">
            NEW DELHI
          </span>
        </div>

        {/* Target Region Glow (changes between sunlit amber & moonlit violet) */}
        {(activeTab === "US" || activeTab === "UK") && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute ${REGION_CONFIG[activeTab].glowPos} -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full blur-xl z-10 transition-colors duration-500 ${
              isDay
                ? "bg-amber-400/35 dark:bg-yellow-400/25"
                : "bg-indigo-500/35 dark:bg-violet-400/25"
            }`}
          />
        )}

        <div
          aria-label="Dotted world map highlighting New Delhi, India"
          className="w-full max-w-[460px] opacity-95 [&_svg]:w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: svgMap }}
        />
      </div>

      {/* Footer: Region Tabs + Timezone Status */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5">
          {(["LOCAL", "US", "UK"] as RegionTab[]).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan ${
                  active
                    ? "border border-slate-300 dark:border-white/25 bg-slate-900 text-white dark:bg-white/10 dark:text-zinc-100 shadow-xs"
                    : "border border-transparent text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-zinc-300">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
              isDay
                ? "bg-amber-500 dark:bg-amber-400"
                : "bg-indigo-500 dark:bg-indigo-400"
            }`}
          />
          <span>{statusText}</span>
        </p>
      </div>
    </div>
  );
}
