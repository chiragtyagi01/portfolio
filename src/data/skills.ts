export interface SkillGroup {
  title: string;
  items: { name: string; tag: string; color: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "Java", tag: "Jv", color: "text-amber-500 border-amber-500/30 bg-amber-500/10" },
      { name: "JavaScript", tag: "JS", color: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10" },
      { name: "TypeScript", tag: "TS", color: "text-sky-400 border-sky-500/30 bg-sky-500/10" },
      { name: "HTML5", tag: "H5", color: "text-orange-400 border-orange-500/30 bg-orange-500/10" },
      { name: "CSS3", tag: "C3", color: "text-blue-400 border-blue-500/30 bg-blue-500/10" },
      { name: "SQL", tag: "SQ", color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10" },
    ],
  },
  {
    title: "Frameworks & Web",
    items: [
      { name: "React.js", tag: "Re", color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10" },
      { name: "Next.js", tag: "Nx", color: "text-slate-200 border-slate-400/30 bg-slate-500/10" },
      { name: "Node.js", tag: "Nd", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" },
      { name: "Express.js", tag: "Ex", color: "text-slate-300 border-slate-500/30 bg-slate-500/10" },
      { name: "Tailwind CSS", tag: "Tw", color: "text-teal-400 border-teal-500/30 bg-teal-500/10" },
    ],
  },
  {
    title: "Databases & Services",
    items: [
      { name: "MongoDB", tag: "Mg", color: "text-green-400 border-green-500/30 bg-green-500/10" },
      { name: "MySQL", tag: "My", color: "text-sky-400 border-sky-500/30 bg-sky-500/10" },
      { name: "Firebase", tag: "Fb", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
      { name: "Cloudinary", tag: "Cl", color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10" },
      { name: "Razorpay", tag: "Rz", color: "text-blue-400 border-blue-500/30 bg-blue-500/10" },
      { name: "JWT", tag: "JW", color: "text-rose-400 border-rose-500/30 bg-rose-500/10" },
    ],
  },
  {
    title: "Tools & CS Core",
    items: [
      { name: "Git", tag: "Gt", color: "text-orange-400 border-orange-500/30 bg-orange-500/10" },
      { name: "GitHub", tag: "GH", color: "text-slate-300 border-slate-500/30 bg-slate-500/10" },
      { name: "Vercel", tag: "Vc", color: "text-slate-200 border-slate-400/30 bg-slate-500/10" },
      { name: "Postman", tag: "Pm", color: "text-orange-400 border-orange-500/30 bg-orange-500/10" },
      { name: "DSA (Java)", tag: "DS", color: "text-pink-400 border-pink-500/30 bg-pink-500/10" },
      { name: "OOP · OS · CN · DBMS", tag: "CS", color: "text-violet-400 border-violet-500/30 bg-violet-500/10" },
    ],
  },
];
