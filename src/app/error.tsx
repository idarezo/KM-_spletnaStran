"use client";

import { Band } from "@/components/ui/Band";
import { PageHero } from "@/components/ui/PageHero";
import styles from "./error.module.css";

/** Meja za napake: prijazno sporočilo in gumb za ponoven poskus. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <>
      <PageHero
        title="Ups, nekaj je šlo narobe."
        lead="Stran se ni naložila. Poskusi znova ali se vrni na domačo stran."
      />
      <Band tone="cream">
        <button suppressHydrationWarning type="button" className={styles.retry} onClick={reset}>
          Poskusi znova
        </button>
      </Band>
    </>
  );
}
