import type { TechStackItem } from "@/lib/data/types";

interface TechStackTabProps {
  techStack: TechStackItem[];
}

const categoryLabels: Record<TechStackItem["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI",
  mobile: "Mobile",
  infra: "Infrastructure",
  other: "Other",
};

const categoryOrder: TechStackItem["category"][] = [
  "frontend",
  "backend",
  "ai",
  "mobile",
  "infra",
  "other",
];

export default function TechStackTab({ techStack }: TechStackTabProps) {
  const grouped = categoryOrder.reduce(
    (acc, category) => {
      const items = techStack.filter((item) => item.category === category);
      if (items.length > 0) {
        acc.push({ category, items });
      }
      return acc;
    },
    [] as { category: TechStackItem["category"]; items: TechStackItem[] }[]
  );

  return (
    <div className="py-6 space-y-8">
      {grouped.map(({ category, items }) => (
        <div key={category}>
          <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-text-muted mb-3">
            {categoryLabels[category]}
          </h4>
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item.name}
                className="inline-flex items-center text-sm px-3 py-1.5 rounded-full bg-bg-card text-text-primary border border-border-custom"
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
