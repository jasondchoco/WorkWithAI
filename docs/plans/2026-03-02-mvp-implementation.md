# WorkWithAI MVP 구현 계획

> **작성일**: 2026-03-02 | **담당**: tech-architect | **기준 PRD**: docs/PRD.md
> **목표**: Phase 1 MVP — 정적 콘텐츠 기반, Vercel 배포 가능한 완전한 사이트

---

## 1. 기술 스택

| 레이어 | 기술 | 버전 | 선택 이유 |
|--------|------|------|-----------|
| 프레임워크 | Next.js (App Router) | 15.x | SSR/SSG/ISR, API Routes, 기존 포트폴리오와 동일 스택 |
| 언어 | TypeScript | 5.x | 타입 안전성, 기존 포트폴리오와 동일 |
| 스타일링 | Tailwind CSS | 4.x | 기존 포트폴리오와 동일 버전, 유틸리티 클래스 |
| UI 컴포넌트 | shadcn/ui | latest | Tab, Badge 등 필요 컴포넌트만 선택 설치 |
| 폰트 | Pretendard | CDN | 한글 최적화, next/font/local로 로드 |
| 콘텐츠 | TypeScript 데이터 파일 | — | MDX는 MVP 과도 — TS 파일로 단순화 |
| 배포 | Vercel | — | 기존 인프라, GitHub 연동 |
| 분석 | PostHog | — | Phase 2 연동 (MVP에서는 환경변수만 준비) |

**MDX 대신 TypeScript 데이터 파일을 선택한 이유**: MVP 범위에서 콘텐츠가 4개 프로젝트로 고정됨. MDX 설정 복잡도 대비 효용이 낮음. Phase 2에서 PRD 탭 콘텐츠 증가 시 MDX 전환 검토.

---

## 2. 프로젝트 구조

```
WorkWithAI/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout (Pretendard, metadata)
│   │   ├── page.tsx                      # / — Hero + Project Grid
│   │   ├── globals.css                   # CSS 토큰 + Tailwind import
│   │   ├── robots.ts                     # robots.txt
│   │   ├── sitemap.ts                    # sitemap.xml
│   │   ├── opengraph-image.tsx           # OG 이미지 (Next.js ImageResponse)
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # /projects/[slug] — 5탭 상세 페이지
│   │   ├── about/
│   │   │   └── page.tsx                  # /about — 프레임워크 + 커리어 요약
│   │   └── contact/
│   │       └── page.tsx                  # /contact — 연락처 + 크로스링크
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx            # 상단 고정 네비게이션
│   │   │   └── Footer.tsx                # 푸터 + 크로스링크
│   │   ├── home/
│   │   │   ├── Hero.tsx                  # 태그라인 + 서브카피 + 핵심 수치 + CTA
│   │   │   └── ProjectGrid.tsx           # 프로젝트 카드 그리드
│   │   ├── project/
│   │   │   ├── ProjectCard.tsx           # 개별 카드 (그리드용)
│   │   │   ├── ProjectTabs.tsx           # 5탭 컨테이너 (shadcn Tabs)
│   │   │   ├── tabs/
│   │   │   │   ├── OverviewTab.tsx       # 탭1: 소개 + 스크린샷 + 라이브 링크
│   │   │   │   ├── TechStackTab.tsx      # 탭2: 기술 스택 + 아키텍처
│   │   │   │   ├── MetricsTab.tsx        # 탭3: 지표 (MVP: 정적 수치)
│   │   │   │   ├── VersionHistoryTab.tsx # 탭4: 세로 타임라인
│   │   │   │   └── PrdTab.tsx            # 탭5: PRD 공개 버전
│   │   │   └── StatusBadge.tsx           # Live / Coming Soon 배지
│   │   ├── about/
│   │   │   ├── FrameworkVisualization.tsx # 3-Step 프레임워크 시각화
│   │   │   └── CareerSummary.tsx          # 경력 하이라이트 카드
│   │   └── shared/
│   │       ├── Reveal.tsx                # 스크롤 진입 페이드 애니메이션
│   │       ├── SectionLabel.tsx          # 섹션 상단 레이블 (소문자 트래킹)
│   │       └── CrossLink.tsx             # 포트폴리오 크로스링크 배너
│   ├── lib/
│   │   └── data/
│   │       ├── projects.ts               # 프로젝트 데이터 SSOT (4개)
│   │       ├── site.ts                   # 사이트 전역 설정 (URL, 이름, 소셜)
│   │       └── types.ts                  # 공통 TypeScript 타입 정의
│   └── styles/                           # (globals.css가 app/ 안에 있으므로 빈 폴더 or 삭제)
├── public/
│   ├── screenshots/
│   │   ├── toolmatch.png
│   │   ├── ai-market-research.png
│   │   ├── remember-blog.png
│   │   └── automaions.png
│   └── fonts/
│       └── Pretendard-*.woff2            # (선택) 로컬 폰트 파일
├── content/
│   └── prd/
│       ├── toolmatch-prd.md              # ToolMatch PRD 공개 버전 (민감정보 제거)
│       ├── ai-market-research-prd.md     # AI Market Research PRD 공개 버전
│       ├── remember-blog-prd.md          # 리멤버 블로그 PRD 공개 버전
│       └── automaions-prd.md             # Automaions PRD 공개 버전
├── docs/
│   ├── PRD.md
│   └── plans/
│       └── 2026-03-02-mvp-implementation.md
├── CLAUDE.md
├── next.config.ts
├── tailwind.config.ts                    # (Tailwind v4에서는 CSS 기반이므로 불필요할 수 있음)
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## 3. 데이터 레이어 설계

### 3.1 타입 정의 (`src/lib/data/types.ts`)

```typescript
export type ProjectStatus = "live" | "coming-soon" | "wip";

export interface TechStackItem {
  name: string;
  category: "frontend" | "backend" | "infra" | "ai" | "mobile" | "other";
}

export interface VersionEntry {
  version: string;       // "v1.0", "v1.1" 등
  date: string;          // "2025-03"
  title: string;         // "초기 출시"
  changes: string[];     // 주요 변경사항 목록
}

export interface MetricItem {
  label: string;         // "총 조회수"
  value: string;         // "14,000+"
  note?: string;         // 보조 설명 (선택)
}

export interface Project {
  slug: string;
  name: string;
  nameEn?: string;
  tagline: string;         // 한줄 설명
  description: string;     // 상세 설명 (Overview 탭)
  status: ProjectStatus;
  accentColor: string;     // Tailwind 색상 토큰 또는 hex
  techStack: TechStackItem[];
  metrics: MetricItem[];
  versionHistory: VersionEntry[];
  prdFile: string;         // content/prd/ 하위 파일명
  liveUrl?: string;        // 라이브 링크
  screenshotPath: string;  // /screenshots/xxx.png
  tags: string[];          // 카드 태그 표시용
}
```

### 3.2 프로젝트 데이터 (`src/lib/data/projects.ts`)

4개 프로젝트 데이터를 `Project[]` 배열로 정의. 순서 = 표시 순서.

```typescript
// 데이터 구조 예시 (실제 값은 구현 시 채울 것)
export const projects: Project[] = [
  {
    slug: "toolmatch",
    name: "ToolMatch",
    tagline: "비개발자를 위한 AI 도구 추천 웹앱",
    status: "live",
    accentColor: "#2563EB",   // blue-600
    techStack: [
      { name: "React", category: "frontend" },
      { name: "Vite", category: "frontend" },
      { name: "Material Design", category: "frontend" },
    ],
    metrics: [
      { label: "누적 방문자", value: "TBD" },
      { label: "추천 완료", value: "TBD" },
    ],
    versionHistory: [ /* 버전 항목 */ ],
    prdFile: "toolmatch-prd.md",
    liveUrl: "https://...",
    screenshotPath: "/screenshots/toolmatch.png",
    tags: ["React", "AI", "Web App"],
  },
  {
    slug: "ai-market-research",
    name: "AI Market Research",
    tagline: "Gemini가 자동 수집·분류하는 AI 뉴스 서비스",
    status: "live",
    accentColor: "#059669",   // emerald-600
    techStack: [
      { name: "Next.js", category: "frontend" },
      { name: "Supabase", category: "backend" },
      { name: "Gemini", category: "ai" },
    ],
    // ...
  },
  {
    slug: "remember-blog",
    name: "리멤버 블로그",
    tagline: "커리어·리더십 16편, 14K+ 조회",
    status: "live",
    accentColor: "#7C3AED",   // violet-600
    techStack: [
      { name: "콘텐츠 전략", category: "other" },
    ],
    metrics: [
      { label: "총 조회수", value: "14,000+" },
      { label: "게시글 수", value: "16편" },
    ],
    // ...
  },
  {
    slug: "automaions",
    name: "Automaions",
    tagline: "Calendar + Notion + AI를 연결하는 iOS 앱",
    status: "coming-soon",
    accentColor: "#EA580C",   // orange-600
    techStack: [
      { name: "Swift", category: "mobile" },
      { name: "SwiftUI", category: "mobile" },
    ],
    // ...
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
```

### 3.3 PRD 공개 콘텐츠 (`content/prd/*.md`)

각 파일은 Markdown 형식. PrdTab에서 `fetch()` 또는 `fs.readFileSync()`로 읽어 `<pre>` 또는 마크다운 렌더링. MVP에서는 단순 `<pre>` 렌더링으로 시작, Phase 2에서 `react-markdown` 추가.

---

## 4. 스타일링 시스템

### 4.1 CSS 토큰 (`src/app/globals.css`)

기존 포트폴리오의 토큰 구조를 베이스로, accent 색상 시스템을 추가.

```css
@import "tailwindcss";

@theme inline {
  /* === Background === */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8fafc;
  --color-bg-card: #f1f5f9;

  /* === Accent (WorkWithAI 브랜드 — 기존 포트폴리오의 gold와 구분) === */
  --color-accent: #1d4ed8;          /* blue-700 — AI/Tech 느낌 */
  --color-accent-light: #3b82f6;    /* hover state */

  /* === Text === */
  --color-text-primary: #0f172a;    /* slate-900 */
  --color-text-secondary: #475569;  /* slate-600 */
  --color-text-muted: #64748b;      /* slate-500 — WCAG 4.5:1 보장 확인 필요 */

  /* === Border === */
  --color-border: #e2e8f0;          /* slate-200 */

  /* === Status Badge === */
  --color-live-bg: #dcfce7;         /* green-100 */
  --color-live-text: #15803d;       /* green-700 */
  --color-coming-soon-bg: #fef3c7;  /* amber-100 */
  --color-coming-soon-text: #b45309; /* amber-700 */

  /* === Font === */
  --font-sans: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

html { scroll-behavior: smooth; }

body {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
}

/* 진입 애니메이션 (기존 포트폴리오와 동일 패턴) */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
.anim-fade-up { animation: fadeUp 0.6s ease-out both; }
.anim-d1 { animation-delay: 0.1s; }
.anim-d2 { animation-delay: 0.2s; }
.anim-d3 { animation-delay: 0.35s; }
.anim-d4 { animation-delay: 0.5s; }
```

### 4.2 타이포그래피 규칙

| 용도 | 클래스 | 크기 |
|------|--------|------|
| 메인 헤드라인 (Hero) | `text-5xl md:text-7xl font-black` | 48→72px |
| 섹션 제목 | `text-3xl md:text-4xl font-bold` | 30→36px |
| 카드 제목 | `text-lg font-semibold` | 18px |
| 본문 | `text-base leading-relaxed` | 16px |
| 레이블/배지 | `text-xs font-semibold tracking-[0.2em] uppercase` | 12px |

### 4.3 Pretendard 폰트 로드

`next/font/local`을 사용해 `layout.tsx`에서 로드. Pretendard woff2 파일을 `public/fonts/`에 배치.

```typescript
// app/layout.tsx
import localFont from "next/font/local";

const pretendard = localFont({
  src: [
    { path: "../../public/fonts/Pretendard-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/Pretendard-Medium.woff2",  weight: "500" },
    { path: "../../public/fonts/Pretendard-SemiBold.woff2", weight: "600" },
    { path: "../../public/fonts/Pretendard-Bold.woff2",    weight: "700" },
    { path: "../../public/fonts/Pretendard-Black.woff2",   weight: "900" },
  ],
  variable: "--font-pretendard",
  display: "swap",
});
```

폰트 파일이 없을 경우 CDN 대안: `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/variable/pretendardvariable.css" />`을 `layout.tsx`의 `<head>`에 추가.

### 4.4 컴포넌트 스타일 패턴

```
카드:       bg-bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow
버튼(primary): bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent-light transition-colors text-sm font-semibold
버튼(secondary): border border-border text-text-primary px-6 py-3 rounded-lg hover:border-accent hover:text-accent transition-colors
섹션 간격:  py-24 md:py-32
컨테이너:   max-w-6xl mx-auto px-6
```

---

## 5. 페이지별 구현 명세

### 5.1 레이아웃 (`src/app/layout.tsx`)

**역할**: 전체 사이트 메타데이터, 폰트, Navigation, Footer 래핑.

```typescript
// 필수 구현 항목
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "WorkWithAI | AI Business × Product", template: "%s | WorkWithAI" },
  description: "비개발자가 AI로 사업 구조를 바꾼 실전 기록",
  keywords: ["AI 비즈니스", "AI 포트폴리오", "비개발자 AI", "AI 자동화", "서재문", "Jason Seo"],
  openGraph: { type: "website", locale: "ko_KR", siteName: "WorkWithAI" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
```

`<html lang="ko">` 필수. body에 `<Navigation />` + `{children}` + `<Footer />` 구조.

---

### 5.2 홈 페이지 (`/`)

**파일**: `src/app/page.tsx`

**구성**:
```
<Navigation />
<main>
  <Hero />          ← 태그라인, 서브카피, 핵심 수치 3개, CTA 2개
  <ProjectGrid />   ← 4개 카드 그리드
</main>
<Footer />
```

#### Hero 컴포넌트 (`src/components/home/Hero.tsx`)

**표시 요소**:
- 상단 레이블: `"AI Business × Product"` (accent 색상, 소문자 트래킹)
- 메인 헤드라인: `"비개발자가 AI로"` 줄바꿈 `"사업 구조를 바꿨다"` (black weight)
- 서브카피: `"비개발자가 AI로 사업 구조를 바꾼 실전 기록"` (text-secondary)
- 핵심 수치 3개 (border-t 구분선으로 가로 배열):
  - `"4개 프로젝트"` / `"Live 서비스 3개"` / `"14K+ 조회수"`
- CTA 버튼 2개:
  - Primary: `"프로젝트 보기"` → `/#projects` 스크롤
  - Secondary: `"연락하기"` → `/contact`

**Props**: 없음 (데이터는 컴포넌트 내에 하드코딩 or `site.ts`에서 import)

#### ProjectGrid 컴포넌트 (`src/components/home/ProjectGrid.tsx`)

**역할**: `projects` 배열을 받아 2열(모바일 1열) 그리드로 `ProjectCard` 렌더링.

```typescript
// section id="projects" 로 Hero CTA 앵커 연결
<section id="projects" className="py-24 md:py-32 bg-bg-secondary">
  <div className="max-w-6xl mx-auto px-6">
    <SectionLabel>Projects</SectionLabel>
    <h2>...제목...</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
      {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
    </div>
  </div>
</section>
```

---

### 5.3 프로젝트 상세 페이지 (`/projects/[slug]`)

**파일**: `src/app/projects/[slug]/page.tsx`

**데이터 패칭**:
```typescript
// 정적 생성 (SSG)
export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  return {
    title: project?.name,
    description: project?.tagline,
    openGraph: { images: [project?.screenshotPath ?? ""] },
  };
}
```

**페이지 구성**:
```
- 브레드크럼: Home > Projects > {프로젝트명}
- 프로젝트 헤더: 이름 + 태그라인 + StatusBadge + liveUrl 링크
- ProjectTabs (5탭)
- 하단: "다른 프로젝트 보기" 링크 → `/`
```

#### ProjectTabs (`src/components/project/ProjectTabs.tsx`)

shadcn/ui의 `<Tabs>` 컴포넌트 사용.

```typescript
// 탭 구성
const tabs = [
  { value: "overview",         label: "Overview",         component: <OverviewTab /> },
  { value: "tech-stack",       label: "Tech Stack",       component: <TechStackTab /> },
  { value: "metrics",          label: "Metrics",          component: <MetricsTab /> },
  { value: "version-history",  label: "Version History",  component: <VersionHistoryTab /> },
  { value: "prd",              label: "PRD",              component: <PrdTab /> },
];
```

`"use client"` 사용 (탭 상태 관리). URL 쿼리파라미터 (`?tab=tech-stack`)로 딥링크 지원은 Phase 2로 미룸.

#### OverviewTab (`src/components/project/tabs/OverviewTab.tsx`)

- 프로젝트 설명 (`project.description`)
- 스크린샷 이미지 (`<Image>` 컴포넌트, `priority` 없음)
- 라이브 링크 버튼 (있는 경우만 표시)
- "이 프로젝트를 만든 이유" 섹션 (데이터에 `whyBuilt: string` 필드 추가)

#### TechStackTab (`src/components/project/tabs/TechStackTab.tsx`)

- `category`별로 그룹핑하여 표시
- 각 기술명을 pill 형태 badge로 렌더링
- 아키텍처 설명은 `project.architectureNote?: string` 필드로 텍스트 표시 (다이어그램은 Phase 2)

#### MetricsTab (`src/components/project/tabs/MetricsTab.tsx`)

- MVP: `project.metrics` 배열을 정적 수치 카드로 표시
- 각 카드: `label` + `value` (큰 숫자) + `note`
- "실시간 연동 준비 중" 안내 텍스트 표시 (Phase 2 연동 예정 명시)
- `status === "coming-soon"` 인 경우 "개발 중" 메시지 대체 표시

#### VersionHistoryTab (`src/components/project/tabs/VersionHistoryTab.tsx`)

세로 타임라인 형식. 왼쪽 세로선 + 원형 점 + 오른쪽 내용.

```
|
●  v1.0 · 2025-03
|  초기 출시
|  - 기능 A
|  - 기능 B
|
●  v1.1 · 2025-05
|  ...
```

```typescript
// 구현 패턴
<div className="relative pl-8 border-l-2 border-border space-y-8">
  {versionHistory.map((entry, i) => (
    <div key={i} className="relative">
      {/* 타임라인 점 */}
      <div className="absolute -left-[2.25rem] top-1 w-4 h-4 rounded-full bg-accent border-2 border-white" />
      <p className="text-xs text-text-muted mb-1">{entry.date}</p>
      <h4 className="font-semibold mb-2">{entry.version} — {entry.title}</h4>
      <ul className="text-sm text-text-secondary space-y-1">
        {entry.changes.map((c, j) => <li key={j}>• {c}</li>)}
      </ul>
    </div>
  ))}
</div>
```

#### PrdTab (`src/components/project/tabs/PrdTab.tsx`)

- `content/prd/{slug}-prd.md` 파일을 서버 컴포넌트에서 읽어 전달
- MVP: `<pre className="whitespace-pre-wrap text-sm text-text-secondary">` 로 원시 마크다운 표시
- Phase 2: `react-markdown` + `@tailwindcss/typography` prose 스타일 적용

```typescript
// app/projects/[slug]/page.tsx (서버 컴포넌트)에서 읽어 PrdTab에 props로 전달
import { readFileSync } from "fs";
import { join } from "path";

const prdContent = readFileSync(
  join(process.cwd(), "content/prd", project.prdFile),
  "utf-8"
);
// → <PrdTab content={prdContent} />
```

---

### 5.4 About 페이지 (`/about`)

**파일**: `src/app/about/page.tsx`

**구성**:
```
1. 페이지 헤더: 제목 + 한줄 소개
2. FrameworkVisualization  ← 3-Step 프레임워크
3. CareerSummary            ← 경력 하이라이트 카드 3-4개
4. CrossLink 배너           ← 기존 포트폴리오 링크
```

#### FrameworkVisualization (`src/components/about/FrameworkVisualization.tsx`)

PRD F5 기준: "프로세스 맵핑 → AI 적용 스코어링 → MVP 구축·검증" 3단계.

```
[Step 1]        [Step 2]              [Step 3]
프로세스 맵핑  →  AI 적용 스코어링  →  MVP 구축·검증
현재 업무 흐름     ROI 대비 자동화       실제 서비스로
을 시각화          우선순위 결정         증명
```

모바일: 세로 스택 (화살표 아래 방향). 데스크톱: 가로 3단 + 화살표.

각 단계 카드:
- 번호 (01, 02, 03)
- 단계명
- 한 줄 설명
- accent 색상 왼쪽 border

#### CareerSummary (`src/components/about/CareerSummary.tsx`)

경력 하이라이트 3-4개를 카드로 표시. 상세 이력은 포트폴리오 링크로 유도.

데이터는 `site.ts`에 `careerHighlights` 배열로 정의:
```typescript
export const careerHighlights = [
  { period: "2021–2025", company: "쏘카", role: "팀장", hook: "4년 연속 +75% 성장, AI 시스템 3종 직접 구축" },
  { period: "2016–2021", company: "메종", role: "COO·공동창업", hook: "0→30억, 100만불 수출탑, 엑싯" },
  // ...
];
```

#### CrossLink 배너 (`src/components/shared/CrossLink.tsx`)

```typescript
// Props
interface CrossLinkProps {
  href: string;           // "https://portfolio-one-tawny-97.vercel.app"
  label: string;          // "전체 커리어 이력 보기"
  description?: string;   // "사업총괄·GM 포트폴리오 →"
}
```

`bg-bg-secondary border border-border rounded-xl p-6` 카드 형태. 외부 링크 아이콘 포함.

---

### 5.5 Contact 페이지 (`/contact`)

**파일**: `src/app/contact/page.tsx`

**구성**:
```
1. 페이지 헤더: "연락하기"
2. 이메일 링크 (mailto)
3. 소셜 링크 카드 그리드: LinkedIn, GitHub, 리멤버 프로필
4. CrossLink 배너 → 포트폴리오
```

**MVP 범위**: 연락 폼 없음. `mailto:` 링크로 대체. Phase 2에서 Resend 기반 폼 추가.

소셜 링크 카드 (`site.ts`에서 데이터 관리):
```typescript
export const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/z2ops", icon: "linkedin" },
  { name: "GitHub",   url: "https://github.com/...",            icon: "github" },
  { name: "리멤버",   url: "https://...",                       icon: "remember" },
];
```

---

### 5.6 Navigation (`src/components/layout/Navigation.tsx`)

기존 포트폴리오의 Navigation 패턴을 그대로 차용.

```typescript
const navItems = [
  { label: "Projects", href: "/#projects" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];
```

로고: `"WorkWithAI"` 텍스트 → `/` 링크. 스크롤 시 `bg-white/95 backdrop-blur-md` 전환 (기존 포트폴리오와 동일 구현).

`"use client"` 사용 (scroll 이벤트, 모바일 메뉴 상태).

---

### 5.7 Footer (`src/components/layout/Footer.tsx`)

```
WorkWithAI | AI Business × Product
© 2026 서재문 (Jason Seo)
[포트폴리오 사이트 링크]
```

---

## 6. 컴포넌트 Props 명세

| 컴포넌트 | 주요 Props | 비고 |
|---------|-----------|------|
| `ProjectCard` | `project: Project` | 카드 클릭 시 `/projects/[slug]` 이동 |
| `ProjectTabs` | `project: Project; prdContent: string` | shadcn Tabs 래핑 |
| `OverviewTab` | `project: Project` | 서버 컴포넌트 가능 |
| `TechStackTab` | `techStack: TechStackItem[]` | — |
| `MetricsTab` | `metrics: MetricItem[]; status: ProjectStatus` | — |
| `VersionHistoryTab` | `versionHistory: VersionEntry[]` | — |
| `PrdTab` | `content: string` | 서버에서 읽은 md 텍스트 |
| `StatusBadge` | `status: ProjectStatus` | — |
| `SectionLabel` | `children: React.ReactNode` | 섹션 상단 소문자 레이블 |
| `CrossLink` | `href: string; label: string; description?: string` | 외부 링크 배너 |
| `FrameworkVisualization` | 없음 | 데이터 내장 |
| `CareerSummary` | 없음 | `site.ts`에서 import |
| `Reveal` | `children; delay?: number` | 스크롤 진입 애니메이션 |

---

## 7. SEO 구현

### 7.1 메타데이터 구조

| 파일 | 메타데이터 |
|------|-----------|
| `app/layout.tsx` | 사이트 전역 title template, description, OG, twitter |
| `app/page.tsx` | — (layout의 default 사용) |
| `app/projects/[slug]/page.tsx` | `generateMetadata()` — 프로젝트별 동적 생성 |
| `app/about/page.tsx` | 정적 metadata export |
| `app/contact/page.tsx` | 정적 metadata export |

### 7.2 OG 이미지 (`app/opengraph-image.tsx`)

Next.js `ImageResponse`를 사용한 동적 OG 이미지 생성.

```typescript
// 사이트 전역 OG: 1200×630, 흰 배경
// 텍스트: "WorkWithAI" + "AI Business × Product"
// Pretendard 폰트 fetch 필요 (woff 형식)
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
```

프로젝트별 OG는 Phase 2에서 `/projects/[slug]/opengraph-image.tsx` 추가.

### 7.3 sitemap.ts

```typescript
export default function sitemap(): MetadataRoute.Sitemap {
  const projectUrls = projects.map((p) => ({
    url: `${SITE_URL}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    { url: SITE_URL, priority: 1.0, changeFrequency: "weekly" },
    { url: `${SITE_URL}/about`, priority: 0.7 },
    { url: `${SITE_URL}/contact`, priority: 0.6 },
    ...projectUrls,
  ];
}
```

### 7.4 robots.ts

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

### 7.5 JSON-LD (구조화 데이터)

`app/page.tsx`에 `<script type="application/ld+json">` 삽입:
```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "서재문 (Jason Seo)",
  "url": "https://workwithai.vercel.app",
  "knowsAbout": ["AI 비즈니스", "제품 개발", "자동화"]
}
```

---

## 8. 반응형 전략 (모바일 퍼스트)

| 브레이크포인트 | 범위 | 주요 레이아웃 변화 |
|-------------|------|-----------------|
| 기본 (모바일) | 0–767px | 1열 그리드, 세로 스택 |
| `md:` | 768px+ | 2열 그리드, 가로 레이아웃 |
| `lg:` | 1024px+ | 최대 너비 고정, 여백 확대 |

| 컴포넌트 | 모바일 | 데스크톱 |
|---------|--------|---------|
| ProjectGrid | `grid-cols-1` | `md:grid-cols-2` |
| Hero 수치 | `grid-cols-1` | `lg:grid-cols-3` |
| FrameworkVisualization | 세로 스택 | `md:flex-row` 가로 3단 |
| Navigation | 햄버거 메뉴 | 가로 링크 |
| 탭 레이블 | 스크롤 가능 (overflow-x-auto) | 고정 가로 배열 |

**터치 타겟**: 모든 버튼/링크 `min-h-[44px]` 보장 (기존 포트폴리오와 동일 기준).

---

## 9. 빌드 순서 (증분 개발)

각 단계 완료 후 `npm run build` 실행하여 빌드 에러 확인 후 다음 단계 진행.

### Phase 1-A: 프로젝트 초기화 (기반 설정)

- [ ] **Step 1**: Next.js 프로젝트 초기화
  ```bash
  npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*" --no-eslint
  ```
  결과 확인: `npm run dev` → localhost:3000 접근 가능

- [ ] **Step 2**: shadcn/ui 초기화
  ```bash
  npx shadcn@latest init
  # style: default, base color: slate, CSS variables: yes
  npx shadcn@latest add tabs badge
  ```
  결과 확인: `src/components/ui/tabs.tsx` 생성됨

- [ ] **Step 3**: Pretendard 폰트 설정
  - `public/fonts/` 폴더에 woff2 파일 5종 배치 (Regular, Medium, SemiBold, Bold, Black)
  - `src/app/layout.tsx`에 `localFont` 설정
  - 결과 확인: 브라우저 DevTools에서 Pretendard 폰트 로드 확인

- [ ] **Step 4**: `src/app/globals.css` — CSS 토큰 정의 (섹션 4.1 기준)
  결과 확인: `bg-bg-primary` 등 커스텀 토큰이 적용됨

- [ ] **Step 5**: 데이터 타입 정의
  - `src/lib/data/types.ts` 작성 (섹션 3.1 기준)
  - 결과 확인: TypeScript 컴파일 에러 없음

- [ ] **Step 6**: `src/lib/data/site.ts` 작성
  - SITE_URL, socialLinks, careerHighlights, heroStats 등 사이트 전역 데이터

- [ ] **Step 7**: `src/lib/data/projects.ts` 작성 — 4개 프로젝트 전체 데이터 채우기
  결과 확인: `getProjectBySlug("toolmatch")` 반환값 콘솔 확인

### Phase 1-B: 레이아웃 + 공용 컴포넌트

- [ ] **Step 8**: `src/components/shared/SectionLabel.tsx` 작성
  결과 확인: Storybook 없이 임시 페이지에서 렌더링 확인

- [ ] **Step 9**: `src/components/shared/Reveal.tsx` 작성
  - Intersection Observer 사용 (`"use client"`)
  - 뷰포트 진입 시 `opacity-0 translate-y-6` → `opacity-100 translate-y-0` 전환
  결과 확인: 스크롤 시 페이드업 확인

- [ ] **Step 10**: `src/components/shared/CrossLink.tsx` 작성

- [ ] **Step 11**: `src/components/layout/Navigation.tsx` 작성
  - 기존 포트폴리오 Navigation 패턴 복사 후 WorkWithAI 네비 항목으로 수정
  결과 확인: 모바일 햄버거 메뉴 작동, 스크롤 시 배경 전환

- [ ] **Step 12**: `src/components/layout/Footer.tsx` 작성

- [ ] **Step 13**: `src/app/layout.tsx` 완성
  - metadata, 폰트, Navigation, Footer 통합
  결과 확인: 모든 페이지에 네비/푸터 표시

### Phase 1-C: 홈 페이지

- [ ] **Step 14**: `src/components/project/StatusBadge.tsx` 작성
  - `status === "live"` → 초록 배지, `"coming-soon"` → 노란 배지

- [ ] **Step 15**: `src/components/project/ProjectCard.tsx` 작성
  - 스크린샷 이미지, 프로젝트명, 태그라인, 태그 pill, StatusBadge
  - `href="/projects/{slug}"` 링크 래핑
  결과 확인: 카드 UI 렌더링, 링크 작동

- [ ] **Step 16**: `src/components/home/ProjectGrid.tsx` 작성
  결과 확인: 4개 카드 2열 그리드 표시

- [ ] **Step 17**: `src/components/home/Hero.tsx` 작성
  결과 확인: 태그라인, 서브카피, 수치 3개, CTA 버튼 2개 표시

- [ ] **Step 18**: `src/app/page.tsx` 완성
  ```bash
  npm run build  # 빌드 에러 없는지 확인
  ```
  결과 확인: `/` 접근 시 Hero + ProjectGrid 표시

### Phase 1-D: 프로젝트 상세 페이지

- [ ] **Step 19**: `content/prd/*.md` 4개 파일 작성
  - 각 프로젝트의 공개 가능한 PRD 내용 작성 (민감 정보 제거)

- [ ] **Step 20**: `src/components/project/tabs/VersionHistoryTab.tsx` 작성 (가장 단순)
  결과 확인: 타임라인 세로 레이아웃 확인

- [ ] **Step 21**: `src/components/project/tabs/TechStackTab.tsx` 작성
  결과 확인: 카테고리별 그룹핑 + pill 배지 표시

- [ ] **Step 22**: `src/components/project/tabs/MetricsTab.tsx` 작성
  결과 확인: 정적 수치 카드 표시

- [ ] **Step 23**: `src/components/project/tabs/OverviewTab.tsx` 작성
  - `<Image>` 컴포넌트 사용 (next.config.ts에 도메인 설정 불필요, public/ 이미지)

- [ ] **Step 24**: `src/components/project/tabs/PrdTab.tsx` 작성

- [ ] **Step 25**: `src/components/project/ProjectTabs.tsx` 작성 — 5탭 통합
  결과 확인: 탭 전환 작동

- [ ] **Step 26**: `src/app/projects/[slug]/page.tsx` 완성
  - `generateStaticParams`, `generateMetadata`, 서버에서 prd 파일 읽기
  ```bash
  npm run build  # 4개 정적 페이지 생성 확인
  ```
  결과 확인: `/projects/toolmatch` 등 4개 경로 접근 가능

### Phase 1-E: About + Contact 페이지

- [ ] **Step 27**: `src/components/about/FrameworkVisualization.tsx` 작성
  결과 확인: 3단계 프레임워크 가로(데스크톱)/세로(모바일) 레이아웃

- [ ] **Step 28**: `src/components/about/CareerSummary.tsx` 작성

- [ ] **Step 29**: `src/app/about/page.tsx` 완성
  결과 확인: `/about` 접근 시 전체 섹션 표시

- [ ] **Step 30**: `src/app/contact/page.tsx` 완성
  결과 확인: `/contact` 접근 시 이메일/소셜 링크 표시

### Phase 1-F: SEO + 최종 마무리

- [ ] **Step 31**: `src/app/opengraph-image.tsx` 작성
  결과 확인: `/opengraph-image` 접근 시 이미지 렌더링

- [ ] **Step 32**: `src/app/sitemap.ts` 작성
  결과 확인: `/sitemap.xml` 접근 시 6개 URL 표시

- [ ] **Step 33**: `src/app/robots.ts` 작성
  결과 확인: `/robots.txt` 내용 확인

- [ ] **Step 34**: 스크린샷 이미지 4개 `public/screenshots/`에 배치
  결과 확인: 카드에 이미지 표시, LCP 성능 확인

- [ ] **Step 35**: 전체 반응형 검수
  - 브라우저 DevTools 모바일 시뮬레이션 (375px, 768px, 1440px)
  - 모든 터치 타겟 44px 이상 확인

- [ ] **Step 36**: Lighthouse 측정
  ```bash
  # 프로덕션 빌드로 측정
  npm run build && npm run start
  # Lighthouse CLI 또는 Chrome DevTools
  ```
  목표: Performance 90+, SEO 100, Accessibility 90+

### Phase 1-G: 배포

- [ ] **Step 37**: `.env.local` 작성 (실제 값 채우기)
  ```
  NEXT_PUBLIC_SITE_URL=https://workwithai.vercel.app
  ```

- [ ] **Step 38**: GitHub 리포지토리에 푸시
  ```bash
  git init && git add . && git commit -m "feat: MVP 초기 구현"
  git remote add origin https://github.com/...
  git push -u origin main
  ```

- [ ] **Step 39**: Vercel 연결 + 배포
  - Vercel 프로젝트 생성 → GitHub 리포 연결
  - 환경변수 설정 (`NEXT_PUBLIC_SITE_URL`)
  - 결과 확인: `workwithai.vercel.app` 접근 가능

- [ ] **Step 40**: 배포 후 최종 확인
  - 모든 페이지 링크 작동 확인
  - OG 이미지 확인 (og debugger: https://www.opengraph.xyz)
  - sitemap.xml 확인
  - 크로스링크 (포트폴리오) 작동 확인

---

## 10. 주요 의존성 목록

```json
{
  "dependencies": {
    "next": "15.x",
    "react": "19.x",
    "react-dom": "19.x",
    "class-variance-authority": "^0.7",
    "clsx": "^2",
    "tailwind-merge": "^2",
    "@radix-ui/react-tabs": "^1"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4"
  }
}
```

shadcn/ui는 `npx shadcn@latest add` 명령으로 필요한 컴포넌트만 추가 (Tabs, Badge).

---

## 11. Phase 2 대비 확장 포인트

현재 MVP 구현에서 Phase 2 확장을 염두에 둔 구조적 결정:

| 항목 | MVP 현재 | Phase 2 확장 방향 |
|------|---------|-----------------|
| 지표 데이터 | 정적 수치 (TypeScript) | ISR + API Route로 실시간 연동 |
| PRD 표시 | `<pre>` 원시 마크다운 | `react-markdown` + prose 스타일 |
| 연락 폼 | `mailto:` 링크 | Resend API 기반 서버 폼 |
| 프로젝트 필터 | 없음 (전체 표시) | 카테고리/상태별 클라이언트 필터 |
| 애니메이션 | CSS 기반 단순 페이드업 | Framer Motion 인터랙션 |
| 폰트 | `next/font/local` (woff2) | 이미 최적화 완료 |
| 탭 딥링크 | 없음 | `?tab=tech-stack` URL 파라미터 |
| OG 이미지 | 사이트 전역 단일 | 프로젝트별 동적 생성 |

---

## 12. 예상 산출물

빌드 완료 시 다음이 생성됨:

```
정적 페이지 (6개):
  /                         ← Hero + ProjectGrid
  /projects/toolmatch       ← 5탭 상세 (ToolMatch)
  /projects/ai-market-research
  /projects/remember-blog
  /projects/automaions
  /about                    ← 프레임워크 + 경력 요약
  /contact                  ← 연락처 + 소셜 링크

자동 생성:
  /sitemap.xml
  /robots.txt
  /opengraph-image
```

**Lighthouse 목표**: Performance 90+ / SEO 100 / Accessibility 90+ / Best Practices 90+

---

## 참고 — 기존 포트폴리오 재사용 패턴

기존 포트폴리오(`portfolio-one-tawny-97.vercel.app`)에서 직접 참고할 패턴:

| 패턴 | 포트폴리오 파일 | WorkWithAI 적용 |
|------|---------------|----------------|
| 고정 네비 + 스크롤 배경 전환 | `components/Navigation.tsx` | `Navigation.tsx` 동일 구조 |
| CSS 토큰 (`--color-*`) | `app/globals.css` | 토큰명 동일, 값만 변경 |
| 페이드업 애니메이션 | `globals.css` `.anim-fade-up` | 동일 CSS 클래스 |
| `heroMetrics` 수평 배열 | `components/Hero.tsx` | Hero 수치 섹션 동일 구조 |
| `mailto:` 링크 패턴 | `components/Contact.tsx` | Contact 페이지 참고 |
| `sitemap.ts` / `robots.ts` | `app/sitemap.ts` | 동일 구조 |
| Tailwind v4 CSS-first 설정 | `postcss.config.mjs` | 동일 설정 복사 |
