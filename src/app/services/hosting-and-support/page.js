
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import CheckList from "@/components/ui/CheckList/CheckList";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import ServiceJsonLd from "@/components/services/ServiceJsonLd";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.scss";

export const metadata = pageMetadata({
  title: "Hosting & Support",
  description:
    "Domain and hosting at cost, reasonable minor website updates and reporting included. Larger changes quoted separately, with no required subscription.",
  path: "/services/hosting-and-support",
});

const terms = [
  ["Minor updates included", "Within reasonable limits"],
  ["No subscription", "Nothing to cancel"],
  ["Larger changes", "Discussed and quoted first"],
  [
    "Best effort",
    "We respond as quickly as we can. Response times aren’t guaranteed.",
  ],
];

const heroFacts = [
  [
    "Hosting at cost",
    "In your own account, or managed by us with no markup.",
  ],
  [
    "Support as needed",
    "Minor updates included within reasonable limits.",
  ],
  ["Your code is yours", "Once the final payment is made."],
];

const supportServices = [
  "Small copy, photo and business-hours updates",
  "Help with issues in the website and its existing integrations",
  "Regular website metrics and reporting, where analytics are available",
];

const ownership = [
  ["Your domain", "Keep your existing domain or register a new one in your name at cost."],
  ["Your custom code", "Yours once the final payment is made."],
  ["Your hosting account", "Yours, if you choose your own account."],
  [
    "Third-party services",
    "Fonts, plugins and booking platforms follow their own licenses.",
  ],
];

const faqs = [
  {
    q: "Is hosting included in the price of my website?",
    a: (
      <p>
        No. Hosting is a separate cost from the provider. You can pay it
        directly in your own account, or we can manage it and pass on the
        provider’s cost with no markup.
      </p>
    ),
  },
  {
    q: "How quickly will you respond to a support request?",
    a: (
      <p>
        As quickly as we can. Support is best effort, so we don’t promise
        a guaranteed response time.
      </p>
    ),
  },
  {
    q: "Do you offer ongoing monitoring or reporting?",
    a: (
      <p>
        We provide regular website metrics and reporting, where analytics
        are available, at no additional charge for sites we build or redesign. Optional
        maintenance plans for larger, data-driven projects are
        scoped separately.
      </p>
    ),
  },
  {
    q: "Is a domain included?",
    a: (
      <p>
        Domain registration is separate. If you already have a domain,
        we can connect it. If you need one, you can register it yourself
        or we can help arrange it at the provider’s actual cost.
      </p>
    ),
  },
  {
    q: "Can I move my website somewhere else later?",
    a: (
      <p>
        Yes. Your custom code is yours once the final payment is made,
        and we’ll help you move if you ask.
      </p>
    ),
  },
];

export default function HostingSupportPage() {
  return (
    <>
      <ServiceJsonLd slug="hosting-and-support" />

      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs
              tone="sand"
              items={[
                { name: "Services", path: "/services" },
                {
                  name: "Hosting & Support",
                  path: "/services/hosting-and-support",
                },
              ]}
            />

            <h1 className="ph1">Hosting &amp; Support</h1>

            <p className="ph-lead">
              Your website should be yours, with no required maintenance
              subscription. Hosting is at cost, and help with reasonable
              minor updates is included.
            </p>

            <ul className={styles.facts}>
              {heroFacts.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.heroArt}>
            <ArtSlot
              id="HS-HERO"
              className={styles.heroIll}
              priority
              sizes="(max-width: 760px) 340px, 460px"
            />
          </div>
        </div>
      </section>

      <section className="sec-b" aria-labelledby="ho-h">
        <div className="wrap">
          <h2 id="ho-h" className={styles.h2}>
            Hosting: your choice
          </h2>

          <div className={styles.choice}>
            <div className={styles.opt}>
              <p className="lab">Option one</p>

              <h3>In your own account</h3>

              <p>
                Your website lives in a hosting account in your name.
                You pay the provider directly, and you’re in full
                control.
              </p>

              <CheckList
                columns={1}
                items={[
                  "You hold the account and the bill",
                  "We set it up and launch it with you",
                  "Easy to hand to anyone in the future",
                ]}
              />
            </div>

            <div className={styles.or} aria-hidden="true">
              or
            </div>

            <div className={styles.opt}>
              <p className="lab">Option two</p>

              <h3>Managed by us, at cost</h3>

              <p>
                We manage hosting for you and pass on the provider’s
                actual cost, with no markup.
              </p>

              <CheckList
                columns={1}
                items={[
                  "One less account to look after",
                  "The provider’s cost, nothing added",
                  "You can move to your own account anytime",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sec bg-forest" aria-labelledby="su-h">
        <div className={`wrap ${styles.sup}`}>
          <div>
            <h2 id="su-h">Support, when you need it</h2>

            <p className="ph-lead">
              For websites we build or redesign, reasonable minor
              updates and help with issues are included. No required
              subscription. Larger changes are quoted separately.
            </p>

            <ul className={styles.terms}>
              {terms.map(([title, text]) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Included after launch</h3>

            <p className={styles.sub}>
              Optional ongoing maintenance plans are available for larger,
              data-driven projects that need dedicated management.
            </p>

            <CheckList columns={1} items={supportServices} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="own-h">
        <div className={`wrap ${styles.own}`}>
          <div>
            <h2 id="own-h">What you own</h2>

            <p className="ph-lead">
              Independence matters. Here’s how ownership works today.
            </p>
          </div>

          <dl className={styles.owns}>
            {ownership.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FaqSection
        className="sec bg-paper"
        title="Hosting and support questions"
        items={faqs}
      />

      <ClosingCta
        title="Questions about hosting or support?"
        text="Tell us what you have today and what you need. We typically reply within two business days."
        button="Get in Touch"
      />
    </>
  );
}
