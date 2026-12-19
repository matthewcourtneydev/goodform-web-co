import { priceRanges } from "@/data/services";
import styles from "./PriceLedger.module.scss";

// The approved starting prices as a ruled typographic list (not cards).
export default function PriceLedger({ compact = false }) {
  return (
    <dl className={`${styles.ledger} ${compact ? styles.compact : ""}`}>
      {priceRanges.map((item) => (
        <div className={styles.lr} key={item.id}>
          <dt>
            <span className={styles.lt}>{item.title}</span>
            <span className={styles.ld}>{item.description}</span>
          </dt>
          <dd className={item.quoted ? styles.q : undefined}>{item.range}</dd>
        </div>
      ))}
    </dl>
  );
}
