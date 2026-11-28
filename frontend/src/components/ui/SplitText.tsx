"use client";

import { motion } from "motion/react";
import type { ElementType } from "react";
import { EASE_OUT } from "./Reveal";

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate immediately instead of when scrolled into view. */
  play?: boolean;
  /** Words (case-insensitive, without punctuation) to render in italic accent style. */
  accent?: string[];
};

/**
 * Splits a heading into words, each sliding up from behind a mask.
 * Use "\n" in `text` to force a line break.
 */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  play,
  accent = [],
}: SplitTextProps) {
  const lines = text.split("\n");
  const clean = (w: string) => w.replace(/[^\w]/g, "").toLowerCase();
  const accentSet = new Set(accent.map(clean));
  let index = 0;

  const animateProps =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } }
      : { animate: play ? "show" : "hidden" };

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, " ")}>
      <motion.span className="block" initial="hidden" {...animateProps} aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi) => {
              const i = index++;
              const isAccent = accentSet.has(clean(word));
              return (
                <span key={wi} className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                  <motion.span
                    className={`inline-block will-change-transform ${isAccent ? "font-serif italic text-clay" : ""}`}
                    variants={{
                      hidden: { y: "110%", rotate: 4 },
                      show: {
                        y: "0%",
                        rotate: 0,
                        transition: { duration: 0.9, ease: EASE_OUT, delay: delay + i * stagger },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                  {" "}
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
