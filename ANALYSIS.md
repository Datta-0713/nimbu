# Casa Momo → Nimboo House — Phase 2 Analysis

Reference: **Casa Momo — https://www.casamomo.at/** (boutique apartments, Graz, Austria)
Output: **Nimboo House** — a heritage haveli with nine suites in Brahmpuri, Jaipur, India

This document records the reference study (structure, layout, motion, type, spacing, palette roles) and how each
finding was rebuilt for Nimboo House. The reference was studied **only** as a private, local, rendered copy plus
static bundle evidence; nothing from the reference site (code, images, video, logo, fonts, copy) is used in the
deliverable, and all study artefacts were deleted after verification.

- Reference measurement viewports: desktop **1440 × 900**, mobile **390 × 844** (DPR 2).
- Reference desktop homepage height observed: **19,327 px** (after scrolling the whole page).
- Method: headless browser measurements (bounding boxes, computed styles, scroll-stop screenshots, loader frame
  sampling, hover/menu interaction probes) and static bundle analysis of the rendered reference for routes,
  assets and loader/animation hints. No code was copied from the reference.

---

## 1. Overall concept

Casa Momo is a long-form, single-scroll boutique-stay site built around four ideas:

1. **A cinematic curtain loader** — the brand name in a giant serif, split in two, which parts to reveal a circular
   video window before lifting into the hero.
2. **A dark, editorial hero and alternating dark/cream "acts"** — oversized serif display type, one pinned
   scroll-through "tunnel" section made of stacked full-screen scenes, and one cream typographic statement whose
   lines light up as you scroll.
3. **An asymmetric editorial grid** — nine apartment cards in a two-column grid with alternating tall/wide
   proportions and 12 px gutters inside 48 px page margins.
4. **A heavy henna-coloured footer** dominated by a giant clipped serif wordmark, with the navigation switching
   from cream to ink depending on the background underneath it.

Nimboo House keeps every one of these ideas, the same section order, the same motion vocabulary and the same
proportions, and swaps the subject: a 1906 haveli in Jaipur with nine suites (Haveli N°1–4, Chhatri N°1–3,
Aangan N°1, Gali N°1), hosted by Meera, with an India-based address, phone, email and INR pricing.

---

## 2. Palette — 5 colours, same roles, new hues

### Reference palette (observed in rendered reference)

| Role in the reference | Observed colour |
| --- | --- |
| Dark base (hero, dark sections, loader, dark cards) | deep olive-black `rgb(14, 18, 1)` ≈ `#0E1201` |
| Light base / type on dark (cream) | warm cream `rgb(255, 240, 202)` ≈ `#FFF0CA` |
| Primary accent (footer, buttons, filled chips, one philosophy card) | dark rust `rgb(150, 67, 23)` ≈ `#964317` |
| Secondary accent (second philosophy card, highlights) | terracotta `rgb(188, 111, 69)` ≈ `#BC6F45` |
| Warm neutral / tint (soft chip fills, hover tints) | ochre-tan `rgb(189, 131, 70)` at 10–15 % ≈ `#BD8346` |

Measured reference background usage: dark sections `#0E1201`; Reviews section and cream buttons
`#FFF0CA`; philosophy cards `#0E1201` + `#BC6F45`; footer `#964317`.

### Nimboo House palette (same five roles, Jaipur hues)

| Token | Hex | Role | Notes |
| --- | --- | --- | --- |
| `--kaajal` | `#0D1B16` | Dark base: hero, loader, dark sections, dark cards | Kajal / deep pine-black; replaces olive-black |
| `--cream` | `#FFF3D6` | Light base; type on dark; button fill on dark | Saffron-cream; replaces reference cream |
| `--henna` | `#B24A2C` | Primary accent: footer, chips, links hover, focus ring, selection | Henna / terracotta rust; replaces reference dark rust |
| `--blush` | `#FFE1D2` | Secondary accent / tint: hover text, soft shapes, pale fills | Rose-blush tint; replaces reference terracotta as the "soft" colour |
| `--ink` | `#14110F` | Dark type on cream sections; light-section nav; dark button fill on cream | Soft lamp-black; replaces the reference's near-black olive type |

Alpha derivatives used for borders, dividers, chips and secondary text: `--cream-70`, `--cream-45`,
`--cream-14`, `--ink-70`, `--ink-50`, `--ink-12`, `--blush-60`.

**Measured contrast (WCAG 2.x, sRGB):**

| Pair | Ratio | Use |
| --- | --- | --- |
| `--cream` on `--henna` | **4.87 : 1** | Footer body text, links, chips (≥ 4.5) |
| `--ink` on `--cream` | **17.05 : 1** | Body copy and headings on cream sections |
| `--cream` on `--kaajal` | **16.06 : 1** | Body copy on dark sections |
| Statement line at minimum scroll opacity 0.5 (`--ink` over `--cream`) | **3.45 : 1** | Large display text only (≥ 3 : 1) |
| Footer giant wordmark `rgba(cream, 0.70)` on `--henna` | **3.20 : 1** | Decorative display text only (≥ 3 : 1) |
| Footer number chips `rgba(ink, 0.25)` + inner `rgba(ink, 0.20)` on `--henna` | **8.56 : 1** | 12.5 px labels |

The reference's translucent footer chips and 0.18 statement dimming failed contrast when reproduced literally
(3.1 : 1 and 1.47 : 1). The hues and roles are unchanged; only the alpha values were raised to meet WCAG AA
(see §10).

---

## 3. Typography

### Reference fonts (not licensed for reuse)

Static bundle evidence showed the reference relies on **Lay Grotesk Regular** for its grotesque display and body
type, plus **EL PACRE** (serif display in the loader and footer) and Inter as a fallback. These are licensed
fonts, so they were not copied or re-hosted.

### Replacements (free, OFL)

| Reference role | Replacement | Licence |
| --- | --- | --- |
| Serif display — loader, hero words, footer giant wordmark, editorial serif headings | **Instrument Serif** (400) | SIL Open Font License 1.1 |
| Grotesque — navigation, headings, card titles, body copy, chips, forms | **Instrument Sans** (400/500) | SIL Open Font License 1.1 |

Loaded through the Google Fonts stylesheet in `src/app/layout.tsx` and mapped to `--font-serif` / `--font-sans`.
Instrument Serif was chosen for its high-contrast, condensed display cut (close in feel to the reference loader
and footer letterforms); Instrument Sans covers the neutral, slightly tight grotesque role.

### Type scale (reference measurement → Nimboo implementation, desktop max values)

| Element | Reference (measured / observed) | Nimboo House (`globals.css`) |
| --- | --- | --- |
| Loader word | Giant serif, two words, ≈ 166 px cap height, dark overlay | `clamp(62px, 11.4vw, 166px)` Instrument Serif, uppercase, lh 0.9 |
| Hero words | Two words, 216 px tall blocks; one top-left, one bottom-right behind nav | `clamp(76px, 15vw, 216px)` Instrument Serif, lh 0.9, ls −0.012em |
| Hero tagline | 18–25 px, left, above CTA | `clamp(18px, 1.75vw, 25px)` |
| Big Text (intro block) | 854 px tall, large serif heading with supporting paragraph | `.bigtext__title` `clamp(42px, 6.3vw, 92px)` Instrument Serif |
| Section headings ("Apartments") | 72 px grotesque, cream on dark | `.suites-head__title` `clamp(46px, 6.2vw, 90px)` Instrument Sans, lh 0.98, ls −0.03em |
| Suite card title | 21.6 px grotesque | `clamp(19px, 1.5vw, 21.6px)` |
| Suite chips | Small pill chips with icon + value + extra text chip | 12–13 px `.mini-chip` |
| Pinned tunnel scene titles | Large centered display lines | `clamp(46px, 8.2vw, 120px)` |
| Statement (second Big Text) | 748 px band, cream background, indented sans lines, scroll-linked dimming | `.statement__text` `clamp(34px, 6.35vw, 91.5px)` Instrument Sans, lh 0.99, ls −0.042em; lines indented in 4 steps, opacity 0.5 → 1 |
| Philosophy heading / card titles | Large heading + two tall cards | `.philosophy__title` `clamp(46px, 6.6vw, 94px)`; card `h3` `clamp(26px, 2.4vw, 34px)`; body `clamp(15px, 1.32vw, 19px)` |
| Reviews marquee | Oversized cream band, large scrolling word + stars, review cards, stats row | `.reviews__marquee-track` `clamp(52px, 8.4vw, 121px)`; `.review-card__quote` `clamp(16px, 1.34vw, 19.5px)` |
| Locations title | Oversized grotesque, two lines | `clamp(50px, 9.8vw, 141px)` |
| Footer column links | ≈ 25 px | `clamp(19px, 1.74vw, 25px)` |
| Footer giant wordmark | ≈ 270 px tall, single line ≈ 2,525 px wide, clipped both sides | `clamp(120px, 33vw, 476px)` Instrument Serif, nowrap, centered, overflow hidden |
| Eyebrow / labels | 11–12 px, tracked uppercase | 12 px, ls 0.15em, uppercase |
| Inner page title | Large grotesque | `.page-head__title` `clamp(46px, 8.4vw, 121px)` |

Body base: 18 px / 1.4 Instrument Sans; buttons and chips use the grotesque at 12.5–15 px.

---

## 4. Grid, spacing and chrome

| Token | Reference (desktop 1440) | Nimboo House |
| --- | --- | --- |
| Page side padding | 48 px | `--px: clamp(20px, 3.333vw, 48px)` → 48 px at 1440 |
| Grid gutter | 12 px | `--gap: 12px` |
| Suite card width (2 columns) | 666 px (666 + 12 + 666 = 1344 = 1440 − 96) | `minmax(0, 1fr)` columns in `.wrap` with 12 px gap |
| Navigation height | 110 px | `--nav-h: 110px` |
| Logo | 217 × 27 px at (48, 42) | Serif wordmark text, left aligned at `--px`, vertically centered |
| Nav links | 3 text links + filled "Book Now" pill, right aligned; grouped in a translucent capsule | Suites · About · Contact + "Book Now ↗" pill, right aligned |
| Suite card shapes | Alternating tall (666 × 773) and wide (666 × 515) covers in a 2-column grid (tall on cards 1, 4, 5, 8 …) | `SHAPES = sq, h, h, sq, sq, h, h, sq, sq`: square `666 / 666` media and wide `666 / 444` (3:2) media, same alternation |
| Big horizontal rhythm | Full-bleed image bands 900 px tall between text acts | Same: Parallax bands 900 px tall |
| Easing | Long, expo-like ease-out on reveals | `--ease: cubic-bezier(0.16, 1, 0.3, 1)` |
| Radius | 4–6 px on pills and chips | `--radius: 6px`; chips 4–5 px |
| Breakpoints used | Desktop, tablet (~1100), stacked (~900), phone (~640) | `max-width: 1100px`, `900px`, `640px`; `min-width: 901px` for desktop-only enhancements |

---

## 5. Loader — concept, sequence, timing

**Reference concept (from sampled loader frames at 150 / 450 / 800 / 1200 / 1800 / 2600 / 3800 ms):**

1. **0 – ~1.0 s — hold:** a dark olive full-screen curtain with the brand name "CASA MOMO" centered in two
   giant serif words. The first word is lit cream from the start; the second word starts dark/olive and fades
   up to cream shortly after.
2. **~1.0 – 1.8 s — split:** the two words slide apart horizontally. A circular window showing muted video of
   the property appears between them and grows.
3. **~1.8 – 3.6 s — open:** the words travel further out; the circular video window scales up to a large
   centred circle; the header navigation fades in over the loader at the top right.
4. **~3.6 – 4.4 s — lift:** the curtain fades away to reveal the hero (which starts at the same dark olive so
   the transition is seamless).

**Nimboo House loader (`src/components/Loader.tsx`, `.loader*` in `globals.css`):**

| Time | Stage | What happens |
| --- | --- | --- |
| 0 ms | `loader` | `--kaajal` overlay; "NIMBOO" rises/fades in (0.12 s delay, 1 s), "HOUSE" follows (0.55 s delay, 1.1 s); a small round `hero.mp4` window sits hidden behind the words; hint "Opening the haveli gates" bottom-center; `html.is-loading` locks scroll |
| 620 ms | `loader--split` | Words separate to ±0.42em; circle scales 0.2 → 0.45 and fades in |
| 1420 ms | `loader--open` | Words part to ±0.95em; circle scales to 1 (≈ 134 px); hint fades out |
| 3600 ms | `loader--done` | Overlay opacity → 0 (0.8 s, 0.15 s delay), inner scales 1.05, `aria-hidden=true`, scroll unlocked |
| 4400 ms | removed | Component unmounts |

- Same timing skeleton as the reference (≈ 0.6 s / 1.4 s / 3.6 s / 4.4 s); observed in QA at
  386 ms plain → 2414 ms split → 3203 ms open → 4901 ms done → 5711 ms gone (desktop, headless) and
  ≈ 3.7 s split → 4.7 s open → 8.0 s done on mobile with CPU emulation.
- The circular window reuses the Nimboo `hero.mp4` loop (derived from an Unsplash still); the reference blob
  video is not used.
- `prefers-reduced-motion: reduce`: the loader is skipped (done after 120 ms, no scroll lock).

---

## 6. Homepage — section order and measured rhythm

### Reference structure (desktop 1440 × 900, total 19,327 px)

| # | Section | Top | Height | Notes |
| --- | --- | --- | --- | --- |
| 1 | Hero (video, two giant words, tagline, CTA, nav) | 0 | 900 | video 1444 × 904 cover; "Hero Word" blocks at top-left (y 10) and bottom-right (y 680); tagline at y 728, x 48; cream CTA at y 826 |
| 2 | Big Text (intro, `#bigtext`) | 901 | 854 | serif display lines + paragraph |
| 3 | Parallax Image 1 | 1,755 | 900 | full-bleed image with "01 / 03"-style index chip bottom-right |
| 4 | "Apartments" header text | 2,655 | 328 | section title + supporting row |
| 5 | Apartments grid (9 cards) | 2,983 | 4,340 | 2 columns × 666 px, 12 px gap; alternating tall/wide; three rows of pairs |
| 6 | Locations / about intro (`#locations`) | 7,323 | 1,358 | two-column intro with image, stats (years, count, artisans) |
| 7 | Pinned "Tunnel" (`#tunnetext`) | 8,682 | 4,500 | sticky scroll scene: 3 full-viewport scenes cross-fading while pinned |
| 8 | Big Text 2 / statement | 13,183 | 748 | cream band with ink sans lines, indented, scroll-lit |
| 9 | Parallax Image 2 | 13,930 | 900 | full-bleed image with index chip |
| 10 | "Philosophy" header + cards | 14,830 | 328 + 731 | heading, then two tall cards (dark + terracotta) |
| 11 | Reviews | 15,890 | 1,354 | cream band; oversized marquee word; card rail; stats |
| 12 | Locations (`#locations-1`) | 17,244 | 1,153 | oversized title, nearby list, photo, CTAs |
| 13 | Footer | 18,397 | 931 | dark rust; labels 46 px below footer top; 3-link menu; contact; giant clipped serif word; legal row at y 19,054 |

### Nimboo House homepage (same order, 1440 × 900, total 17,964 px)

| # | Section (component) | Top | Height | Reference counterpart |
| --- | --- | --- | --- | --- |
| 1 | Hero (`.hero`, `Hero.tsx`) | 0 | 900 | 0 + 900 |
| 2 | Big Text (`.bigtext`, `BigText.tsx`) | 900 | 854 | 901 + 854 |
| 3 | Parallax Image 1 (`.parallax`, `ParallaxImage.tsx`) | 1,754 | 900 | 1,755 + 900 |
| 4–5 | Suites showcase (`.suites-showcase`, `SuitesShowcase.tsx`): header 2,654–2,949, grid 2,949–7,131 | 2,654 | 4,477 | 2,655–7,323 (header + 9 cards) |
| 6 | About intro (`.about-intro`, `AboutIntro.tsx`) | 7,131 | 1,343 | 7,323 + 1,358 |
| 7 | Pinned collage (`.pinned`, `PinnedCollage.tsx`) | 8,474 | 4,050 | 8,682 + 4,500 |
| 8 | Statement (`.statement`, `Statement.tsx`) | 12,524 | 633 | 13,183 + 748 |
| 9 | Parallax Image 2 | 13,156 | 900 | 13,930 + 900 |
| 10 | Philosophy (`.philosophy`, `Philosophy.tsx`) | 14,056 | 916 | 14,830–15,889 (header + cards; cards 556 px tall, 50/100 ms stagger) |
| 11 | Reviews (`.reviews`, `Reviews.tsx`) | 14,972 | 1,006 | 15,890 + 1,354 (marquee 100 % + cards rail + stats) |
| 12 | Locations (`.locations`, `Locations.tsx`) | 15,978 | 1,051 | 17,244 + 1,153 |
| 13 | Footer (`.footer`, `Footer.tsx`) | 17,030 | 934 | 18,397 + 931 |

**Why the totals differ (19,327 vs 17,964 px):** the section order, gutters, type scale and fixed bands
(hero 900, Big Text 854, parallax 900 each, footer 931→934) match the reference within a few pixels. Remaining
differences come from content-driven heights that depend on copy length and text wrapping: our pinned tunnel is
4,050 px instead of 4,500 px, the statement band is 633 px instead of 748 px, the Reviews block is shorter
because review quotes are shorter, and the suites grid is 132 px shorter. About intro is 1,343 px vs 1,358 px.

### Inner pages (routes mirrored from the reference sitemap)

| Reference page | Nimboo route | Nimboo content |
| --- | --- | --- |
| Apartments listing | `/suites` | Page head + all-suite grid (same card component) |
| Apartment detail (×9) | `/suites/[slug]` (9 static pages, e.g. `/suites/haveli-n1`) | Gallery, facts, amenities, location, booking CTA, related suites |
| About | `/about` | Host story (Meera), philosophy, portraits, values |
| Contact | `/contact` | Contact details, enquiry options, location |
| Book | `/book` | Booking search + availability list (demo) |
| (booking sub-flow) | `/book/suite` | Booking form + price summary (demo) |
| (confirmation) | `/booking-confirmed` | Confirmation with reference code (demo) |
| Imprint | `/imprint` | India-appropriate imprint |
| Terms & Conditions | `/terms` | Stay terms |
| Privacy Policy | `/privacy` | Privacy policy |
| 404 | `not-found.tsx` | "This gali is a dead end." |

Nimboo build output: **22 static routes** (9 SSG suite detail pages).

---

## 7. Animation and interaction inventory

| Behaviour | Reference | Nimboo House implementation | Verified |
| --- | --- | --- | --- |
| Curtain loader | Dark overlay, split giant serif words, circular video, lift | `Loader.tsx` stages 620 / 1420 / 3600 / 4400 ms; reduced-motion skip | Frame sampling desktop + mobile |
| Smooth scrolling | Inertial smooth scroll | Lenis (`SmoothScroll.tsx`); native scroll for reduced motion | `lenis: true` on every page in QA |
| Hero exit | Hero words drift sideways and fade as the page scrolls away | `useScroll` + `useTransform` on the hero section; words translate in opposite directions and `--fade` drives CSS `opacity` (kept JS-driven, no WAAPI opacity) | Opacity 1 / 0.630 / 0.259 / 0 / 0 at y = 0 / 250 / 500 / 750 / 880 |
| Big Text intro | Lines slide up from masks on entering viewport | `MaskLines` (framer-motion variants, stagger 0.09 s, 0.95 s, expo ease) + `Reveal` | Section positions & screenshots |
| Parallax image bands | Full-bleed image with internal parallax + index chip | `ParallaxImage.tsx` with `useScroll` on the band, `y` translation, index chip bottom-right | Screenshots at both bands |
| Suite cards | Image zoom on hover, "View" cursor bubble, chips under photo | `.suite-card` hover: image scale 1.044; `data-cursor="view"` shows the `cursor--view` bubble; chips: size, sleeps, optional free parking | Desktop hover probe: cursor `cursor--view is-visible`, scale 1.044 |
| Sticky "tunnel" | Section pinned for 3 viewport-scenes in sequence | `.pinned` 4,050 px tall, sticky 100 vh stage; 3 scenes translate/fade by scroll progress; scene opacity travels via `--o` CSS variable | Scene opacities at p = 0.1 / 0.3 / 0.42 / 0.6 / 0.72 / 0.82 / 0.95: 1/0/0 → 0.5/0.375/0 → 0/1/0 → 0/1/0 → 0/0/1 → 0/0/1 → 0/0/1 |
| Statement scroll lighting | Indented lines dim at rest and light up one-by-one as the section scrolls through | 4 `useTransform` opacities (min 0.5 for contrast), staggered ranges 0–0.16, 0.14–0.34, 0.30–0.52, 0.46–0.70 | Lines 1, 1, 0.915, 0.547 at the entering scroll stop → 1, 1, 1, 1 in view |
| Philosophy cards | Two tall cards enter with slight vertical stagger | `Reveal` with 0 / 0.05 / 0.1 s delays; cards 556 px tall on desktop | Stagger probe |
| Reviews marquee | Oversized word scrolls horizontally, duplicated track for seamless loop | CSS keyframe marquee, track duplicated, `aria-hidden` duplicate group; card rail horizontally scrollable | Transform moves between samples; disabled under reduced motion |
| Custom cursor | Small bubble cursor that grows/changes label on interactive media | `Cursor.tsx`: dot + follower, `data-cursor="view"` label ("View"), disabled on coarse pointers and reduced motion | Hover probe; `display:none` on mobile emulation |
| Navigation theme switching | Nav text turns ink over light sections, cream over dark, powered by section markers | `Navbar.tsx` reads `[data-nav]` (`dark` / `light`) under a 62 px scan line; statement, philosophy, reviews, locations, footer and all inner-page light areas are `light` | Desktop + mobile: `nav--light` ink at statement / philosophy / reviews / locations / footer / bottom; cream elsewhere |
| Nav capsule | Links sit in a translucent capsule beside the filled "Book Now" pill | `.nav__links` translucent blurred capsule (cream tint over dark, ink tint over light); `.nav--scrolled` class toggled after scroll as a state marker; cream/ink theme switches via `nav--light` | Screenshots at all stops |
| Mobile menu | Full-screen overlay with large links, "Menu" pill button, Escape closes | `Navbar.tsx` + `.mmenu`: overlay, staggered links, `aria-expanded`, focus/Escape close, body scroll lock; `nav--open` | Open / Escape / reopen / navigate verified on 390 × 844 |
| Footer giant wordmark | Serif wordmark bleeding off both edges, ink nav above it | `.footer__giant` nowrap centered, `overflow: hidden` on `.footer`; clip verified | Desktop 476 px font, 934 px footer; mobile 179.4 px single line clipped |
| Reduced motion | — | `prefers-reduced-motion`: loader skipped; marquee, track and bob animations `none`; reveals become static | Reduced-motion probe: loader gone, animations `none` |

---

## 8. Responsive behaviour

| Area | Reference mobile (390 × 844) | Nimboo House |
| --- | --- | --- |
| Nav | Wordmark left, single "Menu" pill right; links and Book Now hidden | `.nav__links`, `.nav__book` hidden; `.nav__menu-btn` flex; hero aside chips hidden |
| Hero | Giant words top-left / bottom-right, tagline and CTA lower-left, no chips | Same; hero word font size 74.1 px at 390 px |
| Suite grid | Single column, full width, alternating tall/wide retained | `.suite-grid` 1 column at ≤ 900 px |
| Big Text / headings | Fluid clamp sizes scale down to 34–52 px | Same scale curve |
| Pinned tunnel | Shorter scroll track (3,207 px) with the same three scenes | `.pinned` height reduced at ≤ 900 px |
| Statement | Lines keep indent staircase but stay inside viewport (no horizontal scroll) | Same; overflow audit 0 on all routes |
| Reviews | Marquee sized down; cards rail swipeable | Same |
| Locations | Heading → photo → text/list/buttons (so the page ends on cream content and ink nav stays readable near the footer) | `.locations__grid` flex column; `.locations__copy { display: contents }`; title order 1, media order 2, body order 3 |
| Footer | 2-column top (Menu 3 links / Socials 2) + Contact below with email and phone only; giant single-line clipped word; legal stacked | `.footer__top` 1fr 1fr at ≤ 900 px; contact full-width; giant `clamp(120px, 46vw, 380px)` nowrap centered; contact column has email + phone only |
| Overflow | — | `scrollW == innerW` on every route at 390 px; 0 bad-overflow elements |

---

## 9. Content and brand replacement

| Item | Reference | Nimboo House |
| --- | --- | --- |
| Brand | Casa Momo | **Nimboo House** (1906 heritage haveli) |
| Location | Graz, Austria | 14 Gali No. 3, Brahmpuri, Amer Road, Jaipur 302002, Rajasthan, India |
| Host | — | Meera |
| Inventory | 9 apartments (Boutique, Loft, Garden, Urban) | 9 suites: Haveli N°1–4, Chhatri N°1–3, Aangan N°1, Gali N°1 |
| Contact | reference contact details | `hello@nimboohouse.in` · `+91 98290 45120` |
| Currency | EUR | INR (`formatINR`, ₹) |
| Copy | reference copy | 100 % fresh, India-based copy written for Nimboo House |
| Media | reference photos/video | 24 Unsplash photos + a locally generated `hero.mp4` loop (see `nimboo-house/ASSETS.md`) |
| Logo | reference wordmark | Plain serif wordmark set in Instrument Serif + hand-written `favicon.svg` |

No text, images, video, logo, code or extracted file from the reference exists in the final project.

---

## 10. Deliberate deviations and QA notes

1. **Booking is a clearly labelled demo.** The reference has a booking search and booking pages; Nimboo
   reproduces the flow (search bar → availability filter → suite summary → guest details → confirmation page
   with reference code, total incl. 12 % GST) but **does not take payment or send real bookings**. A visible
   demo/simulated notice sits on the booking pages and confirmation. Verified desktop flow: 4 guests, 3 nights →
   "5 suites for 3 nights" → Reserve → `/book/suite?suite=haveli-n3…`; isolated `/book/suite?suite=haveli-n2`
   shows ₹21,504 (₹6,400 × 3 + 12 % GST), validation message appears on empty submit and clears on typing,
   submission reaches `/booking-confirmed?ref=NH-…` with the same total.
2. **Contrast-driven alpha changes** (palette hues unchanged): statement minimum line opacity 0.18 → 0.5;
   footer giant wordmark alpha 0.36 → 0.70; footer number chips changed from translucent cream to translucent
   ink; footer legal/credit text at full cream opacity; suite-card links use visible content as their accessible
   name; review star rows carry `role="img"`. Lighthouse mobile homepage after fixes: **Accessibility 100,
   Best Practices 100, SEO 100**, zero failing audits.
3. **Footer**: `data-nav="light"` so the nav is ink over henna, 3 menu links, contact column with email + phone
   only, giant word clipped both sides — matched to the reference footer (934 px vs 931 px reference).
4. **Form UX**: booking validation errors clear as soon as the guest types.
5. **QA coverage**: desktop (1440 × 900) and mobile (390 × 844, DPR 2) automated passes across the loader,
   homepage scroll stops, hover states, menu, reduced motion and all inner routes — 0 broken images,
   0 console errors, 0 horizontal overflow, 0 page errors (only the intentional 404 document status on the
   404 test route).

---

## 11. Study artefacts

During Phase 2–4 the study folder held reference captures, rendered-page measurements, static bundle evidence,
QA scripts/screenshots/reports and the private local reference copy. All of it was deleted at handoff; none of
it is part of the deliverable. The deliverable is only `ANALYSIS.md` and the `nimboo-house/` application.
