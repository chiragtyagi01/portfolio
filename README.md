# Chirag Tyagi — Developer Portfolio (*Your Name* Edition)

A modular, production-ready developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, inspired by the twilight (*Kataware-doki*) and split-comet aesthetic of Makoto Shinkai's *Your Name (Kimi no Na wa)*.

## Features
- **Toggleable Theme:** Comet Night (Dark) & Kataware-doki Daylight (Light) via `next-themes`.
- **Interactive Hero:** 60fps HTML5 Canvas twilight sky with drifting split comet, mouse-parallax stars, and glowing dust motes.
- **Animated Avatar:** *Your Name*-styled portrait converted from your photo, with hover/toggle switch to your real portrait and floating *Kumihimo* cord ring.
- **Dedicated Pages:** `/`, `/about` (Bento grid + live IST clock + interactive `cobe` WebGL globe + Toolbox + Currently Learning), `/work`, `/projects`, `/projects/[slug]` (3 featured deep-dives), `/blog`, `/blog/[slug]` (MDX articles with reading-progress cord), `/contact` (tactile postcard Formspree form), `/contact/thank-you`, `/privacy-policy`, `/terms-of-service`, and custom 404.
- **Command Palette & Keyboard Nav:** Press `Cmd/Ctrl + K` or use `G` + `H`/`A`/`W`/`P`/`B`/`C`, `T` (theme), and `R` (resume).
- **Production Foundations:** `zod` validation, React Error Boundaries, loading skeletons, dynamic `sitemap.xml`, `robots.txt`, dynamic Open Graph image, custom SVG favicon, cookie consent banner, and env-var Analytics wrapper (currently disabled via `none`).

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Before Going Live on Vercel
1. Replace the placeholder Live Demo and GitHub Repo URLs in `src/data/projects.ts`.
2. Add your real `NEXT_PUBLIC_FORMSPREE_ID` and final `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables.
3. Update `[CUSTOMIZE]` sections in `/privacy-policy` and `/terms-of-service` if needed.
4. Push this folder to GitHub and import it on [Vercel](https://vercel.com).
