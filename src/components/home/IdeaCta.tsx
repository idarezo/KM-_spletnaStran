"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import styles from "./ParticipationSection.module.css";

/**
 * Rumen listek (sticky note) kot gumb: ob vstopu v vidno polje se z rahlim zasukom pripopa,
 * ob hoverju se dvigne in poravna. Pri zmanjšanem gibanju je takoj viden v končnem položaju.
 */
export function IdeaCta({ label, href }: { label: string; href: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={styles.noteWrap}
      initial={reduced ? false : { opacity: 0, rotate: -14, y: 24, scale: 0.92 }}
      whileInView={{ opacity: 1, rotate: -4, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ type: "spring", stiffness: 140, damping: 16, delay: 0.15 }}
      style={reduced ? { rotate: -4 } : undefined}
    >
      <Link href={href} className={styles.note}>
        {label}
        <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
          <path
            d="M7 17L17 7M9 7h8v8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </motion.div>
  );
}
