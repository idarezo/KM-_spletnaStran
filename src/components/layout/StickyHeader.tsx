"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import styles from "./Header.module.css";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getScrolled = () => window.scrollY > 8;
const getServerSnapshot = () => false;

/**
 * Lepljiva glava: vedno vidna in ves čas enako visoka. Ob drsenju se doda samo mehka rdeča senca
 * (brez skrivanja in brez spreminjanja velikosti).
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerSnapshot);

  return <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>{children}</header>;
}
