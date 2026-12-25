import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
      <p className="text-xs font-mono uppercase tracking-[0.3em] text-twilight-sakura">
        Error 404
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl text-slate-900 dark:text-white">
        Lost in <span className="italic text-twilight-cyan">twilight</span>
      </h1>
      <p className="text-base text-slate-600 dark:text-slate-400 max-w-md mx-auto">
        The page you were searching for has drifted past the horizon. Let&apos;s bring you back to the homepage.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-twilight-cyan to-sky-500 text-twilight-canvas text-sm font-semibold shadow-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
