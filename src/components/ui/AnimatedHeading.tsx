"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedHeadingProps {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  /** Okras zadnje besede (npr. ročno narisana podčrtava). */
  lastWordDecoration?: ReactNode;
}

/**
 * Naslov, katerega besede se zaporedno pojavijo (neprosojnost + rahel premik). Besedilo
 * ostane v enem samem elementu naslova (bralniki zaslona ga preberejo normalno).
 * Pri zmanjšanem gibanju se prikaže takoj.
 */
export function AnimatedHeading({
  text,
  as: Tag = "h1",
  className,
  lastWordDecoration,
}: AnimatedHeadingProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          style={{ display: "inline-block", position: "relative" }}
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
          {index === words.length - 1 ? lastWordDecoration : null}
          {index < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
