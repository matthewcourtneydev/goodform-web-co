import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CompareTable from "@/components/ui/CompareTable/CompareTable";
import StatusTag from "@/components/ui/StatusTag/StatusTag";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import ServiceJsonLd from "@/components/services/ServiceJsonLd";
import ConnectionPath from "@/components/services/ConnectionPath";
import { getProject, projectHref, shot } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.scss";

export const metadata = pageMetadata({
  title: "Custom Development",
  description:
    "Connect existing booking, ordering and scheduling tools to your website. Specialized custom development is individually quoted when your business needs more.",
  path: "/services/custom-development",
});

const capabilities = [
  {
    title: "Calendar-driven schedule",
    description:
      "The website schedule reads from the business’s Google Calendar.",
    where: "United Training Facility",
  },
  {
    title: "Membership sign-up and member login",
    description:
      "Plan links and login that hand off to the facility’s membership platform.",
    where: "United Training Facility",
  },
  {
    title: "Online booking, everywhere it’s needed",
    description:
      "Booking links to each business’s own booking system, including a link for each barber.",
    where:
      "Forest Hills Chiropractic, Casa de Fades, Alexandria Hair Studios",
  },
  {
    title: "English and Spanish",
    description:
      "A language switch that changes the whole website.",
    where: "Casa de Fades",
  },
  {
    title: "Curated product storefront",
    description:
      "A product page that connects visitors with the stylist’s Amazon storefront.",
    where: "Alexandria Hair Studios",
  },
];

// Independent concepts and working prototypes.
// Illustrations are representations, not client website screenshots.
const concepts = [
  {
    title: "A membership directory for a business association",
    status: "Working prototype",
    tone: "built",
    text: "A searchable member directory, membership workflows and a Google Sheets connection, so the association can manage members without new software.",
  },
  {
    title: "A product storefront for a specialty producer",
    status: "Working prototype",
    tone: "built",
    text: "A live product feed into a custom storefront, with a cart and a hand-off to the producer’s existing checkout.",
  },
  {
    title: "A material calculator for a landscaping supplier",
    status: "Concept design",
    tone: "concept",
    text: "Customers estimate how much material a project needs before they call, with pricing and delivery information alongside.",
  },
  {
    title: "An admin workflow for a small business",
    status: "Concept design",
    tone: "concept",
    text: "Turning a paper or spreadsheet process into a simple form and dashboard the owner controls.",
  },
];

const heroStations = [
  {
    label: "The business need",
    title: "Practice times change",
    text: "Athletes and families need the current schedule, not last week’s.",
  },
  {
    label: "The website feature",
    title: "A schedule that updates itself",
    text: "The website reflects changes made to the practice schedule.",
  },
  {
    label: "The tool you already use",
    title: "Google Calendar",
    text: "Staff keep managing practices in the calendar they already use.",
  },
];

const faqs = [
  {
    q: "Can you connect my website to tools I already use?",
    a: (
      <p>
        Usually, yes. Square, Booksy, Google Calendar and Google
        Sheets are examples of tools we can work with, where their
        features allow it. We’ll check what’s practical before quoting.
      </p>
    ),
  },
  {
    q: "Do you build online stores?",
    a: (
      <p>
        Yes, when it makes sense. We start by looking at your
        existing ordering, inventory and checkout tools. You may
        not need a new store or a new system at all.
      </p>
    ),
  },
  {
    q: "I only have an idea. Is that enough?",
    a: (
      <p>
        Yes. Tell us what you’re trying to make easier, and we’ll
        suggest what’s practical and what it would cost.
      </p>
    ),
  },
];

export default function CustomDevelopmentPage() {
  const utf = getProject("united-training-facility");
  const utfShot = shot(utf, "laptop-mobile");

  return (
    <>
      <ServiceJsonLd slug="custom-development" />

      {/* Hero */}
      <section className={`${styles.hero} on-dark`}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs
              items={[
                {
                  name: "Services",
                  path: "/services",
                },
                {
                  name: "Custom Development",
                  path: "/services/custom-development",
                },
              ]}
            />

            <h1 className="ph1">Custom Development</h1>

            <p className="ph-lead">
              Make your existing tools work with a website that feels
              like yours. We’ll connect what already works, and
              develop custom features only when they make sense.
            </p>

            <div className="cacts">
              <Button
                href="/contact"
                cta="talk_about_idea"
                ctaLocation="hero"
              >
                Talk About Your Idea
              </Button>
            </div>

            <p className="pline">
              Custom work is <b>individually quoted</b>.
            </p>
          </div>

          <ConnectionPath
            stations={heroStations}
            caption="A real example built for United Training Facility."
          />
        </div>
      </section>

      {/* Real project example */}
      <section className="sec" aria-labelledby="utf-h">
        <div className={`wrap ${styles.real}`}>
          <div>
            <Image
              src={utfShot.src}
              width={utfShot.width}
              height={utfShot.height}
              alt="United Training Facility website on a laptop and a phone"
              sizes="(max-width: 900px) 100vw, 58vw"
              className={styles.realImg}
            />
          </div>

          <div>
            <p className="lab">Real example</p>

            <h2 id="utf-h">
              A schedule that keeps itself up to date
            </h2>

            <p className="ph-lead">
              United Training Facility already managed its
              practices in Google Calendar. Rather than asking
              the staff to update a second schedule on the
              website, we connected the two.
            </p>

            <p className="body-p">
              When the facility changes a practice in its
              calendar, the website reflects those changes.
              One place to manage the schedule, with no need
              to update the website separately.
            </p>

            <Button
              href={projectHref(utf)}
              variant="text"
              className={styles.realLink}
            >
              Read the United Training Facility case study
            </Button>
          </div>
        </div>
      </section>

      {/* Client capabilities */}
      <section
        className="sec bg-paper"
        aria-labelledby="cap-h"
      >
        <div className="wrap">
          <SectionHeader
            id="cap-h"
            title="Connecting the tools you already use"
          >
            Real examples of custom features we’ve built to
            support the way our clients already work.
          </SectionHeader>

          <CompareTable
            caption="Custom features built for clients"
            columns={["What it does", "Where we built it"]}
            rows={capabilities.map((item) => ({
              title: item.title,
              description: item.description,
              cells: [],
              end: item.where,
            }))}
          />
        </div>
      </section>

      {/* Independent concepts */}
      <section
        className="sec bg-forest"
        aria-labelledby="con-h"
      >
        <div className="wrap">
          <SectionHeader
            id="con-h"
            title="Ideas we’ve explored"
          >
            A few examples of how custom development can solve
            everyday business challenges. These are independent
            concepts and prototypes that explore what’s possible
            beyond a traditional website.
          </SectionHeader>

          <div className={styles.con}>
            {concepts.map((concept, index) => (
              <article key={concept.title}>
                <ArtSlot
                  id={`CD-CONCEPT-${index + 1}`}
                  className={styles.cimg}
                  sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 300px"
                />

                <StatusTag tone={concept.tone}>
                  {concept.status}
                </StatusTag>

                <h3>{concept.title}</h3>

                <p>{concept.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <FaqSection
        title="Custom development questions"
        items={faqs}
      />

      <ClosingCta
        title="Have a process that could be easier?"
        text="Tell us how you work today. We’ll suggest what’s practical, and quote it before anything starts."
        button="Talk About Your Idea"
        art="CD-CLOSE"
      />
    </>
  );
}