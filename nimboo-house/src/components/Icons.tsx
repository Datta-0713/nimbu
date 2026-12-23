import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const ArrowUpRight = (p: P) => (
  <svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowDown = (p: P) => (
  <svg {...base(p)}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
export const Expand = (p: P) => (
  <svg {...base(p)}><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></svg>
);
export const Person = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="8" r="3.4" /><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4" /></svg>
);
export const Star = (p: P) => (
  <svg {...base({ fill: "currentColor", stroke: "none", ...p })}><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z" /></svg>
);
export const Close = (p: P) => (
  <svg {...base(p)}><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const Check = (p: P) => (
  <svg {...base(p)}><path d="m4.5 12.5 5 5 10-11" /></svg>
);
export const Minus = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14" /></svg>
);
export const Plus = (p: P) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const Instagram = (p: P) => (
  <svg {...base(p)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r=".8" fill="currentColor" /></svg>
);
export const LinkedIn = (p: P) => (
  <svg {...base(p)}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7.5 10v7M7.5 7.2v.1M11.5 17v-4a2.5 2.5 0 0 1 5 0v4M11.5 10v7" /></svg>
);
export const Mail = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
);
export const Phone = (p: P) => (
  <svg {...base(p)}><path d="M5 3h3.5l1.7 4.4-2.2 1.6a13 13 0 0 0 6 6l1.6-2.2L20 14.5V18a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4 6.2 2 2 0 0 1 5 3Z" /></svg>
);
export const Pin = (p: P) => (
  <svg {...base(p)}><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.4" /></svg>
);

export function PhilosophyIcon({ name, ...p }: { name: "circles" | "sun" | "arch" } & P) {
  if (name === "circles") {
    return (
      <svg {...base({ width: 72, height: 72, viewBox: "0 0 72 72", strokeWidth: 1.1, ...p })}>
        <circle cx="27" cy="36" r="20" /><circle cx="45" cy="36" r="20" /><path d="M36 18.8v34.4" />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg {...base({ width: 72, height: 72, viewBox: "0 0 72 72", strokeWidth: 1.1, ...p })}>
        <circle cx="36" cy="36" r="12" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <path key={i} d={`M${36 + Math.cos(a) * 19} ${36 + Math.sin(a) * 19} L${36 + Math.cos(a) * 28} ${36 + Math.sin(a) * 28}`} />;
        })}
        <path d="M16 58h40" />
      </svg>
    );
  }
  return (
    <svg {...base({ width: 72, height: 72, viewBox: "0 0 72 72", strokeWidth: 1.1, ...p })}>
      <path d="M18 60V36a18 18 0 0 1 36 0v24M18 60h36M25 60V43h22v17M36 25v35M25 43c0-8 4.5-14 11-18 6.5 4 11 10 11 18M12 64h48" />
    </svg>
  );
}
