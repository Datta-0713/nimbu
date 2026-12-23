"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";

export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "end 0.5"] });
  const o1 = useTransform(scrollYProgress, [0.0, 0.16], [0.5, 1]);
  const o2 = useTransform(scrollYProgress, [0.14, 0.34], [0.5, 1]);
  const o3 = useTransform(scrollYProgress, [0.3, 0.52], [0.5, 1]);
  const o4 = useTransform(scrollYProgress, [0.46, 0.7], [0.5, 1]);
  // Opacity travels through a CSS variable so it stays JS-driven and in sync with scroll.
  const s = (o: typeof o1) => ({ "--o": o }) as unknown as MotionStyle;

  return (
    <section className="statement" ref={ref} data-nav="light" aria-label="What we believe about hospitality">
      <div className="wrap">
        <h2 className="statement__text">
          <motion.span className="statement__line statement__line--1" style={s(o1)}>I believe</motion.span>
          <motion.span className="statement__line statement__line--2" style={s(o2)}>a room you sleep in for</motion.span>
          <motion.span className="statement__line statement__line--3" style={s(o3)}>three nights deserves</motion.span>
          <motion.span className="statement__line statement__line--4" style={s(o4)}>the same care as our own.</motion.span>
        </h2>
      </div>
    </section>
  );
}
