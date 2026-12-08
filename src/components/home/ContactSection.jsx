import ContactForm from "@/components/forms/ContactForm";
import WaveField from "@/components/motion/WaveField";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { contactCurve } from "@/components/motion/compositions";
import { site } from "@/config/site";
import styles from "./ContactSection.module.scss";

// The homepage contact "door" (IMG_0537): one continuous curve over the
// forest / light sage split, forest on the left, the form on the right.
// The left column carries the shared inquiry illustration (HOME-CT).
export default function ContactSection({ privacyHref }) {
  return (
    <section className={styles.ct} id="contact" aria-labelledby="ct-h">
      <WaveField shape={contactCurve} fit="wide" motion="mid" align="xMinYMin" className={styles.s2} />
      <div className={`${styles.l} on-dark`}>
        <div className={styles.copy}>
          <p className="lab">Let’s Work Together</p>
          <h2 id="ct-h">Start a Project</h2>
          <p>Tell us a little about your business and what you’d like your website to do. We’ll take it from there.</p>
          <p>{site.replyTime}</p>
        </div>
        <ArtSlot
  id="HOME-CT"
  className={styles.art}
  sizes="(max-width: 900px) 200px, 440px"
/>
      </div>
      <div className={styles.r}>
        <ContactForm source="homepage" privacyHref={privacyHref} />
      </div>
    </section>
  );
}
