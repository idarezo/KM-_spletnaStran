"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import styles from "./Header.module.css";

/** Po toliko pikslih drsenja glava dobi polno barvo (prej fotografije kolaža lebdijo nad njo). */
const STUCK_THRESHOLD = 24;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Senca se pokaže šele, ko se burgundski pas na vrhu strani (višina --header-height, največ
 * 4 rem = 64 px) v celoti pomakne za glavo, z nekaj rezerve, da ob vračanju na vrh izgine,
 * preden se pas spet pokaže. Na enako obarvani podlagi bi senca delovala kot rob.
 */
const SHADOW_THRESHOLD = 88;
const getScrolled = () => window.scrollY > SHADOW_THRESHOLD;
const getStuck = () => window.scrollY > STUCK_THRESHOLD;
const getServerSnapshot = () => false;

/**
 * Lepljiva glava; ob drsenju dobi mehko rdečo senco. Posodobi se samo ob prehodu čez prag
 * (ne ob vsakem pikslu drsenja).
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const stuck = useSyncExternalStore(subscribe, getStuck, getServerSnapshot);
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerSnapshot);

  const className = `${styles.header} ${stuck ? styles.stuck : ""} ${scrolled ? styles.scrolled : ""}`;

  return <header className={className}>{children}</header>;
}
