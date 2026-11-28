import { MembershipSection } from "./MembershipSection";
import { ParticipationSection } from "./ParticipationSection";
import { SlantedEdge } from "./SlantedEdge";
import styles from "./ClosingPair.module.css";

/**
 * Dva enakovredna pozivna bloka pod Pisarno: članstvo (levo) in ideje (desno). Na ozkih zaslonih
 * sta eden pod drugim. Poševna meja nad obema se premika ob drsenju (barva Pisarne nad njo).
 */
export function ClosingPair() {
  return (
    <div className={styles.pair}>
      <SlantedEdge color="var(--color-cream)" higher="right" offset={["start 90%", "start 20%"]} tiltPast={0.8} />
      <MembershipSection />
      <ParticipationSection />
    </div>
  );
}
