export function PageSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse space-y-8" aria-busy="true" aria-label="Loading content">
      <div className="h-10 w-2/3 max-w-md rounded-xl bg-slate-200 dark:bg-slate-800/70" />
      <div className="h-5 w-1/2 max-w-lg rounded-lg bg-slate-200 dark:bg-slate-800/50" />
      <div className="grid md:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-2xl border border-slate-200 dark:border-twilight-border bg-white dark:bg-twilight-card p-4 space-y-4">
            <div className="aspect-video w-full rounded-xl bg-slate-200 dark:bg-slate-800/70" />
            <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-slate-800/70" />
            <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
