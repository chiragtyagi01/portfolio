import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PostcardForm } from "@/components/contact/PostcardForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for full-stack developer roles, startup collaborations, or technical inquiries.`,
};

export default function ContactPage() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="text-center space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
          Get in Touch
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl text-slate-900 dark:text-white leading-tight">
          Tell me what you&apos;re{" "}
          <span className="italic bg-gradient-to-r from-twilight-sakura via-rose-400 to-twilight-amber bg-clip-text text-transparent">
            building
          </span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          I reply within 48 hours, and I read every message.
        </p>

        <div className="flex justify-center pt-1">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/15 bg-white/90 dark:bg-twilight-card/90 text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-twilight-cyan transition-colors"
          >
            <Mail className="w-4 h-4 text-twilight-cyan" aria-hidden="true" />
            <span>{siteConfig.email}</span>
          </a>
        </div>
      </div>

      <PostcardForm />
    </section>
  );
}
