"use client";

import {
  animate,
  useMotionValue,
  type AnimationPlaybackControls,
  type MotionValue,
} from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import { FeaturedCardEntrance } from "./FeaturedCardEntrance";
import { HEADLINE_DURATION } from "./landscapeTimeline";

const HeadlineProgressContext = createContext<MotionValue<number> | null>(null);

/** Skupna vrednost `progress` (0–1) animacije naslova; mora biti znotraj FeaturedCardSequence. */
export function useHeadlineProgress(): MotionValue<number> {
  const progress = useContext(HeadlineProgressContext);
  if (!progress) {
    throw new Error("useHeadlineProgress mora biti uporabljen znotraj FeaturedCardSequence.");
  }
  return progress;
}

interface FeaturedCardSequenceProps {
  className?: string;
  children: ReactNode;
}

/**
 * Vstopna animacija kartice + zaporedje animacij naslova.
 * Naslov se začne šele, ko vstopna animacija kartice javi, da je končana
 * (onAnimationComplete), brez trdo kodiranih zamikov: če se vstop spremeni,
 * ostane sinhronizacija enaka. Zažene se samo enkrat.
 */
export function FeaturedCardSequence({ className, children }: FeaturedCardSequenceProps) {
  const progress = useMotionValue(0);
  const startedRef = useRef(false);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);

  const startHeadline = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress.set(1); // takoj končni videz, brez animacije
      return;
    }
    controlsRef.current = animate(progress, 1, { duration: HEADLINE_DURATION, ease: "linear" });
  }, [progress]);

  useEffect(() => () => controlsRef.current?.stop(), []);

  return (
    <HeadlineProgressContext.Provider value={progress}>
      <FeaturedCardEntrance className={className} onSettled={startHeadline}>
        {children}
      </FeaturedCardEntrance>
    </HeadlineProgressContext.Provider>
  );
}
