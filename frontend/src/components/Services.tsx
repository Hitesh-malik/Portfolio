"use client";

import { services, type Service } from "@/data/site";
import { ArrowIcon } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { SplitText } from "./ui/SplitText";

const bg: Record<Service["color"], string> = {
  sky: "bg-sky",
  peach: "bg-peach",
  sage: "bg-sage",
  lilac: "bg-lilac",
  paper: "bg-paper",
  ember: "bg-ember",
};

const icons: Record<Service["icon"], React.ReactNode> = {
  brand: (
    <>
      <circle cx="16" cy="16" r="10" />
      <path d="M11 17c2 3 8 3 10 0M12 12h.01M20 12h.01" />
    </>
  ),
  web: (
    <>
      <rect x="4" y="6" width="24" height="18" rx="3" />
      <path d="M4 11h24M8 8.5h.01M11 8.5h.01M9 16h8M9 20h12" />
    </>
  ),
  app: (
    <>
      <rect x="9" y="3" width="14" height="26" rx="3" />
      <path d="M14 25h4M13 9h6M13 13h6M13 17h3" />
    </>
  ),
  strategy: (
    <>
      <path d="M5 26 12 16l6 5 9-14" />
      <path d="M21 7h6v6" />
    </>
  ),
  commerce: (
    <>
      <path d="M6 9h20l-2 14H8L6 9Z" />
      <path d="M11 9a5 5 0 0 1 10 0" />
    </>
  ),
  motion: (
    <>
      <circle cx="16" cy="16" r="11" />
      <path d="M13 11v10l8-5-8-5Z" />
    </>
  ),
};

export function Services() {
  return (
    <section id="services" className="relative bg-sand px-5 pb-24 md:px-8 md:pb-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="02">What we do</SectionLabel>
            <SplitText
              text={"Services built\nfor real growth."}
              accent={["growth"]}
              className="mt-6 font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.03em]"
            />
          </div>
          <Reveal className="md:col-span-4 md:col-start-9">
            <p className="text-muted">
              From the first sketch to launch day and beyond — one team covering strategy, brand,
              design and engineering, so your product feels whole.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
          {services.map((s, i) => (
            <Reveal key={s.no} delay={(i % 3) * 0.08} className="h-full">
              <article
                className={`group relative flex h-full flex-col rounded-3xl border-2 border-ink p-7 shadow-retro transition-all duration-300 ease-out hover:-translate-x-1 hover:-translate-y-1 hover:shadow-retro-lg ${bg[s.color]}`}
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-14 items-center justify-center rounded-2xl border-2 border-ink bg-paper transition-transform duration-500 group-hover:-rotate-6">
                    <svg
                      viewBox="0 0 32 32"
                      className="size-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      {icons[s.icon]}
                    </svg>
                  </span>
                  <span className="font-mono text-sm">{s.no}</span>
                </div>

                <h3 className="mt-10 font-serif text-3xl tracking-tight">{s.title}</h3>
                <p className="mt-3 flex-1 text-ink/75">{s.description}</p>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <ul className="flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-ink/40 px-3 py-1 text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-45">
                    <ArrowIcon />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
