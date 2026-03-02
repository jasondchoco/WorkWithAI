export type ProjectStatus = "live" | "coming-soon" | "wip";

export interface TechStackItem {
  name: string;
  category: "frontend" | "backend" | "infra" | "ai" | "mobile" | "other";
}

export interface VersionEntry {
  version: string;
  date: string;
  title: string;
  changes: string[];
}

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  slug: string;
  name: string;
  nameEn?: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  accentColor: string;
  techStack: TechStackItem[];
  metrics: MetricItem[];
  versionHistory: VersionEntry[];
  prdFile: string;
  liveUrl?: string;
  screenshotPath: string;
  tags: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface CareerHighlight {
  period: string;
  company: string;
  role: string;
  hook: string;
}

export interface HeroStat {
  label: string;
  value: string;
}
