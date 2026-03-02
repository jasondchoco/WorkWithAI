import Reveal from "@/components/shared/Reveal";
import SectionLabel from "@/components/shared/SectionLabel";

const steps = [
  {
    number: "01",
    title: "프로세스 맵핑",
    description: "현재 업무 흐름을 시각화",
  },
  {
    number: "02",
    title: "AI 적용 스코어링",
    description: "ROI 대비 자동화 우선순위 결정",
  },
  {
    number: "03",
    title: "MVP 구축 / 검증",
    description: "실제 서비스로 증명",
  },
];

export default function FrameworkVisualization() {
  return (
    <section className="py-16 md:py-24">
      <Reveal>
        <SectionLabel>Framework</SectionLabel>
        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-12">
          AI 적용 프레임워크
        </h2>
      </Reveal>

      {/* Desktop: horizontal with arrows */}
      <div className="hidden md:flex items-stretch gap-4">
        {steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 100} className="flex items-stretch">
            {/* Step card */}
            <div className="flex-1 border-l-4 border-brand bg-bg-card rounded-xl p-6 min-w-[200px]">
              <span className="text-xs font-bold text-brand">{step.number}</span>
              <h3 className="text-lg font-semibold text-text-primary mt-2 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary">{step.description}</p>
            </div>

            {/* Arrow (not after last item) */}
            {i < steps.length - 1 && (
              <div className="flex items-center px-3">
                <svg
                  className="w-6 h-6 text-text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            )}
          </Reveal>
        ))}
      </div>

      {/* Mobile: vertical with arrows */}
      <div className="md:hidden space-y-3">
        {steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 100}>
            <div className="border-l-4 border-brand bg-bg-card rounded-xl p-6">
              <span className="text-xs font-bold text-brand">{step.number}</span>
              <h3 className="text-lg font-semibold text-text-primary mt-2 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary">{step.description}</p>
            </div>

            {i < steps.length - 1 && (
              <div className="flex justify-center py-1">
                <svg
                  className="w-5 h-5 text-text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
