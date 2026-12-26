<div align="center">

  <a href="https://chiragtyagi.vercel.app">
    <img src="./public/og-card.jpg" alt="Chirag Tyagi — Full-Stack Developer Portfolio" width="820" />
  </a>

  <h1>Chirag Tyagi — Full-Stack Developer Portfolio</h1>

  <p>
    A fast, modular developer portfolio built with <strong>Next.js 15 (App Router)</strong>, <strong>TypeScript</strong>, <strong>Tailwind CSS</strong>, and <strong>Framer Motion</strong> — visually inspired by <em>Your Name (Kimi no Na wa)</em> with toggleable <strong>Comet Night</strong> (dark) and <strong>Kataware-doki Daylight</strong> (light) themes.
  </p>

  <p>
    <a href="https://chiragtyagi.vercel.app"><img src="https://img.shields.io/badge/Live_Site-chiragtyagi.vercel.app-0ea5e9?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" /></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 15" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
    <a href="https://github.com/chiragtyagi01/portfolio/stargazers"><img src="https://img.shields.io/github/stars/chiragtyagi01/portfolio?style=for-the-badge&logo=github&color=f472b6" alt="GitHub Stars" /></a>
  </p>

  <p>
    <a href="https://chiragtyagi.vercel.app"><strong>Live Portfolio</strong></a> ·
    <a href="https://chiragtyagi.vercel.app/about">About</a> ·
    <a href="https://chiragtyagi.vercel.app/projects">Projects</a> ·
    <a href="https://chiragtyagi.vercel.app/work">Work &amp; Credentials</a> ·
    <a href="https://chiragtyagi.vercel.app/blog">Blog</a> ·
    <a href="https://chiragtyagi.vercel.app/contact">Contact</a> ·
    <a href="https://chiragtyagi.vercel.app/ChiragTyagiCV.pdf">Resume (PDF)</a> ·
    <a href="https://chiragtyagi.vercel.app/llms.txt">llms.txt</a>
  </p>

</div>

---

## Key Features

- **Dual Twilight Theme & Interactive Sky (`CometSkyCanvas`)** — Switch seamlessly between *Comet Night* and *Kataware-doki Daylight* via `next-themes` and custom twilight design tokens, backed by a custom HTML5 Canvas starfield, drifting clouds, shooting stars, and twin-tail comet animation with full `prefers-reduced-motion` support.
- **Command Palette & Global Keyboard Shortcuts** — Instant navigation with `cmdk` (`⌘K` / `Ctrl+K`), Lenis-safe scroll containment, and chord shortcuts across every route.
- **Live Interactive Widgets**
  - **Timezone Overlap (`TimezoneCard`)** — Client-loaded `dotted-map` + `Intl.DateTimeFormat` pinned to New Delhi (`Asia/Kolkata`) with `LOCAL`, `US`, and `UK` tabs.
  - **Now Playing Music (`/api/music`)** — Polls the public **ListenBrainz** API every 30 seconds with Cover Art Archive thumbnails and animated vinyl/equalizer states (zero API keys required).
  - **Live Chess.com Stats (`/api/chess`)** — Displays live ratings and game stats from the Chess.com public API.
  - **Draggable Photo Stack (`PhotoStack`)** — Interactive swipe/drag-to-shuffle photo deck on `/about`.
  - **Tech Arsenal Marquee (`AnimatedToolbox`)** — Dual-row animated stack showcase reused across Home and About.
- **Unified Blog Engine (Hashnode RSS + Local MDX)** — Syncs live engineering articles from [Hashnode (Crackcode)](https://chiragtyagi.hashnode.dev) via RSS XML (`revalidate: 300`) and merges seamlessly with local MDX posts powered by `next-mdx-remote`.
- **Production SEO, Security & AI Discoverability** — Complete Open Graph & Twitter Card metadata (`1200×630` optimized `og-card.jpg`), Schema.org `Person` + `WebSite` JSON-LD, dynamic `robots.ts` & `sitemap.xml`, Google Search Console verification, [`/llms.txt`](https://chiragtyagi.vercel.app/llms.txt), AVIF/WebP image optimization, and HTTP security headers (`HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Postcard Contact Form** — Schema-validated with `zod` and backed by Formspree with a dedicated `/contact/thank-you` page.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `⌘K` / `Ctrl + K` | Open Command Palette |
| `G` then `H` | Go to Home (`/`) |
| `G` then `A` | Go to About (`/about`) |
| `G` then `W` | Go to Work & Credentials (`/work`) |
| `G` then `P` | Go to Projects (`/projects`) |
| `G` then `B` | Go to Blog (`/blog`) |
| `Esc` | Close Command Palette |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | Next.js 15 (App Router), React 19, TypeScript |
| **Styling & Animation** | Tailwind CSS, Framer Motion, Lenis Smooth Scroll, `next-themes` |
| **UI & Visuals** | `cmdk`, `lucide-react`, `dotted-map`, `cobe`, HTML5 Canvas |
| **Content & Validation** | Hashnode RSS XML, `next-mdx-remote`, `gray-matter`, `zod` |
| **Live APIs & Services** | ListenBrainz API, Cover Art Archive, Chess.com Public API, Formspree |
| **Hosting & SEO** | Vercel, Schema.org JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` |

---

## Featured Projects Showcased

| Project | Stack | Links |
| :--- | :--- | :--- |
| **Lending Diary** | Next.js App Router, TypeScript, Tailwind CSS, Supabase (PostgreSQL + Google OAuth) | [Live Demo](https://lending-diary.vercel.app) · [GitHub](https://github.com/chiragtyagi01/lending-diary) · [Case Study](https://chiragtyagi.vercel.app/projects/lending-diary) |
| **StudyBuddy** | React.js, Node.js, Express.js, MongoDB, Tailwind CSS, JWT, Cloudinary, Razorpay | [Case Study](https://chiragtyagi.vercel.app/projects/studybuddy) |
| **Expense Tracker App** | React.js, Tailwind CSS, Firebase Auth, Chart.js, React Router | [Case Study](https://chiragtyagi.vercel.app/projects/expense-tracker) |
| **MovieFlix** | React.js, Tailwind CSS, TMDb API, Firebase Auth | [Case Study](https://chiragtyagi.vercel.app/projects/movieflix) |

---

## Project Structure

```text
├── public/
│   ├── ChiragTyagiCV.pdf          # Downloadable resume
│   ├── og-card.jpg                # 1200x630 Open Graph / social preview card
│   ├── llms.txt                   # Structured context for AI assistants
│   └── images/                    # Avatar, About photo stack, project & blog thumbnails
├── content/
│   └── blog/                      # Local MDX backup articles
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chess/route.ts     # Chess.com stats endpoint
│   │   │   └── music/route.ts     # ListenBrainz now-playing & recent listens endpoint
│   │   ├── about/                 # Bio, timeline, PhotoStack, HobbiesBento
│   │   ├── blog/                  # Unified Hashnode RSS + MDX blog & [slug] pages
│   │   ├── contact/               # Postcard form + thank-you route
│   │   ├── projects/              # Project catalog + [slug] case studies
│   │   ├── work/                  # Capabilities, CS foundations, certifications, CV
│   │   ├── privacy-policy/        # Privacy policy (TL;DR + full view)
│   │   ├── terms-of-service/      # Terms of service
│   │   ├── layout.tsx             # Fonts, SEO metadata, JSON-LD, AppProviders
│   │   ├── robots.ts              # Dynamic robots.txt
│   │   └── sitemap.ts             # Dynamic sitemap.xml
│   ├── components/                # Hero, Bento, CommandPalette, Layout, UI
│   ├── data/                      # site.ts, projects.ts, skills.ts
│   ├── hooks/                     # useISTClock, useKeyboardShortcuts
│   └── lib/                       # hashnode.ts, mdx.ts, validation.ts, utils.ts
└── next.config.ts                 # AVIF/WebP image optimization & security headers
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/chiragtyagi01/portfolio.git](https://github.com/chiragtyagi01/portfolio.git)
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SITE_URL=[https://chiragtyagi.vercel.app](https://chiragtyagi.vercel.app)
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_form_id

# Hashnode blog host (without https://)
HASHNODE_HOST=chiragtyagi.hashnode.dev

# ListenBrainz public username (no API key required)
LISTENBRAINZ_USERNAME=hichirag

# Chess.com public username
CHESS_USERNAME=iChiragTyagi
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Deployment

This project is deployed on **Vercel** with automatic CI/CD from the `main` branch.

1. Import `chiragtyagi01/portfolio` into [Vercel](https://vercel.com/new).
2. Add the environment variables from `.env.local` under **Settings → Environment Variables**.
3. Deploy — every push to `main` automatically builds and publishes the latest version.

---

## Connect with Me

<p>
  <a href="https://chiragtyagi.vercel.app"><img src="https://img.shields.io/badge/Portfolio-chiragtyagi.vercel.app-0ea5e9?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <a href="https://github.com/chiragtyagi01"><img src="https://img.shields.io/badge/GitHub-chiragtyagi01-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.linkedin.com/in/ichiragtyagi/"><img src="https://img.shields.io/badge/LinkedIn-ichiragtyagi-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://leetcode.com/u/hi_chirag/"><img src="https://img.shields.io/badge/LeetCode-hi__chirag-FFA116?style=for-the-badge&logo=leetcode&logoColor=black" alt="LeetCode" /></a>
  <a href="https://x.com/I_am_Chirag28"><img src="https://img.shields.io/badge/X-@I__am__Chirag28-000000?style=for-the-badge&logo=x&logoColor=white" alt="X" /></a>
  <a href="https://chiragtyagi.hashnode.dev"><img src="https://img.shields.io/badge/Hashnode-Crackcode-2962FF?style=for-the-badge&logo=hashnode&logoColor=white" alt="Hashnode" /></a>
  <a href="mailto:chiragtyagiofficial@gmail.com"><img src="https://img.shields.io/badge/Email-chiragtyagiofficial%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

## Show Your Support

If you found this portfolio inspiring or useful, consider giving the repository a **⭐ star** on GitHub — it really helps!

---

<div align="center">
  <strong>Made with ❤️ by <a href="https://chiragtyagi.vercel.app">Chirag Tyagi</a></strong>
</div>
