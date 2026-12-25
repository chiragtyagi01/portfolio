"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Shuffle } from "lucide-react";

interface PhotoCard {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

const PHOTOS: PhotoCard[] = [
  {
    id: "studio",
    src: "/images/about/photo-1.png",
    alt: "Chirag Tyagi studio headshot in black hoodie",
    caption: "Greater Noida · Builder Mode",
    tag: "01 / 05",
  },
  {
    id: "jaipur",
    src: "/images/about/photo-2.png",
    alt: "Chirag Tyagi in front of Hawa Mahal architecture in Jaipur",
    caption: "Jaipur · Heritage & Golden Hour",
    tag: "02 / 05",
  },
  {
    id: "monochrome",
    src: "/images/about/photo-3.png",
    alt: "Black and white portrait of Chirag Tyagi in white linen shirt",
    caption: "Monochrome · Light & Shadow",
    tag: "03 / 05",
  },
  {
    id: "namaste",
    src: "/images/about/photo-4.png",
    alt: "Chirag Tyagi in formal shirt and tie greeting with namaste",
    caption: "Campus · Namaste & Good Vibes",
    tag: "04 / 05",
  },
  {
    id: "candid",
    src: "/images/about/photo-5.png",
    alt: "Black and white candid portrait of Chirag Tyagi",
    caption: "Late Night · Deep Work Energy",
    tag: "05 / 05",
  },
];

const CARD_TRANSFORMS = [
  { rotate: 0, x: 0, y: 0, scale: 1, opacity: 1 },
  { rotate: 5, x: 18, y: 8, scale: 0.95, opacity: 0.9 },
  { rotate: -5, x: -16, y: 14, scale: 0.9, opacity: 0.78 },
  { rotate: 8, x: 26, y: 20, scale: 0.85, opacity: 0.62 },
  { rotate: -8, x: -22, y: 24, scale: 0.8, opacity: 0.45 },
];

export function PhotoStack() {
  const [cards, setCards] = useState<PhotoCard[]>(PHOTOS);
  const [isPaused, setIsPaused] = useState(false);

  const cycleNext = useCallback(() => {
    setCards((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  }, []);

  const cyclePrev = useCallback(() => {
    setCards((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(cycleNext, 2500);
    return () => clearInterval(timer);
  }, [isPaused, cycleNext]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -300) {
      cycleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      cyclePrev();
    }
  };

  const activePhoto = cards[0];

  return (
    <div
      className="flex flex-col items-center gap-5 no-drag"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative w-[270px] sm:w-[300px] h-[360px] sm:h-[400px] no-drag">
        {cards.map((card, index) => {
          const isTop = index === 0;
          const styleSlot = CARD_TRANSFORMS[Math.min(index, CARD_TRANSFORMS.length - 1)];

          return (
            <motion.div
              key={card.id}
              style={{ zIndex: cards.length - index }}
              animate={{
                rotate: styleSlot.rotate,
                x: styleSlot.x,
                y: styleSlot.y,
                scale: styleSlot.scale,
                opacity: styleSlot.opacity,
              }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                mass: 0.7,
              }}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.45}
              whileDrag={{ scale: 1.03, rotate: -3, cursor: "grabbing" }}
              onDragEnd={isTop ? handleDragEnd : undefined}
              onClick={isTop ? cycleNext : undefined}
              className={`absolute inset-0 rounded-3xl overflow-hidden border-2 border-white/80 dark:border-white/15 bg-slate-900 shadow-2xl no-drag ${
                isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
              }`}
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                priority={index < 2}
                draggable={false}
                className="object-cover pointer-events-none no-drag"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 pt-12">
                <p className="text-[10px] font-mono uppercase tracking-widest text-twilight-cyan">
                  {card.tag}
                </p>
                <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  {card.caption}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous photo"
          className="p-2 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-twilight-cyan hover:text-twilight-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={cycleNext}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-[11px] font-mono text-slate-700 dark:text-slate-200 hover:border-twilight-sakura hover:text-twilight-sakura transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
        >
          <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Drag or Click ({activePhoto.tag})</span>
        </button>

        <button
          type="button"
          onClick={cycleNext}
          aria-label="Next photo"
          className="p-2 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-twilight-cyan hover:text-twilight-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
