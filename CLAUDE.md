# WorkWithAI — Project Instructions

## Project Overview

**"AI Business × Product"** — π자형 인재 전략의 2축(AI 기반 사업 운영)을 증명하는 마스터 브랜드 사이트.
포트폴리오 + 라이브 대시보드 + PRD 공개 + 버전 히스토리.

- **PRD**: `docs/PRD.md` (SSOT — 기획 변경 시 여기 먼저 업데이트)
- **기존 포트폴리오**: 별도 사이트로 분리 운영, 크로스링크로 연결
- **배포**: Vercel (workwithai.vercel.app)

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion (애니메이션)
- PostHog (분석)
- Vercel (배포)
- MDX (프로젝트 데이터/PRD 콘텐츠)

## Token Efficiency Rules (필수)

### 모델 선택
| 작업 | 모델 | 예시 |
|------|------|------|
| 단순/루틴 | Haiku | 파일 이름 변경, 단순 검색, 포맷팅 |
| 일반 개발 | Sonnet | 컴포넌트 구현, 버그 수정, 테스트 작성 |
| 복잡한 설계 | Opus | 아키텍처 결정, 멀티파일 리팩토링 |

### 입력 최소화
- 파일/함수명을 **정확히 명시** — "Hero 컴포넌트 수정" X → "src/components/hero/Hero.tsx의 metrics 배열에 항목 추가" O
- **Plan Mode 먼저** (Shift+Tab) — 멀티파일 변경 시 필수. 토큰 ~50% 절감
- `/clear` — 작업 주제가 바뀌면 반드시 실행

### 출력 최소화
- **서브에이전트 활용** — 테스트 실행, 로그 분석, 대용량 파일 읽기는 서브에이전트로 위임
- 코드 블록 내 불필요한 주석/설명 금지
- 변경 없는 파일은 Read하지 않음

### 에이전트 사용 규칙
- 독립적인 작업 2개 이상 → **병렬 에이전트** 실행
- 에이전트에게 **구체적 지시** 전달 (파일 경로, 기대 결과 명시)
- 탐색 → Explore 에이전트, 구현 → general-purpose 에이전트

## Agent Team Structure

프로젝트 단계별 사용 에이전트:

```
[기획]     product-manager  → PRD 작성/업데이트
[설계]     tech-architect   → 기술 스택, 구현 계획
[개발]     developer        → 코드 구현
[테스트]   qa-tester        → 버그/에러 검증
[디버그]   debugger         → 버그 수정
[배포]     deployer         → Vercel 배포
```

### 에이전트 호출 흐름
```
기획 변경 → product-manager → (승인) → tech-architect → (승인) → developer → qa-tester
                                                                        ↓ 버그 발견
                                                                    debugger → qa-tester (재검증)
                                                                        ↓ 통과
                                                                    deployer
```

### 에이전트 간 규칙
- 각 에이전트는 `docs/PRD.md`를 SSOT로 참조
- developer는 `docs/plans/` 하위의 구현 계획을 따름
- qa-tester는 구현 완료 후 자동 호출
- 에이전트 간 전달 시 **변경 파일 목록 + 핵심 결정사항**만 전달 (컨텍스트 절약)

## Development Workflow

1. **Plan Mode** → 구현 계획 작성 (docs/plans/)
2. **TDD** → 테스트 먼저, 구현 후
3. **Incremental** → 파일 하나 작성 → 테스트 → 다음 파일
4. **Review** → 주요 단계 완료 시 코드 리뷰 에이전트 실행

## Git Conventions

- **Branch**: `feature/`, `fix/`, `chore/`
- **Commit**: `type(scope): message`
  - feat / fix / test / docs / chore / style / refactor
- **절대 금지**: `.env` 커밋, `--no-verify`, pushed commit amend
- **PR 생성 시**: 반드시 코드 리뷰 에이전트 실행 후

## File Structure

```
WorkWithAI/
├── CLAUDE.md              # 이 파일
├── docs/
│   ├── PRD.md             # 기획 SSOT
│   └── plans/             # 구현 계획서
├── src/
│   ├── app/               # Next.js App Router
│   ├── components/        # React 컴포넌트
│   ├── lib/               # 유틸, 데이터, API
│   └── styles/            # 글로벌 스타일
├── public/                # 정적 에셋
├── content/               # MDX 콘텐츠 (프로젝트 데이터, PRD 공개용)
└── package.json
```

## Quality Gates (커밋 전 필수)

- [ ] 모든 테스트 통과
- [ ] 커버리지 80% 이상
- [ ] `.env` 파일 변경 없음
- [ ] Lighthouse 90+ (배포 전)
- [ ] 반응형 확인 (모바일/데스크톱)
