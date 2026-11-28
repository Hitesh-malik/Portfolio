"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { nav, site } from "@/data/site";
import { useIntroDone } from "./AppShell";
import { Button } from "./ui/Button";
import { EASE_OUT } from "./ui/Reveal";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        className={`flex size-9 items-center justify-center rounded-lg font-serif text-lg font-semibold italic ${
          light ? "bg-paper text-ink" : "bg-ink text-paper"
        }`}
      >
        {site.short[0]}
      </span>
      <span className="font-serif text-xl tracking-tight">{site.short}</span>
    </span>
  );
}

export function Navbar() {
  const introDone = useIntroDone();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    lenis?.start();
    if (lenis) lenis.scrollTo(href, { offset: -24, duration: 1.6 });
    else document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
        initial={{ y: -120 }}
        animate={{ y: introDone && !hidden ? 0 : -120 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: introDone && !scrolled ? 0.5 : 0 }}
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 md:px-5 ${
            scrolled || open
              ? "border-line bg-paper/80 shadow-[0_8px_30px_-12px_rgba(21,18,15,0.25)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
          aria-label="Main"
        >
          <a href="#top" onClick={(e) => go(e, "#top")} aria-label={`${site.name} — home`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="group relative rounded-full px-4 py-2 text-sm text-ink/80 transition-colors hover:text-ink"
                >
                  {item.label}
                  <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-clay transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <Button href={`mailto:${site.email}`} variant="outline" arrow={false} className="px-5! py-2!">
                Say hello
              </Button>
            </div>
            <div className="hidden sm:block">
              <Button href="#contact" onClick={(e) => go(e, "#contact")} className="px-5! py-2!">
                Start a project
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative flex size-11 items-center justify-center rounded-full bg-ink text-paper lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span
                className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ${
                  open ? "rotate-45" : "-translate-y-1"
                }`}
              />
              <span
                className={`absolute h-[1.5px] w-5 bg-current transition-transform duration-500 ${
                  open ? "-rotate-45" : "translate-y-1"
                }`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pt-28 pb-10 text-paper lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex items-baseline gap-4 font-serif text-5xl sm:text-6xl"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.2 + i * 0.06 }}
                  >
                    <span className="font-mono text-xs text-ember">0{i + 1}</span>
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="space-y-4 text-sm text-paper/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${site.email}`} className="block font-serif text-2xl text-paper">
                {site.email}
              </a>
              <div className="flex flex-wrap gap-4">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} className="hover:text-ember">
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
