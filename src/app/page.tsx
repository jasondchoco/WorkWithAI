import Hero from "@/components/home/Hero";
import ProjectGrid from "@/components/home/ProjectGrid";
import { SITE_URL } from "@/lib/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "서재문 (Jason Seo)",
  url: SITE_URL,
  knowsAbout: ["AI 비즈니스", "제품 개발", "자동화"],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <ProjectGrid />
    </main>
  );
}
