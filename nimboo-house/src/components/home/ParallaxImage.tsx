"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxImage({
  src,
  alt,
  chips,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  chips: string[];
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.14]);

  return (
    <section className={`parallax ${className}`} ref={ref} data-nav="dark" aria-label={alt}>
      <div className="parallax__chips wrap">
        {chips.map((c, i) => <span className={`chip${i === 0 ? " chip--outline" : " chip--glass"}`} key={c}>{c}</span>)}
      </div>
      <div className="parallax__frame">
        <motion.img src={src} alt={alt} style={{ y, scale }} loading={priority ? "eager" : "lazy"} />
      </div>
    </section>
  );
}
