"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { SplitText } from "./ui/SplitText";

const cardColors = ["bg-paper", "bg-peach", "bg-sky", "bg-sage"];

function StepCard({
  step,
  i,
  progress,
}: {
  step: (typeof processSteps)[number];
  i: number;
  progress: MotionValue<number>;
}) {
  const total = processSteps.length;
  // Each card shrinks slightly as the following cards stack on top of it.
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * 0.04]);

  return (
    <div className="sticky" style={{ top: `calc(7rem + ${i * 1.75}rem)` }}>
      <motion.article
        style={{ scale }}
        className={`origin-top rounded-3xl border-2 border-ink p-7 shadow-retro md:p-10 ${cardColors[i % cardColors.length]}`}
      >
        <div className="flex items-start justify-between gap-4">
          <span className="font-serif text-6xl leading-none text-ink/20 md:text-8xl">{step.no}</span>
          <span className="rounded-full border border-ink/30 px-3 py-1 font-mono text-xs">{step.duration}</span>
        </div>
        <h3 className="mt-6 font-serif text-4xl tracking-tight md:text-5xl">{step.title}</h3>
        <p className="mt-4 max-w-xl text-ink/75 md:text-lg">{step.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {step.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-2 rounded-full bg-ink px-3.5 py-1.5 text-xs text-paper">
              <span className="size-1.5 rounded-full bg-ember" />
              {d}
            </li>
          ))}
        </ul>
      </motion.article>
    </div>
  );
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative bg-sand px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="04">How we work</SectionLabel>
            <SplitText
              text={"A clear process,\nzero surprises."}
              accent={["zero"]}
              className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.03em]"
            />
            <Reveal>
              <p className="mt-6 max-w-md text-muted">
                Four focused phases with weekly check-ins and live staging links. You always know
                what we&apos;re working on, what&apos;s next and where the budget is going.
              </p>
            </Reveal>
            <div className="mt-10 hidden h-1 w-full max-w-sm overflow-hidden rounded-full bg-ink/10 lg:block">
              <motion.div className="h-full origin-left bg-clay" style={{ scaleX: lineScale }} />
            </div>
          </div>
        </div>

        <div ref={ref} className="space-y-8 lg:col-span-7">
          {processSteps.map((step, i) => (
            <StepCard key={step.no} step={step} i={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
