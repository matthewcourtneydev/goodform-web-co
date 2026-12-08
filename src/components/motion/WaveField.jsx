"use client";

import { useEffect, useRef } from "react";
import useReducedMotion from "./useReducedMotion";

// Draws one of the curve compositions (see compositions.js).
//
// fit
//   "slice"  keep the drawing's proportions; crop the sides when the box is
//            narrower than the drawing (phones), crop from the top when wider.
//   "wide"   as slice on narrow screens, but stretch sideways on wide ones,
//            so the composition never loses its crests (hero, contact).
//   "stretch" always fill the box (case-study transition).
//
// motion
//   "none"   static (location pages, case studies)
//   "hero"   layers drift while the hero scrolls away (DEV-ANIM-1)
//   "mid"    layers drift as the band passes the middle of the screen
// Drift is subtle and per layer (fx/fy in the composition); with reduced
// motion, or "none", every layer stays exactly where it was drawn.
export default function WaveField({ shape, fit = "slice", motion = "none", align = "xMidYMax", className = "" }) {
  const svgRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (fit === "stretch") return;
    const svg = svgRef.current;
    const sliced = `${align} slice`;
    const fitNow = () => {
      if (fit !== "wide") return;
      const { width, height } = svg.getBoundingClientRect();
      if (!width || !height) return;
      svg.setAttribute("preserveAspectRatio", width / height > shape.aspect ? "none" : sliced);
    };
    fitNow();
    const observer = new ResizeObserver(fitNow);
    observer.observe(svg);
    return () => observer.disconnect();
  }, [fit, align, shape.aspect]);

  useEffect(() => {
    const svg = svgRef.current;
    const layers = [...svg.querySelectorAll("[data-fx]")];
    const apply = (p) =>
      layers.forEach((layer) => {
        const x = (p * Number(layer.dataset.fx)).toFixed(2);
        const y = (p * Number(layer.dataset.fy)).toFixed(2);
        layer.setAttribute("transform", `translate(${x} ${y})`);
      });

    if (motion === "none" || reduced || !layers.length) {
      apply(0);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!svg.getClientRects().length) return;
      const rect = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        motion === "hero"
          ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, rect.bottom + window.scrollY)))
          : Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / vh));
      apply(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [motion, reduced]);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox={shape.viewBox}
      preserveAspectRatio={fit === "stretch" ? "none" : `${align} slice`}
      aria-hidden="true"
      focusable="false"
    >
      {shape.layers.map((layer, index) => (
        <g key={index} transform={shape.transform}>
          <path
            d={layer.d}
            style={{ fill: layer.fill }}
            {...(layer.fx || layer.fy ? { "data-fx": layer.fx || 0, "data-fy": layer.fy || 0 } : {})}
          />
        </g>
      ))}
    </svg>
  );
}
