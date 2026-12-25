"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-[#070A16] text-white p-6">
        <div className="text-center space-y-4 max-w-md">
          <h1 className="text-3xl font-bold">Application Error</h1>
          <p className="text-sm text-slate-400">
            Please refresh the page to continue.
          </p>
          <button
            type="button"
            onClick={reset}
            className="px-5 py-2.5 rounded-full bg-[#5CE1FF] text-[#070A16] text-sm font-semibold"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
