"use client";

import { useLenis } from "lenis/react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { site } from "@/data/site";
import { useIntroDone } from "./AppShell";
import { Button } from "./ui/Button";
import { Magnetic } from "./ui/Magnetic";
import { EASE_OUT } from "./ui/Reveal";
import { SplitText } from "./ui/SplitText";

/* Dune silhouettes, drawn on a 1440×400 canvas and stretched to fit. */
const DUNES = {
  far: "M0,250 C140,210 260,150 420,175 C560,197 640,245 780,215 C930,183 1010,120 1160,128 C1290,135 1370,190 1440,205 L1440,400 L0,400 Z",
  mid: "M0,285 C120,250 250,205 400,235 C560,268 660,320 820,290 C980,258 1080,215 1220,235 C1330,250 1400,280 1440,290 L1440,400 L0,400 Z",
  near: "M0,330 C170,300 330,268 520,300 C700,330 820,365 1000,335 C1160,308 1300,290 1440,315 L1440,400 L0,400 Z",
};

function Layer({
  children,
  scrollY,
  mouseX,
  depth,
  className,
  enterDelay,
  play,
}: {
  children: ReactNode;
  scrollY: MotionValue<string>;
  mouseX: MotionValue<number>;
  depth: number;
  className: string;
  enterDelay: number;
  play: boolean;
}) {
  const x = useTransform(mouseX, (v) => v * depth);
  return (
    <motion.div
      className={`pointer-events-none absolute inset-x-0 ${className}`}
      style={{ y: scrollY }}
    >
      <motion.div className="absolute -inset-x-12 inset-y-0" style={{ x }}>
        <motion.div
          className="h-full w-full"
          initial={{ y: "60%", opacity: 0 }}
          animate={play ? { y: "0%", opacity: 1 } : undefined}
          transition={{ duration: 1.6, ease: EASE_OUT, delay: enterDelay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Dune({
  d,
  from,
  to,
  id,
}: {
  d: string;
  from: string;
  to: string;
  id: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 400"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <path d={d} fill={`url(#${id})`} />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const play = useIntroDone();
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const sunY = useTransform(scrollYProgress, [0, 1], ["0%", "70%"]);
  const farY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const nearY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const skyShade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);
  const barOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const rawMouse = useMotionValue(0);
  const mouseX = useSpring(rawMouse, { stiffness: 60, damping: 20 });

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-svh min-h-[640px] overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        rawMouse.set((e.clientX / window.innerWidth - 0.5) * 2);
      }}
    >
      {/* Sky */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#cfe2e2_0%,#ecd9c2_45%,#f2bb88_75%,#e89558_100%)]" />
      <motion.div
        className="absolute inset-0 bg-ink"
        style={{ opacity: skyShade }}
      />

      {/* Sun */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[34%] flex justify-center"
        style={{ y: sunY }}
      >
        <motion.div
          className="size-[46vmin] rounded-full bg-[radial-gradient(circle,#fff4e2_0%,#ffd7a8_45%,rgba(255,200,150,0)_70%)]"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={play ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 2, ease: EASE_OUT }}
        />
      </motion.div>

      <Layer
        scrollY={farY}
        mouseX={mouseX}
        depth={-10}
        className="bottom-0 h-[58%]"
        enterDelay={0.1}
        play={play}
      >
        <Dune d={DUNES.far} from="#f0b27c" to="#d98950" id="dune-far" />
      </Layer>

      {/* Headline — sits between the dune layers so the dunes swallow it on scroll */}
      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center px-5 pt-[22svh] text-center md:pt-[20svh]"
        style={{ y: textY, opacity: textOpacity }}
      >
        <motion.p
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper/60 px-4 py-1.5 text-xs font-medium backdrop-blur"
          initial={{ opacity: 0, y: 20 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
          </span>
          Booking new projects for {site.year + 1}
        </motion.p>

        <p className="sr-only">{site.tagline}</p>
        <SplitText
          as="h1"
          text={"We craft digital\nexperiences that move."}
          accent={["move"]}
          play={play}
          delay={0.3}
          className="font-serif text-[clamp(2.6rem,8.2vw,7.6rem)] leading-[0.95] font-medium tracking-[-0.03em] text-ink"
        />

        <motion.p
          className="mt-6 max-w-xl text-base text-ink/75 md:text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.9 }}
        >
          {site.name} is a design &amp; engineering studio helping ambitious
          brands launch websites, apps and identities people remember.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.05 }}
        >
          <Magnetic>
            <Button
              href="#work"
              onClick={(e) => {
                if (!lenis) return;
                e.preventDefault();
                lenis.scrollTo("#work", { duration: 1.8 });
              }}
            >
              See our work
            </Button>
          </Magnetic>
          <Magnetic>
            <Button
              href={`mailto:${site.email}`}
              variant="outline"
              arrow={false}
              className="bg-paper/40 backdrop-blur"
            >
              {site.email}
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <Layer
        scrollY={midY}
        mouseX={mouseX}
        depth={-22}
        className="bottom-0 z-20 h-[42%]"
        enterDelay={0.2}
        play={play}
      >
        <Dune d={DUNES.mid} from="#df8a4f" to="#b85a28" id="dune-mid" />
      </Layer>
      <Layer
        scrollY={nearY}
        mouseX={mouseX}
        depth={-40}
        className="bottom-0 z-20 h-[28%]"
        enterDelay={0.3}
        play={play}
      >
        <Dune d={DUNES.near} from="#a24b1f" to="#6e2f12" id="dune-near" />
      </Layer>

      {/* Bottom bar — echoes the template's slide indicator + nav row */}
      <motion.div
        style={{ opacity: barOpacity }}
        className="absolute inset-x-0 bottom-0 z-30"
      >
        <motion.div
          className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-7xl items-center justify-center sm:justify-between px-5 pb-14 text-paper md:px-8 md:pb-16"
          initial={{ opacity: 0 }}
          animate={play ? { opacity: 1 } : undefined}
          transition={{ duration: 1, delay: 1.3 }}
        >
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
            <span className="h-[3px] w-8 rounded-full bg-paper" />
            <span className="h-[3px] w-3 rounded-full bg-paper/40" />
            <span className="h-[3px] w-3 rounded-full bg-paper/40" />
            <span className="h-[3px] w-3 rounded-full bg-paper/40" />
          </div>

          <div className="flex flex-col items-center gap-2 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
            <span className="flex h-9 w-6 justify-center rounded-full border border-paper/70 pt-1.5">
              <motion.span
                className="h-2 w-[3px] rounded-full bg-paper"
                animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/80">
              Scroll
            </span>
          </div>

          <ul className="hidden gap-6 text-xs text-paper/85 sm:flex">
            <li>Branding</li>
            <li>Web</li>
            <li>Apps</li>
            <li>Motion</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
