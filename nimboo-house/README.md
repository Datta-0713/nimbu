# Nimboo House — Heritage Suites in Jaipur

A long-form, motion-led website for **Nimboo House**, a 1906 heritage haveli with nine suites in Brahmpuri,
Amer Road, Jaipur. A cinematic curtain loader, oversized serif display type, a pinned scroll-through collage, a
scroll-lit statement, a cream reviews band and a henna-coloured footer with a giant clipped wordmark.

> **Inspired by Casa Momo (https://www.casamomo.at/).** This project is an original, from-scratch re-creation of
> the structure, motion and feel of the Casa Momo website for a new India-based hospitality brand. It is not
> affiliated with Casa Momo, and it reuses none of Casa Momo's code, images, video, fonts, logo or copy. The
> reference study and layout measurements are documented in [`../ANALYSIS.md`](../ANALYSIS.md).

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js **15.5.4** (App Router, React 19.1, TypeScript 5.8) |
| Animation | `framer-motion` ^12 (scroll-linked transforms, reveals, variants) |
| Smooth scroll | `lenis` ^1.3 |
| Styling | Hand-written CSS (`src/app/globals.css`), CSS custom properties, no UI kit |
| Images | `next/image` with `images.unoptimized: true` (static export friendly) |
| Fonts | Instrument Serif + Instrument Sans via Google Fonts (SIL OFL 1.1) |

No database, CMS, payment provider or backend is required.

---

## Run it locally

Requirements: **Node.js 18.18+** (built and tested on Node 26) and npm.

```bash
cd nimboo-house
npm install
npm run dev        # http://localhost:3100
```

Production build:

```bash
npm run build      # 22 static routes, 9 suite detail pages pre-rendered
npm start          # http://localhost:3100
npm run typecheck  # tsc --noEmit
```

The dev and start scripts both use port **3100** (see `package.json`). Fonts are requested from Google Fonts at
runtime; without network access the browser falls back to the local serif/sans stacks declared in
`globals.css`.

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Homepage: loader → hero video → big intro text → parallax band → nine-suite showcase → host intro → pinned "tunnel" collage → scroll-lit statement → parallax band → philosophy cards → reviews marquee + rail + stats → locations → footer |
| `/suites` | All nine suites in the same editorial grid |
| `/suites/[slug]` | Nine statically generated suite pages (e.g. `/suites/haveli-n1`): gallery, facts, amenities, location, booking CTA, related suites |
| `/about` | The haveli's story, host Meera, philosophy, portraits, values |
| `/contact` | Contact details (`hello@nimboohouse.in`, `+91 98290 45120`), enquiry options, location |
| `/book` | Booking search (arrival, departure, guests) + availability list — **demo** |
| `/book/suite` | Booking summary + guest details form — **demo** |
| `/booking-confirmed` | Confirmation with reference code and estimated total — **demo** |
| `/imprint` | Imprint |
| `/terms` | Stay terms & conditions |
| `/privacy` | Privacy policy |
| any unknown path | Custom 404 ("This gali is a dead end.") |

### Booking is a simulated demo

The booking flow is a front-end demonstration. It filters the nine suites by guest count, calculates nights and
an estimated total including 12 % GST, validates guest details, generates a reference code (`NH-XXXXXX`) and
shows a confirmation page. **No payment is taken, no data leaves the browser, and no reservation is made.** The
booking pages and confirmation carry a visible demo notice. To take real bookings, connect the form in
`src/app/book/suite/BookSuiteClient.tsx` to a booking engine or backend.

---

## Project structure

```
nimboo-house/
├─ public/
│  ├─ favicon.svg            hand-written lime-and-henna arch mark
│  ├─ hero.mp4               looping hero clip derived from images/hero-1.jpg (see ASSETS.md)
│  └─ images/                24 Unsplash photographs (see ASSETS.md)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx          fonts, metadata, Loader / SmoothScroll / Cursor / Navbar / Footer
│  │  ├─ page.tsx            homepage section order
│  │  ├─ globals.css         all styling: tokens, sections, responsive rules, reduced motion
│  │  ├─ suites/…            listing + [slug] detail pages
│  │  ├─ about, contact, imprint, terms, privacy
│  │  ├─ book/…, booking-confirmed/…   demo booking flow
│  │  └─ not-found.tsx
│  ├─ components/
│  │  ├─ Loader.tsx, Navbar.tsx, Footer.tsx, Cursor.tsx, SmoothScroll.tsx, Reveal.tsx, Icons.tsx, suite-card.tsx
│  │  └─ home/               Hero, BigText, ParallaxImage, SuitesShowcase, AboutIntro, PinnedCollage,
│  │                         Statement, Philosophy, Reviews, Locations
│  └─ lib/data.ts            brand data: 9 suites, reviews, nearby places, helpers (formatINR, getSuite)
├─ next.config.mjs
├─ package.json
├─ ASSETS.md                 asset sources, credits and licences
└─ README.md
```

Content (suite names, descriptions, prices, reviews, nearby places, contact details) lives in
`src/lib/data.ts`, so brand copy can be edited without touching layout code.

---

## Design tokens

| Token | Value | Role |
| --- | --- | --- |
| `--cream` | `#FFF3D6` | Light base, type on dark |
| `--blush` | `#FFE1D2` | Soft accent / hover tint |
| `--kaajal` | `#0D1B16` | Dark base (hero, loader, dark sections) |
| `--ink` | `#14110F` | Dark type on cream, light-section nav |
| `--henna` | `#B24A2C` | Primary accent (footer, chips, hover, focus) |

Contrast: cream on henna **4.87 : 1**, ink on cream **17.05 : 1**, cream on kaajal **16.06 : 1**. Layout tokens:
side padding `clamp(20px, 3.333vw, 48px)`, grid gutter 12 px, nav height 110 px, ease
`cubic-bezier(0.16, 1, 0.3, 1)`.

Fonts: **Instrument Serif** (display serif: loader, hero words, footer giant, editorial headings) and
**Instrument Sans** (grotesque: navigation, section titles, cards, body). Both are licensed under the **SIL Open
Font License 1.1**; see `ASSETS.md`.

---

## Motion & accessibility

- Curtain loader: split serif words part around a circular video window at 0.62 s / 1.42 s / 3.6 s / 4.4 s.
- Lenis smooth scrolling; scroll-linked hero drift + fade and parallax bands; three-scene pinned collage;
  staggered line-mask reveals; statement lines that light up on scroll; marquee reviews; hover image zoom with a
  custom "View" cursor bubble; navigation that switches cream ↔ ink over dark/light sections.
- On phones the nav collapses to a "Menu" pill that opens a full-screen overlay (Escape closes it), the suite
  grid stacks, and the locations block reorders to heading → photo → text.
- `prefers-reduced-motion: reduce` skips the loader, disables the marquee/bob animations and stops smooth
  scrolling; custom cursor is disabled on touch/coarse pointers.
- Semantic landmarks, labelled forms, visible focus rings, `role="img"` star ratings, accessible names that
  match visible text.

**Checks run on the final build**

- `npm run typecheck` and `npm run build` pass (22 static routes).
- Automated desktop (1440 × 900) and mobile (390 × 844, DPR 2) passes across the loader, every homepage scroll
  stop, hover states, mobile menu, reduced motion, all inner routes and the full demo booking flow: **0 console
  errors, 0 broken images, 0 horizontal overflow**, no page errors (only the intentional 404 document status on
  the 404 test route).
- Lighthouse 12 (mobile form factor) on the homepage: **Accessibility 100 · Best Practices 100 · SEO 100**, zero
  failing audits.

---

## Content, imagery & licences

- Brand, copy, suite names, prices, guest notes, nearby places and contact details are original to Nimboo House.
- All 24 photographs are from **Unsplash** under the [Unsplash License](https://unsplash.com/license); the exact
  photo IDs are listed in [`ASSETS.md`](ASSETS.md). Swap in your own photography before launch if you have it.
- `hero.mp4` was generated locally from `hero-1.jpg` with ffmpeg; no third-party video is used.
- Fonts: Instrument Serif and Instrument Sans, SIL OFL 1.1.
- Libraries: Next.js, React (MIT); framer-motion (MIT); lenis (MIT).

Full asset-by-asset credits are in [`ASSETS.md`](ASSETS.md).

---

## Credits

- **Inspired by** [Casa Momo](https://www.casamomo.at/) — boutique apartments in Graz. Structure, motion concept
  and layout proportions were studied from the live site for private learning; see [`../ANALYSIS.md`](../ANALYSIS.md).
- Design, code, copy and brand for **Nimboo House** were written from scratch for this project.
