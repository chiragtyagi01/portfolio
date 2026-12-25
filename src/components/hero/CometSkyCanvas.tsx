"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface Star {
  x: number;
  y: number;
  r: number;
  a: number;
  twinkle: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  alpha: number;
  speed: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Cloud {
  x: number;
  y: number;
  r: number;
  scale: number;
  speed: number;
  opacity: number;
}

interface DustParticle {
  t: number;
  speed: number;
  offsetX: number;
  offsetY: number;
  r: number;
  alpha: number;
  color: string;
}

interface CometSkyCanvasProps {
  mode?: "full" | "sky-only" | "comet-only";
  className?: string;
}

export function CometSkyCanvas({
  mode = "full",
  className,
}: CometSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawSky = mode === "full" || mode === "sky-only";
    const drawComet = mode === "full" || mode === "comet-only";

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = e.clientY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // Rich starfield
    const starColors = [
      "#ffffff",
      "#e0f2fe",
      "#bae6fd",
      "#fce7f3",
      "#fbcfe8",
      "#ffffff",
    ];
    const stars: Star[] = drawSky
      ? Array.from({ length: 140 }, () => ({
          x: Math.random(),
          y: Math.random() * 0.9,
          r: Math.random() * 1.3 + 0.35,
          a: Math.random() * 0.6 + 0.2,
          twinkle: Math.random() * 0.02 + 0.005,
          phase: Math.random() * Math.PI * 2,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        }))
      : [];

    // Occasional shooting stars
    const shootingStars: ShootingStar[] = [];
    const spawnShootingStar = () => {
      if (shootingStars.length > 3 || Math.random() > 0.4) return;
      const startFromTop = Math.random() > 0.4;

      const x = startFromTop ? Math.random() * 0.6 + 0.1 : 0.05;
      const y = startFromTop ? 0.05 : Math.random() * 0.3 + 0.05;
      const angle = Math.PI * (0.12 + Math.random() * 0.15);
      const speed = Math.random() * 12 + 10;

      shootingStars.push({
        x: x * width,
        y: y * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: Math.random() * 50 + 40,
        alpha: 0,
        speed,
        life: 0,
        maxLife: Math.floor(Math.random() * 30 + 35),
        color: Math.random() > 0.4 ? "#38bdf8" : "#f472b6",
      });
    };

    // Stardust & ember particles trailing opposite to the comet's direction (head -> tail)
    const stardust: DustParticle[] = drawComet
      ? Array.from({ length: 130 }, (_, i) => ({
          t: Math.random(),
          speed: Math.random() * 0.0022 + 0.0008,
          offsetX: (Math.random() - 0.5) * 32,
          offsetY: (Math.random() - 0.5) * 32,
          r: Math.random() * 1.4 + 0.35,
          alpha: Math.random() * 0.75 + 0.25,
          color: i % 5 === 0 ? "#fb923c" : i % 3 === 0 ? "#f472b6" : "#a5f3fc",
        }))
      : [];

    // Backlit anime clouds framing the sides and midground
    const clouds: Cloud[] = drawSky
      ? [
          {
            x: 0.12,
            y: 0.28,
            r: 85,
            scale: 1.0,
            speed: 0.00002,
            opacity: 0.35,
          },
          {
            x: 0.24,
            y: 0.18,
            r: 110,
            scale: 0.8,
            speed: 0.000015,
            opacity: 0.25,
          },
          {
            x: 0.68,
            y: 0.42,
            r: 130,
            scale: 1.1,
            speed: 0.000025,
            opacity: 0.3,
          },
          {
            x: 0.88,
            y: 0.22,
            r: 95,
            scale: 0.9,
            speed: 0.000018,
            opacity: 0.28,
          },
          {
            x: 0.94,
            y: 0.55,
            r: 120,
            scale: 1.2,
            speed: 0.000022,
            opacity: 0.32,
          },
        ]
      : [];

    // Helper: quadratic Bézier point calculation
    const getQuadPoint = (
      p0x: number,
      p0y: number,
      cpx: number,
      cpy: number,
      p1x: number,
      p1y: number,
      u: number,
    ) => {
      const inv = 1 - u;
      return {
        x: inv * inv * p0x + 2 * inv * u * cpx + u * u * p1x,
        y: inv * inv * p0y + 2 * inv * u * cpy + u * u * p1y,
      };
    };

    // Helper: smoothly tapered ribbon along a quadratic Bézier curve (u = 0 head -> u = 1 fading tail)
    const drawTaperedRibbon = (
      p0x: number,
      p0y: number,
      cpx: number,
      cpy: number,
      p1x: number,
      p1y: number,
      widthAtHead: number,
      widthAtMid: number,
      widthAtTail: number,
      grad: CanvasGradient,
      steps = 44,
    ) => {
      const left: { x: number; y: number }[] = [];
      const right: { x: number; y: number }[] = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const pt = getQuadPoint(p0x, p0y, cpx, cpy, p1x, p1y, u);

        const dx = 2 * (1 - u) * (cpx - p0x) + 2 * u * (p1x - cpx);
        const dy = 2 * (1 - u) * (cpy - p0y) + 2 * u * (p1y - cpy);
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const halfW =
          u < 0.35
            ? widthAtHead + (widthAtMid - widthAtHead) * (u / 0.35)
            : widthAtMid * (1 - (u - 0.35) / 0.65) +
              widthAtTail * ((u - 0.35) / 0.65);

        left.push({ x: pt.x + nx * halfW, y: pt.y + ny * halfW });
        right.push({ x: pt.x - nx * halfW, y: pt.y - ny * halfW });
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(left[0].x, left[0].y);
      for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y);
      for (let i = right.length - 1; i >= 0; i--)
        ctx.lineTo(right[i].x, right[i].y);
      ctx.closePath();
      ctx.fill();
    };

    let t = 0;
    let rafId = 0;

    const draw = () => {
      const isDark = resolvedTheme !== "light";

      // Smooth mouse parallax
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const px = (mouse.x - 0.5) * 22;
      const py = (mouse.y - 0.5) * 14;

      ctx.clearRect(0, 0, width, height);

      if (drawSky) {
        // 1. Deep twilight sky background
        const skyGrad = ctx.createLinearGradient(0, 0, width * 0.3, height);
        if (isDark) {
          skyGrad.addColorStop(0, "#030712");
          skyGrad.addColorStop(0.4, "#06122d");
          skyGrad.addColorStop(0.75, "#0b2046");
          skyGrad.addColorStop(1, "#0a1b38");
        } else {
          skyGrad.addColorStop(0, "#dbeafe");
          skyGrad.addColorStop(0.5, "#eff6ff");
          skyGrad.addColorStop(1, "#f8fafc");
        }
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, width, height);

        // Cosmic nebula wash
        const nebula = ctx.createRadialGradient(
          width * 0.65,
          height * 0.2,
          10,
          width * 0.65,
          height * 0.2,
          Math.max(width, height) * 0.6,
        );
        if (isDark) {
          nebula.addColorStop(0, "rgba(79, 70, 229, 0.24)");
          nebula.addColorStop(0.4, "rgba(168, 85, 247, 0.12)");
          nebula.addColorStop(0.8, "rgba(13, 148, 136, 0.04)");
          nebula.addColorStop(1, "rgba(3, 7, 18, 0)");
        } else {
          nebula.addColorStop(0, "rgba(14, 165, 233, 0.15)");
          nebula.addColorStop(0.6, "rgba(232, 121, 249, 0.08)");
          nebula.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = nebula;
        ctx.fillRect(0, 0, width, height);

        // 2. Twinkling stars
        for (const s of stars) {
          const alpha = s.a + Math.sin(t * s.twinkle * 5 + s.phase) * 0.22;
          ctx.globalAlpha = Math.max(
            0.08,
            Math.min(1, isDark ? alpha : alpha * 0.4),
          );
          ctx.fillStyle = isDark ? s.color : "#2563eb";
          ctx.beginPath();
          ctx.arc(
            s.x * width + px * s.r * 0.2,
            s.y * height + py * s.r * 0.2,
            s.r,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 3. Occasional shooting stars
        if (!prefersReduced && t % 120 === 0) {
          spawnShootingStar();
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const s = shootingStars[i];
          s.life++;

          if (s.life < 8) {
            s.alpha = s.life / 8;
          } else if (s.life > s.maxLife - 10) {
            s.alpha = (s.maxLife - s.life) / 10;
          } else {
            s.alpha = 1;
          }

          s.x += s.vx;
          s.y += s.vy;

          if (s.life >= s.maxLife) {
            shootingStars.splice(i, 1);
            continue;
          }

          const clampedAlpha = Math.max(0, Math.min(1, s.alpha));
          const angle = Math.atan2(s.vy, s.vx);
          const tailX = s.x - Math.cos(angle) * s.length;
          const tailY = s.y - Math.sin(angle) * s.length;

          const starGrad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
          starGrad.addColorStop(0, `rgba(255, 255, 255, ${clampedAlpha})`);
          starGrad.addColorStop(
            0.3,
            s.color +
              Math.floor(clampedAlpha * 255)
                .toString(16)
                .padStart(2, "0"),
          );
          starGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = starGrad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${clampedAlpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (drawComet) {
        // 4. Comet Tiamat - Concept 2 Angle (arcs cleanly between headline & avatar)
        const headX = width * 0.505 + px * 0.55;
        const headY = height * 0.61 + py * 0.55;
        const ctrlX = width * 0.58 + px * 0.4;
        const ctrlY = height * 0.14 + py * 0.4;
        const tailX = width * 0.94 + px * 0.2;
        const tailY = -height * 0.08 + py * 0.2;

        ctx.save();
        ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";

        // Diminishing outer violet/cyan atmospheric aura
        const auraGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        auraGrad.addColorStop(
          0,
          isDark ? "rgba(56, 189, 248, 0.22)" : "rgba(56, 189, 248, 0.12)",
        );
        auraGrad.addColorStop(
          0.35,
          isDark ? "rgba(168, 85, 247, 0.20)" : "rgba(168, 85, 247, 0.10)",
        );
        auraGrad.addColorStop(
          0.75,
          isDark ? "rgba(99, 102, 241, 0.08)" : "rgba(99, 102, 241, 0.04)",
        );
        auraGrad.addColorStop(1, "rgba(99, 102, 241, 0)");
        drawTaperedRibbon(
          headX,
          headY,
          ctrlX + 6,
          ctrlY + 6,
          tailX,
          tailY,
          3,
          14,
          0,
          auraGrad,
        );

        // Soft magenta-pink inner wake
        const magGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        magGrad.addColorStop(
          0,
          isDark ? "rgba(103, 232, 249, 0.55)" : "rgba(14, 165, 233, 0.35)",
        );
        magGrad.addColorStop(
          0.32,
          isDark ? "rgba(236, 72, 153, 0.42)" : "rgba(236, 72, 153, 0.22)",
        );
        magGrad.addColorStop(
          0.78,
          isDark ? "rgba(139, 92, 246, 0.15)" : "rgba(139, 92, 246, 0.08)",
        );
        magGrad.addColorStop(1, "rgba(139, 92, 246, 0)");
        drawTaperedRibbon(
          headX,
          headY,
          ctrlX + 3,
          ctrlY + 4,
          tailX,
          tailY,
          2,
          6.5,
          0,
          magGrad,
        );

        // Tapered electric cyan-white core
        const coreGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        coreGrad.addColorStop(
          0,
          isDark ? "rgba(240, 253, 255, 0.92)" : "rgba(14, 165, 233, 0.85)",
        );
        coreGrad.addColorStop(
          0.28,
          isDark ? "rgba(103, 232, 249, 0.78)" : "rgba(56, 189, 248, 0.55)",
        );
        coreGrad.addColorStop(
          0.7,
          isDark ? "rgba(56, 189, 248, 0.22)" : "rgba(56, 189, 248, 0.1)",
        );
        coreGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
        drawTaperedRibbon(
          headX,
          headY,
          ctrlX,
          ctrlY,
          tailX,
          tailY,
          1.4,
          2.8,
          0,
          coreGrad,
        );

        // 5. Split fiery fragment (branches from upper-mid arc, curves down-right of main head)
        const splitPt = getQuadPoint(
          headX,
          headY,
          ctrlX,
          ctrlY,
          tailX,
          tailY,
          0.46,
        );
        const fragHeadX = headX + width * 0.042;
        const fragHeadY = headY + height * 0.025;
        const fragCtrlX = splitPt.x - width * 0.022;
        const fragCtrlY = (splitPt.y + fragHeadY) * 0.48;

        const splitGrad = ctx.createLinearGradient(
          fragHeadX,
          fragHeadY,
          splitPt.x,
          splitPt.y,
        );
        splitGrad.addColorStop(0, "rgba(255, 138, 76, 0.9)");
        splitGrad.addColorStop(0.3, "rgba(244, 63, 94, 0.6)");
        splitGrad.addColorStop(0.75, "rgba(192, 132, 252, 0.25)");
        splitGrad.addColorStop(1, "rgba(103, 232, 249, 0)");
        drawTaperedRibbon(
          fragHeadX,
          fragHeadY,
          fragCtrlX,
          fragCtrlY,
          splitPt.x,
          splitPt.y,
          1.1,
          2.2,
          0,
          splitGrad,
          28,
        );

        // Soft multi-toned glow on main comet head
        const headGlow = ctx.createRadialGradient(
          headX,
          headY,
          0,
          headX,
          headY,
          22,
        );
        headGlow.addColorStop(0, "rgba(255, 255, 255, 0.85)");
        headGlow.addColorStop(
          0.25,
          isDark ? "rgba(103, 232, 249, 0.55)" : "rgba(14, 165, 233, 0.4)",
        );
        headGlow.addColorStop(
          0.6,
          isDark ? "rgba(192, 132, 252, 0.2)" : "rgba(192, 132, 252, 0.1)",
        );
        headGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(headX, headY, 22, 0, Math.PI * 2);
        ctx.fill();

        // Soft fiery glow on split fragment head
        const fragGlow = ctx.createRadialGradient(
          fragHeadX,
          fragHeadY,
          0,
          fragHeadX,
          fragHeadY,
          15,
        );
        fragGlow.addColorStop(0, "rgba(255, 247, 237, 0.85)");
        fragGlow.addColorStop(0.3, "rgba(251, 146, 60, 0.6)");
        fragGlow.addColorStop(0.65, "rgba(244, 63, 94, 0.25)");
        fragGlow.addColorStop(1, "rgba(244, 63, 94, 0)");
        ctx.fillStyle = fragGlow;
        ctx.beginPath();
        ctx.arc(fragHeadX, fragHeadY, 15, 0, Math.PI * 2);
        ctx.fill();

        // Sparkling dust trailing away from both heads (u: 0 -> 1)
        for (let i = 0; i < stardust.length; i++) {
          const p = stardust[i];
          if (!prefersReduced) {
            p.t = (p.t + p.speed) % 1;
          }

          const onFragment = i % 5 === 0;
          const pt = onFragment
            ? getQuadPoint(
                fragHeadX,
                fragHeadY,
                fragCtrlX,
                fragCtrlY,
                splitPt.x,
                splitPt.y,
                p.t,
              )
            : getQuadPoint(headX, headY, ctrlX, ctrlY, tailX, tailY, p.t);

          const spread = 0.18 + p.t * 1.65;
          const sx = pt.x + p.offsetX * spread;
          const sy = pt.y + p.offsetY * spread;
          const twinkle = 0.65 + 0.35 * Math.sin(t * 0.12 + i);
          const fade = Math.pow(1 - p.t, 1.35) * p.alpha * twinkle;

          ctx.fillStyle = isDark ? p.color : "rgba(37, 99, 235, 0.65)";
          ctx.globalAlpha = Math.max(0, Math.min(1, fade));
          ctx.beginPath();
          ctx.arc(sx, sy, p.r * (1 - p.t * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.restore();
      }

      if (drawSky) {
        // 6. Backlit anime clouds
        for (const c of clouds) {
          if (!prefersReduced) {
            c.x = (c.x + c.speed) % 1.2;
          }
          const cx = (c.x - 0.1) * width + px * 0.45;
          const cy = c.y * height + py * 0.45;
          const r = c.r * c.scale;

          const cloudGrad = ctx.createRadialGradient(
            cx - r * 0.2,
            cy - r * 0.2,
            r * 0.1,
            cx,
            cy,
            r,
          );
          if (isDark) {
            cloudGrad.addColorStop(0, "rgba(147, 197, 253, 0.2)");
            cloudGrad.addColorStop(0.5, "rgba(30, 58, 138, 0.15)");
            cloudGrad.addColorStop(1, "rgba(3, 7, 18, 0)");
          } else {
            cloudGrad.addColorStop(0, "rgba(255, 255, 255, 0.65)");
            cloudGrad.addColorStop(0.6, "rgba(219, 234, 254, 0.3)");
            cloudGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }

          ctx.fillStyle = cloudGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        t += 1;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [resolvedTheme, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        "absolute inset-0 w-full h-full pointer-events-none",
        className,
      )}
    />
  );
}
