"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [stage, setStage] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStage(3);
      const t = window.setTimeout(() => setGone(true), 120);
      return () => window.clearTimeout(t);
    }
    document.documentElement.classList.add("is-loading");
    const timers = [
      window.setTimeout(() => setStage(1), 620),
      window.setTimeout(() => setStage(2), 1420),
      window.setTimeout(() => setStage(3), 3600),
      window.setTimeout(() => setGone(true), 4400),
    ];
    return () => {
      timers.forEach(window.clearTimeout);
      document.documentElement.classList.remove("is-loading");
    };
  }, []);

  useEffect(() => {
    if (stage >= 3) document.documentElement.classList.remove("is-loading");
  }, [stage]);

  if (gone) return null;

  return (
    <div
      className={`loader${stage >= 1 ? " loader--split" : ""}${stage >= 2 ? " loader--open" : ""}${stage >= 3 ? " loader--done" : ""}`}
      aria-hidden={stage >= 3}
    >
      <div className="loader__inner">
        <span className="loader__word loader__word--a">NIMBOO</span>
        <div className="loader__circle">
          <video src="/hero.mp4" poster="/images/hero-1.jpg" autoPlay muted loop playsInline preload="auto" />
        </div>
        <span className="loader__word loader__word--b">HOUSE</span>
      </div>
      <div className="loader__hint">Opening the haveli gates</div>
    </div>
  );
}
