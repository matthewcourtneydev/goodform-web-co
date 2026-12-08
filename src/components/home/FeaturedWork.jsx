"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import ProjectFacts from "@/components/ui/ProjectFacts/ProjectFacts";
import useReducedMotion from "@/components/motion/useReducedMotion";
import styles from "./FeaturedWork.module.scss";

// Featured Work stage with a project picker. Forest Hills leads (D-7).
// items: projects prepared on the server, each with images {back, front, phone, thumb}.
export default function FeaturedWork({ items }) {
  const [active, setActive] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const reduced = useReducedMotion();
  const p = items[active];

  const choose = (index) => {
    if (index === active) return;
    if (reduced) {
      setActive(index);
      return;
    }
    setSwapping(true);
    window.setTimeout(() => {
      setActive(index);
      setSwapping(false);
    }, 320);
  };

  return (
    <section className={styles.work} id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className={styles.top}>
          <h2 className={styles.title} id="work-h">
            Featured Work
          </h2>
          <Button href="/work" variant="text">
            View Our Work
          </Button>
        </div>

        <div id="feature" aria-live="polite" className={swapping ? styles.swapping : undefined}>
          <p className={`${styles.fname} ${styles.swap}`}>
            {p.nameLines[0]}
            <span>{p.nameLines[1]}</span>
          </p>
          <div className={styles.feat}>
            <div className={styles.stage}>
              <div className={`${styles.bw} ${styles.back}`}>
                <div className={styles.bar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <Image src={p.images.back.src} width={p.images.back.width} height={p.images.back.height} alt="" sizes="(max-width: 1100px) 60vw, 40vw" />
              </div>
              <div className={`${styles.bw} ${styles.front} ${styles.swap}`}>
                <div className={styles.bar} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <Image
                  src={p.images.front.src}
                  width={p.images.front.width}
                  height={p.images.front.height}
                  alt={`${p.name} home page on desktop`}
                  sizes="(max-width: 1100px) 88vw, 56vw"
                />
              </div>
              <div className={`${styles.ph} ${styles.swap}`}>
                <Image src={p.images.phone.src} width={p.images.phone.width} height={p.images.phone.height} alt={`${p.name} website on a phone`} sizes="(max-width: 760px) 32vw, 20vw" />
              </div>
            </div>
            <div className={`${styles.info} ${styles.swap}`}>
              <ProjectFacts project={p} />
              <p className={styles.lede}>{p.summary}</p>
              <dl className={styles.story}>
                <div>
                  <dt>What they needed</dt>
                  <dd>{p.feature.need}</dd>
                </div>
                <div>
                  <dt>What we built</dt>
                  <dd>{p.feature.built}</dd>
                </div>
                <div>
                  <dt>What it means day to day</dt>
                  <dd>{p.feature.value}</dd>
                </div>
              </dl>
              <div className={styles.cta}>
                <Button href={p.href}>
                  View Case Study<span className="vh">: {p.name}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.pick}>
          <h3 id="pick-h">Choose a project to feature</h3>
          <ul aria-labelledby="pick-h">
            {items.map((item, index) => (
              <li key={item.slug}>
                <button type="button" aria-pressed={index === active} aria-controls="feature" onClick={() => choose(index)}>
                  <span className={styles.th}>
                    <Image src={item.images.thumb.src} width={item.images.thumb.width} height={item.images.thumb.height} alt="" sizes="(max-width: 900px) 104px, 20vw" />
                  </span>
                  <span>
                    <b>{item.name}</b>
                    <small>{index === active ? "Showing now" : "Show this project"}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
