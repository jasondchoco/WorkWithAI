import type { ProjectStatus } from "@/lib/data/types";

interface StatusBadgeProps {
  status: ProjectStatus;
}

const statusConfig: Record<ProjectStatus, { label: string; className: string }> = {
  live: {
    label: "Live",
    className: "bg-live-bg text-live-text",
  },
  "coming-soon": {
    label: "Coming Soon",
    className: "bg-coming-soon-bg text-coming-soon-text",
  },
  wip: {
    label: "WIP",
    className: "bg-slate-100 text-slate-600",
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full ${config.className}`}
    >
      {config.label}
    </span>
  );
}
