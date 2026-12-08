"use client";

import { useEffect, useRef } from "react";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { spline } from "@/components/motion/curves";
import styles from "./ConnectionPath.module.scss";

// Custom Development hero: business need → website feature → the tool the
// business already uses, as three illustrated stations on one flowing path
// (artwork CD-HERO-1 to 3, 2026-12-05). No arrows or numbers: the path and
// the labels carry the sequence. The illustrations swing left and right in
// their own lane while the text keeps one left edge, so the three read as one
// explanation. The path is measured from where the stations actually sit, so
// it stays joined at every width.
export default function ConnectionPath({ stations, caption }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = root.querySelector("svg");
    const path = svg.querySelector("path");
    const draw = () => {
      const R = root.getBoundingClientRect();
      const pts = [...root.querySelectorAll("[data-disc]")].map((disc) => {
        const D = disc.getBoundingClientRect();
        return [D.left + D.width / 2 - R.left, D.top + D.height / 2 - R.top];
      });
      if (pts.length < 2) return;
      // Enter from above the first station and leave below the last, offset
      // sideways so the line reads as a river, not a ruler.
      const list = root.querySelector("ol").getBoundingClientRect();
      const first = [pts[0][0] - 6, list.top - R.top - 18];
      const last = [pts.at(-1)[0] + 6, list.bottom - R.top + 10];
      svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
      path.setAttribute("d", spline([first, ...pts, last]));
    };
    draw();
    document.fonts?.ready.then(draw);
    const observer = new ResizeObserver(draw);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className={styles.root} ref={rootRef}>
      <svg className={styles.line} aria-hidden="true" focusable="false">
        <path d="" />
      </svg>
      <ol>
        {stations.map((station, index) => (
          <li key={station.label} className={styles.station}>
            <span className={styles.disc} data-disc>
              <ArtSlot id={`CD-HERO-${index + 1}`} className={styles.art} sizes="140px" />
            </span>
            <div>
              <p className={styles.label}>{station.label}</p>
              <p className={styles.title}>{station.title}</p>
              <p className={styles.text}>{station.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
