"use client";

import { motion } from "framer-motion";
import { Database } from "lucide-react";
import { FaJava } from "react-icons/fa6";
import {
  SiAnthropic,
  SiCloudinary,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiJavascript,
  SiJsonwebtokens,
  SiMarkdown,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNotion,
  SiPostman,
  SiRazorpay,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";

interface TechItem {
  name: string;
  bg: string;
  icon: React.ReactNode;
}

const techItems: TechItem[] = [
  {
    name: "React.js",
    bg: "bg-cyan-500/10 border-cyan-500/25",
    icon: <SiReact className="w-4 h-4 text-[#61DAFB]" aria-hidden="true" />,
  },
  {
    name: "Next.js",
    bg: "bg-slate-500/15 border-slate-400/30",
    icon: (
      <SiNextdotjs
        className="w-4 h-4 text-slate-900 dark:text-white"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "TypeScript",
    bg: "bg-blue-500/10 border-blue-500/25",
    icon: (
      <SiTypescript className="w-4 h-4 text-[#3178C6]" aria-hidden="true" />
    ),
  },
  {
    name: "JavaScript",
    bg: "bg-yellow-500/10 border-yellow-500/25",
    icon: (
      <SiJavascript className="w-4 h-4 text-[#F7DF1E]" aria-hidden="true" />
    ),
  },
  {
    name: "Java",
    bg: "bg-rose-500/10 border-rose-500/25",
    icon: <FaJava className="w-4 h-4 text-[#F87171]" aria-hidden="true" />,
  },
  {
    name: "Node.js",
    bg: "bg-emerald-500/10 border-emerald-500/25",
    icon: <SiNodedotjs className="w-4 h-4 text-[#339933]" aria-hidden="true" />,
  },
  {
    name: "Express.js",
    bg: "bg-slate-500/10 border-slate-500/25",
    icon: (
      <SiExpress
        className="w-4 h-4 text-slate-700 dark:text-slate-300"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Tailwind CSS",
    bg: "bg-sky-500/10 border-sky-500/25",
    icon: (
      <SiTailwindcss className="w-4 h-4 text-[#06B6D4]" aria-hidden="true" />
    ),
  },
  {
    name: "Motion.dev",
    bg: "bg-yellow-400/10 border-yellow-400/25",
    icon: (
      <SiFramer
        className="w-4 h-4 text-yellow-500 dark:text-[#FFF312]"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "MongoDB",
    bg: "bg-green-500/10 border-green-500/25",
    icon: <SiMongodb className="w-4 h-4 text-[#47A248]" aria-hidden="true" />,
  },
  {
    name: "MySQL",
    bg: "bg-cyan-600/10 border-cyan-600/25",
    icon: <SiMysql className="w-4 h-4 text-[#4479A1]" aria-hidden="true" />,
  },
  {
    name: "SQL & DBMS",
    bg: "bg-teal-500/10 border-teal-500/25",
    icon: (
      <Database
        className="w-4 h-4 text-teal-500 dark:text-teal-400"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Firebase",
    bg: "bg-amber-500/10 border-amber-500/25",
    icon: <SiFirebase className="w-4 h-4 text-[#FFCA28]" aria-hidden="true" />,
  },
  {
    name: "Cloudinary",
    bg: "bg-indigo-500/10 border-indigo-500/25",
    icon: (
      <SiCloudinary
        className="w-4 h-4 text-[#3448C5] dark:text-[#6366F1]"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Razorpay",
    bg: "bg-sky-500/10 border-sky-500/25",
    icon: <SiRazorpay className="w-4 h-4 text-[#3395FF]" aria-hidden="true" />,
  },
  {
    name: "JWT",
    bg: "bg-pink-500/10 border-pink-500/25",
    icon: (
      <SiJsonwebtokens className="w-4 h-4 text-[#FB7185]" aria-hidden="true" />
    ),
  },
  {
    name: "Git",
    bg: "bg-orange-500/10 border-orange-500/25",
    icon: <SiGit className="w-4 h-4 text-[#F05032]" aria-hidden="true" />,
  },
  {
    name: "GitHub",
    bg: "bg-slate-500/15 border-slate-400/30",
    icon: (
      <SiGithub
        className="w-4 h-4 text-slate-900 dark:text-white"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Postman",
    bg: "bg-orange-500/10 border-orange-500/25",
    icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" aria-hidden="true" />,
  },
  {
    name: "Vercel",
    bg: "bg-slate-500/15 border-slate-400/30",
    icon: (
      <SiVercel
        className="w-4 h-4 text-slate-900 dark:text-white"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Figma",
    bg: "bg-purple-500/10 border-purple-500/25",
    icon: <SiFigma className="w-4 h-4 text-[#F24E1E]" aria-hidden="true" />,
  },
  {
    name: "Markdown",
    bg: "bg-slate-500/15 border-slate-400/30",
    icon: (
      <SiMarkdown
        className="w-4 h-4 text-slate-900 dark:text-white"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Notion",
    bg: "bg-slate-500/15 border-slate-400/30",
    icon: (
      <SiNotion
        className="w-4 h-4 text-slate-900 dark:text-white"
        aria-hidden="true"
      />
    ),
  },
  {
  name: "ChatGPT",
  bg: "bg-emerald-500/10 border-emerald-500/25",
  icon: <RiOpenaiFill className="w-4 h-4 text-[#10A37F]" aria-hidden="true" />,
  },
  {
    name: "Claude",
    bg: "bg-amber-600/10 border-amber-600/25",
    icon: <SiAnthropic className="w-4 h-4 text-[#D97757]" aria-hidden="true" />,
  },
  {
    name: "Gemini",
    bg: "bg-blue-500/10 border-blue-500/25",
    icon: (
      <SiGooglegemini className="w-4 h-4 text-[#4285F4]" aria-hidden="true" />
    ),
  },
];

export function AnimatedToolbox({ compact = false }: { compact?: boolean }) {
  const size = Math.ceil(techItems.length / 3);
  const rows = [
    {
      id: "a",
      items: techItems.slice(0, size),
      animationClass: "animate-marquee",
      duration: "32s",
      hoverBorder: "hover:border-twilight-cyan/50",
    },
    {
      id: "b",
      items: techItems.slice(size, size * 2),
      animationClass: "animate-marquee-reverse",
      duration: "34s",
      hoverBorder: "hover:border-twilight-sakura/50",
    },
    {
      id: "c",
      items: techItems.slice(size * 2),
      animationClass: "animate-marquee",
      duration: "38s",
      hoverBorder: "hover:border-twilight-cyan/50",
    },
  ];

  return (
    <div
      className={`marquee-wrap relative overflow-hidden rounded-3xl border border-slate-200 dark:border-twilight-border bg-white/85 dark:bg-twilight-card/85 backdrop-blur-md shadow-sm ${
        compact ? "py-7" : "py-9"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white dark:from-twilight-card to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white dark:from-twilight-card to-transparent"
      />

      <div className="px-6 sm:px-9 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-twilight-cyan">
            Toolbox
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
            Digital Arsenal
          </h2>
        </div>
      </div>

      <div className="space-y-3.5">
        {rows.map((row) => (
          <div
            key={row.id}
            style={{ animationDuration: row.duration }}
            className={`flex w-max gap-3 ${row.animationClass}`}
          >
            {[...row.items, ...row.items].map((skill, idx) => (
              <motion.div
                key={`${row.id}-${skill.name}-${idx}`}
                whileHover={{ scale: 1.07, y: -2 }}
                transition={{ type: "spring", stiffness: 350, damping: 18 }}
                className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-white/5 shadow-sm ${row.hoverBorder} transition-colors cursor-default`}
              >
                <span
                  className={`w-7 h-7 rounded-lg border flex items-center justify-center ${skill.bg}`}
                >
                  {skill.icon}
                </span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
