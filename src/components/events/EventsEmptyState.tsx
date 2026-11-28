import { InstagramCta } from "./InstagramCta";
import styles from "./EventsEmptyState.module.css";

/**
 * Rezervno prazno stanje: prikaže se samo, če ni ne prihajajočih dogodkov ne izbora
 * preteklih (glej UpcomingEventsSection).
 */
export function EventsEmptyState() {
  return (
    <div className={styles.empty}>
      <h3 className={styles.title}>Čuj, nekaj se kuha!</h3>
      <p className={styles.description}>
        Trenutno še nimamo napovedanih dogodkov. Ampak nea skrbet, kmalu bo spet dogajalo!
      </p>
      <InstagramCta />
    </div>
  );
}
