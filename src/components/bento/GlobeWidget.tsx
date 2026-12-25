"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { useTheme } from "next-themes";

export function GlobeWidget() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let phi = 1.25;
    const isDark = resolvedTheme !== "light";

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: 520,
      height: 520,
      phi,
      theta: 0.25,
      dark: isDark ? 1 : 0,
      diffuse: 1.2,
      mapSamples: 14000,
      mapBrightness: isDark ? 6 : 4,
      baseColor: isDark ? [0.12, 0.16, 0.3] : [0.85, 0.9, 1],
      markerColor: [0.36, 0.88, 1],
      glowColor: isDark ? [0.22, 0.32, 0.65] : [0.7, 0.82, 1],
      markers: [{ location: [28.6061, 77.4344], size: 0.08 }], // Greater Noida, India
      onRender: (state) => {
        state.phi = phi;
        phi += 0.004;
      },
    });

    return () => globe.destroy();
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      width={520}
      height={520}
      aria-label="Interactive globe highlighting Greater Noida, India"
      className="w-64 h-64 sm:w-72 sm:h-72 object-contain opacity-95"
    />
  );
}
