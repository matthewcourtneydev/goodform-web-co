import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CheckList from "@/components/ui/CheckList/CheckList";
import StatusTag from "@/components/ui/StatusTag/StatusTag";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import DraftNote from "@/components/ui/Draft/DraftNote";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import BrowserFrame from "@/components/ui/Frames/BrowserFrame";
import PhoneFrame from "@/components/ui/Frames/PhoneFrame";
import ServiceJsonLd from "@/components/services/ServiceJsonLd";
import { getProject, projectHref, shot } from "@/data/projects";
import { websiteStartingPrice } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.scss";

export const metadata = pageMetadata({
  title: "Website Redesign",
  description:
    `Affordable website redesigns from ${websiteStartingPrice}. Keep your domain, content and existing booking or ordering tools while improving your site’s design and usability.`,
  path: "/services/website-redesign",
});

const keep = [
  "Your name, reputation and the details customers rely on",
  "Content that still works, reorganized where it helps",
  "Your domain, with old page addresses redirected",
  "Booking, ordering and other tools you’re happy with",
];

const improve = [
  "A design that reflects your business today",
  "Navigation built around what customers look for",
  "The experience on phones",
  "Speed and technical SEO",
  "Clear paths to call, book or get in touch",
];

const signs = [
  "It doesn’t look like your business anymore.",
  "It’s hard to use on a phone.",
  "Customers ask questions the website should answer.",
  "Updating it feels harder than it should.",
  "Booking or contacting you takes too many steps.",
];

const faqs = [
  { q: "Will a redesign hurt my search visibility?", a: <p>We plan for it: old page addresses are redirected and technical SEO is set up on the new site so search engines can find your new pages. No one can promise rankings, but we’ll protect what you’ve earned.</p> },
  { q: "Can you reuse my existing content?", a: <p>Yes, where it still works. We’ll suggest what to keep, what to update and what to add.</p> },
  {
    q: "Do I have to change my hosting?",
    a: (
      <p>
        Not necessarily. We’ll look at what you have and recommend the simplest option.{" "}
        <Link href="/services/hosting-and-support">How hosting works</Link>
      </p>
    ),
  },
];

export default function WebsiteRedesignPage() {
  const fh = getProject("forest-hills-chiropractic");
  const heroShot = shot(fh, "laptop-mobile");
  return (
    <>
      <ServiceJsonLd slug="website-redesign" />
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs tone="sand" items={[{ name: "Services", path: "/services" }, { name: "Website Redesign", path: "/services/website-redesign" }]} />
            <h1 className="ph1">Website Redesign</h1>
            <p className="ph-lead">
              For when your business has grown or changed and your website hasn’t kept up. We keep what works and rebuild the
              rest around who you are today.
            </p>
            <div className="cacts">
              <Button href="/contact" cta="start_redesign" ctaLocation="hero">
                Start a Redesign
              </Button>
            </div>
            <p className="pline">
              Redesigns follow the same pricing approach as new websites, starting at <b>{websiteStartingPrice}</b>.
            </p>
          </div>
          <figure className={styles.fig}>
            <Image
              src={heroShot.src}
              width={heroShot.width}
              height={heroShot.height}
              alt="The redesigned Forest Hills Chiropractic website on a laptop and a phone"
              priority
              sizes="(max-width: 900px) 100vw, 58vw"
            />
            <figcaption>Forest Hills Chiropractic, redesigned in 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec bg-paper" aria-labelledby="kc-h">
        <div className="wrap">
          <SectionHeader id="kc-h" title="Keep what works. Improve the rest.">
            A redesign isn’t starting over. It’s deciding what to carry forward.
          </SectionHeader>
          <div className={styles.kc}>
            <div>
              <h3>What we keep</h3>
              <CheckList items={keep} columns={1} />
            </div>
            <div className={styles.improve}>
              <h3>What we improve</h3>
              <CheckList items={improve} columns={1} />
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.story} on-dark`} aria-labelledby="fhs-h">
        <div className={`wrap ${styles.storyGrid}`}>
          <div>
            <p className="lab">A real redesign</p>
            <h2 id="fhs-h">Forest Hills Chiropractic</h2>
            <p className="ph-lead">
              An established Pittsburgh practice with a strong reputation, and a website that no longer reflected the
              practice after its ownership transition.
            </p>
            <p className="body-p">
              We gave the practice a visual identity that fits who it is today, organized services and conditions the way
              patients search for care, put real practice photography first and made booking easy to find from every page.
            </p>
            <Button href={projectHref(fh)} variant="ghost" className={styles.storyBtn}>
              Read the Case Study
            </Button>
          </div>
          <div className={styles.shots}>
            <BrowserFrame image={shot(fh, "desktop-2")} alt="A Forest Hills Chiropractic page after the redesign" className={styles.rs1} sizes="(max-width: 900px) 90vw, 50vw" />
            <PhoneFrame image={shot(fh, "case-study-mobile")} alt="Forest Hills Chiropractic on a phone" className={styles.rs2} />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="sg-h">
        <div className={`wrap ${styles.signs}`}>
          <div>
            <h2 id="sg-h">Signs it might be time</h2>
            <p className="ph-lead">None of these means your website is bad. They’re just signs it’s working harder than it should.</p>
            <ArtSlot id="RD-WHY" className={styles.whyArt} sizes="(max-width: 900px) 300px, 400px" />
          </div>
          <ol className={styles.signList}>
            {signs.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec bg-sand" aria-labelledby="rc-h">
        <div className={`wrap ${styles.con}`}>
          <ArtSlot id="RD-CONCEPT" className={styles.conArt} sizes="(max-width: 900px) 90vw, 50vw" />
          <div>
            <StatusTag tone="concept">Design exploration</StatusTag>
            <h2 id="rc-h">A service business redesign</h2>
            <p className="body-p">
              An independent concept for a local service business: a clearer home page, dedicated service pages and an
              easier route to request an estimate. Not a commissioned project.
            </p>
          </div>
        </div>
      </section>

      <FaqSection title="Redesign questions" items={faqs} />

      <ClosingCta title="Ready for a website that fits again?" art="RD-CLOSE" />
    </>
  );
}
