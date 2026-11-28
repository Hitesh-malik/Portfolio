import { clients } from "@/data/site";

const styles = {
  serif: "font-serif text-3xl font-semibold tracking-tight",
  sans: "font-sans text-3xl font-bold tracking-tighter",
  mono: "font-mono text-xl font-semibold tracking-[0.15em]",
  italic: "font-serif text-3xl italic",
} as const;

const glyphs = [
  <circle key="c" cx="10" cy="10" r="8" />,
  <rect key="r" x="3" y="3" width="14" height="14" rx="3" />,
  <path key="t" d="M10 2 18 17H2Z" />,
  <path key="s" d="M10 1 12.5 7.5 19 10 12.5 12.5 10 19 7.5 12.5 1 10 7.5 7.5Z" />,
];

function Wordmark({ name, style, i }: (typeof clients)[number] & { i: number }) {
  return (
    <li className="flex shrink-0 items-center gap-2.5 text-ink/70 transition-colors duration-300 hover:text-ink">
      <svg viewBox="0 0 20 20" className="size-6 fill-current" aria-hidden>
        {glyphs[i % glyphs.length]}
      </svg>
      <span className={styles[style]}>{name}</span>
    </li>
  );
}

export function Clients() {
  return (
    <section
      aria-label="Clients"
      className="relative z-30 -mt-10 rounded-t-[2.5rem] border-t border-line bg-sand pt-14 pb-12 md:pt-16"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-center md:px-8">
        <p className="shrink-0 text-sm leading-snug text-muted md:w-44">
          Trusted by <strong className="font-semibold text-ink">60+ companies</strong> from
          startups to global brands
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <ul className="flex w-max animate-marquee gap-16 pr-16 hover:[animation-play-state:paused]">
            {[...clients, ...clients].map((c, i) => (
              <Wordmark key={i} {...c} i={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
