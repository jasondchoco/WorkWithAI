interface SectionLabelProps {
  children: React.ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="text-brand text-xs font-semibold tracking-[0.2em] uppercase mb-4">
      {children}
    </p>
  );
}
