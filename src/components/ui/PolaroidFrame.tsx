import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./PolaroidFrame.module.css";

interface PolaroidFrameProps {
  src: string;
  alt: string;
  caption?: string;
  /** Nagib v stopinjah. */
  tilt?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/** Statična fotografija v Polaroid okvirju (bel okvir, debelejši spodnji rob, rahel nagib). */
export function PolaroidFrame({
  src,
  alt,
  caption,
  tilt = -3,
  sizes = "(max-width: 767px) 80vw, 420px",
  priority = false,
  className,
}: PolaroidFrameProps) {
  return (
    <figure
      className={`${styles.frame} ${className ?? ""}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      <div className={styles.photo}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.image} />
      </div>
      {caption ? <figcaption className={styles.caption}>{caption}</figcaption> : null}
    </figure>
  );
}
