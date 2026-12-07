# PigFun Studio website

Static marketing site for PigFun Studio — Astro, TypeScript, Tailwind CSS, and GSAP ScrollTrigger. Built for Cloudflare Pages with optional Cloudflare R2 media URLs.

## Local development

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:4321`).

## Build

```bash
npm run build
npm run preview
```

Output lands in `dist/`.

## Edit content

| File | What to edit |
| --- | --- |
| `src/data/studio.ts` | Studio name, positioning, story copy |
| `src/data/strengths.ts` | Team strengths / departments |
| `src/data/games.ts` | Games portfolio |
| `src/data/contact.ts` | Contact email, address, CTA |
| `src/data/legal/` | Privacy Policy, Term of Service, Data Deletion |
| `public/images/` | Mascot, logo, local artwork |

## Media / R2

1. Copy `.env.example` to `.env`.
2. Set `PUBLIC_MEDIA_BASE_URL` to your public R2 (or custom domain) base URL.
3. Reference media paths like `/games/cover.png` in data files — they resolve against the base URL when set, otherwise against `public/`.

Do not put R2 API tokens or secrets in frontend code.

## Cloudflare Pages

Dashboard setup (requires your Cloudflare account):

1. Create a Pages project connected to this repo (or upload `dist`).
2. Build command: `npm run build`
3. Output directory: `dist`
4. (Optional) Add `PUBLIC_MEDIA_BASE_URL` as a Pages environment variable.
5. (Optional) Create an R2 bucket, enable a public bucket URL or custom domain, upload game artwork, then set the env var above.

CLI deploy (after `wrangler login`):

```bash
npm run pages:deploy
```
