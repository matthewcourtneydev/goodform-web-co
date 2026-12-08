import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Prose from "@/components/ui/Prose/Prose";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import { pageMetadata } from "@/lib/metadata";
import styles from "./about.module.scss";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Goodform Web Co. is a one-person web studio founded by Matthew Courtney, bringing five years of professional front-end and UI development to small businesses.",
  path: "/about",
});

const ways = [
  [
    "You work with me directly",
    "No account managers or handoffs. The person you talk to is the person designing and building your website.",
  ],
  [
    "Real development experience",
    "Five years of professional front-end and UI development, brought to small-business websites.",
  ],
  [
    "Help beyond the website",
    "Where it helps, I can also create supporting assets, like color palettes or social media graphics, so everything feels like one business.",
  ],
  [
    "Yours when it’s done",
    "Your custom code is yours once the final payment is made. No mandatory subscription.",
  ],
];

export default function AboutPage() {
  return (
    <>
      {/* Studio-focused hero: owner-approved Option A wording (2026-12-05).
          The founder's story stays below. */}
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
            <h1 className="ph1">Good design. Good intentions.</h1>
            <p className="ph-lead">
              Goodform Web Co. is an independent web design and development
              studio built on a simple belief: small businesses deserve
              thoughtful, professional websites that feel like their own,
              without the overwhelming costs.
            </p>
          </div>
          <div className={styles.ill}>
            <ArtSlot
              id="ABOUT-HERO"
              priority
              sizes="(max-width: 480px) 100vw, (max-width: 800px) 440px, 500px"
            />
          </div>
        </div>
      </section>

      <section className="sec bg-paper" aria-labelledby="st-h">
        <div className={`wrap ${styles.story}`}>
          <div className={styles.storyIntro}>
            <h2 id="st-h">How Goodform started</h2>
            <ArtSlot
              id="ABOUT-STORY"
              className={styles.storyArt}
              sizes="(max-width: 860px) 320px, 420px"
            />
          </div>

          <div className={styles.storyContent}>
            <Prose className={styles.storyText}>
              <p>
                Goodform began with a friend who needed a better website. He’d
                been using a template, and it didn’t do his business justice. I
                knew I could build something more professional and more
                personal, so I did.
              </p>
              <p>
                The new website got a great response, including from a
                professional business coach he was working with. That stuck with
                me. I’d spent five years in professional front-end and UI
                development, and I’d always loved design. Here was a way to use
                both to help people I cared about.
              </p>
              <p>
                That’s still the idea behind Goodform: use real development
                experience and a genuine interest in design to help small
                businesses create something they can be proud of.
              </p>
            </Prose>

            <blockquote className={styles.quote}>
              <p>
                “My goal isn’t to collect a payment and move on. I genuinely
                enjoy this work, and I want to use it to help people succeed.”
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="sec bg-sage" aria-labelledby="bl-h">
        <div className={`wrap ${styles.beliefs}`}>
          <div>
            <h2 id="bl-h">What I believe</h2>
            <p className={`ph-lead ${styles.belLead}`}>
              People don’t start businesses to be identical to everyone else.
              They want something of their own, and a way to present it
              professionally.
            </p>
          </div>
          <div className={styles.belText}>
            <p>
              A lot of small-business owners use website builders or templates
              because professional design and development seem out of reach.
              Others build their own website and discover how much experience it
              takes to get design, usability and development right. Those are
              reasonable choices, and they work for plenty of people.
            </p>
            <p>
              Goodform is another option. I want to understand what you’re
              trying to accomplish and help bring it to life, properly and
              affordably, without tying you to recurring design fees or
              restrictive arrangements.
            </p>
            <ul className={styles.principles}>
              <li>
                <b>Purposeful design</b>Your website should reflect your
                business.
              </li>
              <li>
                <b>Solid technical foundations</b>It should work as well as it
                looks.
              </li>
              <li>
                <b>Pride in the finished work</b>It should be something we’re
                both proud of.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="hw-h">
        <div className="wrap">
          <SectionHeader id="hw-h" title="How I work">
            Goodform is a one-person studio. That’s deliberate.
          </SectionHeader>
          <div className={styles.ways}>
            {ways.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-b" aria-labelledby="wh-h">
        <div className="wrap">
          <h2 id="wh-h" className={styles.whereH}>
            Where I work
          </h2>
          <div className={styles.places}>
            <Link href="/charlotte-nc" className={styles.place}>
              <span className="lab">Based in</span>
              <b>Charlotte, NC</b>
              <span>Meetings in person by appointment.</span>
            </Link>
            <Link href="/the-valley" className={styles.place}>
              <span className="lab">Grew up in</span>
              <b>The Valley</b>
              <span>
                Athens, Sayre &amp; Waverly. In person when I’m visiting.
              </span>
            </Link>
            <div className={`${styles.place} ${styles.placeOnline}`}>
              <span className="lab">And beyond</span>
              <b>Anywhere online</b>
              <span>
                From Charlotte to Pittsburgh and wherever you are, most projects
                work just as well over video.
              </span>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        title="Let’s talk about your business."
        text="Tell me a little about what you’re building. I typically reply within two business days."
        art="ABOUT-CLOSE"
      />
    </>
  );
}
