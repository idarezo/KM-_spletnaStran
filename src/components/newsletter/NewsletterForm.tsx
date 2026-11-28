"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import styles from "./NewsletterForm.module.css";

const ENDPOINT = "https://api.web3forms.com/submit";
/**
 * Web3Forms »access key« je namenjen uporabi v brskalniku (zato NEXT_PUBLIC_). Nastavi se v
 * .env.local oziroma v nastavitvah Vercela (glej .env.example); v kodo ga ne zapisuj.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const TIMEOUT_MS = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "invalid" | "sending" | "success" | "error";

interface NewsletterFormProps {
  /** "compact": manjša različica (npr. v nogi). Obe sta namenjeni temni podlagi. */
  variant?: "default" | "compact";
}

/*
 * suppressHydrationWarning na gumbih in poljih (tukaj in drugod): nekatere razširitve brskalnika
 * (npr. samodejno izpolnjevanje) pred nalaganjem Reacta dodajo atribut fdprocessedid, zaradi česar
 * se v razvojnem načinu pojavi opozorilo o neujemanju. Utiša samo ta element, ne njegovih otrok.
 */

/** Prijava na novice: eno polje za e-naslov, pošiljanje prek Web3Forms, skrito polje proti spamu. */
export function NewsletterForm({ variant = "default" }: NewsletterFormProps) {
  // useId: obrazec je lahko na isti strani večkrat (domača stran in noga).
  const id = useId();
  const emailId = `${id}-email`;
  const noteId = `${id}-note`;
  const messageId = `${id}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  // Po oddaji fokus tipkovnice ne sme izginiti (gumb je bil onemogočen oziroma obrazec odstranjen).
  useEffect(() => {
    if (status === "success") messageRef.current?.focus({ preventScroll: true });
    if (status === "error") inputRef.current?.focus({ preventScroll: true });
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setStatus("invalid");
      inputRef.current?.focus();
      return;
    }

    // Honeypot: ljudje ga ne vidijo; če je označen, gre za robota in ničesar ne pošljemo.
    if (new FormData(event.currentTarget).get("botcheck")) {
      setStatus("success");
      return;
    }

    if (!ACCESS_KEY) {
      console.error("Manjka NEXT_PUBLIC_WEB3FORMS_KEY (glej .env.example).");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "Nova prijava na novice (spletna stran KMŠ)",
          from_name: "Spletna stran KMŠ",
          email: value,
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const result: { success?: boolean } = await response.json();
      setStatus(response.ok && result.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const message =
    status === "success"
      ? "Super, si na seznamu! 🎉"
      : status === "error"
        ? "Ups, nekaj je šlo narobe. Poskusi znova."
        : status === "invalid"
          ? "Vpiši veljaven e-naslov, npr. ime@primer.si."
          : "";

  return (
    <div className={`${styles.wrap} ${variant === "compact" ? styles.compact : ""}`}>
      {status !== "success" ? (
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
                if (status === "invalid" || status === "error") setStatus("idle");
              }}
              aria-invalid={status === "invalid"}
              aria-describedby={`${noteId} ${messageId}`}
            />
            <button suppressHydrationWarning type="submit" className={styles.button} disabled={status === "sending"}>
              {status === "sending" ? "Pošiljam…" : "Pošlji mi novice!"}
            </button>
          </div>
          <input
            suppressHydrationWarning
            type="checkbox"
            name="botcheck"
            className={styles.honeypot}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <p id={noteId} className={styles.note}>
            Pišemo največ enkrat na mesec. Odjava kadarkoli.
          </p>
        </form>
      ) : null}

      {/* Območje obstaja ves čas, da bralniki zaslona zaznajo novo sporočilo. */}
      <div ref={messageRef} id={messageId} role="status" aria-live="polite" tabIndex={-1} className={styles.status}>
        {message ? (
          <p className={`${styles.message} ${status === "success" ? styles.success : styles.failure}`}>
            {message}
          </p>
        ) : null}
      </div>
    </div>
  );
}
