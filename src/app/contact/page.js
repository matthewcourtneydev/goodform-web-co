import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";
import { site } from "@/config/site";
import { isLegalPublished } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";
import styles from "./contact.module.scss";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Goodform Web Co. Tell us about your business and what you’d like your website to do. We typically reply within two business days.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className={styles.ctp}>
      <div className={`wrap ${styles.grid}`}>
        {/* No illustration (owner, 2026-12-05): the form is the focus. The left
            column runs the full height of the form, with the contact details
            at its foot, level with the end of the form. */}
        <div className={styles.l}>
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="ph1">Start a Project</h1>
          <p className="ph-lead">
            Tell us a little about your business and what you’d like your website to do. We typically reply within two
            business days.
          </p>
          <h2 className={styles.h2}>What happens next</h2>
          <ol className={styles.next}>
            <li>
              <b>We reply</b>
              <span>Usually within two business days, by email.</span>
            </li>
            <li>
              <b>We talk</b>
              <span>A relaxed conversation about your business and goals. Free, with no obligation.</span>
            </li>
            <li>
              <b>You get a proposal</b>
              <span>A clear, fixed price for your scope before any work starts.</span>
            </li>
          </ol>
          <div className={styles.meta}>
            <p>
              <b>Email</b>
              <a href={`mailto:${site.email}`} data-cta-location="contact_page">{site.email}</a>
            </p>
            <p>
              <b>Where we work</b>
              From Charlotte to Pittsburgh, throughout the Valley and wherever you are. Based in Charlotte, NC, with
              in-person meetings by appointment in Charlotte, and in the Valley (Athens, Sayre &amp; Waverly) when visiting.
            </p>
          </div>
        </div>
        <div className={styles.r}>
          <ContactForm full source="contact-page" privacyHref={isLegalPublished("privacy") ? "/privacy" : null} />
        </div>
      </div>
    </section>
  );
}
