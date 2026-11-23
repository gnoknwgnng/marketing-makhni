# Marketing Makhni website

Marketing site for Marketing Makhni, a marketing and PR agency in Noida.

## Stack

- Vite 6, React 19, TypeScript and React Router 6 (single-page app)
- Bootstrap and the converted theme CSS, loaded as static files from `public/assets/css` (see `index.html`)
- GSAP for scroll and text effects (`src/shared/effects`)
- Hosted on Vercel, with `@vercel/analytics`

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run typecheck` | `tsc` for the app (`tsconfig.json`) and for `vite.config.ts` (`tsconfig.node.json`) |
| `npm run build` | Typecheck, `vite build`, then `scripts/prerender-head.mjs` (see below) |
| `npm run preview` | Serves the built `dist/` |
| `npm run lint` / `npm run lint:fix` | ESLint over the whole repo, including `scripts/` |

The build fails on any type error.

## Where things live

- `src/App.tsx`: every route. The real pages are `/`, `/about`, `/services`, `/services/:slug`, `/portfolio`, `/portfolio/:id`, `/blogs`, `/blogs/:slug`, `/contact` and `/careers`.
- `src/pages`: one component per page. `src/shared` holds the sections, header, footer, menus, services bar and effects.
- `src/data`: all content. Services (`services.ts`), portfolio (`portfolio.json`, `portfolio.ts`), blog posts (`blog.ts`), team (`team.json`, `team.ts`), FAQs (`faq.ts`), and contact details and social links (`site.ts`).
- `docs/company-research.md`: verified company facts with sources. Site copy and structured data must only use facts from it. Never publish the registered office, the CIN or a phone number.
- `src/seo`: page meta (`PageMeta.tsx`), the route list used for prerendering and the sitemap (`routes.ts`), the site URL (`site.ts`) and JSON-LD (`structuredData.ts`, `OrganizationJsonLd.tsx`, `JsonLd.tsx`).
- `public/`: static files served as-is (`/assets/css`, `/assets/imgs`, `/assets/fonts`, `/scripts/theme-init.js`, `robots.txt`, `og-image.jpg`).

## Owner-protected files

The owner wrote these home page sections. Do not change them without asking:

- `src/shared/sections/index-1/Section1.tsx`
- `src/shared/sections/index-1/Section2.tsx`
- `src/shared/sections/index-1/Section4.tsx`
- `src/shared/sections/index-1/Section5.tsx`
- `src/shared/sections/index-1/Section7.tsx`

The services hover bar stays fixed at the bottom of the viewport and lingers for 10 seconds. The owner asked for this, so keep it.

## SEO and the site URL

`VITE_SITE_URL` sets the site address used for canonicals, `og:url`, `og:image`, the sitemap and JSON-LD. Use no trailing slash. If it is not set, it falls back to `https://marketing-makhni-ten.vercel.app` (`src/seo/site.ts`). The domain is not decided yet. Once it is, set the variable in the Vercel project settings, or in a local `.env` file, and rebuild.

After `vite build`, `scripts/prerender-head.mjs` reads `dist/index.html` and writes `dist/<path>/index.html` for every route in `src/seo/routes.ts`. Each copy carries that page's title, description, canonical, Open Graph and Twitter tags, so link previews and crawlers get the right card without running JS. Only the `<head>` changes. The script also removes the home hero preload from the other pages, writes `dist/sitemap.xml` and adds a `Sitemap:` line to `dist/robots.txt`. To build into another folder, run `node scripts/prerender-head.mjs --outDir <dir>`.

When you add or rename a static page, or change the title or description it passes to `<PageMeta>`, update `src/seo/routes.ts` to match. Services, portfolio projects and blog posts are picked up from `src/data` automatically.

## Vercel config (`vercel.json`)

- **Redirects:** old theme and alias URLs return a permanent redirect (308) to the real page. Examples: `/about-2` goes to `/about`, `/services-2` to `/services`, `/portfolio-3` to `/portfolio`, `/archive` to `/blogs` and `/contact-1` to `/contact`. Also covered: `/portfolio-1`, `/portfolio-2`, `/portfolio-details*`, `/blog-details*`, `/archive-1`, `/archive-2`, `/services-details`, `/team`, `/team-details`, `/pricing` and `/faqs`. `src/App.tsx` keeps client-side `<Navigate>` fallbacks for the dev server.
- **Headers:** hashed build files in `/static/*` are cached for a year (`immutable`). `/assets/imgs`, `/assets/fonts` and `/assets/scripts` are cached for a week, and `/assets/css` for an hour. HTML uses Vercel's default, which is no cache. Files in `public/assets` keep their names when edited, so a changed image can take up to a week to reach repeat visitors. To ship one sooner, give it a new file name.
- **Rewrites:** paths that have no prerendered file fall back to `/index.html`, and React Router handles them. This covers unknown paths, which show the in-app 404 page.
