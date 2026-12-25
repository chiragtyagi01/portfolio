import type { Metadata } from "next";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { featuredProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Featured full-stack projects engineered by ${siteConfig.name}: Lending-Diary, StudyBuddy, Expense Tracker App, and MovieFlix.`,
};

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">Projects</h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          A curated collection of my full-stack builds, crafted with dedication.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
