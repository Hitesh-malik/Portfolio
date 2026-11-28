"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const WORDS = ["Design", "Build", "Launch", "Grow"];

export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const lenis = useLenis();
  const reduced = useReducedMotion();

  // Lock scrolling while the loader is on screen.
  useEffect(() => {
    if (!lenis) return;
    if (visible) {
      lenis.stop();
      window.scrollTo(0, 0);
    } else {
      lenis.start();
    }
  }, [lenis, visible]);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: reduced ? 0.2 : 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          setVisible(false);
          onDone();
        }, reduced ? 0 : 250);
      },
    });
    return () => controls.stop();
  }, [reduced, onDone]);

  const word = WORDS[Math.min(WORDS.length - 1, Math.floor((count / 101) * WORDS.length))];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-6 text-paper md:p-10"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-paper/60">
            <span>{site.name}</span>
            <span>Est. {site.founded}</span>
          </div>

          <div className="overflow-hidden pb-3">
            <AnimatePresence mode="wait">
              <motion.p
                key={word}
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
                className="font-serif text-5xl italic md:text-7xl"
              >
                {word}.
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-paper/15">
              <div className="h-px bg-ember" style={{ width: `${count}%` }} />
            </div>
            <span className="font-serif text-7xl leading-none tabular-nums md:text-[10rem]">
              {count}
              <span className="text-ember">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
