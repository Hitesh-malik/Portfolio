"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { stats } from "@/data/projects";
import { Reveal } from "./ui/Reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (node.textContent = Math.round(v).toString()),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      <span ref={ref}>0</span>
      <span className="text-ember">{suffix}</span>
    </span>
  );
}

const WORDS = ["Strategy", "Identity", "Design", "Development", "Motion", "Launch"];

export function Stats() {
  return (
    <section aria-label="Studio in numbers" className="relative overflow-hidden bg-ink py-20 text-paper md:py-28">
      <div className="overflow-hidden border-y border-paper/10 py-6" aria-hidden>
        <div className="flex w-max animate-marquee [--marquee-duration:30s]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {WORDS.map((w) => (
                <span key={w} className="flex items-center font-serif text-5xl italic md:text-7xl">
                  <span className="px-8 text-transparent [-webkit-text-stroke:1px_var(--paper)] transition-colors hover:text-paper">
                    {w}
                  </span>
                  <span className="text-3xl text-ember not-italic">✺</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <dl className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-x-6 gap-y-12 px-5 md:mt-24 md:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="flex flex-col-reverse border-l border-paper/15 pl-5 md:pl-8">
            <dt className="mt-4 text-sm text-paper/60">{s.label}</dt>
            <dd className="font-serif text-6xl leading-none tracking-tight md:text-8xl">
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
