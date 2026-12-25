"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { siteConfig } from "@/data/site";

export function useKeyboardShortcuts(onOpenPalette: () => void) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const gPressedAt = useRef<number>(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenPalette();
        return;
      }

      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      const now = Date.now();

      if (key === "g") {
        gPressedAt.current = now;
        return;
      }

      if (now - gPressedAt.current < 1000) {
        gPressedAt.current = 0;
        const routes: Record<string, string> = {
          h: "/",
          a: "/about",
          w: "/work",
          p: "/projects",
          b: "/blog",
          c: "/contact",
        };
        if (routes[key]) {
          e.preventDefault();
          router.push(routes[key]);
          return;
        }
      }

      if (key === "t") {
        e.preventDefault();
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
      } else if (key === "r") {
        e.preventDefault();
        window.open(siteConfig.resumePath, "_blank", "noopener,noreferrer");
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onOpenPalette, resolvedTheme, router, setTheme]);
}
