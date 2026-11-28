import type { CSSProperties, ReactNode } from "react";
import styles from "./StickerLabel.module.css";

type Variant = "yellow" | "red" | "ink";

interface StickerLabelProps {
  children: ReactNode;
  variant?: Variant;
  /** Nagib v stopinjah (privzeto rahlo nagnjeno). */
  tilt?: number;
  className?: string;
}

/** Majhna nalepka v slogu plakata: krepko besedilo na barvni podlagi, rahlo nagnjena. */
export function StickerLabel({ children, variant = "yellow", tilt = -2, className }: StickerLabelProps) {
  return (
    <span
      className={`${styles.sticker} ${styles[variant]} ${className ?? ""}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}
