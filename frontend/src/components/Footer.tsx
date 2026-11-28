"use client";

import { useLenis } from "lenis/react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { nav, site } from "@/data/site";
import { Logo } from "./Navbar";
import { ArrowIcon } from "./ui/Button";
import { Magnetic } from "./ui/Magnetic";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordY = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);
  const ctaScale = useTransform(scrollYProgress, [0, 0.6], [0.85, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden rounded-t-[2.5rem] bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <motion.div style={{ scale: ctaScale }} className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <h2 className="font-serif text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.03em]">
            Let&apos;s build something
            <br />
            <em className="text-ember">remarkable.</em>
          </h2>
          <Magnetic strength={0.4}>
            <a
              href={`mailto:${site.email}`}
              className="group flex size-36 flex-col items-center justify-center gap-2 rounded-full bg-ember text-ink transition-colors duration-500 hover:bg-paper md:size-44"
            >
              <ArrowIcon className="size-7 transition-transform duration-500 group-hover:rotate-45" />
              <span className="text-sm font-medium">Get in touch</span>
            </a>
          </Magnetic>
        </motion.div>

        <div className="mt-20 grid gap-10 border-t border-paper/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm text-paper/60">{site.description}</p>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">Explore</h3>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-ember">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">Social</h3>
            <ul className="mt-4 space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition-colors hover:text-ember">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper/50">Contact</h3>
            <ul className="mt-4 space-y-2 text-paper/85">
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-ember">
                  {site.email}
                </a>
              </li>
              <li>{site.phone}</li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 text-xs text-paper/50 sm:flex-row sm:items-center">
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="group flex items-center gap-2 uppercase tracking-[0.2em] hover:text-paper"
          >
            Back to top
            <span className="flex size-8 items-center justify-center rounded-full border border-paper/30 transition-transform duration-500 group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>

      <div className="overflow-hidden" aria-hidden>
        <motion.p
          style={{ y: wordY }}
          className="text-center font-serif text-[24vw] leading-[0.8] font-semibold tracking-[-0.05em] text-paper/[0.06] select-none"
        >
          {site.short}
        </motion.p>
      </div>
    </footer>
  );
}
