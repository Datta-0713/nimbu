# Nimboo House — Heritage Suites in Jaipur

A from-scratch, India-based re-creation of the structure, motion and feel of the **Casa Momo** website
(https://www.casamomo.at/) for a fictional heritage haveli in Jaipur. Not affiliated with Casa Momo; it
reuses none of Casa Momo's code, images, video, fonts, logo or copy.

## What is in this repository

| Path | What it is |
| --- | --- |
| [`nimboo-house/`](nimboo-house) | The Next.js 15 app (App Router, React 19, TypeScript, framer-motion, lenis). See [`nimboo-house/README.md`](nimboo-house/README.md) for setup, routes, features and QA notes, and [`nimboo-house/ASSETS.md`](nimboo-house/ASSETS.md) for fonts, artwork and licences. |
| [`ANALYSIS.md`](ANALYSIS.md) | Phase-2 study of the reference site — layout, section order, motion timings, type scale, spacing and palette roles — and how each finding was rebuilt. |

## Run it locally

```bash
cd nimboo-house
npm install
npm run dev        # http://localhost:3100
```

`npm run build` produces a static export; `npm run typecheck` runs `tsc --noEmit`.

All visible copy on the site is in English.
