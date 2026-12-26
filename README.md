&lt;div align=&quot;center&quot;&gt;

  &lt;a href=&quot;https://chiragtyagi.vercel.app&quot;&gt;
    &lt;img src=&quot;./public/og-card.jpg&quot; alt=&quot;Chirag Tyagi — Full-Stack Developer Portfolio&quot; width=&quot;800&quot; /&gt;
  &lt;/a&gt;

  &lt;h1&gt;Chirag Tyagi — Developer Portfolio&lt;/h1&gt;

  &lt;p&gt;
    A fast, modular full-stack developer portfolio built with &lt;strong&gt;Next.js 15 (App Router)&lt;/strong&gt;, &lt;strong&gt;TypeScript&lt;/strong&gt;, &lt;strong&gt;Tailwind CSS&lt;/strong&gt;, and &lt;strong&gt;Framer Motion&lt;/strong&gt;, visually inspired by &lt;em&gt;Your Name (Kimi no Na wa)&lt;/em&gt;.
  &lt;/p&gt;

  &lt;p&gt;
    &lt;a href=&quot;https://chiragtyagi.vercel.app&quot;&gt;&lt;strong&gt;Live Site »&lt;/strong&gt;&lt;/a&gt;
    &amp;nbsp;·&amp;nbsp;
    &lt;a href=&quot;https://chiragtyagi.vercel.app/projects&quot;&gt;Projects&lt;/a&gt;
    &amp;nbsp;·&amp;nbsp;
    &lt;a href=&quot;https://chiragtyagi.vercel.app/blog&quot;&gt;Blog&lt;/a&gt;
    &amp;nbsp;·&amp;nbsp;
    &lt;a href=&quot;https://chiragtyagi.vercel.app/llms.txt&quot;&gt;llms.txt&lt;/a&gt;
  &lt;/p&gt;

  &lt;p&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&amp;logo=nextdotjs&amp;logoColor=white&quot; alt=&quot;Next.js 15&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&amp;logo=typescript&amp;logoColor=white&quot; alt=&quot;TypeScript&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=white&quot; alt=&quot;Tailwind CSS&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&amp;logo=framer&amp;logoColor=white&quot; alt=&quot;Framer Motion&quot; /&gt;
    &lt;img src=&quot;https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&amp;logo=vercel&amp;logoColor=white&quot; alt=&quot;Vercel&quot; /&gt;
  &lt;/p&gt;

&lt;/div&gt;

---

## Highlights

- **Dual Twilight Theme System** — Toggle seamlessly between **Comet Night** (dark) and **Kataware-doki Daylight** (light) powered by `next-themes` and custom twilight CSS tokens, paired with a global canvas sky (`CometSkyCanvas`) and hero comet animation.
- **Command Palette & Keyboard Navigation (`⌘K` / `Ctrl+K`)** — Built with `cmdk` and Framer Motion glass styling, plus instant chord shortcuts (`G H`, `G A`, `G W`, `G P`, `G B`) and Lenis-safe scroll containment.
- **Interactive Bento & About Experience**
  - **Live Timezone Overlap (`TimezoneCard`)** — `dotted-map` + `Intl.DateTimeFormat` pinned to New Delhi (`Asia/Kolkata`) with `LOCAL`, `US`, and `UK` tabs.
  - **Now Playing Music Widget (`/api/music`)** — Polls the public **ListenBrainz** API every 30s with Cover Art Archive thumbnails and animated vinyl/equalizer states (zero API keys required).
  - **Live Chess.com Stats (`/api/chess`)** — Fetches live ratings and game stats from the Chess.com public API.
  - **Draggable Photo Stack (`PhotoStack`)** — Interactive card deck with drag-to-shuffle and auto-cycling on `/about`.
  - **Colored Tech Marquee (`AnimatedToolbox`)** — Smooth dual-row skill showcase reused across Home and About.
- **Live Blog Sync (Hashnode RSS + Local MDX Fallback)** — Pulls published articles from [Hashnode](https://chiragtyagi.hashnode.dev) via RSS XML (`revalidate: 300`) and merges seamlessly with local MDX posts via `next-mdx-remote`.
- **SEO & AI Discoverability** — Complete Open Graph & Twitter Card metadata (`1200×630` optimized `og-card.jpg`), `Person` + `WebSite` JSON-LD structured data, dynamic `robots.ts` & `sitemap.xml`, Google Search Console verification, and [/llms.txt](https://www.google.com/search?q=https%3A%2F%2Fchiragtyagi.vercel.app%2Fllms.txt).
- **Postcard Contact Form** — Validated with `zod` and powered by Formspree with a dedicated `/contact/thank-you` route.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router), React 19, TypeScript |
| **Styling & Motion** | Tailwind CSS, Framer Motion, Lenis Smooth Scroll, `next-themes` |
| **UI & Widgets** | `cmdk`, `lucide-react`, `dotted-map`, `cobe`, HTML5 Canvas |
| **Content & Data** | Hashnode RSS XML, `next-mdx-remote`, `gray-matter`, `zod` |
| **Live Integrations** | ListenBrainz API, Cover Art Archive, Chess.com Public API, Formspree |
| **Deployment & SEO** | Vercel, Schema.org JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` |

---

## Project Structure

```text
├── public/
│   ├── ChiragTyagiCV.pdf          # Downloadable resume
│   ├── og-card.jpg                # 1200x630 Open Graph / social preview card
│   ├── llms.txt                   # Structured context for AI assistants
│   └── images/                    # Avatar, About photo stack, project thumbnails
├── content/
│   └── blog/                      # Local MDX backup articles
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chess/route.ts     # Chess.com stats proxy
│   │   │   └── music/route.ts     # ListenBrainz now-playing & recent listens
│   │   ├── about/                 # Bio, timeline, PhotoStack, HobbiesBento
│   │   ├── blog/                  # Unified Hashnode RSS + MDX blog
│   │   ├── contact/               # Postcard form + thank-you page
│   │   ├── projects/              # Project catalog + [slug] case studies
│   │   ├── work/                  # Capabilities, CS core, certifications, CV
│   │   ├── privacy-policy/        # Privacy policy (TL;DR + full toggle)
│   │   ├── terms-of-service/      # Terms of service
│   │   ├── layout.tsx             # Fonts, SEO metadata, JSON-LD, providers
│   │   ├── robots.ts              # Dynamic robots.txt
│   │   └── sitemap.ts             # Dynamic sitemap.xml
│   ├── components/                # Hero, Bento, CommandPalette, Layout, UI
│   ├── data/                      # site.ts, projects.ts, skills.ts
│   ├── hooks/                     # useISTClock, useKeyboardShortcuts
│   └── lib/                       # hashnode.ts, mdx.ts, validation.ts, utils.ts
└── next.config.ts
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/chiragtyagi01/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SITE_URL=https://chiragtyagi.vercel.app
NEXT_PUBLIC_FORMSPREE_ID=your_formspree_form_id

# Hashnode blog host (without https://)
HASHNODE_HOST=chiragtyagi.hashnode.dev

# ListenBrainz public username (no API key required)
LISTENBRAINZ_USERNAME=hichirag

# Chess.com public username
CHESS_USERNAME=iChiragTyagi
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](https://www.google.com/search?q=http%3A%2F%2Flocalhost%3A3000) in your browser.

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server locally |
| `npm run lint` | Run ESLint checks |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Featured Projects Inside

- **[Lending Diary](https://lending-diary.vercel.app)** — Personal finance & loan tracking dashboard built with Next.js, TypeScript, Tailwind CSS, and Supabase (PostgreSQL + Google OAuth).
- **StudyBuddy** — Full-stack MERN Ed-Tech platform with JWT auth, Cloudinary media uploads, and Razorpay payments.
- **Expense Tracker App** — Real-time spending analytics dashboard with React, Firebase Auth, and Chart.js.
- **MovieFlix** — Movie discovery web app powered by React, TMDb API, and Firebase Authentication.

---

## Connect

- **Portfolio:** [chiragtyagi.vercel.app](https://www.google.com/search?q=https%3A%2F%2Fchiragtyagi.vercel.app)
- **GitHub:** [@chiragtyagi01](https://github.com/chiragtyagi01)
- **LinkedIn:** [in/ichiragtyagi](https://www.linkedin.com/in/ichiragtyagi/)
- **LeetCode:** [hi_chirag](https://leetcode.com/u/hi_chirag/)
- **X (Twitter):** [@I_am_Chirag28](https://x.com/I_am_Chirag28)
- **Hashnode:** [chiragtyagi.hashnode.dev](https://chiragtyagi.hashnode.dev)
- **Email:** [chiragtyagiofficial@gmail.com](mailto:chiragtyagiofficial@gmail.com)
