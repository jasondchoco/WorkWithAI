import type { VersionEntry } from "@/lib/data/types";

interface VersionHistoryTabProps {
  versionHistory: VersionEntry[];
}

export default function VersionHistoryTab({
  versionHistory,
}: VersionHistoryTabProps) {
  if (versionHistory.length === 0) {
    return (
      <div className="py-12 text-center text-text-muted">
        <p>버전 이력이 아직 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="relative pl-8 border-l-2 border-border-custom space-y-8">
        {versionHistory.map((entry, i) => (
          <div key={i} className="relative">
            {/* Timeline dot */}
            <div className="absolute -left-[2.25rem] top-1 w-4 h-4 rounded-full bg-brand border-2 border-white" />

            <p className="text-xs text-text-muted mb-1">{entry.date}</p>
            <h4 className="font-semibold text-text-primary mb-2">
              {entry.version} &mdash; {entry.title}
            </h4>
            <ul className="text-sm text-text-secondary space-y-1">
              {entry.changes.map((change, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-text-muted shrink-0" />
                  {change}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
