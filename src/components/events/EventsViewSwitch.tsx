"use client";

import { useState, type ReactNode } from "react";
import styles from "./EventsViewSwitch.module.css";

const VIEWS = [
  { id: "list", label: "Seznam" },
  { id: "calendar", label: "Koledar" },
] as const;

type View = (typeof VIEWS)[number]["id"];

/** Preklop med seznamom dogodkov (privzeto) in koledarskim pogledom. */
export function EventsViewSwitch({ calendar, list }: { calendar: ReactNode; list: ReactNode }) {
  const [view, setView] = useState<View>("list");

  return (
    <>
      <div role="group" aria-label="Pogled na dogodke" className={styles.switch}>
        {VIEWS.map((item) => (
          <button
            suppressHydrationWarning
            key={item.id}
            type="button"
            className={styles.button}
            aria-pressed={view === item.id}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {view === "calendar" ? calendar : list}
    </>
  );
}
