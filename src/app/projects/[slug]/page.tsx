import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { featuredProjects, getNextProject, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortTagline,
    openGraph: { title: project.title, description: project.shortTagline, images: [project.thumbnail] },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-twilight-cyan transition-colors">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Projects</span>
      </Link>

      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">{project.title}</h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">{project.shortTagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-twilight-canvas text-sm font-semibold shadow-lg hover:opacity-90 transition-opacity">
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>Visit Website</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-800 dark:text-white text-sm font-medium hover:border-twilight-cyan transition-colors">
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>Source Code</span>
          </a>
        </div>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-950 shadow-2xl">
        <Image src={project.thumbnail} alt={project.thumbnailAlt} fill priority className="object-cover" />
      </div>

      <div className="grid lg:grid-cols-12 gap-10 pt-2">
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.introParagraphs.map((para) => (<p key={para}>{para}</p>))}
          </div>

          <div className="pt-2 space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Key Features</h2>
            <ul className="space-y-3.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {project.keyFeatures.map((feat) => (
                <li key={feat.title} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-twilight-cyan mt-2.5 shrink-0" />
                  <span><strong className="text-slate-900 dark:text-white">{feat.title}:</strong> {feat.description}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="pt-2 text-base text-slate-600 dark:text-slate-400 leading-relaxed">{project.closingNote}</p>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0D111E]/95 p-6 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] text-slate-800 dark:text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Link href={`/projects/${nextProject.slug}`} className="group flex items-center justify-between rounded-2xl border border-slate-200 dark:border-white/10 bg-white/85 dark:bg-[#0D111E]/95 p-6 hover:border-twilight-cyan/60 transition-all">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500">Next Project</p>
              <p className="mt-1 text-lg font-bold text-slate-900 dark:text-white group-hover:text-twilight-cyan transition-colors">{nextProject.title}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-twilight-cyan group-hover:translate-x-1 transition-all" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </article>
  );
}
