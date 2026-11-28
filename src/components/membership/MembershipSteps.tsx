import { Reveal } from "@/components/ui/Reveal";
import styles from "./MembershipSteps.module.css";

interface Step {
  title: string;
  text: string;
}

/** Oštevilčeni koraki z velikimi številkami; zaporedno se pojavijo ob drsenju. */
export function MembershipSteps({ steps }: { steps: readonly Step[] }) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, index) => (
        <li key={step.title} className={styles.step}>
          <Reveal delay={index * 0.12}>
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
