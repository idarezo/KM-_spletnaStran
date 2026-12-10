"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import styles from "./ContactForm.module.css";

/** Kako dolgo je viden napis »Pošiljam ...« (ms). */
const SENDING_MS = 800;

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "sending" | "success";

const EMPTY: FormValues = { name: "", email: "", subject: "", message: "" };
const FIELDS: (keyof FormValues)[] = ["name", "email", "subject", "message"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Vpiši svoje ime.";
  if (!values.email.trim()) errors.email = "Vpiši svoj e-naslov.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "E-naslov ni veljaven.";
  if (!values.message.trim()) errors.message = "Napiši sporočilo.";
  return errors;
}

/**
 * Kontaktni obrazec PROTOTIPA: preveri polja in pokaže potek pošiljanja, sporočila pa nikamor ne
 * pošlje. Za pravo pošiljanje je na voljo povezava na e-pošto pod obrazcem. Če obiskovalec pride
 * prek gumba za ideje (/kontakt#ideja), se zahvali za idejo.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formId = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number>(undefined);
  const [isIdea, setIsIdea] = useState(false);

  // Po oddaji fokus tipkovnice preide na sporočilo o uspehu.
  useEffect(() => {
    if (status === "success") resultRef.current?.focus();
  }, [status]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const update = (field: keyof FormValues) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setStatus((current) => (current === "sending" ? current : "idle"));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;

    const found = validate(values);
    setErrors(found);
    const invalid = FIELDS.find((name) => found[name]);
    if (invalid) {
      form.querySelector<HTMLElement>(`[name="${invalid}"]`)?.focus();
      return;
    }

    setIsIdea(window.location.hash === "#ideja");
    setStatus("sending");
    timerRef.current = window.setTimeout(() => {
      setValues(EMPTY);
      setStatus("success");
    }, SENDING_MS);
  };

  const field = (name: keyof FormValues, label: string, required: boolean, multiline = false) => {
    const id = `${formId}-${name}`;
    const errorId = `${id}-error`;
    const common = {
      id,
      name,
      value: values[name],
      onChange: update(name),
      required,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? errorId : undefined,
      className: styles.input,
    };

    return (
      <div className={styles.field}>
        <label htmlFor={id} className={styles.label}>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </label>
        {multiline ? (
          <textarea suppressHydrationWarning {...common} rows={6} />
        ) : (
          <input suppressHydrationWarning {...common} type={name === "email" ? "email" : "text"} autoComplete={name === "email" ? "email" : name === "name" ? "name" : "off"} />
        )}
        {errors[name] ? (
          <p id={errorId} className={styles.error} role="alert">
            {errors[name]}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className={styles.form}>
      {field("name", "Ime", true)}
      {field("email", "E-naslov", true)}
      {field("subject", "Zadeva", false)}
      {field("message", "Sporočilo", true, true)}

      <button suppressHydrationWarning type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Pošiljam ..." : "Pošlji sporočilo"}
      </button>

      {/* Območje obstaja ves čas, da bralniki zaslona zaznajo novo sporočilo. */}
      <div ref={resultRef} role="status" tabIndex={-1}>
        {status === "success" ? (
          <p className={styles.success}>
            {isIdea
              ? "Hvala! Tvojo idejo smo dobili."
              : "Hvala! Tvoje sporočilo smo prejeli, odgovorimo v najkrajšem možnem času."}
          </p>
        ) : null}
      </div>

      <p className={styles.alternative}>
        <a href={`mailto:${siteConfig.contact.email}`} className={styles.mailto}>
          ali nam piši na e-pošto
        </a>
      </p>
    </form>
  );
}
