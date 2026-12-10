"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { formatTimeRange } from "@/lib/formatDate";
import { categoryColor, dayName, eventLabel, type CalendarCell, type DatedEvent } from "./calendarUtils";
import styles from "./CalendarChips.module.css";

const POPOVER_WIDTH = 352;
const POPOVER_HEIGHT = 230;

interface OpenState {
  slug: string;
  left: number;
  top: number;
  /** Nad čipom, kadar pod njim ni prostora. */
  above: boolean;
  /** Odprt s klikom: ostane odprt, tudi ko miška odide. */
  pinned: boolean;
}

interface Props {
  cells: CalendarCell[];
  events: DatedEvent[];
  today: string;
}

/**
 * Namizna mreža meseca: vsak dogodek je čip (barva kategorije, ura, naslov). Klik ali hover odpre
 * oblaček s plakatom in podatki; zapre se s klikom izven njega ali s tipko Esc.
 */
export function CalendarChips({ cells, events, today }: Props) {
  const [open, setOpen] = useState<OpenState | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const chipRef = useRef<HTMLButtonElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  // Ob odprtju s tipkovnico gre fokus v oblaček.
  const focusPopover = useRef(false);
  const event = open ? events.find((item) => item.slug === open.slug) : undefined;

  const cancelTimer = () => window.clearTimeout(timer.current);

  const close = useCallback((returnFocus = false) => {
    window.clearTimeout(timer.current);
    setOpen(null);
    if (returnFocus) chipRef.current?.focus();
  }, []);

  const show = (slug: string, chip: HTMLButtonElement, pinned: boolean) => {
    const wrap = wrapRef.current?.getBoundingClientRect();
    if (!wrap) return;
    const rect = chip.getBoundingClientRect();
    const above = rect.bottom + POPOVER_HEIGHT > window.innerHeight && rect.top > POPOVER_HEIGHT;
    const centered = rect.left - wrap.left + rect.width / 2 - POPOVER_WIDTH / 2;
    chipRef.current = chip;
    setOpen({
      slug,
      pinned,
      above,
      left: Math.max(0, Math.min(centered, wrap.width - POPOVER_WIDTH)),
      top: above ? rect.top - wrap.top - 6 : rect.bottom - wrap.top + 6,
    });
  };

  const hoverIn = (slug: string, e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || open?.pinned) return;
    const chip = e.currentTarget;
    cancelTimer();
    timer.current = window.setTimeout(() => show(slug, chip, false), 150);
  };

  const hoverOut = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    cancelTimer();
    // Kratek zamik, da lahko miška preide s čipa na oblaček.
    timer.current = window.setTimeout(() => setOpen((state) => (state?.pinned ? state : null)), 200);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(popoverRef.current?.contains(document.activeElement) ?? false);
    };
    const onDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Node;
      if (popoverRef.current?.contains(target) || chipRef.current?.contains(target)) return;
      close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  useEffect(() => {
    if (open?.pinned && focusPopover.current) {
      focusPopover.current = false;
      linkRef.current?.focus();
    }
  }, [open]);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <ol className={styles.grid}>
        {cells.map((cell) => {
          if (cell.outside) {
            return (
              <li key={cell.date} className={`${styles.day} ${styles.outside}`} aria-hidden="true">
                <span className={styles.number}>{cell.day}</span>
              </li>
            );
          }

          const dayEvents = events.filter((item) => item.date === cell.date);
          const past = cell.date < today;
          const isToday = cell.date === today;

          return (
            <li
              key={cell.date}
              className={`${styles.day} ${past ? styles.pastDay : ""} ${isToday ? styles.today : ""}`}
            >
              <div className={styles.dayHead}>
                <time dateTime={cell.date} className={styles.number} aria-current={isToday ? "date" : undefined}>
                  {cell.day}
                </time>
                {isToday ? <span className={styles.todayLabel}>danes</span> : null}
              </div>
              {dayEvents.length > 0 ? (
                <ul className={styles.chips}>
                  {dayEvents.map((item) => (
                    <li key={item.slug}>
                      <button
                        type="button"
                        className={`${styles.chip} ${past ? styles.pastChip : ""}`}
                        style={{ "--cat": categoryColor(item) } as CSSProperties}
                        aria-label={eventLabel(item, past)}
                        aria-haspopup="dialog"
                        aria-expanded={open?.slug === item.slug}
                        onPointerEnter={(e) => hoverIn(item.slug, e)}
                        onPointerLeave={hoverOut}
                        onClick={(e) => {
                          cancelTimer();
                          if (open?.pinned && open.slug === item.slug) return close();
                          // detail === 0: sprožitev s tipkovnico.
                          focusPopover.current = e.detail === 0;
                          show(item.slug, e.currentTarget, true);
                        }}
                      >
                        {item.time ? <span className={styles.time}>{item.time.replace(":", ".")}</span> : null}
                        <span className={styles.title}>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ol>

      {open && event ? (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label={event.title}
          className={`${styles.popover} ${open.above ? styles.above : ""}`}
          style={{ left: open.left, top: open.top }}
          onPointerEnter={cancelTimer}
          onPointerLeave={hoverOut}
          onKeyDown={(e) => {
            // V oblačku je ena sama povezava: Tab vrne fokus na čip, od koder se nadaljuje po koledarju.
            if (e.key === "Tab") {
              e.preventDefault();
              close(true);
            }
          }}
        >
          {event.image ? (
            <span className={styles.poster}>
              <Image src={event.image.src} alt={event.image.alt} fill sizes="220px" className={styles.posterImage} />
            </span>
          ) : null}
          <div className={styles.info}>
            <p className={styles.popTitle}>{event.title}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Datum</dt>
                <dd>
                  {dayName(event.date)} {event.date.slice(0, 4)}
                </dd>
              </div>
              {event.time ? (
                <div>
                  <dt>Ura</dt>
                  <dd>{formatTimeRange(event.time, event.endTime)}</dd>
                </div>
              ) : null}
              {event.location ? (
                <div>
                  <dt>Kje</dt>
                  <dd>{event.location}</dd>
                </div>
              ) : null}
              {event.price ? (
                <div>
                  <dt>Vstop</dt>
                  <dd>{event.price}</dd>
                </div>
              ) : null}
            </dl>
            <Link ref={linkRef} href={`/dogodki/${event.slug}`} className={styles.more}>
              Več o dogodku
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
