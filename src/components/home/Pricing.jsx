import Button from "@/components/ui/Button/Button";
import PriceLedger from "@/components/ui/PriceLedger/PriceLedger";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import styles from "./Pricing.module.scss";

export default function Pricing() {
  return (
    <section className={styles.pr} id="pricing" aria-labelledby="price-h">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.prl}>
          <p className="lab">Services &amp; Pricing</p>
          <h2 id="price-h">Professional work, priced for small businesses.</h2>
          <p>
            Every project is different, so every project gets its own fixed-price proposal. These ranges show where most
            websites land.
          </p>
          <div className={styles.acts}>
            <Button href="/contact" cta="get_proposal" ctaLocation="home_pricing">
              Get a Proposal
            </Button>
            <Button href="/services#pricing" variant="text">
              How pricing works
            </Button>
          </div>
          <ArtSlot id="HOME-PRICE" className={styles.art} sizes="(max-width: 900px) 300px, 420px" />
        </div>
        <div>
          <p className="lab">Typical investment</p>
          <PriceLedger />
          <p className={styles.note}>
            Ranges are a guide, not packages or limits. Your proposal sets out exactly what’s included, and the price only
            changes if the scope does. Flexible payment arrangements are available.
          </p>
        </div>
      </div>
    </section>
  );
}
