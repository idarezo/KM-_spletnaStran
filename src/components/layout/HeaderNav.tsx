"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/types/content";
import styles from "./Header.module.css";

/** Namizni prikaz od te širine naprej (mora ustrezati CSS). */
const DESKTOP_QUERY = "(min-width: 64rem)";

interface HeaderNavProps {
  items: NavItem[];
  cta: NavItem;
}

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/* ZAČASNO IZKLOPLJENO skupaj z gumbom »Pridi poleg«.
function ArrowIcon() {
  return (
    <svg
      className={styles.ctaArrow}
      viewBox="0 0 24 24"
      width="1.1em"
      height="1.1em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
*/

/**
 * Navigacija: povezave in CTA na namizju, hamburger z ploščo na mobilnem prikazu.
 * Označuje aktivno stran, Escape zapre meni, fokus ostane v meniju, ko je odprt,
 * ozadje se ne drsi.
 */
// ZAČASNO: `cta` ni v uporabi (gumb je izklopljen); za vrnitev: { items, cta }.
export function HeaderNav({ items }: HeaderNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const closeMenu = useCallback(() => setOpen(false), []);

  // Odprt meni: zaklep drsenja, Escape, zanka fokusa (Tab/Shift+Tab ostane v meniju).
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = [
        buttonRef.current,
        ...(panel?.querySelectorAll<HTMLElement>("a[href]") ?? []),
      ].filter((element): element is HTMLElement => element !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Ob prehodu na namizno širino se mobilni meni zapre.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <div className={styles.right}>
      <nav aria-label="Glavna navigacija" className={styles.desktopNav}>
        <ul className={styles.links}>
          {items.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ZAČASNO IZKLOPLJENO: gumb »Pridi poleg« (namizje). Za vrnitev odkomentiraj ta blok,
          blok v mobilni plošči, ArrowIcon zgoraj in `cta` v parametrih HeaderNav.
      <Link href={cta.href} className={`${styles.cta} ${styles.desktopCta}`}>
        {cta.label}
        <ArrowIcon />
      </Link>
      */}

      <button
        suppressHydrationWarning
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Zapri meni" : "Odpri meni"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={`${styles.bar} ${open ? styles.barOpen : ""}`} aria-hidden="true" />
        <span className={`${styles.bar} ${open ? styles.barOpen : ""}`} aria-hidden="true" />
        <span className={`${styles.bar} ${open ? styles.barOpen : ""}`} aria-hidden="true" />
      </button>

      {/* Mobilna plošča: ko je zaprta, je skrita in neaktivna (inert), da fokus ne pride vanjo. */}
      <div
        id={panelId}
        ref={panelRef}
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        inert={!open}
      >
        <nav aria-label="Mobilna navigacija">
          <ul className={styles.mobileLinks}>
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.mobileLink}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* ZAČASNO IZKLOPLJENO: gumb »Pridi poleg« (mobilni meni).
        <Link href={cta.href} className={`${styles.cta} ${styles.mobileCta}`} onClick={closeMenu}>
          {cta.label}
          <ArrowIcon />
        </Link>
        */}
      </div>
    </div>
  );
}
