"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <AlertTriangle className="w-10 h-10 mx-auto text-twilight-sakura" aria-hidden="true" />
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Something drifted off course
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        An unexpected error occurred while loading this page. Try again or return home.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas text-sm font-semibold"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 text-sm font-medium"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
