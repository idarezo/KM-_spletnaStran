"use client";

import { useId, useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import styles from "./ContactForm.module.css";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Vpiši svoje ime.";
  if (!values.email.trim()) errors.email = "Vpiši svoj e-naslov.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "E-naslov ni veljaven.";
  if (!values.message.trim()) errors.message = "Napiši sporočilo.";
  return errors;
}

/**
 * PROTOTIP kontaktnega obrazca. Strežnika za pošiljanje (e-pošta/backend) še ni, zato obrazec
 * sporočila NE pošilja. Po preverjanju polj ponudi pripravljeno e-pošto (mailto:) v uporabnikovem
 * e-poštnem odjemalcu, kar je edina prava funkcionalnost, in to jasno pove.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);
  const formId = useId();

  const update = (field: keyof FormValues) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setReady(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setReady(Object.keys(found).length === 0);
  };

  const mailto = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    values.subject.trim() || "Sporočilo s spletne strani",
  )}&body=${encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()} (${values.email.trim()})`)}`;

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
          <p id={errorId} className={styles.error}>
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

      <button suppressHydrationWarning type="submit" className={styles.submit}>
        Preveri sporočilo
      </button>

      <p className={styles.notice} role="status">
        <strong className={styles.noticeLabel}>Prototip:</strong> obrazec sporočila še ne pošilja
        prek spletne strani.
        {ready ? " Sporočilo je pripravljeno, odpri ga v svoji e-pošti:" : " Izpolni polja, nato ga lahko odpreš v svoji e-pošti."}
      </p>

      {ready ? (
        <a href={mailto} className={styles.mailto}>
          Odpri v e-pošti ↗
        </a>
      ) : null}
    </form>
  );
}
