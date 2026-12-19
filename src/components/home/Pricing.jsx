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
            A website should be within reach of a small business. Get a custom design that works with the tools you
            already use, without paying for more than you need.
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
          <p className="lab">Starting prices</p>
          <PriceLedger />
          <p className={styles.note}>
            Your proposal sets the fixed price for your project. Pay in full up front or split it 50/50, with the
            balance due before launch. Domain, hosting and third-party fees are separate.
          </p>
        </div>
      </div>
    </section>
  );
}
