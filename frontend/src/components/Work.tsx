"use client";

import { useLenis } from "lenis/react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ProjectArt } from "./ProjectArt";
import { ProjectModal } from "./ProjectModal";
import { ArrowIcon } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { SplitText } from "./ui/SplitText";

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <article data-cursor="View" className="group relative w-full shrink-0 lg:w-[min(62vw,880px)]">
      <div className="relative">
        <ProjectArt project={project} className="aspect-[16/10] rounded-[1.75rem] border-2 border-ink" />
        <span className="absolute top-5 left-5 rounded-full border border-ink/20 bg-paper/85 px-3 py-1 font-mono text-[11px] uppercase tracking-widest backdrop-blur">
          {String(index + 1).padStart(2, "0")} — {project.category}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-serif text-3xl tracking-tight md:text-4xl">
            <button
              type="button"
              onClick={onOpen}
              className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat text-left transition-[background-size] duration-500 group-hover:bg-[length:100%_2px] after:absolute after:inset-0 after:content-['']"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-2 line-clamp-2 max-w-md text-muted">{project.summary}</p>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] underline-offset-4 hover:text-clay hover:underline"
            >
              {new URL(project.url).host.replace(/^www\./, "")}
              <ArrowIcon />
            </a>
          )}
        </div>
        <div className="shrink-0 text-right">
          <p className="font-serif text-2xl text-clay md:text-3xl">{project.results[0].value}</p>
          <p className="text-xs text-muted">{project.results[0].label}</p>
          <p className="mt-2 font-mono text-xs text-muted">{project.year}</p>
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lenis = useLenis();

  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const x = useTransform(() => -smooth.get() * distance.get());
  const barScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  // Pin the section and translate the track horizontally on large screens.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      if (!isDesktop) {
        distance.set(0);
        setHeight(undefined);
        return;
      }
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      distance.set(d);
      setHeight(d + window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isDesktop, distance]);

  useEffect(() => {
    lenis?.resize();
  }, [height, lenis]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(projects.length - 1, Math.floor(v * projects.length)));
  });

  return (
    <section id="work" ref={sectionRef} className="relative bg-paper" style={{ height }}>
      <div className="flex flex-col overflow-hidden py-24 lg:sticky lg:top-0 lg:h-svh lg:justify-center lg:py-0">
        <motion.div
          ref={trackRef}
          className="flex w-full flex-col gap-16 px-5 md:px-8 lg:w-max lg:flex-row lg:items-center lg:gap-14 lg:pr-[10vw] lg:pl-[6vw]"
          style={{ x }}
        >
          {/* Intro panel */}
          <div className="shrink-0 lg:w-[30vw] lg:max-w-md">
            <SectionLabel index="03">Selected work</SectionLabel>
            <SplitText
              text={"Projects we're\nproud of."}
              accent={["proud"]}
              className="mt-6 font-serif text-[clamp(2.4rem,5vw,5rem)] leading-[0.95] tracking-[-0.03em]"
            />
            <Reveal>
              <p className="mt-6 text-muted">
                A few recent launches across brand, web and product. Click any project to read the
                full case study.
              </p>
              <p className="mt-8 hidden items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] lg:flex">
                Keep scrolling
                <motion.span animate={{ x: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
                  →
                </motion.span>
              </p>
            </Reveal>
          </div>

          {projects.map((p, i) =>
            isDesktop ? (
              <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setOpenIndex(i)} />
            ) : (
              <Reveal key={p.slug}>
                <ProjectCard project={p} index={i} onOpen={() => setOpenIndex(i)} />
              </Reveal>
            ),
          )}

          {/* Outro panel */}
          <a
            href="#contact"
            className="group flex shrink-0 flex-col items-center justify-center gap-6 rounded-[1.75rem] border-2 border-dashed border-ink/30 p-10 text-center transition-colors hover:border-clay lg:aspect-square lg:w-[min(32vw,420px)]"
          >
            <span className="flex size-24 items-center justify-center rounded-full bg-ink text-paper transition-all duration-500 group-hover:scale-110 group-hover:bg-clay">
              <ArrowIcon className="size-8 transition-transform duration-500 group-hover:rotate-45" />
            </span>
            <span className="font-serif text-3xl">
              Your project <em className="text-clay">next?</em>
            </span>
            <span className="text-sm text-muted">Let&apos;s talk about what you&apos;re building.</span>
          </a>
        </motion.div>

        {/* Progress */}
        <div className="absolute inset-x-[6vw] bottom-10 hidden items-center gap-6 lg:flex">
          <span className="font-mono text-xs tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <div className="h-px flex-1 bg-ink/15">
            <motion.div className="h-px origin-left bg-ink" style={{ scaleX: barScale }} />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{projects[active].title}</span>
        </div>
      </div>

      <ProjectModal
        project={openIndex === null ? null : projects[openIndex]}
        onClose={() => setOpenIndex(null)}
        onNext={() => setOpenIndex((i) => (i === null ? 0 : (i + 1) % projects.length))}
      />
    </section>
  );
}
