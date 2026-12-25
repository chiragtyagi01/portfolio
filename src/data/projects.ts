export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTagline: string;
  category: string;
  year: string;
  thumbnail: string;
  thumbnailAlt: string;
  accentColor: "cyan" | "sakura" | "amber";
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  introParagraphs: string[];
  keyFeatures: ProjectFeature[];
  closingNote: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    slug: "lending-diary",
    title: "Lending Diary",
    shortTagline:
      "Full-stack personal finance dashboard for tracking personal loans, calculating interest, and visualizing 6-month EMI repayment schedules.",
    category: "Next.js & Supabase",
    year: "2026",
    thumbnail: "/images/projects/lending-diary.png",
    thumbnailAlt:
      "Lending Diary dark-mode personal finance and EMI projection dashboard preview",
    accentColor: "cyan",
    stack: [
      "NEXT.JS",
      "TYPESCRIPT",
      "TAILWIND CSS",
      "SUPABASE",
      "POSTGRESQL",
      "SUPABASE AUTH",
    ],
    liveUrl: "https://lending-diary.vercel.app",
    githubUrl: "https://github.com/chiragtyagi01/lending-diary",
    introParagraphs: [
      "Lending Diary is a full-stack personal finance dashboard built to replace complex spreadsheets with real-time visibility into outstanding balances, earned interest, and upcoming EMI projections.",
      "Engineered with Next.js App Router, TypeScript, and Supabase (PostgreSQL + SSR Auth), the app combines middleware-protected routes, keyboard-accessible forms, and an Intersection Observer infinite-scroll engine inside a dark-mode optimized interface.",
    ],
    keyFeatures: [
      {
        title: "Supabase SSR Auth & Google OAuth",
        description:
          "Secure email/password and Google OAuth authentication backed by Next.js middleware route protection and password recovery flows.",
      },
      {
        title: "Real-Time Financial KPI Dashboard",
        description:
          "Instant visibility into Total Lent, Outstanding Balance, Interest Earned, and Total Repaid with custom skeleton loading states.",
      },
      {
        title: "Portfolio Split & 6-Month EMI Projections",
        description:
          "Interactive donut charts showing principal vs. expected interest alongside forward-looking 6-month EMI repayment bar charts.",
      },
      {
        title: "Dynamic Filtering & Infinite Scrolling",
        description:
          "Search, filter by status (Active, Overdue, Paid), sort by amount or date, and stream large loan ledgers smoothly via Intersection Observer.",
      },
      {
        title: "Performance & Accessibility Craft",
        description:
          "Memoized financial calculations (useMemo), debounced queries (useCallback), and fully keyboard-navigable forms with high-contrast focus states.",
      },
    ],
    closingNote:
      "Lending Diary turns personal loan tracking into a fast, visual, and reliable workflow—replacing fragile spreadsheets with a production-ready Next.js & Supabase dashboard.",
  },
  {
    slug: "studybuddy",
    title: "StudyBuddy",
    shortTagline:
      "Comprehensive full-stack MERN Ed-Tech platform for seamless interaction between instructors and students.",
    category: "Full-Stack MERN",
    year: "2025",
    thumbnail: "/images/projects/studybuddy.png",
    thumbnailAlt: "StudyBuddy full-stack MERN Ed-Tech platform preview",
    accentColor: "cyan",
    stack: [
      "REACT.JS",
      "NODE.JS",
      "EXPRESS.JS",
      "MONGODB",
      "TAILWIND CSS",
      "JWT",
      "CLOUDINARY",
      "RAZORPAY",
    ],
    liveUrl: "https://studybuddy-demo.example.com",
    githubUrl: "https://github.com/chiragtyagi01/studybuddy",
    introParagraphs: [
      "StudyBuddy is a comprehensive full-stack Ed-Tech platform built on the MERN stack to streamline how instructors create, publish, and monetize courses while giving students a structured, distraction-free learning environment.",
      "Engineered with a scalable RESTful API architecture in Node.js and Express backed by MongoDB, StudyBuddy unifies media hosting, role-based access control, and payment processing under one responsive Tailwind CSS interface.",
    ],
    keyFeatures: [
      {
        title: "Role-Based Authentication",
        description:
          "JWT-powered authentication and protected routes separating Instructor authoring dashboards from Student learning portals.",
      },
      {
        title: "Course & Curriculum Management",
        description:
          "Instructors can organize courses into structured sections and lectures with full CRUD workflows and instant updates.",
      },
      {
        title: "Cloudinary Video Hosting",
        description:
          "Integrated Cloudinary for reliable multimedia and lecture video uploads, keeping database payloads lightweight and streaming smooth.",
      },
      {
        title: "Razorpay Payment Processing",
        description:
          "End-to-end checkout and server-side payment verification enabling secure course enrollment.",
      },
      {
        title: "Responsive Learning UI",
        description:
          "Built with React.js and Tailwind CSS for clean cross-device usability across desktop and mobile viewports.",
      },
    ],
    closingNote:
      "StudyBuddy bridges the gap between independent instructors and eager learners through a secure, scalable, and intuitive digital learning platform.",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker App",
    shortTagline:
      "Full-stack personal finance tracker with Firebase authentication and interactive Chart.js analytics.",
    category: "React & Firebase",
    year: "2025",
    thumbnail: "/images/projects/expense-tracker.png",
    thumbnailAlt: "Expense Tracker App analytics dashboard preview",
    accentColor: "amber",
    stack: ["REACT.JS", "TAILWIND CSS", "FIREBASE", "CHART.JS", "REACT ROUTER"],
    liveUrl: "https://expense-tracker-ten-tan-79.vercel.app/",
    githubUrl: "https://github.com/chiragtyagi01/expenseTracker",
    introParagraphs: [
      "Expense Tracker App is a full-stack personal finance dashboard designed to help users log daily expenses effortlessly and understand their spending habits at a glance.",
      "Combining Firebase Authentication and cloud persistence with dynamic Chart.js visualizations, the app turns raw daily entries into clear, actionable spending trends across sessions and devices.",
    ],
    keyFeatures: [
      {
        title: "User-Specific Data Persistence",
        description:
          "Every transaction is scoped to the authenticated user in Firebase so personal ledgers stay private and synced across devices.",
      },
      {
        title: "Firebase Authentication",
        description:
          "Secure sign-up and login workflows protecting user dashboards and financial history.",
      },
      {
        title: "Interactive Chart.js Analytics",
        description:
          "Dynamic, responsive charts that visualize category distributions and spending trends over time as entries are added or edited.",
      },
      {
        title: "Intuitive Multi-View Navigation",
        description:
          "Smooth client-side routing via React Router paired with a clean Tailwind CSS dashboard layout.",
      },
    ],
    closingNote:
      "Built for clarity and speed, the Expense Tracker App makes daily budgeting visual, reliable, and friction-free.",
  },
  {
    slug: "movieflix",
    title: "MovieFlix",
    shortTagline:
      "Movie discovery platform powered by the TMDb API with search, trailers, cast details, and Firebase favorites.",
    category: "React & TMDb API",
    year: "2024",
    thumbnail: "/images/projects/movieflix.png",
    thumbnailAlt: "MovieFlix movie discovery platform preview",
    accentColor: "sakura",
    stack: ["REACT.JS", "TAILWIND CSS", "TMDB API", "FIREBASE AUTH"],
    liveUrl: "https://movieflix-demo.example.com",
    githubUrl: "https://github.com/chiragtyagi01/movieflix",
    introParagraphs: [
      "MovieFlix is a responsive movie discovery web application built with React and the TMDb API, crafted for cinephiles who want fast search, clean movie detail pages, and a personal watchlist.",
      "Each title page brings together ratings, full cast profiles, synopses, and embedded trailers, while Firebase Authentication powers persistent per-user favorites.",
    ],
    keyFeatures: [
      {
        title: "Live TMDb Search & Discovery",
        description:
          "Instant search bar and curated browse rows pulling real-time movie metadata and posters from the TMDb API.",
      },
      {
        title: "Rich Movie Detail Pages",
        description:
          "Dedicated views displaying audience ratings, cast members, release details, and official trailers.",
      },
      {
        title: "Personalized Add to Favorites",
        description:
          "Integrated Firebase Authentication allowing users to bookmark and revisit their favorite films across sessions.",
      },
      {
        title: "Graceful Media Fallbacks",
        description:
          "Clean handling of missing posters or API edge cases inside a responsive Tailwind CSS card grid.",
      },
    ],
    closingNote:
      "MovieFlix combines third-party API integration, user authentication, and clean UI craft into a fast entertainment discovery experience.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem {
  const idx = featuredProjects.findIndex((p) => p.slug === currentSlug);
  return featuredProjects[(idx + 1) % featuredProjects.length];
}
