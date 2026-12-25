"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion,AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clapperboard, Crown, Disc3, ListMusic } from "lucide-react";
import { siteConfig } from "@/data/site";

interface TrackItem {
  title: string;
  artist: string;
  image: string;
  playedAt: string;
  url?: string;
}

interface ChessStats {
  rapid: number | null;
  blitz: number | null;
  bullet: number | null;
  puzzle: number | null;
}

const FALLBACK_COVER = "/images/hobbies/vinyl-cover.png";

const PLACEHOLDER_TRACK: TrackItem = {
  title: "Sparkle (Your Name OST)",
  artist: "RADWIMPS",
  image: FALLBACK_COVER,
  playedAt: "Favorite rotation",
};

const cinemaPicks = [
  {
    title: "Your Name (Kimi no Na wa)",
    meta: "Makoto Shinkai · Anime Drama",
    quote: "Twilight skies, braided threads, and unforgettable storytelling.",
  },
  {
    title: "Interstellar",
    meta: "Christopher Nolan · Sci-Fi",
    quote: "Time, scale, and Hans Zimmer scores that hit like a comet.",
  },
  {
    title: "Weathering With You",
    meta: "Makoto Shinkai · Visual Poetry",
    quote: "Rain-soaked Tokyo reflections and luminous atmospheric art.",
  },
];

export function HobbiesBento() {
  const [tracks, setTracks] = useState<TrackItem[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasLiveTracks, setHasLiveTracks] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [showQueue, setShowQueue] = useState(false);
  const [chess, setChess] = useState<ChessStats | null>(null);
  const [filmIdx, setFilmIdx] = useState(0);

  useEffect(() => {
    let active = true;

    const loadMusic = async () => {
      try {
        const res = await fetch("/api/music", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;

        if (Array.isArray(data?.tracks) && data.tracks.length > 0) {
          setTracks(data.tracks);
          setIsPlaying(Boolean(data.isPlaying));
          setHasLiveTracks(true);
        } else {
          setTracks([]);
          setIsPlaying(false);
          setHasLiveTracks(false);
        }
      } catch {
        // Keep current state cleanly on transient network errors
      }
    };

    loadMusic();
    const intervalId = setInterval(loadMusic, 30000);

    fetch("/api/chess")
      .then((r) => r.json())
      .then((d) => {
        if (active) setChess(d);
      })
      .catch(() => {});

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, []);

  const currentTrack = hasLiveTracks && tracks[0] ? tracks[0] : PLACEHOLDER_TRACK;
  const recentTracks = hasLiveTracks ? tracks.slice(1, 4) : [];
  const activeFilm = cinemaPicks[filmIdx];

  const statusLabel = isPlaying
    ? "NOW PLAYING"
    : hasLiveTracks
    ? "LAST PLAYED"
    : "ON ROTATION";

  const resolveCover = (src?: string) => {
    if (!src || brokenImages[src]) return FALLBACK_COVER;
    return src;
  };

  const handleImageError = (src?: string) => {
    if (!src || src === FALLBACK_COVER) return;
    setBrokenImages((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-widest text-twilight-amber mb-1.5">
          Off The Clock
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Hobbies &amp; Obsessions
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Music Vinyl Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="group lg:col-span-6 relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md text-slate-900 dark:text-zinc-100 p-6 sm:p-7 min-h-[320px] flex flex-col justify-between shadow-sm dark:shadow-xl transition-colors duration-500"
        >
          {/* Dynamic Ambient Album Art Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -right-12 -bottom-12 w-72 h-72 rounded-full overflow-hidden opacity-20 dark:opacity-25 blur-3xl scale-110 transition-opacity duration-700 group-hover:opacity-30 dark:group-hover:opacity-35">
              <Image
                src={resolveCover(currentTrack.image)}
                alt=""
                fill
                draggable={false}
                onError={() => handleImageError(currentTrack.image)}
                className="object-cover"
              />
            </div>
            <div className="absolute -top-20 -left-20 w-52 h-52 rounded-full bg-twilight-cyan/15 dark:bg-twilight-cyan/10 blur-3xl" />
          </div>

          {/* Header Row */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/70 dark:bg-white/5">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-cyan-700 dark:text-twilight-cyan">
                  {statusLabel}
                </span>
                <span
                  className="inline-flex items-end gap-0.5 h-3"
                  aria-hidden="true"
                >
                  {isPlaying ? (
                    <>
                      <motion.span
                        animate={{ scaleY: [0.35, 1, 0.45] }}
                        transition={{
                          duration: 0.7,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="w-0.5 h-3 origin-bottom bg-cyan-500 dark:bg-twilight-cyan rounded-full"
                      />
                      <motion.span
                        animate={{ scaleY: [0.85, 0.3, 1] }}
                        transition={{
                          duration: 0.55,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.12,
                        }}
                        className="w-0.5 h-3 origin-bottom bg-pink-500 dark:bg-twilight-sakura rounded-full"
                      />
                      <motion.span
                        animate={{ scaleY: [0.4, 0.9, 0.35] }}
                        transition={{
                          duration: 0.65,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.24,
                        }}
                        className="w-0.5 h-3 origin-bottom bg-cyan-500 dark:bg-twilight-cyan rounded-full"
                      />
                    </>
                  ) : (
                    <>
                      <span className="w-0.5 h-1.5 bg-slate-400 dark:bg-zinc-600 rounded-full" />
                      <span className="w-0.5 h-2.5 bg-slate-400 dark:bg-zinc-600 rounded-full" />
                      <span className="w-0.5 h-1 bg-slate-400 dark:bg-zinc-600 rounded-full" />
                    </>
                  )}
                </span>
              </div>

              {currentTrack.url ? (
                <a
                  href={currentTrack.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link mt-3 flex items-center gap-1.5 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-twilight-cyan transition-colors"
                >
                  <span className="truncate">{currentTrack.title}</span>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <h3 className="mt-3 text-xl sm:text-2xl font-bold truncate text-slate-900 dark:text-white">
                  {currentTrack.title}
                </h3>
              )}

              <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-zinc-400 mt-1 truncate">
                {currentTrack.artist}
                {hasLiveTracks && !isPlaying && currentTrack.playedAt
                  ? ` · ${currentTrack.playedAt}`
                  : ""}
              </p>
            </div>

            {recentTracks.length > 0 && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowQueue((q) => !q)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-white/5 text-[11px] font-mono text-slate-700 dark:text-zinc-300 hover:border-twilight-cyan hover:text-cyan-600 dark:hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
              >
                {showQueue ? (
                  <>
                    <Disc3
                      className="w-3.5 h-3.5 text-cyan-600 dark:text-twilight-cyan"
                      aria-hidden="true"
                    />
                    <span>Vinyl</span>
                  </>
                ) : (
                  <>
                    <ListMusic
                      className="w-3.5 h-3.5 text-cyan-600 dark:text-twilight-cyan"
                      aria-hidden="true"
                    />
                    <span>Before That</span>
                  </>
                )}
              </motion.button>
            )}
          </div>

          {/* Animated Body: Queue vs Vibe Note */}
          <div className="relative z-10 mt-6">
            <AnimatePresence mode="wait">
              {showQueue && recentTracks.length > 0 ? (
                <motion.div
                  key="queue"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2 max-w-sm"
                >
                  <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400 dark:text-zinc-500 mb-2">
                    BEFORE THAT
                  </p>
                  {recentTracks.map((tr, idx) => (
                    <motion.div
                      key={`${tr.title}-${tr.artist}-${idx}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06, duration: 0.25 }}
                      className="group/item flex items-center gap-3 p-1.5 -mx-1.5 rounded-xl hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors"
                    >
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 shadow-xs no-drag">
                        <Image
                          src={resolveCover(tr.image)}
                          alt={`${tr.title} cover art`}
                          fill
                          draggable={false}
                          onError={() => handleImageError(tr.image)}
                          className="object-cover transition-transform duration-300 group-hover/item:scale-110 no-drag"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        {tr.url ? (
                          <a
                            href={tr.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-sm font-semibold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-twilight-cyan truncate transition-colors"
                          >
                            {tr.title}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {tr.title}
                          </p>
                        )}
                        <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                          {tr.artist} &bull; {tr.playedAt}
                        </p>
                      </div>
                      {tr.url && (
                        <ArrowUpRight
                          className="w-3.5 h-3.5 shrink-0 text-slate-400 opacity-0 group-hover/item:opacity-100 group-hover/item:text-cyan-600 dark:group-hover/item:text-twilight-cyan transition-all"
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="note"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-[235px] space-y-3"
                >
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    Late-night coding fueled by anime OSTs, lo-fi instrumentals,
                    and indie melodies. Powered by ListenBrainz &amp; Spotify.
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPlaying
                          ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"
                          : "bg-slate-400 dark:bg-zinc-600"
                      }`}
                    />
                    <span>
                      {isPlaying ? "Live Scrobble" : "Recently Played"}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Animated Turntable Deck */}
          <motion.div
            aria-hidden="true"
            animate={
              showQueue
                ? { x: 42, y: 28, scale: 0.9, opacity: 0.3 }
                : { x: 0, y: 0, scale: 1, opacity: 1 }
            }
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="pointer-events-none no-drag absolute -right-10 -bottom-12 w-56 h-56 sm:w-64 sm:h-64 rounded-3xl border border-slate-200/90 dark:border-white/10 bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/90 dark:from-[#181922] dark:via-[#12131a] dark:to-[#0d0e14] p-4 shadow-lg dark:shadow-2xl transition-colors duration-500"
          >
            {/* Deck Power / Playback LED */}
            <div className="flex items-center gap-1.5">
              <div
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  isPlaying
                    ? "bg-cyan-500 dark:bg-twilight-cyan shadow-[0_0_10px_#38bdf8]"
                    : "bg-slate-300 dark:bg-zinc-600"
                }`}
              />
              <div className="w-6 h-1 rounded-full bg-slate-300/80 dark:bg-white/10" />
            </div>

            {/* Animated Tonearm (swings onto the grooves when playing) */}
            <motion.div
              animate={{ rotate: isPlaying ? 23 : 2 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              style={{ transformOrigin: "50% 6px" }}
              className="absolute top-3.5 right-4 z-20 flex flex-col items-center"
            >
              {/* Pivot Base */}
              <span className="w-4 h-4 rounded-full border border-slate-300 dark:border-white/20 bg-slate-200 dark:bg-zinc-800 shadow-inner flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-zinc-400" />
              </span>
              {/* Arm Shaft */}
              <span className="w-0.5 h-20 sm:h-24 bg-gradient-to-b from-slate-400 to-slate-500 dark:from-zinc-400 dark:to-zinc-500 -mt-1" />
              {/* Stylus Headshell */}
              <span className="w-2.5 h-4 -mt-0.5 rounded-xs bg-slate-700 dark:bg-zinc-300 rotate-12 shadow-sm" />
            </motion.div>

            {/* Vinyl Platter */}
            <div className="relative mx-auto mt-1 w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1 bg-slate-200/80 dark:bg-black/40 shadow-inner transition-transform duration-500 ease-out group-hover:scale-[1.03]">
              <div
                className={`relative w-full h-full rounded-full bg-[radial-gradient(circle,#1e1e26_36%,#111116_38%,#282832_42%,#101015_48%,#22222b_55%,#0e0e13_70%)] border border-slate-400/30 dark:border-white/10 flex items-center justify-center shadow-md ${
                  isPlaying ? "animate-vinyl" : ""
                }`}
              >
                {/* Subtle Specular Vinyl Sheen */}
                <div
                  className="absolute inset-0 rounded-full opacity-25 dark:opacity-20"
                  style={{
                    background:
                      "conic-gradient(from 45deg, transparent 0deg, rgba(255,255,255,0.45) 35deg, transparent 70deg, transparent 180deg, rgba(255,255,255,0.35) 215deg, transparent 250deg)",
                  }}
                />

                {/* Center Album Art Label */}
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-zinc-800 shadow-md no-drag">
                  <Image
                    src={resolveCover(currentTrack.image)}
                    alt=""
                    fill
                    draggable={false}
                    onError={() => handleImageError(currentTrack.image)}
                    className="object-cover no-drag"
                  />
                </div>

                {/* Spindle */}
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200 dark:bg-zinc-900 border border-slate-500 dark:border-white/30 absolute shadow-xs" />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Chess Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="lg:col-span-6 relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0D111E]/95 p-6 sm:p-7 min-h-[320px] flex flex-col justify-between shadow-xl group"
        >
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 mb-5">
            <Image
              src="/images/hobbies/chess.png"
              alt="Twilight glass chessboard on a balcony overlooking starry city lights"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/65 text-twilight-amber backdrop-blur-md border border-white/10">
              <Crown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chess.com</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Chess Tactician
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Sharpening pattern recognition &amp; endgame calculation one
                match at a time.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {chess?.rapid && (
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-cyan-500/10 text-cyan-700 dark:text-twilight-cyan border border-cyan-500/20">
                    Rapid: {chess.rapid}
                  </span>
                )}
                {chess?.blitz && (
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-amber-500/10 text-amber-700 dark:text-twilight-amber border border-amber-500/20">
                    Blitz: {chess.blitz}
                  </span>
                )}
                {!chess?.rapid && !chess?.blitz && (
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                    @{siteConfig.socials.chessHandle}
                  </span>
                )}
              </div>
            </div>

            <a
              href={siteConfig.socials.chess}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas text-xs font-semibold shrink-0 hover:opacity-90"
            >
              <span>Challenge Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Cinephile Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="lg:col-span-12 relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0D111E]/95 p-6 sm:p-7 grid md:grid-cols-12 gap-6 items-center shadow-xl group"
        >
          <div className="md:col-span-5 relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <Image
              src="/images/hobbies/cinema.png"
              alt="Open-air twilight rooftop cinema under a glowing comet sky"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-twilight-sakura">
              <Clapperboard className="w-4 h-4" aria-hidden="true" />
              <span>Cinephile</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Stories, Cinematography &amp; Anime Worlds
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Big fan of visually expressive cinema and Makoto Shinkai&apos;s
              atmosphere—the inspiration behind this entire portfolio&apos;s
              twilight theme.
            </p>
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-white/[0.04] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeFilm.title}
                </p>
                <p className="text-[11px] font-mono text-cyan-600 dark:text-twilight-cyan mt-0.5">
                  {activeFilm.meta}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                  &ldquo;{activeFilm.quote}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFilmIdx((i) => (i + 1) % cinemaPicks.length)}
                className="shrink-0 px-3.5 py-2 rounded-full border border-slate-300 dark:border-white/15 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-twilight-sakura transition-colors"
              >
                Next Pick ({filmIdx + 1}/{cinemaPicks.length})
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
