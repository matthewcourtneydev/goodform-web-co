import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import styles from "./WhyGoodform.module.scss";

const reasons = [
  {
    title: "It looks like your business",
    principle: "Purposeful design.",
    text: "Every page starts with what you do and who you serve, not a template. Layout, color and detail are chosen to make your business recognizable and easy to choose.",
  },
  {
    title: "It works as well as it looks",
    principle: "Solid technical foundations.",
    text: "Fast, responsive pages built with accessibility in mind, with technical SEO set up as standard, so your site holds up on every phone and screen.",
  },
  {
    title: "It’s something we’re both proud of",
    principle: "Pride in the finished work.",
    text: "You work directly with the person designing and building your website, and we don’t call it finished until it’s right.",
  },
];

// Why Goodform (editorial split, option B), with the ownership note.
export default function WhyGoodform() {
  return (
    <section className={styles.why} id="why" aria-labelledby="why-h">
      <div className={styles.hd}>
        <h2 id="why-h">Why Goodform?</h2>
        <p>
          People don’t start a business to be the same as everyone else. Your website should look and work like yours, and
          it should be built by someone who cares how it turns out.
        </p>
        <ArtSlot
  id="HOME-WHY"
  className={styles.art}
  sizes="(max-width: 900px) 340px, 580px"
/>
      </div>
      <div className={styles.ds}>
        {reasons.map((reason) => (
          <div className={styles.d} key={reason.title}>
            <h3>{reason.title}</h3>
            <p>
              <b className={styles.pp}>{reason.principle}</b> {reason.text}
            </p>
          </div>
        ))}
        <div className={`${styles.d} ${styles.own}`}>
          <h3>Your website, your choice</h3>
          <p>
            You receive your website’s custom code once the final payment is made, and there’s no mandatory subscription.
            Host it yourself, or let us manage hosting at cost. Reasonable minor updates after launch are included.
          </p>
        </div>
      </div>
    </section>
  );
}
