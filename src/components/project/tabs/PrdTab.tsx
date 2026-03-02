import ReactMarkdown from "react-markdown";

interface PrdTabProps {
  content: string;
}

export default function PrdTab({ content }: PrdTabProps) {
  return (
    <div className="py-6">
      <div className="text-sm text-text-secondary leading-relaxed [&>h1]:text-2xl [&>h1]:font-bold [&>h1]:text-text-primary [&>h1]:mb-4 [&>h1]:mt-6 [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:text-text-primary [&>h2]:mb-3 [&>h2]:mt-5 [&>h3]:text-base [&>h3]:font-semibold [&>h3]:text-text-primary [&>h3]:mb-2 [&>h3]:mt-4 [&>p]:mb-3 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-3 [&>ul>li]:mb-1 [&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:mb-3 [&>ol>li]:mb-1 [&>blockquote]:border-l-4 [&>blockquote]:border-border-custom [&>blockquote]:pl-4 [&>blockquote]:text-text-muted [&>blockquote]:italic [&>blockquote]:mb-3 [&>pre]:bg-bg-card [&>pre]:border [&>pre]:border-border-custom [&>pre]:rounded-lg [&>pre]:p-4 [&>pre]:mb-3 [&>pre]:overflow-x-auto [&>pre>code]:text-xs [&>pre>code]:font-mono [&>code]:bg-bg-card [&>code]:px-1 [&>code]:py-0.5 [&>code]:rounded [&>code]:text-xs [&>code]:font-mono [&>hr]:border-border-custom [&>hr]:my-6">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
