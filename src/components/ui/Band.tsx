import type { ReactNode } from "react";
import styles from "./Band.module.css";

type Tone = "cream" | "dark" | "white" | "red";

interface BandProps {
  tone?: Tone;
  id?: string;
  /** Oznaka področja za bralnike zaslona (če ima pas naslov, uporabi aria-labelledby). */
  labelledBy?: string;
  className?: string;
  /** "tight": manjši zgornji odmik (npr. takoj za hero). */
  spacing?: "default" | "tight";
  children: ReactNode;
}

/**
 * Pas čez celotno širino zaslona z barvo ozadja (kremna, temna, bela, rdeča). Negativni
 * odmiki izničijo odmik <main>, znotraj pa ostane odmik --page-gutter.
 */
export function Band({
  tone = "cream",
  id,
  labelledBy,
  className,
  spacing = "default",
  children,
}: BandProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${styles.band} ${styles[tone]} ${spacing === "tight" ? styles.tight : ""} ${className ?? ""}`}
    >
      {children}
    </section>
  );
}
