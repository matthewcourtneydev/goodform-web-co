import Button from "@/components/ui/Button/Button";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import CurveEdge from "@/components/motion/CurveEdge";
import styles from "./ClosingCta.module.scss";

// The sage closing band, shared by every page: one primary action, an optional
// text link, and the shared inquiry illustration (send-us-your-idea.png).
// `art` names the page's placement in the register (data/artwork.js); pages
// without their own entry use CTA-SHARED, the same artwork. The illustration
// is large enough to balance the text and rises into the curved top edge, so
// it never sits small in an empty column. `slim` is a shorter, text-only band
// for pages whose last section already carries imagery (Our Work).
export default function ClosingCta({
  title = "Ready to talk about your website?",
  text = "Tell us about your business. We typically reply within two business days, and the first conversation is free.",
  button = "Start a Project",
  href = "/contact",
  secondary,
  art = "CTA-SHARED",
  slim = false,
}) {
  return (
    <section className={`${styles.close} ${slim ? styles.slim : styles.withArt}`} aria-labelledby="close-h">
      <CurveEdge fill="var(--sage-l)" className={styles.edge} />
      <div className={styles.in}>
        <div className={`wrap ${styles.grid}`}>
          <div>
            <h2 id="close-h">{title}</h2>
            <p>{text}</p>
            <div className="cacts">
              <Button href={href} cta="closing_primary" ctaLocation="closing_cta">
                {button}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="text" cta="closing_secondary" ctaLocation="closing_cta">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
          {!slim && <ArtSlot id={art} className={styles.art} sizes="(max-width: 640px) 220px, 360px" />}
        </div>
      </div>
    </section>
  );
}
