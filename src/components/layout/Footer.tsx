import { PORTFOLIO_URL } from "@/lib/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border-custom bg-bg-primary">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-semibold text-text-primary">
              WorkWithAI{" "}
              <span className="text-text-muted font-normal">|</span>{" "}
              <span className="text-text-secondary font-normal">
                AI Business x Product
              </span>
            </p>
            <p className="text-sm text-text-muted mt-1">
              &copy; 2026 서재문 (Jason Seo)
            </p>
          </div>

          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-brand transition-colors"
          >
            포트폴리오 사이트
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
