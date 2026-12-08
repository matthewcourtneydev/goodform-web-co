import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CompareTable from "@/components/ui/CompareTable/CompareTable";
import CheckList from "@/components/ui/CheckList/CheckList";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import { priceRanges, services } from "@/data/services";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { pageMetadata } from "@/lib/metadata";
import styles from "./services.module.scss";

export const metadata = pageMetadata({
  title: "Services & Pricing",
  description:
    "Website design, custom development, redesigns, and hosting and support for small businesses. Most new websites cost $500–$2,500, with a fixed-price proposal.",
  path: "/services",
});

const extras = [
  "Online booking setup with the platform you already use",
  "Galleries, lookbooks and portfolios",
  "Content you can update yourself",
  "Bilingual websites",
  "Product storefronts and online stores, evaluated individually",
  "Member sign-ups, logins and integrations",
  "Calculators, directories and custom tools",
];

const faqs = [
  {
    q: "Why ranges instead of packages?",
    a: <p>Small businesses rarely fit a package. Ranges give you an honest idea of cost, and your proposal sets the exact price for what you actually need.</p>,
  },
  {
    q: "What’s included in every new website?",
    a: <p>Custom design, a responsive build for phones, tablets and desktops, technical SEO setup, a contact form with spam protection and help with launch.</p>,
  },
  {
    q: "Is there a monthly fee?",
    a: (
      <p>
        No mandatory subscription. You can host the website in your own account, or we can manage hosting for you at the
        provider’s cost. Support is available when you need it, paid as needed.{" "}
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
    a: <p>Yes. Flexible payment arrangements are available, and your proposal sets out the schedule.</p>,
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
              Custom websites and the tools around them, for small businesses that want something of their own. Every
              project starts with a conversation and a clear, fixed-price proposal.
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
            No packages and no surprises. These ranges show where most projects land. Your proposal sets the exact price for
            your scope, and it only changes if the scope does.
          </SectionHeader>
          <CompareTable
            caption="Typical investment by type of project"
            columns={["Type of project", "Usually suits", "Typical investment"]}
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
              <p>Custom design, a responsive build, technical SEO setup, a spam-protected contact form and help with launch, in every new website.</p>
            </div>
            <div>
              <h3>Flexible payments</h3>
              <p>Flexible payment arrangements are available. Your proposal sets out the schedule, and your custom code is yours once the final payment is made.</p>
            </div>
          </div>
          <p className={styles.tl}>
            <b>Timelines.</b> Most websites take two to five weeks, depending on size, content and how quickly feedback comes
            back. Redesigns follow the same pricing approach as new websites.
          </p>
        </div>
      </section>

      <section className={`bg-sand ${styles.moreSec}`} id="more" aria-labelledby="more-h">
        <div className={`wrap ${styles.more}`}>
          <div>
            <h2 id="more-h">Also available</h2>
            <p className="ph-lead">
              Features we add when a project needs them. Each one is scoped and priced in your proposal, so you only pay for
              what your business will use.
            </p>
            <CheckList items={extras} className={styles.moreList} />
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
