import LocationHero from "@/components/locations/LocationHero";
import Prose from "@/components/ui/Prose/Prose";
import Button from "@/components/ui/Button/Button";
import BrowserFrame from "@/components/ui/Frames/BrowserFrame";
import PhoneFrame from "@/components/ui/Frames/PhoneFrame";
import ProjectFacts from "@/components/ui/ProjectFacts/ProjectFacts";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import { getProject, projectHref, shot } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/locations/Location.module.scss";

export const metadata = pageMetadata({
  title: "Web Design for the Valley: Athens, Sayre & Waverly",
  description:
    "Custom websites for small businesses in Athens, Sayre and Waverly. Goodform’s founder grew up in Athens, PA, and meets in person when visiting.",
  path: "/the-valley",
});

export default function ValleyPage() {
  const utf = getProject("united-training-facility");
  return (
    <>
      <LocationHero
        crumb="The Valley"
        path="/the-valley"
        label="The Valley (Athens, Sayre & Waverly)"
        title="Helping Valley businesses build something of their own."
        lead="Goodform’s founder grew up in Athens, PA. When he’s back in the Valley, he’s glad to meet in person."
        action="Start a Conversation"
        art="VAL-ATHENS"
      />

      <section className="sec bg-sage-l" aria-labelledby="vs-h">
        <div className={`wrap ${styles.story}`}>
          <h2 id="vs-h">Why the Valley</h2>
          <div>
            <blockquote className={styles.quote}>
              <p>
                “I grew up in Athens and know a lot of people across the Valley. I keep seeing friends and familiar faces
                starting businesses of their own, trying to do everything themselves.”
              </p>
            </blockquote>
            <Prose className={styles.storyText}>
              <p>
                “A professional website is an important part of getting established, and good design and development are hard
                to get right without experience. My own early projects taught me that.
              </p>
              <p>
                I want to use what I’ve learned professionally to help these businesses succeed. When someone trusts me with
                their business, I want to deliver work that justifies that trust.”
              </p>
            </Prose>
            <p className={styles.who}>Matthew Courtney, founder</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="ut-h">
        <div className={`wrap ${styles.utf}`}>
          <div className={styles.shots}>
            <BrowserFrame image={shot(utf, "desktop")} alt="United Training Facility home page" className={styles.sa} sizes="(max-width: 860px) 90vw, 52vw" />
            <PhoneFrame image={shot(utf, "case-study-mobile")} alt="United Training Facility website on a phone" className={styles.sb} />
          </div>
          <div>
            <p className="lab">Valley work</p>
            <h2 id="ut-h">United Training Facility</h2>
            <ProjectFacts project={utf} />
            <p className="body-p">
              A high-energy website for an Athens wrestling facility. Its schedule reads straight from the facility’s Google
              Calendar, so staff manage practices in one place and the website stays current.
            </p>
            <Button href={projectHref(utf)} className={styles.utfBtn}>
              View Case Study<span className="vh">: United Training Facility</span>
            </Button>
          </div>
        </div>
      </section>

      <section className="sec bg-paper" aria-labelledby="ip-h">
        <div className={`wrap ${styles.two}`}>
          <div>
            <h2 id="ip-h">Meeting in person</h2>
            <p className="body-p">
              Goodform is based in Charlotte, NC, with no office in the Valley. In-person meetings happen when Matthew is
              visiting, so mention it in your inquiry and we’ll plan around it.
            </p>
          </div>
          <div>
            <h2>Everything else, online</h2>
            <p className="body-p">
              Planning, design reviews and launch all work well over video and email, wherever you are in Athens, Sayre,
              Waverly or beyond.
            </p>
          </div>
        </div>
      </section>

      <ClosingCta
        title="Starting something in the Valley?"
        text="Tell us about it. We typically reply within two business days."
        button="Start a Conversation"
      />
    </>
  );
}
