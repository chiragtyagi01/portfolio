"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Paperclip, Send } from "lucide-react";
import { contactSchema, contactTopics, type ContactFormValues } from "@/lib/validation";
import { siteConfig } from "@/data/site";

export function PostcardForm() {
  const router = useRouter();
  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    topic: "Full-time role",
    message: "",
    bookCall: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues;
        if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "xdezpwvn";
    try {
      if (formspreeId && formspreeId !== "your_formspree_id_here") {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(parsed.data),
        });
        if (!res.ok) {
          throw new Error("Could not send your message. Please try again or email directly.");
        }
      } else {
        // Preview fallback when Formspree ID is not configured yet
        await new Promise((r) => setTimeout(r, 700));
      }
      router.push("/contact/thank-you");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : `Something went wrong. You can email ${siteConfig.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative max-w-2xl mx-auto rounded-[2rem] border border-slate-200 dark:border-twilight-border bg-white/95 dark:bg-[#101628]/95 p-6 sm:p-10 shadow-2xl space-y-6"
    >
      {/* Decorative paperclip */}
      <Paperclip
        aria-hidden="true"
        className="w-7 h-7 text-slate-400 dark:text-slate-500 absolute -top-3 left-8 -rotate-12"
      />

      {/* Postage stamp + postmark */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-center gap-2 absolute top-6 right-8 select-none"
      >
        <div className="w-12 h-12 rounded-full border border-dashed border-slate-400/50 flex items-center justify-center text-[8px] font-mono text-slate-400 -rotate-12">
          IST
        </div>
        <div className="w-14 h-16 rounded-md border-2 border-dashed border-white/60 bg-gradient-to-br from-twilight-cyan via-sky-500 to-twilight-sakura p-1.5 flex flex-col items-center justify-center text-white shadow-lg rotate-6">
          <Send className="w-5 h-5" />
          <span className="text-[7px] font-mono tracking-widest mt-1">AIR MAIL</span>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
          {today}
        </p>
        <h2 className="font-script text-4xl sm:text-5xl text-slate-900 dark:text-white mt-1">
          Hey Chirag,
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            Your name
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Jane Doe"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-twilight-canvas/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-twilight-cyan"
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1 text-xs text-rose-500">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="jane@startup.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-twilight-canvas/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-twilight-cyan"
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1 text-xs text-rose-500">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Topic selector */}
      <div>
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-2">
          What&apos;s it about?
        </span>
        <div className="flex flex-wrap gap-2">
          {contactTopics.map((topic) => {
            const active = form.topic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setForm({ ...form, topic })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan ${
                  active
                    ? "bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas shadow-sm"
                    : "border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:border-twilight-cyan/50"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
          Message
        </label>
        <div className="relative">
          <textarea
            id="message"
            rows={5}
            maxLength={500}
            value={form.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Tell me about the role, team, or product you're building..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-twilight-canvas/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-twilight-cyan resize-none"
          />
          <span className="absolute bottom-3 right-3 text-[11px] font-mono text-slate-400">
            {form.message.length} / 500
          </span>
        </div>
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1 text-xs text-rose-500">
            {errors.message}
          </p>
        )}
      </div>

      {/* Call request toggle */}
      <label className="flex items-center gap-3 cursor-pointer select-none">
        <button
          type="button"
          role="switch"
          aria-checked={Boolean(form.bookCall)}
          onClick={() => setForm({ ...form, bookCall: !form.bookCall })}
          className={`w-11 h-6 rounded-full transition-colors p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan ${
            form.bookCall ? "bg-twilight-cyan" : "bg-slate-300 dark:bg-slate-700"
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
              form.bookCall ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
        <div>
          <p className="text-sm font-medium text-slate-900 dark:text-white">
            Book a 30-min call too
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            I&apos;ll follow up by email with available Google Meet slots.
          </p>
        </div>
      </label>

      {submitError && (
        <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-600 dark:text-rose-300">
          {submitError}
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Only used to reply to you.{" "}
          <a href="/privacy-policy" className="underline hover:text-twilight-cyan">
            Privacy Policy
          </a>
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-sky-500 to-twilight-cyan text-twilight-canvas shadow-lg shadow-cyan-500/25 hover:opacity-95 disabled:opacity-60 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
