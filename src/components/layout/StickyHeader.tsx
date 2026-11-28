"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import styles from "./Header.module.css";

/** Po toliko pikslih drsenja se glava postavi nad kolaž (prej so fotografije lahko pod njo). */
const STUCK_THRESHOLD = 24;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getSnapshot = () => window.scrollY > STUCK_THRESHOLD;
const getServerSnapshot = () => false;

/**
 * Lepljiva glava. Na vrhu strani ima nizek z-index, zato fotografije kolaža lahko
 * segajo v rdečo glavo (logotip in navigacija sta vseeno nad njimi). Ko se stran
 * pomakne, dobi visok z-index in neprosojno ozadje, da je besedilo vedno berljivo.
 * Posodobi se samo ob prehodu čez prag (ne ob vsakem pikslu drsenja).
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const stuck = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return <header className={`${styles.header} ${stuck ? styles.stuck : ""}`}>{children}</header>;
}
