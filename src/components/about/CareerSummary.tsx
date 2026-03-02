import { careerHighlights } from "@/lib/data/site";
import { PORTFOLIO_URL } from "@/lib/data/site";
import SectionLabel from "@/components/shared/SectionLabel";
import CrossLink from "@/components/shared/CrossLink";
import Reveal from "@/components/shared/Reveal";

export default function CareerSummary() {
  return (
    <section className="py-16 md:py-24">
      <Reveal>
        <SectionLabel>Career</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12">
          주요 경력
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {careerHighlights.map((highlight, i) => (
          <Reveal key={highlight.company} delay={i * 100}>
            <div className="bg-bg-card rounded-xl border border-border-custom p-6 h-full">
              <p className="text-xs text-text-muted mb-2">{highlight.period}</p>
              <h3 className="text-lg font-semibold text-text-primary">
                {highlight.company}
              </h3>
              <p className="text-sm text-brand font-medium mb-3">
                {highlight.role}
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {highlight.hook}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={300}>
        <CrossLink
          href={PORTFOLIO_URL}
          label="전체 커리어 이력 보기"
          description="사업총괄 / GM 포트폴리오"
        />
      </Reveal>
    </section>
  );
}
