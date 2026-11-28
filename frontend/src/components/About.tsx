"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { site } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const STATEMENT =
  "We're a senior team of designers and engineers. For a decade we've partnered with founders and marketing teams to turn complex ideas into brands, websites and products that feel effortless — and perform.";

const HIGHLIGHT = new Set(["effortless", "perform."]);

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const highlight = HIGHLIGHT.has(children.replace(/—/g, ""));
  return (
    <motion.span style={{ opacity }} className={highlight ? "font-serif italic text-clay" : undefined}>
      {children}{" "}
    </motion.span>
  );
}

function RotatingBadge() {
  const text = `${site.name.toUpperCase()} • EST. ${site.founded} • INDEPENDENT STUDIO • `;
  return (
    <div className="relative size-36 md:size-44" aria-hidden>
      <motion.svg
        viewBox="0 0 200 200"
        className="size-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-ink font-mono text-[13.5px] tracking-[0.18em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-clay text-paper md:size-20">
        <svg viewBox="0 0 24 24" className="size-7" fill="currentColor">
          <path d="M12 2l2.6 6.9L22 12l-7.4 3.1L12 22l-2.6-6.9L2 12l7.4-3.1z" />
        </svg>
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = STATEMENT.split(" ");

  return (
    <section id="about" className="relative bg-sand px-5 py-24 md:px-8 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionLabel index="01">About the studio</SectionLabel>

        <p
          ref={ref}
          className="mt-10 max-w-6xl font-serif text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.12] tracking-[-0.02em]"
        >
          {words.map((w, i) => (
            <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
              {w}
            </Word>
          ))}
        </p>

        <div className="mt-16 grid gap-10 border-t border-line pt-12 md:mt-24 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-3">
            <RotatingBadge />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-4 md:col-start-6">
            <h3 className="font-serif text-2xl">Small team, big craft.</h3>
            <p className="mt-3 text-muted">
              No account managers, no hand-offs. You work directly with the people designing and
              building your product — so ideas move fast and nothing gets lost in translation.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-3">
            <h3 className="font-serif text-2xl">Design that performs.</h3>
            <p className="mt-3 text-muted">
              Beautiful is the baseline. Every decision is tied to a goal — conversions, sign-ups,
              retention — and we measure it after launch.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
