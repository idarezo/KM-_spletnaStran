"use client";

import { useSyncExternalStore } from "react";
import styles from "./EventsBoard.module.css";

// ZAČASNO: preklop med tremi različicami deske z ?deska=1, 2 ali 3. Ko bo izbrana ena, to
// komponento nadomesti navaden sloj, drugi dve različici pa se izbrišeta.
const DEFAULT_VARIANT = "2";

const subscribe = () => () => {};
const readVariant = () => {
  const value = new URLSearchParams(window.location.search).get("deska");
  return value === "1" || value === "2" || value === "3" ? value : DEFAULT_VARIANT;
};

/** Sloji čez leseno ozadje oglasne deske (čisto okrasni). */
export function BoardLayers() {
  const variant = useSyncExternalStore(subscribe, readVariant, () => DEFAULT_VARIANT);

  return (
    <>
      <span className={styles.shade} data-variant={variant} aria-hidden="true" />
      {variant === "3" ? <span className={styles.tint} aria-hidden="true" /> : null}
    </>
  );
}
