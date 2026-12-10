"use client";

import { useEffect, type ReactNode } from "react";
import styles from "./FeaturedCardEntrance.module.css";

/** Trajanje vstopa (ms); enako kot v CSS. */
const ENTRY_MS = 300;

interface FeaturedCardEntranceProps {
  className?: string;
  /** Poklicano, ko se vstopna animacija konča (kartica je popolnoma umirjena). */
  onSettled?: () => void;
  children: ReactNode;
}

/**
 * Samo vstopna animacija: kartica z rahlim vrtenjem sede na mesto in potem miruje.
 * Je v CSS in brez prosojnosti, zato je vsebina vidna takoj, še preden se naloži JavaScript.
 * Pri zmanjšanem gibanju animacije ni.
 */
export function FeaturedCardEntrance({ className, onSettled, children }: FeaturedCardEntranceProps) {
  useEffect(() => {
    const timer = window.setTimeout(() => onSettled?.(), ENTRY_MS);
    return () => window.clearTimeout(timer);
  }, [onSettled]);

  return <div className={`${styles.entrance} ${className ?? ""}`}>{children}</div>;
}
