"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionStyle } from "framer-motion";
import Image from "next/image";

export default function PinnedCollage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const o1 = useTransform(p, [0, 0.26, 0.34], [1, 1, 0]);
  const y1 = useTransform(p, [0, 0.34], [0, -90]);
  const o2 = useTransform(p, [0.27, 0.35, 0.6, 0.68], [0, 1, 1, 0]);
  const y2 = useTransform(p, [0.27, 0.68], [70, -70]);
  const o3 = useTransform(p, [0.62, 0.7, 1], [0, 1, 1]);
  const y3 = useTransform(p, [0.62, 1], [70, 0]);

  const floatA = useTransform(p, [0, 0.36], [40, -150]);
  const floatB = useTransform(p, [0, 0.36], [140, -40]);
  const floatC = useTransform(p, [0, 0.36], [220, 70]);
  const rotA = useTransform(p, [0, 0.36], [-7, -2]);
  const rotC = useTransform(p, [0, 0.36], [6, 1]);

  // Scene opacity is written to a CSS variable: Framer Motion's WAAPI fast-path for
  // scroll-linked `opacity` uses each element's own ViewTimeline and drifts out of
  // sync with the JS-driven `y` transforms inside this pinned (sticky) container.
  const s1 = { y: y1, "--o": o1 } as unknown as MotionStyle;
  const s2 = { y: y2, "--o": o2 } as unknown as MotionStyle;
  const s3 = { y: y3, "--o": o3 } as unknown as MotionStyle;

  return (
    <div className="pinned" ref={ref} data-nav="dark">
      <div className="pinned__sticky">
        {/* Scene 1 — cutout collage */}
        <motion.div className="pinned__scene pinned__scene--one" style={s1}>
          <svg className="pinned__arch" viewBox="0 0 520 640" fill="none" aria-hidden="true">
            <path d="M60 620V270C60 150 150 70 260 20c110 50 200 130 200 250v350M20 620h480M150 620V310c0-70 45-125 110-165 65 40 110 95 110 165v310M105 620V290c0-105 65-180 155-230" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <p className="eyebrow pinned__eyebrow">The Nimboo feeling</p>
          <h2 className="pinned__display">
            <span>Slow mornings.</span>
            <span className="pinned__display-indent">Golden evenings.</span>
          </h2>

          <motion.figure className="pinned__polaroid pinned__polaroid--a" style={{ y: floatA, rotate: rotA }}>
            <Image src="/images/haveli-1.jpg" alt="Morning light across a four-poster bed" width={280} height={340} />
            <figcaption>Room 01 · 7:12 am</figcaption>
          </motion.figure>
          <motion.figure className="pinned__polaroid pinned__polaroid--b" style={{ y: floatB }}>
            <Image src="/images/jaipur-6.jpg" alt="Hawa Mahal glowing at sunset" width={240} height={300} />
            <figcaption>Hawa Mahal · 6:40 pm</figcaption>
          </motion.figure>
          <motion.figure className="pinned__polaroid pinned__polaroid--c" style={{ y: floatC, rotate: rotC }}>
            <Image src="/images/gallery-4.jpg" alt="A seat by the arched window" width={250} height={200} />
            <figcaption>Chai, always at five</figcaption>
          </motion.figure>
        </motion.div>

        {/* Scene 2 — belief statement */}
        <motion.div className="pinned__scene pinned__scene--two" style={s2}>
          <p className="eyebrow">What we believe</p>
          <div className="pinned__statement">
            <span className="pinned__stmt pinned__stmt--a">I believe a home away</span>
            <span className="pinned__stmt pinned__stmt--b">from home should feel</span>
            <span className="pinned__stmt pinned__stmt--c"><em>lived-in</em>, never staged.</span>
          </div>
          <p className="pinned__note">— Meera, your host</p>
        </motion.div>

        {/* Scene 3 — about / photo */}
        <motion.div className="pinned__scene pinned__scene--three" style={s3}>
          <div className="pinned__three-grid">
            <div className="pinned__three-copy">
              <p className="eyebrow">A house with a pulse</p>
              <h3>Restored by hand.<br />Run by heart.</h3>
              <p>
                Four years, sixty local artisans and a great deal of dust. We rebuilt the crumbling jaalis with the same pink sandstone from Dholpur, kept the original terrazzo floors, and planted a nimboo tree in the middle of the courtyard — the one the house is named for.
              </p>
              <div className="pinned__facts">
                <div><strong>1906</strong><span>Year built</span></div>
                <div><strong>9</strong><span>Suites</span></div>
                <div><strong>60+</strong><span>Local artisans</span></div>
              </div>
            </div>
            <div className="pinned__three-media">
              <Image src="/images/jaipur-1.jpg" alt="Hawa Mahal and the Pink City streets" width={720} height={860} sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
