"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface AnimatedAvatarProps {
  size?: "sm" | "lg" | "xl";
}

export function AnimatedAvatar({ size = "xl" }: AnimatedAvatarProps) {
  const outerRing =
    size === "xl"
      ? "w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[356px] lg:h-[356px]"
      : size === "lg"
      ? "w-60 h-60 sm:w-64 sm:h-64"
      : "w-28 h-28";

  const avatarSize =
    size === "xl"
      ? "w-60 h-60 sm:w-72 sm:h-72 lg:w-[304px] lg:h-[304px]"
      : size === "lg"
      ? "w-48 h-48 sm:w-56 sm:h-56"
      : "w-24 h-24";

  return (
    <div className="relative inline-flex items-center justify-center no-drag">
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className={`pointer-events-none absolute rounded-full border border-dashed border-twilight-cyan/45 ${outerRing}`}
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className={`pointer-events-none absolute rounded-full border border-dotted border-twilight-sakura/30 scale-105 ${outerRing}`}
      />

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.02 }}
        className="relative rounded-full p-1.5 bg-gradient-to-tr from-twilight-cyan/55 via-twilight-sakura/35 to-twilight-amber/45 shadow-2xl no-drag"
      >
        <div
          className={`relative overflow-hidden rounded-full border-2 border-dashed border-twilight-cord/85 p-1.5 bg-twilight-card ${avatarSize}`}
        >
          <div className="relative w-full h-full overflow-hidden rounded-full no-drag">
            <Image
              src="/images/avatar/chirag-anime.png"
              alt="Chirag Tyagi illustrated in Your Name twilight anime style"
              fill
              priority={size !== "sm"}
              draggable={false}
              className="object-cover transition-transform duration-500 hover:scale-105 no-drag"
            />
          </div>
        </div>
       
      </motion.div>
    </div>
  );
}
