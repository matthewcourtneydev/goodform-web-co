import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import CheckList from "@/components/ui/CheckList/CheckList";
import StepList from "@/components/ui/StepList/StepList";
import FaqSection from "@/components/ui/FaqSection/FaqSection";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import Button from "@/components/ui/Button/Button";
import Blob from "@/components/ui/Blob/Blob";
import BrowserFrame from "@/components/ui/Frames/BrowserFrame";
import PhoneFrame from "@/components/ui/Frames/PhoneFrame";
import ServiceJsonLd from "@/components/services/ServiceJsonLd";
import { getProject, projectHref, shot } from "@/data/projects";
import { websiteStartingPrice } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import styles from "./page.module.scss";

export const metadata = pageMetadata({
  title: "Website Design",
  description:
    `Custom website design for small businesses from ${websiteStartingPrice}. Responsive design, technical SEO and connections to the tools you already use.`,
  path: "/services/website-design",
});

const included = [
  "Custom design, made for your business",
  "Responsive layouts for phones, tablets and desktops",
  "Technical SEO setup: titles, descriptions, sitemap and structured data where it helps",
  "A spam-protected contact form, where appropriate",
  "Built with accessibility in mind: clear structure, keyboard focus and readable contrast",
  "Fast-loading pages and optimized images",
  "Help with your domain and launch",
  "Your custom code, once the final payment is made",
];

const faqs = [
  {
    q: "Do I need my content ready before we start?",
    a: (
      <p>
        No. We’ll plan the pages together and tell you what’s
        needed. If writing isn’t your thing, we can help shape it.
      </p>
    ),
  },
  {
    q: "Can you help with a logo or graphics?",
    a: (
      <p>
        Often, yes. Supporting brand assets such as logo
        refinement, color palettes and social media graphics
        can be added where they help, case by case.
      </p>
    ),
  },
  {
    q: "Will I be able to update the website myself?",
    a: (
      <p>
        If you’d like to, we can add content you can edit
        yourself. It’s quoted in your proposal.
      </p>
    ),
  },
  {
    q: "Can I keep my current booking or ordering system?",
    a: (
      <p>
        Absolutely. We can connect your existing tools, such as
        Square or Booksy, where their features allow it. You keep
        managing your business the way you already do.
      </p>
    ),
  },
  {
    q: "Do you use templates or website builders?",
    a: (
      <p>
        Our new websites are custom designed and built with
        standard web technology. We can also redesign an existing
        builder site if that’s the right fit for your business.
      </p>
    ),
  },
];

function ProjectExample({ example }) {
  const { project, file, alt, shows, matters, cls } = example;
  const image = shot(project, file);

  return (
    <figure className={cls}>
      <Link href={projectHref(project)}>
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          sizes="(max-width: 760px) 100vw, 55vw"
        />
      </Link>

      <figcaption>
        <b>{project.name}</b>

        <dl>
          <dt>What it shows</dt>
          <dd>{shows}</dd>

          <dt>Why it matters</dt>
          <dd>{matters}</dd>
        </dl>

        <Link
          href={projectHref(project)}
          className={styles.exLink}
        >
          Read the {project.name} case study
        </Link>
      </figcaption>
    </figure>
  );
}

export default function WebsiteDesignPage() {
  const fh = getProject("forest-hills-chiropractic");
  const cdf = getProject("casa-de-fades");
  const ss = getProject("sun-sisters");
  const ahs = getProject("alexandria-hair-studios");

  // What each project shows, and why it matters to a business like it.
  // Drawn from the case studies; no results or figures are claimed.
  const examples = [
    {
      project: cdf,
      file: "laptop-mobile",
      alt: "Casa de Fades website on a laptop and a phone",
      shows: "A whole website in two languages, with a profile and booking link for every barber.",
      matters: "Customers read and book in the language they’re most comfortable with, with the barber they want.",
      cls: styles.e1,
    },
    {
      project: fh,
      file: "desktop-3",
      alt: "A Forest Hills Chiropractic services page",
      shows: "Services and conditions organized the way patients look for care, with booking a click away.",
      matters: "New patients can see the practice treats what they’re dealing with, then book in the system the practice already uses.",
      cls: styles.e2,
    },
    {
      project: ahs,
      file: "desktop-2",
      alt: "An Alexandria Hair Studios page",
      shows: "A lookbook, new-client guidance and policies for a Charlotte stylist.",
      matters: "New clients arrive knowing what to expect before the first appointment.",
      cls: styles.e3,
    },
  ];

  return (
    <>
      <ServiceJsonLd slug="website-design" />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs
              items={[
                {
                  name: "Services",
                  path: "/services",
                },
                {
                  name: "Website Design",
                  path: "/services/website-design",
                },
              ]}
            />

            <h1 className="ph1">Website Design</h1>

            <p className="ph-lead">
              A custom website that looks and feels like your
              business. Designed for your customers, and connected
              to the booking, ordering or other tools you already use.
            </p>

            <div className="cacts">
              <Button
                href="/contact"
                cta="start_project"
                ctaLocation="hero"
              >
                Start a Project
              </Button>

              <Button href="/work" variant="text">
                See our work
              </Button>
            </div>

            <p className="pline">
              Custom websites from <b>{websiteStartingPrice}</b>,
              with a fixed-price proposal.
            </p>
          </div>

          <div
            className={styles.col}
            role="group"
            aria-label="Examples of websites we have designed"
          >
            <Blob className={styles.blob} />

            <BrowserFrame
              image={shot(fh, "desktop")}
              alt="Forest Hills Chiropractic home page"
              className={styles.c1}
              priority
              sizes="(max-width: 900px) 90vw, 55vw"
            />

            <BrowserFrame
              image={shot(cdf, "desktop")}
              alt="Casa de Fades home page"
              className={styles.c2}
              sizes="(max-width: 900px) 50vw, 32vw"
            />

            <PhoneFrame
              image={shot(ss, "case-study-mobile")}
              alt="Sun Sisters website on a phone"
              className={styles.c3}
              sizes="(max-width: 600px) 31vw, 16vw"
            />
          </div>
        </div>
      </section>

      {/* Included features */}
      <section
        className="sec bg-forest"
        aria-labelledby="inc-h"
      >
        <div className="wrap">
          <SectionHeader
            id="inc-h"
            title="Every website includes"
          >
            The essentials, done properly. Custom design at every
            price, with no required subscription to us.
          </SectionHeader>

          <CheckList items={included} />
        </div>
      </section>

      {/* Project examples */}
      <section className="sec" aria-labelledby="ex-h">
        <div className="wrap">
          <div className={styles.ex}>

            {/* Left column */}
            <div className={styles.exLeft}>
              <div className={styles.exIntro}>
                <h2 id="ex-h">
                  Designed around the business
                </h2>

                <p>
                  Three real projects, three very different
                  answers.
                </p>
              </div>

              <ProjectExample example={examples[0]} />
            </div>

            {/* Right column */}
            <div className={styles.exRight}>
              {examples.slice(1).map((example) => (
                <ProjectExample
                  key={example.project.slug}
                  example={example}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Process */}
      <section
        className="sec bg-sage-l"
        aria-labelledby="sp-h"
      >
        <div className="wrap">
          <SectionHeader id="sp-h" title="How it works">
            The same four steps as every Goodform project,
            shaped around a new website.
          </SectionHeader>

          <StepList />
        </div>
      </section>

      {/* Frequently asked questions */}
      <FaqSection
        title="Website design questions"
        items={faqs}
        className="sec bg-paper"
      />

      <ClosingCta
        title="Let’s design something that feels like you."
        art="WD-CLOSE"
      />
    </>
  );
}