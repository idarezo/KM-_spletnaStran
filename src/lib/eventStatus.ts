import type { ClubEvent, EventStatus } from "@/types/content";

/** Današnji datum v Sloveniji kot ISO niz (YYYY-MM-DD), ne glede na časovni pas strežnika. */
export function todayIso(): string {
  // Zapis "en-CA" je ravno YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Ljubljana" }).format(new Date());
}

/**
 * Status dogodka glede na današnji datum:
 *  - "upcoming": potrjen datum, ki ni v preteklosti (danes še velja),
 *  - "past": potrjen datum v preteklosti,
 *  - "project": ponavljajoč se projekt brez datuma (nikoli ni »prihajajoč« dogodek).
 * Dogodek brez datuma, ki ni projekt, še nima potrjenega termina; šteje kot "project",
 * zato se nikoli ne prikaže kot prihajajoč.
 */
export function getEventStatus(event: ClubEvent, today: string = todayIso()): EventStatus {
  if (event.kind === "project" || event.date === null) return "project";
  return event.date >= today ? "upcoming" : "past";
}
