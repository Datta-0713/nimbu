"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "../Icons";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const yRight = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  // Scroll-linked opacity goes through a CSS variable so it stays in sync with the
  // JS-driven transforms (Framer Motion would otherwise hand opacity to WAAPI).
  const fadeStyle = { "--fade": fade } as unknown as MotionStyle;

  return (
    <section className="hero" ref={ref} id="top" data-nav="dark" aria-label="Nimboo House — heritage suites in Jaipur">
      <motion.div className="hero__media" style={{ scale: mediaScale, y: mediaY }}>
        <video src="/hero.mp4" poster="/images/hero-1.jpg" autoPlay muted loop playsInline preload="auto" />
        <div className="hero__shade" />
      </motion.div>

      <motion.div className="hero__word hero__word--a" style={{ x: xLeft, ...fadeStyle }}>NIMBOO</motion.div>
      <motion.div className="hero__word hero__word--b" style={{ x: xRight, y: yRight, ...fadeStyle }}>HOUSE</motion.div>

      <motion.div className="hero__tagline" style={fadeStyle}>
        <p>Heritage suites in the<br />Pink City of Jaipur.</p>
        <Link href="/book" className="btn btn--cream" data-cursor="hover">Book Your Stay <ArrowUpRight width={13} height={13} /></Link>
      </motion.div>

      <motion.div className="hero__aside" style={fadeStyle}>
        <Link href="/suites" className="chip chip--glass" data-cursor="hover">Suites <span className="chip__count">9</span></Link>
        <a href="#story" className="hero__scroll" aria-label="Scroll to our story"><ArrowDown width={18} height={18} /></a>
      </motion.div>
    </section>
  );
}
