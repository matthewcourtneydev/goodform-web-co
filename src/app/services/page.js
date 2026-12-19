import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CompareTable from "@/components/ui/CompareTable/CompareTable";
import CheckList from "@/components/ui/CheckList/CheckList";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import { priceRanges, services, websiteStartingPrice } from "@/data/services";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { pageMetadata } from "@/lib/metadata";
import styles from "./services.module.scss";

export const metadata = pageMetadata({
  title: "Services & Pricing",
  description:
    `Custom websites for small businesses from ${websiteStartingPrice}. Keep your existing booking and ordering tools, with a fixed-price proposal and no required subscription.`,
  path: "/services",
});

const existingTools = [
  "Booking and appointment systems, such as Booksy",
  "Ordering, payments and catalogs, such as Square",
  "Menus, hours and schedules managed with familiar tools like Google Sheets or Google Calendar",
];

const faqs = [
  {
    q: "How much will my website cost?",
    a: <p>Our starting prices give you a clear idea of cost. We’ll talk through your needs and give you a fixed-price proposal before work starts. You won’t pay for features you don’t need.</p>,
  },
  {
    q: "What’s included in every new website?",
    a: <p>Custom design, a responsive build for phones, tablets and desktops, technical SEO setup, accessibility-minded development, help with launch and a spam-protected contact form where appropriate.</p>,
  },
  {
    q: "Is there a monthly fee?",
    a: (
      <p>
        No required Goodform subscription. Domain, hosting and any third-party service costs are separate.
        Reasonable minor updates and help with issues on sites we build or redesign are included. Larger changes are quoted first.{" "}
        <Link href="/services/hosting-and-support">How hosting and support work</Link>
      </p>
    ),
  },
  {
    q: "Who owns the website?",
    a: <p>You receive your website’s custom source code once the final payment is made. Third-party services such as fonts, plugins and booking platforms follow their own licenses. Your agreement sets out the details.</p>,
  },
  {
    q: "Can I pay in stages?",
    a: <p>Yes. Pay in full up front, or split the fixed project price into two equal payments: 50% to start and 50% after the final review, before launch.</p>,
  },
  {
    q: "Do I need a new domain or booking system?",
    a: <p>No. We can connect your existing domain and work with your booking, ordering or payment tools. If you need a domain, we’ll help you register it in your name at the provider’s actual cost. Third-party fees are separate.</p>,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs items={[{ name: "Services & Pricing", path: "/services" }]} />
            <h1 className="ph1">Services &amp; Pricing</h1>
            <p className="ph-lead">
              A website that feels like your business, at a price that makes sense for your business. We design around
              what you already use, so you don’t have to start over.
            </p>
          </div>
          <div className={styles.heroIll}>
            <ArtSlot id="SVC-HERO" priority sizes="(max-width: 700px) 300px, 460px" />
          </div>
        </div>
        <div className={`${styles.shelf} on-dark`}>
          <div className="wrap">
            <ul className={styles.idx}>
              {services.map((service, index) => (
                <li key={service.slug}>
                  <ArtSlot id={`SVC-IDX-${index + 1}`} className={styles.idxArt} sizes="(max-width: 700px) 200px, 250px" />
                  <h2>
                    <Link href={service.href}>{service.title}</Link>
                  </h2>
                  <p>{service.summary}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec bg-paper" id="pricing" aria-labelledby="pr-h">
        <div className="wrap">
          <SectionHeader id="pr-h" title="How pricing works">
            Start with what your business actually needs. These are our starting prices, with custom design included at every
            level. Your written proposal sets the exact price, and that only changes if we agree to a change in scope.
          </SectionHeader>
          <CompareTable
            caption="Starting prices by type of project"
            columns={["Type of project", "Usually suits", "Starting price"]}
            rows={priceRanges.map((range) => ({
              title: range.title,
              description: range.description,
              cells: [range.suits],
              end: range.range,
              endQuoted: range.quoted,
            }))}
          />
          <div className={styles.pp3}>
            <div>
              <h3>A fixed price, agreed up front</h3>
              <p>After we talk, you get a written proposal with the scope, the price and the timeline. Extra work is discussed and quoted before it starts.</p>
            </div>
            <div>
              <h3>Included as standard</h3>
              <p>Custom design, responsive layouts, technical SEO, accessibility-minded development, testing and help with launch. A spam-protected contact form where appropriate.</p>
            </div>
            <div>
              <h3>Flexible payments</h3>
              <p>Pay in full up front, or 50% to start and 50% after your final review, before launch. Your custom code is yours after full payment.</p>
            </div>
          </div>
          <p className={styles.tl}>
            <b>No hidden subscription.</b> Domain registration, hosting and third-party software fees are separate.
            We’ll connect your current domain or help you register a new one at cost. Redesigns follow the same pricing approach as new websites.
          </p>
        </div>
      </section>

      <section className={`bg-sand ${styles.moreSec}`} id="more" aria-labelledby="more-h">
        <div className={`wrap ${styles.more}`}>
          <div>
            <h2 id="more-h">Keep the tools you already use.</h2>
            <p className="ph-lead">
              You don’t need a new booking system, inventory platform or checkout just to get a better website.
              We’ll build the online experience around what already works, and quote any more involved integrations or custom development before work begins.
            </p>
            <CheckList items={existingTools} className={styles.moreList} />
          </div>
          <aside className={styles.brandNote}>
            <ArtSlot id="SVC-MORE" className={styles.brandArt} sizes="(max-width: 900px) 240px, 300px" />
            <h3>Supporting brand assets</h3>
            <p>
              Where it helps your website and social presence feel like one business, we can also help with logo refinement,
              color palettes, typography and social media graphics.
            </p>
            <p>These are offered case by case, alongside a website project, not as a full branding package.</p>
          </aside>
        </div>
      </section>

      <FaqSection
        title="Questions about pricing"
        intro={
          <>
            Something else on your mind?{" "}
            <Button href="/contact" variant="text" cta="ask_directly" ctaLocation="pricing_faq">
              Ask us directly.
            </Button>
          </>
        }
        items={faqs}
      />

      <ClosingCta
        title="Let’s find the right fit for your business."
        text="Tell us what you have in mind. We typically reply within two business days, and you’ll get a clear proposal before any work starts."
        button="Get a Proposal"
      />
    </>
  );
}
