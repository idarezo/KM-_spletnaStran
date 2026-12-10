"use client";

import { MotionConfig, useReducedMotion } from "motion/react";
import type { HeroPhoto } from "@/types/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { COLLAGE_SLOTS, COMPACT_QUERY } from "./collageConfig";
import styles from "./PolaroidCollage.module.css";
import { PolaroidCard } from "./PolaroidCard";

/** Število kartic z visoko prioriteto nalaganja (toliko jih je vidnih tudi na telefonu). */
const PRIORITY_COUNT = 9;

interface PolaroidCollageProps {
  photos: HeroPhoto[];
}

/**
 * Gost kolaž čez celotno Hero površino, ki se gradi zaporedno: vsaka
 * kartica pade na svoje mesto s zamikom. Če je fotografij manj kot mest,
 * se fotografije ciklično ponavljajo. Na mobilnem prikazu CSS skrije
 * kartice, ki nimajo mobilnega položaja.
 */
export function PolaroidCollage({ photos }: PolaroidCollageProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const compact = useMediaQuery(COMPACT_QUERY);

  if (photos.length === 0) return null;

  return (
    // reducedMotion="user": pri zmanjšanem gibanju se transformacije izklopijo,
    // kartice se le zaporedno prikažejo (fade).
    <MotionConfig reducedMotion="user">
      <div
        className={styles.collage}
        role="group"
        aria-label="Kolaž fotografij z dogodkov KMŠ"
      >
        {COLLAGE_SLOTS.map((_, index) => (
          <PolaroidCard
            key={index}
            photo={photos[index % photos.length]}
            index={index}
            isRepeat={index >= photos.length}
            priority={index < PRIORITY_COUNT}
            reducedMotion={reducedMotion}
            compact={compact}
          />
        ))}
      </div>
    </MotionConfig>
  );
}
