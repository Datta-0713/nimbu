"use client";

import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"idle" | "hover" | "view">("idle");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let x = tx, y = ty, raf = 0;

    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (!visible) setVisible(true);
      const target = e.target as Element | null;
      const view = target?.closest?.('[data-cursor="view"]');
      const hover = target?.closest?.('a, button, [data-cursor="hover"], input, select, textarea, label');
      setMode(view ? "view" : hover ? "hover" : "idle");
    };
    const leave = () => setVisible(false);
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [visible]);

  return (
    <div ref={ref} className={`cursor cursor--${mode}${visible ? " is-visible" : ""}`} aria-hidden="true">
      <span className="cursor__label">View</span>
    </div>
  );
}
