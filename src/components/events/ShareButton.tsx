"use client";

import { useEffect, useState } from "react";
import styles from "./EventDetail.module.css";

/** Deli dogodek: sistemsko okno za deljenje, kjer ga ni, pa kopira povezavo. */
export function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timer);
  }, [message]);

  const share = async () => {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // Uporabnik je okno zaprl: nič ne naredimo. Sicer poskusimo s kopiranjem.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Povezava kopirana!");
    } catch {
      setMessage("Povezave ni bilo mogoče kopirati.");
    }
  };

  return (
    <>
      <button type="button" className={styles.button} onClick={share}>
        Deli
      </button>
      <span className={styles.shareMessage} role="status">
        {message}
      </span>
    </>
  );
}
