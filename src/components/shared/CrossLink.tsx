interface CrossLinkProps {
  href: string;
  label: string;
  description?: string;
}

export default function CrossLink({ href, label, description }: CrossLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-bg-secondary border border-border-custom rounded-xl p-6 hover:border-brand hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-text-primary group-hover:text-brand transition-colors">
            {label}
          </p>
          {description && (
            <p className="text-sm text-text-secondary mt-1">{description}</p>
          )}
        </div>
        <svg
          className="w-5 h-5 text-text-muted group-hover:text-brand transition-colors shrink-0 ml-4"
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
      </div>
    </a>
  );
}
