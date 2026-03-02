import { projects } from "@/lib/data/projects";
import SectionLabel from "@/components/shared/SectionLabel";
import ProjectCard from "@/components/project/ProjectCard";
import Reveal from "@/components/shared/Reveal";

export default function ProjectGrid() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <SectionLabel>Projects</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12">
            AI로 만든 프로젝트들
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 100}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
