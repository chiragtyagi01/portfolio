import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Message Sent",
  description: "Thank you for reaching out to Chirag Tyagi.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-400" aria-hidden="true" />
      <h1 className="font-serif text-4xl sm:text-5xl text-slate-900 dark:text-white">
        Message received!
      </h1>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
        Thanks for writing in. I&apos;ll read your note and get back to you within 48 hours.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
