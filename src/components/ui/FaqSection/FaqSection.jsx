import Accordion from "@/components/ui/Accordion/Accordion";
import styles from "./FaqSection.module.scss";

// Heading on the left, questions on the right (stacks on smaller screens).
export default function FaqSection({ title, intro, items, className = "sec" }) {
  return (
    <section className={className} aria-labelledby="faq-h">
      <div className={`wrap ${styles.faq}`}>
        <div>
          <h2 id="faq-h">{title}</h2>
          {intro && <p className="ph-lead">{intro}</p>}
        </div>
        <Accordion items={items} />
      </div>
    </section>
  );
}
