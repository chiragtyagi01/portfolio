"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";
import { copyToClipboard } from "@/lib/utils";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(siteConfig.email);
    if (ok) {
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={
        copied
          ? "Email address copied"
          : `Copy email address ${siteConfig.email}`
      }
      className={`group relative inline-flex items-center gap-3 pl-2.5 pr-5 py-2 rounded-full text-sm font-medium border backdrop-blur-md transition-all duration-300 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
        copied
          ? "border-emerald-500/50 bg-emerald-500/10 dark:bg-emerald-500/15 shadow-sm shadow-emerald-500/10"
          : "border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-twilight-card/80 hover:border-twilight-cyan/80 hover:shadow-md hover:shadow-twilight-cyan/10"
      }`}
    >
      {/* Animated Icon Badge */}
      <span
        className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
          copied
            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
            : "bg-twilight-cyan/10 text-twilight-cyan group-hover:bg-twilight-cyan/20"
        }`}
        aria-hidden="true"
      >
        <Copy
          className={`w-3.5 h-3.5 transition-all duration-300 ${
            copied
              ? "scale-0 rotate-12 opacity-0"
              : "scale-100 rotate-0 opacity-100 group-hover:scale-110"
          }`}
        />
        <Check
          className={`w-3.5 h-3.5 absolute transition-all duration-300 ${
            copied
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 -rotate-12 opacity-0"
          }`}
        />
      </span>

      {/* Zero-Layout-Shift Sliding Text */}
      <span className="relative overflow-hidden text-left">
        <span
          className={`block truncate max-w-[210px] sm:max-w-none text-slate-800 dark:text-slate-200 transition-all duration-300 ${
            copied ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {siteConfig.email}
        </span>

        <span
          aria-live="polite"
          className={`absolute inset-0 flex items-center text-emerald-600 dark:text-emerald-400 transition-all duration-300 ${
            copied ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          Email Copied!
        </span>
      </span>
    </button>
  );
}
