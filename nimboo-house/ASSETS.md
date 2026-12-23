# Nimboo House — Assets, credits and licences

Everything in `public/` is either original to this project (favicon, `hero.mp4`), free/open-licence (fonts), or
stock photography from **Unsplash** under the [Unsplash License](https://unsplash.com/license). **No asset, file,
image, video or font from Casa Momo or its website is included in this project.**

---

## 1. Fonts

| Font | Weights / styles used | Role | Licence |
| --- | --- | --- | --- |
| **Instrument Serif** | 400 regular + italic | Loader words, hero display words, footer giant wordmark, editorial serif headings | [SIL Open Font License 1.1](https://openfontlicense.org/) |
| **Instrument Sans** | 400–700 variable + italic | Navigation, section titles, cards, body copy, chips, buttons, forms | [SIL Open Font License 1.1](https://openfontlicense.org/) |

- Source: Google Fonts — <https://fonts.google.com/specimen/Instrument+Serif> and
  <https://fonts.google.com/specimen/Instrument+Sans>.
- Loaded in `src/app/layout.tsx` via
  `https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Instrument+Serif:ital@0;1&display=swap`.
- The OFL permits use, modification and redistribution; fonts are not sold on their own, and this project does
  not rename or relicense them.
- The reference site's original fonts (Lay Grotesk, EL PACRE) are licensed fonts and were **not** used; the two
  Instrument families are the free replacements chosen in `../ANALYSIS.md`.

---

## 2. Photography — Unsplash (24 images)

All photographs were downloaded with the same request pattern:

```
https://images.unsplash.com/<PHOTO_ID>?w=1600&q=80&auto=format&fit=crop
```

and saved to `public/images/`. The `<PHOTO_ID>` values below trace each file back to its Unsplash source. They
are illustrative stock photography of hotel interiors, Jaipur and people, not photographs of an actual Nimboo
House property. Replace them with your own photography before launch if you have it; do not present the people
depicted as real guests or staff.

### Hero

| File | Unsplash photo ID | Used for |
| --- | --- | --- |
| `hero-1.jpg` | `photo-1582719478250-c89cae4dc85b` | Hero video poster + source still frames for `hero.mp4` |

### Suite covers and gallery interiors

| File | Unsplash photo ID | Used for |
| --- | --- | --- |
| `haveli-1.jpg` | `photo-1542314831-068cd1dbfeeb` | Suite cover (Haveli N°1); suite galleries; pinned collage |
| `haveli-2.jpg` | `photo-1564501049412-61c2a3083791` | Suite galleries; philosophy card image |
| `haveli-3.jpg` | `photo-1590490360182-c33d57733427` | Suite cover (Haveli N°2); homepage + suite galleries |
| `chhatri-1.jpg` | `photo-1584132967334-10e028bd69f7` | Suite cover (Chhatri N°1); suite galleries |
| `chhatri-2.jpg` | `photo-1616486338812-3dadae4b4ace` | Suite cover (Chhatri N°2); suite galleries; philosophy card image |
| `chhatri-3.jpg` | `photo-1618221195710-dd6b41faaea6` | Suite cover (Chhatri N°3); suite galleries |
| `aangan-1.jpg` | `photo-1600607687939-ce8a6c25118c` | Suite cover (Aangan N°1); suite galleries |
| `gallery-1.jpg` | `photo-1600566753086-00f18fb6b3ea` | Suite cover (Chhatri N°2); homepage + gallery imagery |
| `gallery-2.jpg` | `photo-1600210492486-724fe5c67fb0` | Suite cover (Haveli N°4); gallery imagery |
| `gallery-3.jpg` | `photo-1554995207-c18c203602cb` | Suite galleries |
| `gallery-4.jpg` | `photo-1493663284031-b7e3aefcae8e` | Suite cover (Haveli N°3); about/contact/pinned/gallery imagery |
| `gallery-5.jpg` | `photo-1540518614846-7eded433c457` | Suite galleries; philosophy card image |
| `gallery-6.jpg` | `photo-1505693416388-ac5ce068fe85` | Suite cover (Gali N°1); suite galleries |

### Jaipur and location imagery

| File | Unsplash photo ID | Used for |
| --- | --- | --- |
| `jaipur-1.jpg` | `photo-1477587458883-47145ed94245` | Pinned collage; suite gallery imagery |
| `jaipur-2.jpg` | `photo-1599661046289-e31897846e41` | Suite gallery imagery |
| `jaipur-6.jpg` | `photo-1603262110263-fb0112e7cc33` | Locations section, About, pinned collage, suite galleries |

### Host and guest avatars

| File | Unsplash photo ID | Used for |
| --- | --- | --- |
| `host.jpg` | `photo-1494790108377-be9c29b29330` | Host portrait (Meera) on home, About and legal pages; pinned collage |
| `avatar-1.jpg` | `photo-1534528741775-53994a69daeb` | Guest note avatar |
| `avatar-2.jpg` | `photo-1544005313-94ddf0286df2` | Guest note avatar |
| `avatar-3.jpg` | `photo-1507003211169-0a1dd7228f2bd` | Guest note avatar |
| `avatar-4.jpg` | `photo-1500648767791-00dcc994a43e` | Guest note avatar |
| `avatar-5.jpg` | `photo-1531123897727-8f129e1688ce` | Guest note avatar |
| `avatar-6.jpg` | `photo-1544725176-7c40e5a71c5e` | Guest note avatar |

> Additional Unsplash candidates that were downloaded during design exploration but are **not referenced** by the
> site were removed from `public/images/` so the shipped asset set is exactly the 24 files listed above.

**Unsplash License in brief** (see <https://unsplash.com/license>): photos may be downloaded and used freely for
commercial and non-commercial purposes, no permission or attribution is required (credit is appreciated), photos
may be modified, but they may not be sold unmodified or used to build a competing photo service, and identifiable
people may not be shown in a way that is unlawful or offensive. This project keeps the photo IDs above as a
credit and traceability log.

---

## 3. Project-generated media

| File | Size | How it was made |
| --- | --- | --- |
| `public/hero.mp4` | 974,376 bytes (≈ 952 KB) | Generated locally with **ffmpeg** from `images/hero-1.jpg` (Unsplash `photo-1582719478250-c89cae4dc85b`) as a short, silent, looping slow pan/zoom clip. Used as the hero background video and inside the loader's circular window, with `hero-1.jpg` as poster. No third-party video footage is used. |
| `public/favicon.svg` | tiny vector | Hand-written arch/lime mark using the site palette (`--kaajal`, `--henna`, `--cream`). Original to this project. |

The reference site's video/teaser and its photographs were not downloaded into the project, copied or re-used.

---

## 4. Code libraries

| Library | Version | Licence |
| --- | --- | --- |
| `next` | 15.5.4 | MIT |
| `react`, `react-dom` | 19.1.0 | MIT |
| `framer-motion` | ^12.23.12 | MIT |
| `lenis` | ^1.3.8 | MIT |
| `typescript` (dev) | ^5.8.3 | Apache-2.0 |
| `@types/node`, `@types/react`, `@types/react-dom` (dev) | — | MIT |

---

## 5. What is *not* used

- No files, markup, stylesheets, scripts, fonts, images, video, logos, icons or text from Casa Momo
  (https://www.casamomo.at/) are included in this repository.
- The reference study captures, rendered-page measurements, static bundle evidence, QA screenshots and the
  private local reference copy were kept outside the project during development and deleted before handoff.
- The booking flow is a front-end demo; no payment provider SDK, analytics script or third-party booking widget
  is embedded.
