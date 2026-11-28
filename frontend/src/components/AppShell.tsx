"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Cursor } from "./Cursor";
import { Preloader } from "./Preloader";
import { ScrollProgress } from "./ScrollProgress";

// Lenis honours prefers-reduced-motion by default (respectReducedMotion).
const LENIS_OPTIONS = { autoRaf: true, lerp: 0.09, anchors: { offset: -24 } };

const IntroContext = createContext(false);

/** `true` once the preloader has started leaving — use it to time entrance animations. */
export const useIntroDone = () => useContext(IntroContext);

export function AppShell({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <MotionConfig reducedMotion="user">
        <IntroContext.Provider value={introDone}>
          <Preloader onDone={finishIntro} />
          <ScrollProgress />
          <Cursor />
          {children}
        </IntroContext.Provider>
      </MotionConfig>
    </ReactLenis>
  );
}
