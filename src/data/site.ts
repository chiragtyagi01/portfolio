export const siteConfig = {
  name: "Chirag Tyagi",
  firstName: "CHIRAG",
  monogram: "CT",
  role: "Full-Stack Developer",
  tagline:
    "Full-Stack Developer proficient in Java, JavaScript, and the MERN stack. Building scalable web apps, responsive UIs, and RESTful APIs.",
  summary:
    "I'm a B.Tech Computer Science graduate (Class of 2026, 7.53 CGPA) from Roorkee Institute of Technology with a strong foundation in OOP, SQL, Data Structures & Algorithms, and modern full-stack engineering. I love turning product ideas into fast, clean, production-ready web experiences.",
  location: "Greater Noida West, India",
  email: "chiragtyagiofficial@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://chiragtyagi.vercel.app",
  resumePath: "/ChiragTyagiCV.pdf",
  jurisdiction: "India",
  socials: {
    github: "https://github.com/chiragtyagi01",
    githubHandle: "chiragtyagi01",
    linkedin: "https://www.linkedin.com/in/ichiragtyagi/",
    linkedinHandle: "ichiragtyagi",
    x: "https://x.com/I_am_Chirag28",
    xHandle: "I_am_Chirag28",
    leetcode: "https://leetcode.com/u/hi_chirag/",
    leetcodeHandle: "hi_chirag",
    chess: "https://www.chess.com/member/iChiragTyagi",
    chessHandle: "iChiragTyagi",
    hashnode: "https://chiragtyagi.hashnode.dev",
  },
  navLinks: [
    { label: "Home", href: "/", shortcut: "G H" },
    { label: "About", href: "/about", shortcut: "G A" },
    { label: "Work", href: "/work", shortcut: "G W" },
    { label: "Projects", href: "/projects", shortcut: "G P" },
    { label: "Blog", href: "/blog", shortcut: "G B" },
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Roorkee Institute of Technology, Roorkee",
      period: "August 2022 – Sept 2026",
      score: "7.53 CGPA",
    },
    {
      degree: "Senior Secondary School Education (CBSE)",
      institution: "MC Gopichand Inter College, Greater Noida",
      period: "May 2020 – June 2021",
      score: "85.3%",
    },
    {
      degree: "Secondary School Education (CBSE)",
      institution: "Rainbow Public School, Hapur",
      period: "April 2018 – May 2019",
      score: "76.4%",
    },
  ],
  achievements: [
    {
      title: "200+ DSA Problems Solved in Java",
      detail:
        "Solved across LeetCode and GeeksforGeeks, strengthening algorithmic thinking and time/space optimization.",
    },
    {
      title: "Web Development Bootcamp — CodeHelp",
      detail:
        "Completed comprehensive full-stack training covering React, Node.js, Express, MongoDB, and responsive UI design.",
    },
    {
      title: "Backend REST APIs with Node.js — Udemy",
      detail:
        "Certified in building secure, modular, and scalable RESTful backend services using Node.js and Express.",
    },
  ],
  csFoundations: [
    "Object-Oriented Programming (OOPS)",
    "Data Structures & Algorithms (Java)",
    "Database Management Systems (DBMS)",
    "Operating Systems (OS)",
    "Computer Networks (CN)",
  ],
  currentlyLearning: [
    {
      topic: "System Design",
      note: "Scalable APIs, caching, and distributed architecture patterns",
      accent: "cyan",
    },
    {
      topic: "Next.js & TypeScript",
      note: "App Router, Server Components, and type-safe full-stack apps",
      accent: "sakura",
    },
    {
      topic: "DSA in Java",
      note: "Dynamic programming, graphs, and interview problem-solving",
      accent: "amber",
    },
  ],
} as const;
