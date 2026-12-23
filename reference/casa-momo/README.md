# Casa Momo — reference mirror (study copy)

A static, offline copy of **https://www.casamomo.at/** captured on 2026-12-23 for **side-by-side
comparison and debugging against the Nimboo House rebuild**. It is a temporary development aid.

- Everything here belongs to **Casa Momo** (site design, copy, images, fonts, video and Framer
  runtime code). It is **not** part of the Nimboo House deliverable and must not be reused in it.
- The mirror is not maintained, not affiliated with Casa Momo and not meant for redistribution.

## What was captured

- All 18 pages listed in the site's sitemap, plus `/book/apartment` (reached from the booking flow).
- The Framer site modules and runtime (`framerusercontent.com`, `app.framerstatic.com`), including
  chunks and assets referenced by those modules (deep-fetched until the import graph was exhausted).
- The cover images and teaser video hosted on Vercel blob storage, and the booking availability JSON.
- `_mirror/manifest.json` lists every file with its content type and size.

URLs inside the captured HTML/CSS/JS were rewritten to local paths, so the mirror loads without
touching the live site (mail links and a few third-party analytics/editor URLs are left as-is).

## Run it

```bash
node reference/serve.mjs casa-momo 3110     # from projects/casa-momo
# -> http://127.0.0.1:3110/   (routes: /apartments, /about, /contact, /book, /apartments/<slug>)
```

The server needs no dependencies; `serve.mjs` reads `_mirror/manifest.json` to map extensionless
routes such as `/apartments` to their saved `.html` files.

## Layout

| Path | Contents |
| --- | --- |
| `index.html`, `apartments.html`, `about.html`, `contact.html`, `book.html`, … | site pages |
| `apartments/*.html` | the nine apartment detail pages |
| `_ext/framerusercontent.com/` | Framer images, fonts, site modules, CMS data |
| `_ext/app.framerstatic.com/` | Framer runtime chunks |
| `_ext/hn1voalbgqbviafn.public.blob.vercel-storage.com/` | cover images + teaser video |
| `_ext/casa-momo-booking.casamomo.workers.dev/` | saved booking availability response |
| `_mirror/manifest.json` | file inventory |
