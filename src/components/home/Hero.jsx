import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import WaveField from "@/components/motion/WaveField";
import { heroWaves } from "@/components/motion/compositions";
import { branding } from "@/data/media";
import styles from "./Hero.module.scss";

// Approved hero (revision 6 composition, revision 7 supporting copy).
// Waves rebuilt from the owner's drawing IMG_0532 (2026-12-04): a cream band
// and a sage band with their own geometry, sized from the otter so the
// otter, the transition and the buttons keep their relationship.
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-h">
      <div className={`${styles.hz} on-dark`}>
        <div className="wrap">
          <p className="lab">A small web studio for local businesses</p>
          <h1 id="hero-h">
            <span className={styles.l1}>Thoughtful websites.</span> <span className={styles.l2}>Built with purpose.</span>
          </h1>
          <p className={styles.lead}>
            Custom websites for small businesses in Charlotte, NC and beyond. Professional design and development that
            feels like your business, with a clear, fixed-price proposal from the start.
          </p>
        </div>
      </div>
      <div className={styles.hs}>
        <WaveField shape={heroWaves} fit="wide" motion="hero" className={styles.stripes} />
        <div className={styles.ot}>
          <Image src={branding.otter.src} width={branding.otter.width} height={branding.otter.height} alt="" priority unoptimized />
        </div>
      </div>
      <div className={styles.acts}>
        <Button href="/contact" cta="start_project" ctaLocation="hero">
          Start a Project
        </Button>
        <Button href="#work" variant="ghost" cta="view_work" ctaLocation="hero">
          View Our Work
        </Button>
      </div>
    </section>
  );
}
