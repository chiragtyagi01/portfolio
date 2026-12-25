"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Copy,
  CornerDownLeft,
  FileDown,
  FileText,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { copyToClipboard } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const openExternal = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    onOpenChange(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] sm:pt-[15vh] px-4 bg-slate-950/65 backdrop-blur-md"
          onClick={() => onOpenChange(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          <motion.div
            key="command-palette-panel"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            data-lenis-prevent
            className="relative w-full max-w-xl rounded-3xl border border-slate-200/80 dark:border-white/15 bg-white/95 dark:bg-[#0b1022]/95 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.65)] backdrop-blur-xl overflow-hidden no-drag"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle twilight top accent line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-twilight-cyan/70 to-twilight-sakura/70"
            />

            <Command label="Global Command Menu" loop>
              {/* Search Header */}
              <div className="flex items-center gap-3 px-4 border-b border-slate-200/80 dark:border-white/10">
                <Search
                  className="w-4 h-4 shrink-0 text-slate-400 dark:text-twilight-cyan/80"
                  aria-hidden="true"
                />
                <Command.Input
                  autoFocus
                  placeholder="Type a command, page, or project..."
                  className="w-full py-4 text-sm bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command palette"
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-white/10 text-[10px] font-mono bg-slate-100/80 dark:bg-white/5 text-slate-500 dark:text-slate-300 hover:border-twilight-cyan/50 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  <span>ESC</span>
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable List (mouse-wheel enabled, scrollbar hidden) */}
              <Command.List
                data-lenis-prevent
                className="max-h-[min(60vh,380px)] overflow-y-auto overscroll-contain no-scrollbar p-2.5 space-y-2 text-sm"
              >
                <Command.Empty className="py-10 text-center text-slate-500 dark:text-slate-400 text-xs font-mono">
                  No matching commands found.
                </Command.Empty>

                <Command.Group
                  heading="Navigation"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-slate-400 dark:[&_[cmdk-group-heading]]:text-slate-500"
                >
                  <PaletteItem
                    icon={Home}
                    label="Home"
                    subtitle="Hero & Bento showcase"
                    shortcut="G H"
                    onSelect={() => go("/")}
                  />
                  <PaletteItem
                    icon={User}
                    label="About & Hobbies"
                    subtitle="Bio, photo stack, music & chess"
                    shortcut="G A"
                    onSelect={() => go("/about")}
                  />
                  <PaletteItem
                    icon={Briefcase}
                    label="Work & Credentials"
                    subtitle="Skills, education & resume"
                    shortcut="G W"
                    onSelect={() => go("/work")}
                  />
                  <PaletteItem
                    icon={FolderKanban}
                    label="Projects"
                    subtitle="Full-stack case studies"
                    shortcut="G P"
                    onSelect={() => go("/projects")}
                  />
                  <PaletteItem
                    icon={FileText}
                    label="Blog"
                    subtitle="Hashnode articles & notes"
                    shortcut="G B"
                    onSelect={() => go("/blog")}
                  />
                  <PaletteItem
                    icon={Mail}
                    label="Contact Me"
                    subtitle="Send a postcard message"
                    shortcut="G C"
                    onSelect={() => go("/contact")}
                  />
                </Command.Group>

                <Command.Separator className="h-px bg-slate-200/70 dark:bg-white/10 mx-2" />

                <Command.Group
                  heading="Featured Projects"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-slate-400 dark:[&_[cmdk-group-heading]]:text-slate-500"
                >
                  {featuredProjects.map((p) => (
                    <PaletteItem
                      key={p.slug}
                      icon={Sparkles}
                      label={p.title}
                      subtitle={p.shortTagline}
                      onSelect={() => go(`/projects/${p.slug}`)}
                    />
                  ))}
                </Command.Group>

                <Command.Separator className="h-px bg-slate-200/70 dark:bg-white/10 mx-2" />

                <Command.Group
                  heading="Quick Actions"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-slate-400 dark:[&_[cmdk-group-heading]]:text-slate-500"
                >
                  <PaletteItem
                    icon={resolvedTheme === "dark" ? Sun : Moon}
                    label={`Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Theme`}
                    subtitle="Toggle Kataware-doki / Comet Night"
                    shortcut="T"
                    onSelect={() => {
                      setTheme(resolvedTheme === "dark" ? "light" : "dark");
                      onOpenChange(false);
                    }}
                  />
                  <PaletteItem
                    icon={Copy}
                    label="Copy Email Address"
                    subtitle={siteConfig.email}
                    onSelect={() => {
                      copyToClipboard(siteConfig.email);
                      onOpenChange(false);
                    }}
                  />
                  <PaletteItem
                    icon={FileDown}
                    label="Download Resume PDF"
                    subtitle="Open Chirag Tyagi CV"
                    shortcut="R"
                    onSelect={() => openExternal(siteConfig.resumePath)}
                  />
                </Command.Group>

                <Command.Separator className="h-px bg-slate-200/70 dark:bg-white/10 mx-2" />

                <Command.Group
                  heading="Socials"
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.18em] [&_[cmdk-group-heading]]:text-slate-400 dark:[&_[cmdk-group-heading]]:text-slate-500"
                >
                  <PaletteItem
                    icon={Github}
                    label="GitHub"
                    subtitle="@chiragtyagi01"
                    onSelect={() => openExternal(siteConfig.socials.github)}
                  />
                  <PaletteItem
                    icon={Linkedin}
                    label="LinkedIn"
                    subtitle="/in/ichiragtyagi"
                    onSelect={() => openExternal(siteConfig.socials.linkedin)}
                  />
                </Command.Group>
              </Command.List>

              {/* Footer Hints */}
              <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] text-[10px] font-mono text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                      &uarr;&darr;
                    </kbd>
                    <span>Navigate</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                      &crarr;
                    </kbd>
                    <span>Select</span>
                  </span>
                </div>
                <span className="text-slate-400 dark:text-slate-500">
                  Scroll or type to filter
                </span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PaletteItem({
  icon: Icon,
  label,
  subtitle,
  shortcut,
  onSelect,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  subtitle?: string;
  shortcut?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={`${label} ${subtitle ?? ""}`}
      onSelect={onSelect}
      className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl cursor-pointer border border-transparent text-slate-700 dark:text-slate-200 transition-all aria-selected:bg-slate-100/90 dark:aria-selected:bg-white/[0.07] aria-selected:border-slate-200/80 dark:aria-selected:border-white/10 aria-selected:text-slate-900 dark:aria-selected:text-white"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 text-cyan-600 dark:text-twilight-cyan group-aria-selected:bg-cyan-500/15 group-aria-selected:border-twilight-cyan/40 transition-colors shrink-0">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{label}</p>
          {subtitle && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {shortcut && (
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded-md border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400">
            {shortcut}
          </kbd>
        )}
        <CornerDownLeft
          className="w-3.5 h-3.5 text-twilight-cyan opacity-0 group-aria-selected:opacity-100 transition-opacity"
          aria-hidden="true"
        />
      </div>
    </Command.Item>
  );
}
