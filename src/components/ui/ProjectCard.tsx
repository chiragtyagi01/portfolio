import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group rounded-[1.75rem] border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0C101E]/95 p-4 sm:p-5 shadow-sm hover:border-twilight-cyan/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 flex flex-col">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-950 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-twilight-cyan"
      >
        <Image
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="mt-5 px-1 flex items-center justify-between gap-3">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          <Link href={`/projects/${project.slug}`} className="hover:text-cyan-600 dark:hover:text-twilight-cyan transition-colors">
            {project.title}
          </Link>
        </h3>
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Open ${project.title} case study`}
          className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-700 dark:text-slate-200 group-hover:bg-twilight-cyan group-hover:text-twilight-canvas group-hover:border-twilight-cyan transition-all shrink-0"
        >
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>

      <p className="mt-2.5 px-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
        {project.shortTagline}
      </p>

      <div className="mt-5 px-1 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
