"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { useActiveCategory } from "@/components/ui/CategoryFilter";
import { formatTimeRange, getDateParts } from "@/lib/formatDate";
import type { ClubEvent } from "@/types/content";
import styles from "./EventsBoard.module.css";
import { tiltFor } from "./noteTilt";

/**
 * Prihajajoči dogodki kot listki, pripeti na leseno oglasno desko (najbližji prvi).
 * Pritrditev se izmenjuje (bucika ali lepilni trak), barva papirja prav tako.
 * Celoten listek je povezava na podstran dogodka. Listki so v eni vodoravni vrsti: na telefonu se
 * pomika s potegom, na namizju tudi s puščicama, ki sta vidni le, kadar je kam premakniti.
 *
 * Ob menjavi filtra se listki, ki ne ustrezajo, odlepijo in padejo, ostali se premaknejo na nova
 * mesta, novi pa se pripnejo od zgoraj. Pri zmanjšanem gibanju je zamenjava takojšnja.
 */
export function EventsBoard({ events }: { events: ClubEvent[] }) {
  const active = useActiveCategory();
  const reduced = useReducedMotion();
  // Barva papirja in pritrditev sta vezani na mesto v celotnem seznamu, da se ob filtru ne menjata.
  const visible = events
    .map((event, index) => ({ event, index }))
    .filter(({ event }) => active === null || event.category === active);
  const instant = { duration: 0 };
  const hidden = { opacity: 0, y: -70, scale: 1.06, rotate: -4 };
  const pinned = {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: reduced ? instant : { type: "spring" as const, stiffness: 320, damping: 19, opacity: { duration: 0.15 } },
  };
  /** Odlepi se: rahlo se zasuka, pade in izgine. */
  const fallen = (index: number) => ({
    opacity: 0,
    y: reduced ? 0 : 110,
    rotate: reduced ? 0 : index % 2 === 0 ? 11 : -11,
    transition: reduced ? instant : { duration: 0.3, ease: "easeIn" as const },
  });
  const move = reduced ? instant : { type: "spring" as const, stiffness: 260, damping: 28 };

  const listRef = useRef<HTMLUListElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [can, setCan] = useState({ prev: false, next: false });

  const update = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const prev = list.scrollLeft > 4;
    const next = list.scrollLeft + list.clientWidth < list.scrollWidth - 4;
    setCan((old) => (old.prev === prev && old.next === next ? old : { prev, next }));
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => observer.disconnect();
  }, [update]);

  // Ob novem filtru se vrsta vrne na začetek; po koncu animacije se puščici preverita še enkrat.
  useEffect(() => {
    listRef.current?.scrollTo({ left: 0 });
    const now = window.setTimeout(update, 0);
    const later = window.setTimeout(update, 450);
    return () => {
      window.clearTimeout(now);
      window.clearTimeout(later);
    };
  }, [active, update]);

  const pressed = useRef<1 | -1 | null>(null);

  /** Premik za en listek (širina listka in razmik). */
  const step = (direction: 1 | -1) => {
    pressed.current = direction;
    const list = listRef.current;
    const item = list?.querySelector("li");
    if (!list || !item) return;
    const distance = item.offsetWidth + (parseFloat(getComputedStyle(list).columnGap) || 0);
    list.scrollBy({ left: direction * distance, behavior: reduced ? "auto" : "smooth" });
  };

  // Ko pritisnjena puščica izgine (konec vrste), fokus prevzame druga, da se uporabnik tipkovnice
  // ne izgubi. (Brskalnik skritemu gumbu fokus odvzame sam, zato si zapomnimo zadnji pritisk.)
  useEffect(() => {
    const used = pressed.current;
    if (used === 1 && !can.next && can.prev) prevRef.current?.focus();
    else if (used === -1 && !can.prev && can.next) nextRef.current?.focus();
    else return;
    pressed.current = null;
  }, [can]);

  const arrow = (direction: 1 | -1) => (
    <button
      ref={direction === 1 ? nextRef : prevRef}
      type="button"
      className={`${styles.arrow} ${direction === 1 ? styles.arrowNext : styles.arrowPrev}`}
      aria-label={direction === 1 ? "Naslednji dogodki" : "Prejšnji dogodki"}
      data-hidden={!(direction === 1 ? can.next : can.prev)}
      onClick={() => step(direction)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path
          d={direction === 1 ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  return (
    <div className={styles.carousel}>
    {arrow(-1)}
    <motion.ul ref={listRef} className={styles.notes} aria-live="polite" onScroll={update} layoutScroll>
      <AnimatePresence initial={false} mode="popLayout">
      {visible.map(({ event, index }) => {
        const date = getDateParts(event.date);
        const time = formatTimeRange(event.time, event.endTime);

        return (
          <motion.li
            key={event.slug}
            className={styles.item}
            data-paper={index % 3}
            layout={reduced ? false : "position"}
            initial={reduced ? false : hidden}
            animate={pinned}
            exit={fallen(index)}
            transition={{ layout: move }}
          >
            <Link
              href={`/dogodki/${event.slug}`}
              className={styles.note}
              style={{ "--tilt": `${tiltFor(event.slug)}deg` } as CSSProperties}
            >
              <span className={index % 2 === 0 ? styles.pin : styles.tape} aria-hidden="true" />
              {event.image ? (
                <span className={styles.media}>
                  <Image
                    src={event.image.src}
                    alt=""
                    fill
                    // Slika je ležeča, izrez pa pokončen, zato mora biti širša od listka.
                    sizes="360px"
                    // Prvi listki so vidni takoj, zato se ne nalagajo leno.
                    loading={index < 4 ? "eager" : "lazy"}
                    className={styles.image}
                  />
                </span>
              ) : null}
              <span className={styles.top}>
                {date ? (
                  <time dateTime={event.date ?? undefined} className={styles.date}>
                    <span className={styles.day}>{date.day}</span>
                    <span className={styles.month}>{date.month}</span>
                  </time>
                ) : null}
                <span className={styles.sticker}>{event.sticker ?? "Vidimo se tam!"}</span>
              </span>
              <h3 className={styles.title}>{event.title}</h3>
              <span className={styles.meta}>
                {time ? <span>{time}</span> : null}
                {event.location ? <span>{event.location}</span> : null}
              </span>
            </Link>
          </motion.li>
        );
      })}
      {visible.length === 0 ? (
        <motion.li
          key="empty"
          className={`${styles.item} ${styles.emptyItem}`}
          initial={reduced ? false : hidden}
          animate={pinned}
          exit={fallen(0)}
        >
          <p className={`${styles.note} ${styles.emptyNote}`}>
            <span className={styles.pin} aria-hidden="true" />
            V tej kategoriji ta mesec nič. Poglej druge!
          </p>
        </motion.li>
      ) : null}
      </AnimatePresence>
    </motion.ul>
    {arrow(1)}
    </div>
  );
}
