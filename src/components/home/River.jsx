"use client";

import { useEffect, useRef } from "react";
import { riverBands, riverVertical, REF_WIDTH } from "@/components/motion/compositions";
import styles from "./Process.module.scss";

// The process river (IMG_0539, 2026-12-04): a full-width, variable-thickness
// river in forest with a sage bank. The four steps stand above it in a
// staggered row; each step's milestone sits on the river directly below its
// heading, joined to it by a short stem, so the pairing is unmistakable.
// On phones the river turns and runs down the left of the steps.
// The river is static; the swimming otter (HOME-RIVER-OTTER) is separate
// artwork and does not shape the river.
export default function River({ steps }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const band = root.querySelector("[data-band]");
    const vband = root.querySelector("[data-vband]");

    const place = () => {
      const R = root.getBoundingClientRect();
      // Milestones are positioned inside the list (the <ol> is their
      // containing block), which is inset from the root on phones.
      const O = root.querySelector("ol").getBoundingClientRect();
      const items = [...root.querySelectorAll("[data-step]")];
      const vertical = getComputedStyle(vband).display !== "none";

      if (!vertical) {
        const B = band.getBoundingClientRect();
        const toPx = B.height / 240;
        items.forEach((item) => {
          const head = item.querySelector("h3").getBoundingClientRect();
          const text = item.querySelector("[data-tx]").getBoundingClientRect();
          const marker = item.querySelector("[data-station]");
          const x = head.left + Math.min(36, head.width / 2) - B.left;
          const y = riverBands.centre((x / B.width) * REF_WIDTH) * toPx;
          const top = B.top - R.top + y;
          marker.style.left = `${x + B.left - O.left}px`;
          marker.style.top = `${top + R.top - O.top}px`;
          marker.style.setProperty("--stem", `${Math.max(0, top - (text.bottom - R.top) - 36)}px`);
        });
      } else {
        const V = vband.getBoundingClientRect();
        items.forEach((item) => {
          const head = item.querySelector("h3").getBoundingClientRect();
          const marker = item.querySelector("[data-station]");
          const y = head.top + head.height / 2 - V.top;
          const x = riverVertical.centre((y / V.height) * 1000) * (V.width / 100);
          marker.style.left = `${V.left - O.left + x}px`;
          marker.style.top = `${V.top - O.top + y}px`;
          marker.style.setProperty("--stem", "0px");
        });
      }
    };

    place();
    document.fonts?.ready.then(place);
    const observer = new ResizeObserver(place);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.river} ref={rootRef}>
      <svg className={styles.vband} data-vband viewBox={riverVertical.viewBox} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {riverVertical.layers.map((layer, index) => (
          <path key={index} d={layer.d} style={{ fill: layer.fill }} transform="matrix(0 1 1 0 0 0)" />
        ))}
      </svg>
      <ol>
        {steps.map((step, index) => (
          <li key={step.title} data-step>
            <div className={styles.tx} data-tx>
              <h3>
                <span className="vh">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p>{step.detail}</p>
            </div>
            <span className={styles.n} data-station aria-hidden="true">
              {index + 1}
            </span>
          </li>
        ))}
      </ol>
      <svg className={styles.band} data-band viewBox={riverBands.viewBox} preserveAspectRatio="none" aria-hidden="true" focusable="false">
        {riverBands.layers.map((layer, index) => (
          <path key={index} d={layer.d} style={{ fill: layer.fill }} />
        ))}
      </svg>
    </div>
  );
}
