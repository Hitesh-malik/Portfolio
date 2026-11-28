import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "solid" | "outline" | "light";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper border-ink hover:bg-clay hover:border-clay",
  outline: "bg-transparent text-ink border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink border-paper hover:bg-ember hover:border-ember",
};

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={`size-4 ${className}`} aria-hidden>
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Pill button with a rolling-text hover effect. Renders an <a> when `href` is set. */
export function Button({
  children,
  variant = "solid",
  className = "",
  arrow = true,
  ...rest
}: { children: ReactNode; variant?: Variant; arrow?: boolean } & (
  | ({ href: string } & ComponentPropsWithoutRef<"a">)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
)) {
  const cls = `group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 px-6 py-3 text-sm font-medium transition-colors duration-300 ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      {arrow && <ArrowIcon className="transition-transform duration-500 group-hover/btn:rotate-45" />}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a className={cls} {...(rest as ComponentPropsWithoutRef<"a">)}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {inner}
    </button>
  );
}
