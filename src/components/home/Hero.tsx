import Link from "next/link";
import { heroStats } from "@/lib/data/site";
import Reveal from "@/components/shared/Reveal";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32 w-full">
        {/* Top label */}
        <Reveal>
          <p className="text-brand text-sm font-semibold tracking-[0.25em] uppercase mb-6">
            AI Business x Product
          </p>
        </Reveal>

        {/* Main headline */}
        <Reveal delay={100}>
          <h1 className="text-5xl md:text-7xl font-black text-text-primary leading-tight mb-6">
            비개발자가 AI로
            <br />
            사업 구조를 바꾼 기록
          </h1>
        </Reveal>

        {/* Sub copy */}
        <Reveal delay={200}>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-10 max-w-2xl">
            비개발자가 AI로 사업 구조를 바꾼 실전 기록
          </p>
        </Reveal>

        {/* CTA buttons */}
        <Reveal delay={300}>
          <div className="flex flex-wrap gap-4 mb-16">
            <Link
              href="/#projects"
              className="inline-flex items-center px-6 py-3.5 min-h-[44px] bg-brand text-white rounded-lg hover:bg-brand-light transition-colors text-sm font-semibold"
            >
              프로젝트 보기
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3.5 min-h-[44px] border border-border-custom text-text-primary rounded-lg hover:border-brand hover:text-brand transition-colors text-sm font-medium"
            >
              연락하기
            </Link>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={400}>
          <div className="grid grid-cols-3 gap-0 border-t border-border-custom pt-8 max-w-lg">
            {heroStats.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-2 ${
                  i < heroStats.length - 1
                    ? "border-r border-border-custom pr-6"
                    : "pl-6"
                } ${i > 0 && i < heroStats.length - 1 ? "pl-6" : ""}`}
              >
                <p className="text-2xl md:text-3xl font-bold text-brand">
                  {stat.value}
                </p>
                <p className="text-sm text-text-muted mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
