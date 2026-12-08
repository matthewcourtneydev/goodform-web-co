import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import WaveField from "@/components/motion/WaveField";
import { shelfBottom, shelfTop } from "@/components/motion/compositions";
import { services } from "@/data/services";
import styles from "./WhatWeDo.module.scss";

// The service shelf: four illustrations of equal size stand on the organic
// top edge of the forest shelf; the shelf ends in a forest-and-sage curve.
// The illustrations themselves are reviewed separately (HOME-SVC-1 to 4).
export default function WhatWeDo() {
  return (
    <section className={styles.svc} id="services" aria-labelledby="svc-h">
      <div className={`wrap ${styles.hd}`}>
        <h2 id="svc-h">What We Do</h2>
        <p>
          Four ways we help small businesses look and work their best online, from a first website to the tools that make
          running your business easier.
        </p>
      </div>
      <div className="wrap">
        <div className={styles.shelf}>
          <WaveField shape={shelfTop} fit="stretch" className={styles.ridge} />
          {services.map((service, index) => (
            <ShelfItem key={service.href} service={service} col={index + 1} />
          ))}
        </div>
        <p className={styles.also}>
          <b>Also available:</b> supporting brand assets, such as logo refinement, color palettes and social media graphics,
          when they help your website and social presence feel like one business.{" "}
          <Button href="/services#more" variant="text">
            See what else we do
          </Button>
        </p>
      </div>
      <WaveField shape={shelfBottom} fit="stretch" className={styles.edge} />
    </section>
  );
}

function ShelfItem({ service, col }) {
  const c = styles[`c${col}`];
  return (
    <>
      <div className={`${styles.im} ${c}`}>
        <ArtSlot id={`HOME-SVC-${col}`} className={styles.art} sizes="(max-width: 760px) 270px, 300px" />
      </div>
      <div className={`${styles.tx} ${c}`}>
        <h3>
          <Link href={service.href}>{service.title}</Link>
        </h3>
        <p>{service.summary}</p>
      </div>
    </>
  );
}
