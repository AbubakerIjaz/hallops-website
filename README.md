# HallOps Website

Marketing site for **HallOps** — SEO-optimized Next.js App Router site that explains every product feature with product screenshot mockups.

## Run

```bash
cd hallops-website
npm install
npm run dev
```

Open http://localhost:3000

## Env

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:5173
```

Set `NEXT_PUBLIC_SITE_URL` to your production domain for correct canonical URLs, Open Graph, sitemap, and robots.

## SEO included

- Metadata API (title template, description, keywords)
- Open Graph + Twitter cards
- `sitemap.xml` and `robots.txt`
- JSON-LD: Organization + SoftwareApplication + breadcrumbs
- Semantic headings, canonical URLs, static feature routes

## Pages

- `/` — landing (hero, core/advanced features, architecture, CTA)
- `/features` — full catalog with screenshots
- `/features/[slug]` — deep dive per module
- `/contact` — inquiry form / channels
