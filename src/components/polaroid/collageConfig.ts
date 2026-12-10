/**
 * Nastavitve gostega kolaža. Mesta so razporejena po mreži z naključnim
 * (a določenim, torej vedno enakim) odstopanjem, da ni videti kot mreža.
 * Velikost kartic določa --unit v PolaroidCollage.module.css.
 */
export interface Placement {
  /** Levi rob v % širine Hero. */
  left: number;
  /** Zgornji rob v % višine Hero. */
  top: number;
}

export interface SlotConfig {
  /** Končni kot v stopinjah. */
  rotation: number;
  /** Velikost glede na --unit. */
  scale: number;
  desktop: Placement;
  /** Položaj na mobilnem prikazu; null = kartica je tam skrita. */
  mobile: Placement | null;
  /** Začetni odmik (px): kartica pade od zgoraj, rahlo s strani. */
  enterFrom: { x: number; y: number };
  /** Višina lebdenja gor/dol (px, 4–10). */
  floatY: number;
  /** Odmik kota pri lebdenju (±, stopinje, 1–2). */
  floatRotate: number;
  /** Trajanje kroga lebdenja gor/dol (s, 7–11). */
  floatYDuration: number;
  /** Trajanje kroga nihanja kota (s, 7–11). */
  floatRotateDuration: number;
  /** Dodaten zamik začetka lebdenja (s), da gibanja niso usklajena. */
  floatPhase: number;
}

const DESKTOP_COLS = 8;
const DESKTOP_ROWS = 3;
const MOBILE_COLS = 3;
const MOBILE_ROWS = 3;

/** Deterministični generator (mulberry32): enak izid na strežniku in v brskalniku. */
function createRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Mesta v mreži (z odstopanjem), ki segajo čez robove, da ni vidnega ozadja. */
function gridPlacements(
  cols: number,
  rows: number,
  colStart: number,
  colSpan: number,
  rowStart: number,
  rowStep: number,
  random: () => number,
): Placement[] {
  const cells: Placement[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      cells.push({
        left: colStart + col * (colSpan / (cols - 1)) + (random() - 0.5) * 5,
        top: rowStart + row * rowStep + (random() - 0.5) * 5,
      });
    }
  }
  return shuffle(cells, random);
}

function buildSlots(): SlotConfig[] {
  const random = createRandom(2024);

  // Vrstni red kartic je naključen, zato kolaž raste po vsej površini.
  const desktop = gridPlacements(DESKTOP_COLS, DESKTOP_ROWS, -3, 92, -3, 31, random);
  const mobile = gridPlacements(MOBILE_COLS, MOBILE_ROWS, -3, 70, -2, 34, random);

  return desktop.map((placement, index) => {
    const sign = random() < 0.5 ? -1 : 1;
    return {
      rotation: sign * (3 + random() * 10),
      scale: 1 + random() * 0.2,
      desktop: placement,
      mobile: mobile[index] ?? null,
      enterFrom: {
        x: (random() - 0.5) * 300,
        y: -(700 + random() * 200),
      },
      floatY: 4 + random() * 6,
      floatRotate: 1 + random(),
      floatYDuration: 7 + random() * 4,
      floatRotateDuration: 7 + random() * 4,
      floatPhase: random() * 2,
    };
  });
}

/** Vrstni red = vrstni red padanja; kasnejše kartice pristanejo čez prejšnje. */
export const COLLAGE_SLOTS: SlotConfig[] = buildSlots();

/** Zamik prve kartice po nalaganju (s). */
export const ENTRY_START_DELAY = 0.3;
/** Zamik med zaporednima karticama (s). */
export const ENTRY_STAGGER = 0.14;
/** Čas po vstopu, preden se začne lebdenje (s); kartica se do takrat umiri. */
export const IDLE_START_OFFSET = 1.6;

/** Na mobilnem prikazu je gibanje manjše. */
export const COMPACT_QUERY = "(max-width: 767px)";
export const COMPACT_Y_FACTOR = 0.5;
export const COMPACT_ROTATE_FACTOR = 0.6;
