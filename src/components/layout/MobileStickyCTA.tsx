"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown, FolderKanban, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MobileStickyCTA() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-30">
      <div className="flex items-center justify-around rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-twilight-card/90 backdrop-blur-xl py-2 px-2 shadow-xl">
        <Link
          href="/projects"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
        >
          <FolderKanban className="w-4 h-4 text-twilight-cyan" aria-hidden="true" />
          <span>Projects</span>
        </Link>
        <a
          href={siteConfig.resumePath}
          download
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
        >
          <FileDown className="w-4 h-4 text-twilight-amber" aria-hidden="true" />
          <span>Resume</span>
        </a>
        <Link
          href="/contact"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-twilight-cyan to-sky-500 text-twilight-canvas shadow-sm"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Contact</span>
        </Link>
      </div>
    </div>
  );
}
