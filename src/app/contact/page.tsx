import type { Metadata } from "next";
import { socialLinks, PORTFOLIO_URL } from "@/lib/data/site";
import CrossLink from "@/components/shared/CrossLink";
import Reveal from "@/components/shared/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "WorkWithAI 프로젝트에 대해 연락하기",
};

const iconMap: Record<string, React.ReactNode> = {
  email: (
    <svg
      className="w-6 h-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  ),
  linkedin: (
    <svg
      className="w-6 h-6"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  github: (
    <svg
      className="w-6 h-6"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
};

export default function ContactPage() {
  return (
    <main className="pt-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Page header */}
        <section className="py-16 md:py-24">
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              연락하기
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
              프로젝트 협업이나 AI 비즈니스에 대해 이야기하고 싶다면
              편하게 연락 주세요.
            </p>
          </Reveal>
        </section>

        {/* Email - prominent card */}
        <section className="pb-12">
          <Reveal>
            <a
              href="mailto:kooljms@gmail.com"
              className="group block bg-brand text-white rounded-xl p-8 hover:bg-brand-light transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  {iconMap.email}
                </div>
                <div>
                  <p className="text-sm font-medium opacity-80 mb-1">Email</p>
                  <p className="text-xl font-semibold">kooljms@gmail.com</p>
                </div>
              </div>
            </a>
          </Reveal>
        </section>

        {/* Social links */}
        <section className="pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks
              .filter((link) => link.icon !== "email")
              .map((link, i) => (
                <Reveal key={link.name} delay={i * 100}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 bg-bg-card rounded-xl border border-border-custom p-6 hover:border-brand hover:shadow-md transition-all"
                  >
                    <div className="w-10 h-10 rounded-full bg-bg-secondary flex items-center justify-center text-text-secondary group-hover:text-brand transition-colors shrink-0">
                      {iconMap[link.icon]}
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary group-hover:text-brand transition-colors">
                        {link.name}
                      </p>
                      <p className="text-sm text-text-muted truncate max-w-[200px]">
                        {link.url.replace(/^https?:\/\//, "")}
                      </p>
                    </div>
                  </a>
                </Reveal>
              ))}
          </div>
        </section>

        {/* Cross-link to portfolio */}
        <section className="pb-24">
          <Reveal>
            <CrossLink
              href={PORTFOLIO_URL}
              label="포트폴리오 사이트 보기"
              description="사업총괄 / GM 포트폴리오"
            />
          </Reveal>
        </section>
      </div>
    </main>
  );
}
