"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

export function MagneticButton({
  children,
  className,
  strength = 0.2,
  maxOffset = 10,
}: MagneticButtonProps) {
  const hitAreaRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.45 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = hitAreaRef.current?.getBoundingClientRect();
    if (!rect) return;

    const rawX = (e.clientX - rect.left - rect.width / 2) * strength;
    const rawY = (e.clientY - rect.top - rect.height / 2) * strength;

    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, rawX));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, rawY));

    x.set(clampedX);
    y.set(clampedY);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={hitAreaRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative inline-flex items-center justify-center no-drag", className)}
    >
      <motion.div
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
