import type { Metadata } from "next";
import Reveal from "@/components/shared/Reveal";
import FrameworkVisualization from "@/components/about/FrameworkVisualization";
import CareerSummary from "@/components/about/CareerSummary";

export const metadata: Metadata = {
  title: "About",
  description:
    "비개발자가 AI로 사업 구조를 바꾸는 3단계 프레임워크와 주요 경력",
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Page header */}
        <section className="py-16 md:py-24">
          <Reveal>
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              About
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl leading-relaxed">
              비개발자로서 AI를 활용해 사업 구조를 바꿔온 과정과
              프레임워크를 공유합니다.
            </p>
          </Reveal>
        </section>

        <FrameworkVisualization />
        <CareerSummary />
      </div>
    </main>
  );
}
