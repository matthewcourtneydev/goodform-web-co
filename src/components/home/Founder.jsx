import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import { illustrations } from "@/data/media";
import styles from "./Founder.module.scss";

export default function Founder() {
  const art = illustrations.aboutHero;
  return (
    <section className={styles.fnd} id="founder" aria-labelledby="fnd-h">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.tx}>
          <p className="lab">The Story</p>
          <h2 id="fnd-h">From creativity to code.</h2>
          <p>
            Goodform started when a friend needed a better website than the template he’d been using. Matthew Courtney
            built him something more professional and more personal, and the idea stuck: bring five years of professional
            front-end and UI development to small businesses that deserve a website they’re proud of.
          </p>
          <blockquote>
            <p>
              “I want to take a real interest in each business, understand what the owner is trying to build and help bring
              it to life, properly and affordably.”
            </p>
          </blockquote>
          <p className={styles.who}>Matthew Courtney, founder</p>
          <Button href="/about" variant="text" className={styles.more}>
            Read the full story
          </Button>
        </div>
        <div className={styles.ill}>
          <Image
            src={art.src}
            width={art.width}
            height={art.height}
            alt="The Goodform otter reading The Goodform Story"
            sizes="(max-width: 900px) 280px, 560px"
          />
        </div>
      </div>
    </section>
  );
}
