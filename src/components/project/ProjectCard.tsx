import Link from "next/link";
import type { Project } from "@/lib/data/types";
import StatusBadge from "./StatusBadge";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-bg-card rounded-xl border border-border-custom p-6 hover:shadow-md transition-shadow"
    >
      {/* Screenshot placeholder */}
      <div
        className="w-full h-40 rounded-lg mb-4 flex items-center justify-center"
        style={{ backgroundColor: `${project.accentColor}15` }}
      >
        <span
          className="text-3xl font-bold opacity-30"
          style={{ color: project.accentColor }}
        >
          {project.name.charAt(0)}
        </span>
      </div>

      {/* Content */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-lg font-semibold text-text-primary group-hover:text-brand transition-colors">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>

      <p className="text-sm text-text-secondary mb-3">{project.tagline}</p>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full bg-bg-secondary text-text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
