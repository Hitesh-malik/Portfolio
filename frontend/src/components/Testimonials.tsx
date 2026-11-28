"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { testimonials } from "@/data/site";
import { EASE_OUT } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export function Testimonials() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  const go = (step: number) =>
    setState(([i]) => [(i + step + testimonials.length) % testimonials.length, step]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setState(([i]) => [(i + 1) % testimonials.length, 1]), 7000);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <section
      aria-label="Client testimonials"
      className="relative overflow-hidden bg-sky px-5 py-24 md:px-8 md:py-32"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* retro decorations */}
      <svg aria-hidden viewBox="0 0 200 200" className="absolute -top-10 -right-10 size-56 text-ink/10 md:size-80">
        <path fill="currentColor" d="M100 0 120 80 200 100 120 120 100 200 80 120 0 100 80 80Z" />
      </svg>
      <div aria-hidden className="absolute -bottom-16 -left-16 size-56 rounded-full border-2 border-dashed border-ink/20" />

      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <SectionLabel index="05" className="text-ink/70">
            Kind words
          </SectionLabel>
          <span className="font-mono text-xs tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative mt-12 min-h-[22rem] md:min-h-[20rem]" aria-live="polite">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={index}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -60 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: EASE_OUT }}
            >
              <span aria-hidden className="block font-serif text-8xl leading-none text-clay">
                &ldquo;
              </span>
              <blockquote className="-mt-6 font-serif text-[clamp(1.6rem,3.6vw,3.25rem)] leading-[1.15] tracking-[-0.015em]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-full border-2 border-ink bg-paper font-serif text-lg">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-ink/65">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-between gap-6">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setState([i, i > index ? 1 : -1])}
                className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-10 bg-ink" : "w-2 bg-ink/25 hover:bg-ink/50"}`}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
          <div className="flex gap-3">
            {[-1, 1].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => go(step)}
                className="flex size-14 items-center justify-center rounded-full border-2 border-ink bg-paper shadow-[3px_3px_0_0_var(--ink)] transition-all hover:-translate-x-px hover:-translate-y-px hover:bg-ink hover:text-paper hover:shadow-[5px_5px_0_0_var(--ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                aria-label={step < 0 ? "Previous testimonial" : "Next testimonial"}
              >
                <svg viewBox="0 0 16 16" className={`size-4 ${step < 0 ? "rotate-180" : ""}`} fill="none" aria-hidden>
                  <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
