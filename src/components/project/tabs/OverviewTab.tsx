import type { Project } from "@/lib/data/types";

interface OverviewTabProps {
  project: Project;
}

export default function OverviewTab({ project }: OverviewTabProps) {
  return (
    <div className="py-6 space-y-8">
      {/* Description */}
      <div>
        <p className="text-base leading-relaxed text-text-secondary">
          {project.description}
        </p>
      </div>

      {/* Screenshot placeholder */}
      <div
        className="w-full aspect-video rounded-xl flex items-center justify-center border border-border-custom"
        style={{ backgroundColor: `${project.accentColor}10` }}
      >
        <div className="text-center">
          <span
            className="text-5xl font-bold opacity-20"
            style={{ color: project.accentColor }}
          >
            {project.name.charAt(0)}
          </span>
          <p className="text-sm text-text-muted mt-2">
            스크린샷 준비 중
          </p>
        </div>
      </div>

      {/* Live URL button */}
      {project.liveUrl ? (
        <div>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-brand text-white rounded-lg hover:bg-brand-light transition-colors text-sm font-semibold"
          >
            라이브 사이트 방문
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
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      ) : project.status === "live" ? (
        <div>
          <span className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-text-muted text-sm font-medium cursor-not-allowed">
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
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            라이브 링크 준비 중
          </span>
        </div>
      ) : null}
    </div>
  );
}
