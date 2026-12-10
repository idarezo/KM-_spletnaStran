"use client";

import { motion, type MotionStyle } from "motion/react";
import Image from "next/image";
import type { HeroPhoto } from "@/types/content";
import {
  COLLAGE_SLOTS,
  COMPACT_ROTATE_FACTOR,
  COMPACT_Y_FACTOR,
  ENTRY_STAGGER,
  ENTRY_START_DELAY,
  IDLE_START_OFFSET,
} from "./collageConfig";
import styles from "./PolaroidCard.module.css";

/** Mehko "pristajanje" – rahlo se zaziba, nato umiri. */
const SETTLE = { type: "spring", stiffness: 55, damping: 12 } as const;

interface PolaroidCardProps {
  photo: HeroPhoto;
  /** Zaporedna številka = mesto v kolažu, vrstni red padanja in vrstni red plasti. */
  index: number;
  /** Ali je to ponovitev fotografije (alt je prazen, da se ne bere večkrat). */
  isRepeat: boolean;
  priority: boolean;
  reducedMotion: boolean;
  /** Mobilni prikaz: manjša amplituda gibanja. */
  compact: boolean;
}

/**
 * Dve ločeni plasti, da se transformacije ne podirajo:
 *  1. zunanja: vstop (padanje, vrtenje, pristanek) in končni kot,
 *  2. notranja: neprekinjeno lebdenje (relativno na 0, zato brez skoka po vstopu).
 * Kartica nima nobenega odziva na miško.
 */
export function PolaroidCard({
  photo,
  index,
  isRepeat,
  priority,
  reducedMotion,
  compact,
}: PolaroidCardProps) {
  const slot = COLLAGE_SLOTS[index];
  const direction = Math.sign(slot.rotation);
  const entryDelay = ENTRY_START_DELAY + index * ENTRY_STAGGER;
  const floatDelay = entryDelay + IDLE_START_OFFSET + slot.floatPhase;

  const floatY = slot.floatY * (compact ? COMPACT_Y_FACTOR : 1);
  const floatRotate = slot.floatRotate * (compact ? COMPACT_ROTATE_FACTOR : 1);

  // Položaji so CSS spremenljivke, da lahko CSS na mobilnem prikazu izbere svoje.
  const style = {
    zIndex: index + 1,
    "--left": `${slot.desktop.left}%`,
    "--top": `${slot.desktop.top}%`,
    "--m-left": `${slot.mobile?.left ?? 0}%`,
    "--m-top": `${slot.mobile?.top ?? 0}%`,
    "--scale": slot.scale,
  } as MotionStyle;

  return (
    <motion.div
      className={`${styles.card} ${slot.mobile ? "" : styles.mobileHidden}`}
      style={style}
      initial={{
        x: slot.enterFrom.x,
        y: slot.enterFrom.y,
        rotate: slot.rotation + direction * 24,
        opacity: 0,
      }}
      animate={{
        x: 0,
        y: 0,
        rotate: slot.rotation,
        opacity: 1,
        // Zmanjšano gibanje: statičen kolaž, brez zamikov.
        transition: reducedMotion
          ? { duration: 0 }
          : {
              x: { ...SETTLE, delay: entryDelay },
              y: { ...SETTLE, delay: entryDelay },
              rotate: { ...SETTLE, delay: entryDelay },
              opacity: { duration: 0.45, delay: entryDelay },
            },
      }}
    >
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -floatY, 0],
                rotate: [0, floatRotate, 0, -floatRotate, 0],
              }
        }
        transition={{
          y: {
            duration: slot.floatYDuration,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut",
          },
          rotate: {
            duration: slot.floatRotateDuration,
            delay: floatDelay,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      >
        <div className={styles.frame}>
          <div className={styles.photo}>
            <Image
              src={photo.src}
              alt={isRepeat ? "" : photo.alt}
              fill
              sizes="(max-width: 767px) 40vw, 300px"
              // Cel kolaž je na prvem zaslonu, zato brez lenega nalaganja.
              loading="eager"
              fetchPriority={priority ? "high" : "auto"}
              draggable={false}
              className={styles.image}
            />
          </div>
          <p className={styles.caption}>{photo.caption}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
