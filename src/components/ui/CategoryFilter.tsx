"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import styles from "./CategoryFilter.module.css";

const ALL = "__all__";
const ActiveCategoryContext = createContext<string>(ALL);

/** Izbrana kategorija ali null pri »Vse« (za prikaze, ki ne uporabljajo FilterItem). */
export function useActiveCategory(): string | null {
  const active = useContext(ActiveCategoryContext);
  return active === ALL ? null : active;
}

interface CategoryFilterProps {
  categories: string[];
  /** Videz čipov: svetla (kremna) ali temna podlaga. */
  tone?: "light" | "dark";
  label?: string;
  children: ReactNode;
}

/**
 * Filter po kategoriji: vrstica čipov (gumbi z aria-pressed) in kontekst, ki ga bere
 * <FilterItem>. Elementi se skrijejo z atributom hidden (brez prestavljanja ostalih).
 */
export function CategoryFilter({
  categories,
  tone = "light",
  label = "Filtriraj po kategoriji",
  children,
}: CategoryFilterProps) {
  const [active, setActive] = useState<string>(ALL);

  return (
    <ActiveCategoryContext.Provider value={active}>
      {categories.length > 0 ? (
        <div role="group" aria-label={label} className={`${styles.chips} ${styles[tone]}`}>
          {[ALL, ...categories].map((category) => (
            <button
              suppressHydrationWarning
              key={category}
              type="button"
              className={styles.chip}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category === ALL ? "Vse" : category}
            </button>
          ))}
        </div>
      ) : null}
      {children}
    </ActiveCategoryContext.Provider>
  );
}

interface FilterItemProps {
  /** Kategorija elementa; brez kategorije je viden samo pri »Vse«. */
  category?: string | null;
  className?: string;
  children: ReactNode;
}

/** Element seznama (li), ki se prikaže samo, če ustreza izbrani kategoriji. */
export function FilterItem({ category, className, children }: FilterItemProps) {
  const active = useContext(ActiveCategoryContext);
  const visible = active === ALL || category === active;

  return (
    <li className={className} hidden={!visible}>
      {children}
    </li>
  );
}
