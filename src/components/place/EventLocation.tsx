import { PlaceLink } from "./PlaceLink";

/** Kraj dogodka; če gre za Pisarno (tudi »Pred Pisarno«), je povezava na razdelek o njej. */
export function EventLocation({ location }: { location: string }) {
  return /pisarn/i.test(location) ? <PlaceLink>{location}</PlaceLink> : <>{location}</>;
}
