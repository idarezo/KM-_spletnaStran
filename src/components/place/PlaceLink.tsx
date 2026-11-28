"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type MouseEvent, type ReactNode } from "react";
import { pisarna } from "@/data/site";
import styles from "./PlaceLink.module.css";

function scrollToPisarna() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(pisarna.id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
}

/**
 * Povezava na razdelek o Pisarni (domača stran, #pisarna) z gladkim drsenjem.
 * Na domači strani samo podrsa; z drugih strani preskoči privzeti skok (scroll={false}),
 * nato gladko drsenje izvede ScrollToPisarna ob nalaganju razdelka.
 */
export function PlaceLink({ children, className }: { children: ReactNode; className?: string }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (modified || pathname !== "/") return;

    event.preventDefault();
    if (window.location.hash !== `#${pisarna.id}`) window.history.pushState(null, "", pisarna.href);
    scrollToPisarna();
  }

  return (
    <Link
      href={pisarna.href}
      scroll={false}
      onClick={handleClick}
      className={`${styles.link} ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}

/** Ob prihodu na stran s #pisarna gladko podrsa do razdelka (nič ne izriše). */
export function ScrollToPisarna() {
  useEffect(() => {
    if (window.location.hash !== `#${pisarna.id}`) return;
    const frame = requestAnimationFrame(scrollToPisarna);
    return () => cancelAnimationFrame(frame);
  }, []);

  return null;
}
