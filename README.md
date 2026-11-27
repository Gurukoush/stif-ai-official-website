# STIF AI — Official Corporate Website

Reference-driven, image-first multi-page corporate website for **STIF AI**, built with React 18, TypeScript, React Router v6, and Vite.

---

## Tech Stack

- **Framework:** React 18 + TypeScript (strict mode)
- **Routing:** React Router v6 (`BrowserRouter` with SPA fallback)
- **Build Tool:** Vite 6
- **Icons:** `lucide-react`
- **Typography:** Bodoni Moda (Italic), Space Grotesk, Manrope, Inter (via Google Fonts)

---

## Local Setup & Development

### Prerequisites
- Node.js `20+` (`.nvmrc` pinned to `22`)
- `npm`

### Install Dependencies

```bash
npm install
```

### Start Local Development Server

```bash
npm run dev
```

Vite starts at `http://localhost:5173`.

---

## TypeScript Check & Production Build

```bash
npm run lint
npm run build
```

- `npm run lint` runs `tsc --noEmit`.
- `npm run build` compiles TypeScript (`tsc -b`) and emits the production bundle to `dist/` (including `assets/`, `_redirects`, `_headers`, `robots.txt`, and `sitemap.xml`).

### Preview Production Bundle Locally

```bash
npm run preview
```

---

## Cloudflare Pages Deployment Configuration

This project is configured for direct static deployment on **Cloudflare Pages**:

| Setting | Value |
|---|---|
| **Framework preset** | `Vite` (or `None`) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` (project root) |
| **Node.js environment variable** | `NODE_VERSION=22` (or via `.nvmrc`) |

### SPA Routing & Caching on Cloudflare Pages
- [`public/_redirects`](public/_redirects) (`/* /index.html 200`) is automatically copied to `dist/_redirects` during build so direct visits and browser refreshes on all internal routes (`/solutions/*`, `/products/*`, `/industries/*`, `/work/*`, `/company/*`, `/contact`, `/privacy`, `/terms`) resolve cleanly.
- [`public/_headers`](public/_headers) configures long-term caching for `/assets/*` and baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).
- [`vercel.json`](vercel.json) is also included for Vercel SPA rewrite compatibility if needed.

---

## Routes Inventory

- `/` — Homepage (Hero, Trusted Businesses marquee, Solutions, Products, Industries, Selected Work, Strategy, Why STIF AI, Vision & Mission, Board of Directors, Contact)
- `/solutions/service`, `/solutions/work`, `/solutions/process`
- `/products/safe-circle`, `/products/fit-loop`, `/products/fashion-loop`, `/products/ttd`
- `/industries/ecommerce`, `/industries/healthcare`, `/industries/education`, `/industries/retail`, `/industries/automobile`, `/industries/fitness`, `/industries/wealth-management`
- `/work`, `/work/tones-fashion`, `/work/fast-track-car-care`, `/work/svce`
- `/company/about`, `/company/board-of-directors`, `/company/careers`
- `/contact`, `/privacy`, `/terms`, `*` (404 page)

---

## Asset Preservation & Security Hygiene

- All `28` original content images from `STIF_AI_Antigravity_Asset_Pack/assets/` plus the extracted [`hero-background.png`](public/assets/hero-background.png) (`1672 × 746`) are stored in `public/assets/` and copied into `dist/assets/` cleanly on build.
- No API keys, tokens, passwords, or backend credentials are used or stored in this repository.
- Contact forms compose pre-filled `mailto:` (`stif.ai777@gmail.com`) and WhatsApp (`https://wa.me/919618597220`) handoffs directly in the browser.

---

## Unresolved Launch Blockers (Pre-Public Release)

1. **Native 4K Hero Artwork (Optional Upgrade):** [`public/assets/hero-background.png`](public/assets/hero-background.png) (`1672 × 746`) was locally extracted from `STIF-AI-Hero-Final-Reference.png` (`1672 × 941`) with embedded UI removed. Swap that single file (or update `HERO_CLEAN_BACKGROUND_PATH` in `src/data/assets.ts`) if a native `3840 × 2160` render is supplied.
2. **Leadership Portrait Photographs:** P GURU REDDY, P SURENDRA, and V SURENDRA currently display refined initials panels (`PG`, `PS`, `VS`). Set each member's `portraitPath` in `src/data/company.ts` when official portraits are ready.
3. **Client Visuals & Endorsement Permissions:** Confirm commercial usage rights for supplied imagery and obtain publication permission from TONES FASHION, Fast Track Car Care, and SVCE before public launch.
4. **Domain & Legal Review:** Preferred domains (`stifai.com` / `stifai.in`) are not yet purchased; `/privacy` and `/terms` are flagged for formal legal review before public launch.
