# SOULTUSTIK — Digital North

A premium, cinematic e-commerce website for **SOULTUSTIK** — a streetwear
brand from the North of Kazakhstan (Qostanay).

> **Born local. Worn global.** — Streetwear from the North of Kazakhstan.
> Qostanay identity, limited drops, hoodies, caps, bags and a kids collection.

The site pairs an Apple-style cinematic product presentation (3D hero scene,
motion, dark editorial design) with a practical, working storefront — catalog,
filters, product pages, a global cart drawer and **WhatsApp checkout**.

Official brand reference: <https://www.instagram.com/soultustik/>

---

## Tech stack

| Area        | Choice                                                        |
| ----------- | ------------------------------------------------------------- |
| Framework   | Next.js 14 (App Router) + TypeScript                          |
| Styling     | Tailwind CSS + CSS variables                                  |
| Motion      | Framer Motion (reduced-motion aware)                          |
| 3D          | Three.js · @react-three/fiber · @react-three/drei             |
| Cart state  | Zustand + `localStorage` persistence                          |
| Icons       | lucide-react                                                  |
| Backend     | None — static product data, WhatsApp checkout                 |

---

## Getting started

```bash
# 1. install dependencies
npm install

# 2. run the dev server  ->  http://localhost:3000
npm run dev

# 3. production build + start
npm run build
npm run start
```

### Available scripts

| Script                     | What it does                                         |
| -------------------------- | ---------------------------------------------------- |
| `npm run dev`              | Start the dev server                                 |
| `npm run build`            | Production build (type-check + lint included)        |
| `npm run start`            | Serve the production build                           |
| `npm run lint`             | Run ESLint                                           |
| `npm run assets:instagram` | Fetch @soultustik imagery / regenerate placeholders  |

---

## Environment variables

Copy `.env.example` to `.env.local` and adjust:

```bash
# WhatsApp number for checkout — digits only, country code first, no "+"
NEXT_PUBLIC_WHATSAPP_PHONE=77066373626

# Public site URL — used for SEO / Open Graph absolute URLs
NEXT_PUBLIC_SITE_URL=https://soultustik.kz
```

The site works without an `.env.local` — the WhatsApp number falls back to the
placeholder `77066373626`. **Set your real number before going live.**

To change the checkout number later, edit `NEXT_PUBLIC_WHATSAPP_PHONE` (or the
fallback in `lib/site.ts`) and rebuild.

---

## Official Instagram assets

The storefront runs on **official @soultustik imagery**. Product cards, product
galleries, the cinematic 3D hero, drop covers and the lookbook all use real
photos pulled from the brand's public Instagram presence.

### Fetching

```bash
npm run assets:instagram
```

`scripts/fetch-soultustik-assets.mjs`:

1. Requests the **public Open Graph (link-preview) metadata** of the official
   @soultustik posts in the script's `INSTAGRAM_URLS` array — a plain,
   unauthenticated `GET`, the same public data Facebook / WhatsApp / Telegram
   read to unfurl a link. **No login, no cookies, no private API, nothing
   bypassed.**
2. Downloads each post's public `og:image` into
   `public/assets/soultustik/instagram/`.
3. Downloads the profile image — the official `soultustik .` wordmark — into
   `public/assets/soultustik/logo/`.
4. Writes `public/assets/soultustik/instagram/manifest.json` — the asset map.
5. **Always** (re)generates premium SVG placeholders into
   `public/assets/soultustik/placeholders/` as a fallback layer.

At the last run, **11 / 11 official assets downloaded** — see the manifest's
`status` and `downloaded` fields.

### How the app uses them

`lib/assets.ts` is the single asset-resolution layer. Every component asks it
for imagery (`getProductImages`, `getHeroAsset`, `getLogoAsset`,
`getDropAsset`, `getGallery`) — nothing hardcodes a path. Each helper returns a
real official photo when one exists and a premium SVG placeholder otherwise, so
the site is always complete and never shows a broken image.

### If Instagram blocks the fetch

If a future run is blocked, the script prints a clear warning, writes a
fallback manifest and **the build still passes** — the storefront renders the
generated SVG placeholders (dark green/black, brand typography, region-map
motif).

> **Developer note:** If Instagram blocks automatic asset fetching, add official
> SOULTUSTIK images manually to `public/assets/soultustik/instagram/` and update
> `manifest.json` (or `lib/products.ts`). Full instructions live in
> `public/assets/soultustik/instagram/README.md`.

### Adding or replacing photos

See `public/assets/soultustik/instagram/README.md` for recommended filenames,
image sizes and the three ways to wire a photo to a product, drop or lookbook
slot.

> **Media note:** This project uses official @soultustik assets only. No
> third-party brand imagery is used anywhere. No Qazaq Republic imagery is used
> — that site was referenced for e-commerce *structure* only.

---

## Editing content

| To change…             | Edit…                                            |
| ---------------------- | ------------------------------------------------ |
| Products               | `lib/products.ts`                                |
| Drops & archive        | `lib/drops.ts`                                   |
| Categories             | `lib/categories.ts`                              |
| Colours (Tüsi)         | `lib/colors.ts`                                  |
| Brand info / store     | `lib/site.ts`                                    |
| WhatsApp number        | `NEXT_PUBLIC_WHATSAPP_PHONE` env var             |
| Region map outline     | `lib/map.ts`                                     |
| Theme colours / fonts  | `tailwind.config.ts` + `app/globals.css`         |

All product data is **demo data** seeded from public @soultustik snippets —
realistic placeholders, easy to replace.

---

## Project structure

```
app/                 Routes (App Router)
  page.tsx           Cinematic homepage
  shop/              Catalog + filters/sorting/search
  product/[slug]/    Product detail pages
  drops/             Current drops + archive
  lookbook/          Visual lookbook
  about/             Brand story
  stores/            Offline store (Al-Farabi 19) + Astana teaser
  cart/              Full cart page
  faq/               Shipping / sizes / returns / care
components/          Header, Footer, CartDrawer, Product*, three/, motion/, …
lib/                 products, drops, categories, cart-store, site, …
scripts/             fetch-soultustik-assets.mjs
public/assets/soultustik/
  instagram/         Official @soultustik photos + manifest.json + README
  logo/              Official @soultustik profile / wordmark image
  placeholders/      Generated premium SVG fallbacks
```

---

## Features

- Cinematic 3D hero (Three.js) with mouse parallax, particles, region-map
  outline — falls back to a static cinematic stage on mobile / reduced-motion.
- Full catalog with category, size, colour, availability, drop-type and price
  filters, sorting and name search. `?category=` / `?drop=` query params work.
- Product pages with gallery, 3D-tilt frame, colour/size selectors, accordion
  details, size guide and related products.
- Global cart drawer + full cart page, `localStorage` persistence.
- **WhatsApp checkout** — composes an order message from the cart.
- Responsive, accessible (keyboard, focus states, skip link, `aria` labels),
  SEO metadata + JSON-LD, `sitemap.xml` / `robots.txt`, reduced-motion support.

---

## Deployment (Vercel)

1. Push the repository to GitHub/GitLab.
2. Import the project in [Vercel](https://vercel.com/new) — it auto-detects
   Next.js; no build configuration is needed.
3. Add environment variables in **Project Settings → Environment Variables**:
   `NEXT_PUBLIC_WHATSAPP_PHONE` and `NEXT_PUBLIC_SITE_URL`.
4. Deploy. (Optional: run `npm run assets:instagram` locally and commit the
   results first if you want real imagery in the build.)

Image optimization is disabled (`next.config.mjs`) so the build needs no native
image toolchain and runs anywhere.

---

© SOULTUSTIK — Digital North. Demo build. Made for Qostanay, North Kazakhstan.
