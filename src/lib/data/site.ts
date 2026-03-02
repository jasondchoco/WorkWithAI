import type { SocialLink, CareerHighlight, HeroStat } from "./types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://workwithai.vercel.app";

export const PORTFOLIO_URL = "https://portfolio-one-tawny-97.vercel.app";

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/z2ops",
    icon: "linkedin",
  },
  {
    name: "GitHub",
    url: "https://github.com/jasondchoco",
    icon: "github",
  },
  {
    name: "Email",
    url: "mailto:kooljms@gmail.com",
    icon: "email",
  },
];

export const careerHighlights: CareerHighlight[] = [
  {
    period: "2025",
    company: "CROSS",
    role: "COO",
    hook: "5개월, 90인 조직 실행 OS 구축",
  },
  {
    period: "2021-2025",
    company: "SOCAR",
    role: "팀장",
    hook: "4.5년, YoY +75% 성장, AI 시스템 3종 직접 구축",
  },
  {
    period: "2016-2021",
    company: "Maison",
    role: "COO / 공동창업",
    hook: "4.7년, 0에서 30억, 엑싯",
  },
];

export const heroStats: HeroStat[] = [
  { label: "프로젝트", value: "4" },
  { label: "Live 서비스", value: "3" },
  { label: "조회수", value: "14K+" },
];
