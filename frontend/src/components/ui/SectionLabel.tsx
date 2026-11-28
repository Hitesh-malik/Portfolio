export function SectionLabel({
  index,
  children,
  className = "",
}: {
  index: string;
  children: string;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted ${className}`}
    >
      <span className="inline-flex size-6 items-center justify-center rounded-full border border-current text-[10px]">
        {index}
      </span>
      <span className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}
