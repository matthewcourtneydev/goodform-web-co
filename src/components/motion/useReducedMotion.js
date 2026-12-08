"use client";

import { useEffect, useState } from "react";

// True when the visitor asks for reduced motion. Updates if the setting changes.
// Starts as true so nothing moves before the preference is known.
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
