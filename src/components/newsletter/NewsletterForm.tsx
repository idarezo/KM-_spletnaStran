"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import styles from "./NewsletterForm.module.css";

/** Kako dolgo je viden napis »Pošiljam ...« (ms). */
const SENDING_MS = 800;
/** Koliko časa je viden oblaček o uspešni prijavi (ujema se z animacijo v CSS). */
const TOAST_MS = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "invalid" | "sending" | "success";

interface NewsletterFormProps {
  /** "compact": manjša različica (npr. v nogi). Obe sta namenjeni temni podlagi. */
  variant?: "default" | "compact";
}

/*
 * suppressHydrationWarning na gumbih in poljih (tukaj in drugod): nekatere razširitve brskalnika
 * (npr. samodejno izpolnjevanje) pred nalaganjem Reacta dodajo atribut fdprocessedid, zaradi česar
 * se v razvojnem načinu pojavi opozorilo o neujemanju. Utiša samo ta element, ne njegovih otrok.
 */

/** Prijava na novice (PROTOTIP): preveri e-naslov in pokaže uspeh, naslova pa nikamor ne pošlje. */
export function NewsletterForm({ variant = "default" }: NewsletterFormProps) {
  // useId: obrazec je lahko na isti strani večkrat (domača stran in noga).
  const id = useId();
  const emailId = `${id}-email`;
  const noteId = `${id}-note`;
  const messageId = `${id}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number>(undefined);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  // Po oddaji fokus tipkovnice ne sme izginiti (gumb je bil onemogočen). Oblaček o uspehu po
  // petih sekundah zbledi in izgine.
  useEffect(() => {
    if (status !== "success") return;

    toastRef.current?.focus({ preventScroll: true });
    const timer = window.setTimeout(() => setStatus("idle"), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus("invalid");
      inputRef.current?.focus();
      return;
    }

    setStatus("sending");
    timerRef.current = window.setTimeout(() => {
      setEmail("");
      setStatus("success");
    }, SENDING_MS);
  }

  const problem = status === "invalid" ? "Vpiši veljaven e-naslov, npr. ime@primer.si." : "";

  return (
    <div className={`${styles.wrap} ${variant === "compact" ? styles.compact : ""}`}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <label htmlFor={emailId} className={styles.srOnly}>
            E-naslov za novice
          </label>
          <input
            suppressHydrationWarning
            ref={inputRef}
            id={emailId}
            className={styles.input}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tvoj@email.si"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status !== "idle" && status !== "sending") setStatus("idle");
            }}
            aria-invalid={status === "invalid"}
            aria-describedby={`${noteId} ${messageId}`}
          />
          <div className={styles.buttonWrap}>
            <button suppressHydrationWarning type="submit" className={styles.button} disabled={status === "sending"}>
              {/* Oba napisa sta v isti celici (neaktivni je neviden), zato se velikost gumba ne spremeni. */}
              <span className={status === "sending" ? styles.hiddenLabel : undefined}>Pošlji mi novice!</span>
              <span className={status === "sending" ? undefined : styles.hiddenLabel}>Pošiljam ...</span>
            </button>

            {/* Oblaček o uspehu pod gumbom; območje obstaja ves čas, da ga bralniki zaslona zaznajo. */}
            <div ref={toastRef} role="status" aria-live="polite" tabIndex={-1} className={styles.toastArea}>
              {status === "success" ? <p className={styles.toast}>Super, zdaj si zraven!</p> : null}
            </div>
          </div>
        </div>
        <p id={noteId} className={styles.note}>
          Pišemo največ enkrat na mesec. Odjava kadarkoli.
        </p>
      </form>

      {/* Napake ostanejo vidne pod obrazcem. */}
      <div id={messageId} role="status" aria-live="polite">
        {problem ? <p className={styles.failure}>{problem}</p> : null}
      </div>
    </div>
  );
}
