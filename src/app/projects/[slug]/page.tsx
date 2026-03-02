import { readFileSync } from "fs";
import { join } from "path";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projects, getProjectBySlug } from "@/lib/data/projects";
import StatusBadge from "@/components/project/StatusBadge";
import ProjectTabs from "@/components/project/ProjectTabs";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    openGraph: {
      images: [project.screenshotPath],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  let prdContent = "";
  try {
    prdContent = readFileSync(
      join(process.cwd(), "content/prd", project.prdFile),
      "utf-8"
    );
  } catch {
    prdContent = "PRD 문서를 준비 중입니다.";
  }

  return (
    <main className="pt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
          <Link href="/" className="hover:text-brand transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#projects"
            className="hover:text-brand transition-colors"
          >
            Projects
          </Link>
          <span>/</span>
          <span className="text-text-primary">{project.name}</span>
        </nav>

        {/* Project header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary">
              {project.name}
            </h1>
            <StatusBadge status={project.status} />
          </div>
          <p className="text-lg text-text-secondary">{project.tagline}</p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-brand hover:text-brand-light transition-colors mt-2"
            >
              라이브 사이트 방문
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>

        {/* Tabs */}
        <ProjectTabs project={project} prdContent={prdContent} />

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-border-custom">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-brand transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            다른 프로젝트 보기
          </Link>
        </div>
      </div>
    </main>
  );
}
