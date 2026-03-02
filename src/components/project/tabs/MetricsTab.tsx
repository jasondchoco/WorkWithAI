"use client";

import { useEffect, useState } from "react";
import type { MetricItem, ProjectStatus } from "@/lib/data/types";

interface MetricsTabProps {
  metrics: MetricItem[];
  status: ProjectStatus;
  slug: string;
}

/** Maps API response to display metrics per project */
function mapApiToMetrics(
  slug: string,
  data: Record<string, unknown>
): MetricItem[] | null {
  if (slug === "ai-market-research") {
    const total = data.totalArticles as number | undefined;
    const today = data.todayArticles as number | undefined;
    if (total === undefined) return null;
    return [
      { label: "오늘의 뉴스", value: today ? `${today}건` : "0건", note: "실시간" },
      { label: "총 수집 기사 수", value: `${total}건+`, note: "실시간" },
      { label: "카테고리", value: "8개" },
    ];
  }
  return null;
}

export default function MetricsTab({ metrics, status, slug }: MetricsTabProps) {
  const [liveMetrics, setLiveMetrics] = useState<MetricItem[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === "coming-soon" || metrics.length === 0) return;

    let cancelled = false;
    setLoading(true);

    fetch(`/api/metrics/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const mapped = mapApiToMetrics(slug, data);
        if (mapped) setLiveMetrics(mapped);
      })
      .catch(() => {
        // API not available or failed — keep static data
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, status, metrics.length]);

  if (status === "coming-soon") {
    return (
      <div className="py-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-coming-soon-bg mb-4">
          <svg
            className="w-8 h-8 text-coming-soon-text"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <p className="text-text-primary font-semibold mb-1">개발 진행 중</p>
        <p className="text-sm text-text-muted">
          서비스 출시 후 지표가 공개됩니다.
        </p>
      </div>
    );
  }

  if (metrics.length === 0) {
    return (
      <div className="py-12 text-center text-text-muted">
        <p>등록된 지표가 없습니다.</p>
      </div>
    );
  }

  const displayMetrics = liveMetrics ?? metrics;

  return (
    <div className="py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayMetrics.map((metric, i) => (
          <div
            key={i}
            className="bg-bg-card rounded-xl border border-border-custom p-5"
          >
            <p className="text-xs text-text-muted uppercase tracking-wide mb-2">
              {metric.label}
            </p>
            <p className="text-2xl font-bold text-text-primary">
              {loading && !liveMetrics ? (
                <span className="inline-block w-16 h-7 bg-bg-card animate-pulse rounded" />
              ) : (
                metric.value
              )}
            </p>
            {metric.note && (
              <p className="text-xs text-text-muted mt-1">{metric.note}</p>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-text-muted mt-6 text-center">
        {liveMetrics
          ? "* Supabase 실시간 데이터 (1시간 캐시)"
          : "* 실시간 연동 준비 중 -- 현재 수동 업데이트 수치입니다."}
      </p>
    </div>
  );
}
