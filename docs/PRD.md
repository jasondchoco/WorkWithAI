# PRD: Work With AI - Master Brand Homepage

> **Status**: Approved | **Last Updated**: 2026-03-02

## 1. Overview

### 1.1 Product Vision
**"AI Business × Product"** — AI 비즈니스 리더의 포트폴리오이자 라이브 대시보드.
AI를 활용해 실제 운영 중인 서비스들을 한 곳에서 보여주며, 각 프로젝트의 실시간 지표를 통해 "말이 아닌 결과"로 역량을 증명하는 마스터 브랜드 사이트.

### 1.2 Problem Statement
- AI 프로젝트들이 각각 흩어져 있어 통합된 브랜드 이미지를 전달하기 어려움
- 프로젝트의 실제 운영 현황(라이브 지표)을 보여줄 채널이 없음
- 잠재 고객, 채용 담당자, 일반 대중에게 "AI 비즈니스 리더"로서의 포지셔닝 필요

### 1.3 Target Audience
| 대상 | 니즈 | 핵심 행동 |
|------|------|----------|
| **잠재 고객/클라이언트** | AI 활용 역량 검증 | 프로젝트 둘러보기 → 연락하기 |
| **채용 담당자** | 기술력 + 비즈니스 감각 확인 | 포트폴리오 확인 → 이력서 다운로드 |
| **일반 대중** | AI 활용 사례 구경 | 프로젝트 체험 → 공유 |

### 1.4 Strategic Context

이 사이트는 단순 포트폴리오가 아니라 **π자형 인재 전략의 2축(AI 기반 사업 운영)**을 증명하는 허브.

```
[기존 포트폴리오]                    [WorkWithAI]
 π 1축: 사업 구조 설계     ←링크→    π 2축: AI 기반 사업 운영
 채용 담당자 타겟                     고객/독자/채용 타겟
 portfolio-*.vercel.app              workwithai.vercel.app
```

**Phase별 역할 변화:**
| Phase | WorkWithAI의 핵심 역할 |
|-------|----------------------|
| Phase 1 (지금~취업) | 채용 담당자에게 "AI 역량 증명" 보조 자료 |
| Phase 2 (취업 후) | 콘텐츠 독자 유입 + 신뢰 축적 허브 |
| Phase 3 (9개월~) | 서비스 판매 랜딩 (전자책, 강의, 컨설팅) |

### 1.5 Key Decisions
| 항목 | 결정 |
|------|------|
| **태그라인** | AI Business × Product |
| **서브카피** | 비개발자가 AI로 사업 구조를 바꾼 실전 기록 |
| **디자인** | Light 클린 (Apple/Notion 스타일) |
| **페이지 범위** | 4페이지 (Home, Project Detail, About, Contact) |
| **MVP 프로젝트** | ToolMatch, AI Market Research, 리멤버 블로그 (Live 3) + Automaions (Coming Soon 1) |
| **도메인** | Vercel 기본 (workwithai.vercel.app) → 추후 커스텀 도메인 |
| **기존 포트폴리오** | 분리 운영 + 크로스링크 |

---

## 2. Project Portfolio

### 2.1 MVP 포함 프로젝트 (4개)

| # | 프로젝트 | 유형 | 기술 스택 | 상태 | 배지 |
|---|---------|------|----------|------|------|
| 1 | **ToolMatch** (ai_tools) | AI 도구 추천 웹앱 | React, Vite, Material Design | 활발 | Live |
| 2 | **AI Market Research** (news) | AI 뉴스 자동화 서비스 | Next.js, Supabase, Gemini | 운영중 | Live |
| 3 | **리멤버 블로그** | 커리어/리더십 블로그 | 콘텐츠 (16편, 14K+ 조회) | 활발 | Live |
| 4 | **Automaions** | Calendar+Notion+AI 앱 | Swift, SwiftUI | 개발중 | Coming Soon |

### 2.2 Phase 2 추가 예정 (5개)

| # | 프로젝트 | 상태 |
|---|---------|------|
| 4 | Palate | 개발중 |
| 5 | KIS Swing Trader | 프로덕션 |
| 6 | 리멤버 블로그 | 활발 |
| 7 | Gmail MCP | 완성 |
| 8 | Health Coach | 기획 |

---

## 3. Features & Pages

### 3.1 Page Structure

```
/                    → Hero + 프로젝트 그리드 + 실시간 지표 요약
/projects            → 전체 프로젝트 리스트 (필터/정렬)
/projects/[slug]     → 개별 프로젝트 상세 페이지
/about               → 자기소개 + 브랜드 스토리
/contact             → 연락처 + CTA
```

### 3.2 Feature Breakdown

#### F1. Hero Section (메인)
- **태그라인**: "AI Business × Product"
- **서브카피**: "비개발자가 AI로 사업 구조를 바꾼 실전 기록"
- **핵심 수치 요약**: 프로젝트 수, 라이브 서비스 수, 총 사용자/뷰 수
- **CTA**: "프로젝트 보기" / "연락하기"

#### F2. Project Grid (프로젝트 그리드)
- 카드 형태로 각 프로젝트 표시
- 카드 구성: 썸네일/스크린샷, 프로젝트명, 한줄 설명, 기술 태그, 상태 배지 (Live/개발중/기획)
- 필터: 카테고리별, 상태별, 기술스택별
- 정렬: 최신순, 활성도순

#### F3. Project Detail Page (프로젝트 상세)
탭 구조로 구성:

| 탭 | 내용 |
|----|------|
| **Overview** | 프로젝트 소개 (What & Why), 스크린샷/데모, 라이브 링크 |
| **Tech Stack** | 기술 스택 상세, 아키텍처 다이어그램 |
| **Metrics** | 실시간 지표 위젯 (프로젝트별 맞춤) |
| **Version History** | 세로 타임라인 형식의 버전 이력 (날짜 + 주요 변경사항) |
| **PRD** | 기획문서 공개 (민감정보 필터링된 버전) |

#### F4. Live Metrics Dashboard (실시간 지표)
각 프로젝트별 표시할 지표:

| 프로젝트 | 지표 |
|---------|------|
| **ToolMatch** | 방문자 수, 추천 완료 수 |
| **AI Market Research** | 오늘의 뉴스 수, 총 수집 기사 수, 카테고리별 분포 |
| **Palate** | 등록 사용자 수, 게시글 수 |
| **KIS Swing Trader** | 수익률, 거래 횟수, 운영 일수 |
| **리멤버** | 총 조회수, 게시글 수, 평균 조회수 |
| **Gmail MCP** | GitHub 스타 수, 다운로드 수 |

#### F5. About Page (소개)
- 자기소개: 비즈니스 리더 + AI 프로덕트 메이커
- **3-Step 프레임워크 시각화**: 프로세스 맵핑 → AI 적용 스코어링 → MVP 구축·검증
- 경력 하이라이트 요약 (상세는 기존 포트폴리오로 링크)
- 기술 역량 시각화 (스택 아이콘 + 숙련도)
- **크로스링크**: "전체 커리어 보기 → 포트폴리오 사이트"

#### F6. Contact / CTA (Phase 3에서 /services로 확장 가능)
- 이메일 폼 또는 링크
- LinkedIn / GitHub / 리멤버 프로필 링크
- **크로스링크**: 기존 포트폴리오 사이트
- Phase 3 확장: 전자책, 강의, AI 운영 진단, 시스템 구축 서비스 소개

---

## 4. 실시간 지표 수집 방식

### 4.1 Data Sources

| 소스 | 수집 방식 | 주기 |
|------|----------|------|
| **Vercel Analytics** | Vercel API | 매시간 |
| **Supabase** | Supabase API (news, Palate) | 실시간 |
| **GitHub** | GitHub API | 6시간 |
| **리멤버** | 수동 입력 또는 스크래핑 | 매일 |
| **KIS Trader** | SQLite DB 읽기 또는 API | 매일 장 마감 후 |

### 4.2 Architecture

```
[각 프로젝트 데이터 소스]
        ↓
[WorkWithAI API Routes] ← 캐싱 (ISR/SWR)
        ↓
[Dashboard UI Components]
```

---

## 5. Technical Architecture

### 5.1 Recommended Stack
| 레이어 | 기술 | 이유 |
|--------|------|------|
| **Framework** | Next.js 15 (App Router) | SSR/ISR, API Routes, 이미 익숙한 스택 |
| **Styling** | Tailwind CSS | 빠른 개발, 반응형, 기존 프로젝트와 일관성 |
| **UI Components** | shadcn/ui | news 프로젝트에서 이미 사용 중 |
| **Animation** | Framer Motion | 포트폴리오에 적합한 인터랙션 |
| **Analytics** | PostHog | news 프로젝트에서 이미 사용 중 |
| **Deployment** | Vercel | 기존 인프라 활용, 도메인 연결 용이 |
| **CMS (선택)** | MDX 또는 Notion API | 프로젝트 정보 관리 |

### 5.2 Directory Structure (예상)
```
WorkWithAI/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 메인 (Hero + Grid + Metrics)
│   │   ├── projects/
│   │   │   ├── page.tsx          # 프로젝트 리스트
│   │   │   └── [slug]/page.tsx   # 프로젝트 상세
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── hero/
│   │   ├── project-card/
│   │   ├── metrics-widget/
│   │   └── layout/
│   ├── lib/
│   │   ├── metrics/              # 각 프로젝트 지표 수집
│   │   └── data/                 # 프로젝트 정보 (MDX/JSON)
│   └── styles/
├── public/
│   └── screenshots/              # 프로젝트 스크린샷
├── docs/
│   └── PRD.md
└── package.json
```

---

## 6. Design Direction

### 6.1 키워드
- **Clean**: Apple/Notion 스타일의 깔끔함
- **Professional**: 비즈니스 리더의 신뢰감
- **Data-driven**: 숫자와 지표로 증명
- **Readable**: 여백과 타이포그래피 중심

### 6.2 컬러 방향
- **Light mode 기본** (화이트 배경, 깨끗한 타이포그래피)
- Accent color: 프로젝트별 구분 컬러 (절제된 사용)
- Typography: 현대적인 산세리프 (Pretendard 등 한글 지원)
- 카드/섹션: 미세한 border + subtle shadow

### 6.3 Reference
- [Apple.com](https://apple.com) - 클린 화이트 레이아웃
- [Notion.so](https://notion.so) - 깔끔한 타이포그래피
- [Rauno.me](https://rauno.me) - 개인 포트폴리오 인터랙션

---

## 7. MVP Scope (Phase 1)

### 7.1 Must Have (MVP)
- [ ] Hero section + 핵심 수치
- [ ] Project grid (카드 UI, 필터 없이 전체 표시)
- [ ] Project detail page (정적 콘텐츠 우선)
- [ ] About page (자기소개)
- [ ] 반응형 디자인 (모바일/데스크톱)
- [ ] Vercel 배포
- [ ] 기본 SEO (메타태그, OG 이미지)

### 7.2 Nice to Have (Phase 2)
- [ ] 실시간 지표 대시보드 연동
- [ ] 프로젝트 필터/정렬
- [ ] 애니메이션/인터랙션 (Framer Motion)
- [ ] Contact 폼
- [ ] 리멤버 블로그 연동
- [ ] 이력서 다운로드

### 7.3 Future (Phase 3)
- [ ] 다국어 지원 (한/영)
- [ ] 프로젝트 자동 업데이트 (GitHub webhook)
- [ ] 방문자 분석 대시보드
- [ ] 뉴스레터 구독

---

## 8. Success Metrics

| 지표 | 목표 (3개월) |
|------|------------|
| 월 방문자 수 | 500+ |
| 평균 체류 시간 | 2분+ |
| 프로젝트 클릭률 | 30%+ |
| 연락/문의 전환율 | 5%+ |
| Lighthouse 점수 | 90+ (Performance, SEO, A11y) |

---

## 9. Timeline (예상)

| Phase | 기간 | 산출물 |
|-------|------|--------|
| **Phase 1: MVP** | 1-2주 | Hero, 프로젝트 그리드, About, 배포 |
| **Phase 2: Dashboard** | 2-3주 | 실시간 지표, 필터, 애니메이션 |
| **Phase 3: Polish** | 1-2주 | SEO, 다국어, 자동화 |

---

## 10. Open Questions (Phase 2 진입 시 결정)

1. ~~커스텀 도메인~~ → Vercel 기본 도메인으로 시작, 추후 결정
2. 프로젝트 스크린샷/데모 영상 준비 필요
3. Phase 2 프로젝트 추가 시 민감 데이터 공개 범위 결정 (KIS Trader 수익률 등)
4. 리멤버 블로그 연동 방식 (RSS, 링크, 임베드)
5. 이력서/CV 다운로드 기능 필요 여부
