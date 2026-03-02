import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "toolmatch",
    name: "ToolMatch",
    tagline: "비개발자를 위한 AI 도구 추천 웹앱",
    description:
      "업무 상황과 목적에 맞는 AI 도구를 추천해주는 웹 애플리케이션입니다. 비개발자도 쉽게 자신에게 맞는 AI 도구를 찾을 수 있도록 직관적인 UI와 맞춤형 추천 알고리즘을 제공합니다.",
    status: "live",
    accentColor: "#2563EB",
    techStack: [
      { name: "React", category: "frontend" },
      { name: "Vite", category: "frontend" },
      { name: "Material Design", category: "frontend" },
      { name: "Vercel Analytics", category: "infra" },
    ],
    metrics: [
      { label: "누적 방문자", value: "—" },
      { label: "추천 완료", value: "—" },
    ],
    versionHistory: [
      {
        version: "v1.0",
        date: "2025-12",
        title: "초기 출시",
        changes: [
          "AI 도구 추천 엔진 구현",
          "업무 상황별 맞춤 추천",
          "도구 비교 기능",
        ],
      },
      {
        version: "v1.1",
        date: "2026-01",
        title: "UI 개선 + 다크모드",
        changes: [
          "다크모드 지원",
          "UI/UX 전면 개선",
          "추천 정확도 향상",
        ],
      },
    ],
    prdFile: "toolmatch-prd.md",
    liveUrl: "https://aitools-inky.vercel.app",
    screenshotPath: "/screenshots/toolmatch.png",
    tags: ["React", "AI", "Web App"],
  },
  {
    slug: "ai-market-research",
    name: "AI Market Research",
    tagline: "Gemini가 자동 수집 분류하는 AI 뉴스 서비스",
    description:
      "RSS와 NewsAPI에서 AI 관련 뉴스를 자동 수집하고, Google Gemini가 카테고리별로 분류하여 제공하는 뉴스 큐레이션 서비스입니다. 매일 자동으로 업데이트되며, Telegram 봇을 통해 일일 리포트를 받아볼 수 있습니다.",
    status: "live",
    accentColor: "#059669",
    techStack: [
      { name: "Next.js", category: "frontend" },
      { name: "Supabase", category: "backend" },
      { name: "Google Gemini", category: "ai" },
      { name: "Tailwind CSS", category: "frontend" },
      { name: "Vercel Cron", category: "infra" },
    ],
    metrics: [
      { label: "오늘의 뉴스", value: "—" },
      { label: "총 수집 기사 수", value: "—" },
      { label: "카테고리", value: "8개" },
    ],
    versionHistory: [
      {
        version: "v1.0",
        date: "2026-01",
        title: "RSS+NewsAPI 수집 + Gemini 분류",
        changes: [
          "RSS/NewsAPI 자동 수집 파이프라인",
          "Gemini 기반 뉴스 분류 엔진",
          "8개 카테고리 분류 체계",
          "Supabase 데이터 저장",
        ],
      },
      {
        version: "v1.1",
        date: "2026-02",
        title: "Telegram 봇 연동 + 일일 리포트",
        changes: [
          "Telegram 봇 연동",
          "일일 리포트 자동 발송",
          "Vercel Cron 기반 스케줄링",
        ],
      },
    ],
    prdFile: "ai-market-research-prd.md",
    liveUrl: "https://ai-news-dashboard-theta.vercel.app",
    screenshotPath: "/screenshots/ai-market-research.png",
    tags: ["Next.js", "AI", "Automation"],
  },
  {
    slug: "remember-blog",
    name: "리멤버 블로그",
    nameEn: "Remember Blog",
    tagline: "커리어 리더십 16편, 14K+ 조회",
    description:
      "리멤버 플랫폼에서 연재 중인 커리어/리더십 블로그입니다. '여기선 더 못 크겠다' 시리즈와 '일 잘함의 단계' 시리즈를 통해 실전 경험 기반의 인사이트를 공유하고 있습니다.",
    status: "live",
    accentColor: "#7C3AED",
    techStack: [
      { name: "콘텐츠 전략", category: "other" },
      { name: "시리즈 기획", category: "other" },
      { name: "독자 분석", category: "other" },
    ],
    metrics: [
      { label: "총 조회수", value: "14,000+" },
      { label: "게시글", value: "16편" },
      { label: "최고 조회수", value: "14,204" },
    ],
    versionHistory: [
      {
        version: "v1.0",
        date: "2025-11",
        title: "'여기선 더 못 크겠다' 시리즈 시작",
        changes: [
          "시리즈 8편 연재 시작",
          "커리어 전환 경험 공유",
          "독자 반응 분석 시작",
        ],
      },
      {
        version: "v2.0",
        date: "2025-12",
        title: "'일 잘함의 단계' 시리즈 시작",
        changes: [
          "새 시리즈 4편 연재 시작",
          "리더십/실무 인사이트 확장",
        ],
      },
      {
        version: "v2.1",
        date: "2026-02",
        title: "누적 16편, 조회수 14K 돌파",
        changes: [
          "누적 게시글 16편 달성",
          "총 조회수 14,000+ 돌파",
          "시리즈 간 크로스 레퍼런스 구축",
        ],
      },
    ],
    prdFile: "remember-blog-prd.md",
    liveUrl: "",
    screenshotPath: "/screenshots/remember-blog.png",
    tags: ["Content", "Career", "Leadership"],
  },
  {
    slug: "automaions",
    name: "Automaions",
    tagline: "Calendar + Notion + AI를 연결하는 iOS/macOS 유니버설 앱",
    description:
      "캘린더, Notion, AI를 하나로 연결하는 iOS/macOS 유니버설 앱입니다. 일정 관리와 노트 작성을 AI가 보조하며, 자동화된 워크플로우로 생산성을 극대화합니다.",
    status: "coming-soon",
    accentColor: "#EA580C",
    techStack: [
      { name: "Swift 6", category: "mobile" },
      { name: "SwiftUI", category: "mobile" },
      { name: "CoreData", category: "mobile" },
      { name: "CloudKit", category: "infra" },
      { name: "Notion API", category: "backend" },
    ],
    metrics: [],
    versionHistory: [
      {
        version: "v0.1",
        date: "2026-03",
        title: "아키텍처 설계 + 타입 시스템 구축",
        changes: [
          "앱 아키텍처 설계",
          "Swift 6 타입 시스템 구축",
          "CoreData 모델 정의",
        ],
      },
    ],
    prdFile: "automaions-prd.md",
    screenshotPath: "/screenshots/automaions.png",
    tags: ["Swift", "iOS", "Native App"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
