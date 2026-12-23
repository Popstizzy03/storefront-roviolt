# Roviolt — Ecosystem Storefront

The central landing page for [roviolt.com](https://roviolt.com): a connected ecosystem of
learning, AI tools, and unified identity.

- **Academy Roviolt** — https://academy.roviolt.com (Early Testing / Available Now)
- **AI Roviolt** — https://ai.roviolt.com (In Active Build / Early Access)
- **Roviolt ID** — https://auth.roviolt.com (Core Infrastructure)

## Stack

- [Astro 7](https://docs.astro.build) with static output (`output: 'static'`)
- TypeScript strict mode
- Tailwind CSS v4 via `@tailwindcss/vite` with semantic design tokens
- `@astrojs/sitemap` + `robots.txt`
- Cloudflare Workers/Pages-ready static assets (`wrangler.jsonc`, `public/_headers`)

## Features

- Sticky glassmorphic header with anchor navigation, scroll-progress line, accessible theme toggle, and an animated full-screen overlay mobile menu
- Light / dark / system theme with a zero-flicker inline bootstrap script (`localStorage` key: `theme`)
- Editorial layout with a big-type hero, simple ecosystem product rows, dual-audience section, trust columns, and dark footer CTA
- Lightweight canvas hero background: metallic fingerprint ridges with travelling electric arcs (honours `prefers-reduced-motion`, pauses off-screen, recolours with the theme)
- Edge-to-edge ROVIOLT footer watermark with a metallic fade, cursor spotlight, and animated indigo/sky shimmer (honours `prefers-reduced-motion`)
- Copyright and hero years update automatically in the browser via `[data-current-year]` (with build-time fallback)
- Self-hosted Epilogue (display) and Mona Sans (body) fonts
- Reusable `<SEOHead />` component: canonical, robots, Open Graph, Twitter cards, and JSON-LD
  (`@graph` with `Organization` and `WebSite` schemas for Roviolt and its subdomains)
- Custom Roviolt brand mark, full favicon set, web app manifest, and generated Open Graph image
- Minimal client-side JS (theme, mobile nav with focus trap, active section highlighting)

## Project Structure

```text
/
├── public/
│   ├── _headers
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   ├── fonts/
│   │   ├── epilogue/
│   │   └── mona-sans/
│   ├── og-image.png
│   ├── robots.txt
│   └── site.webmanifest
├── src/
│   ├── components/
│   │   ├── AudienceStrip.astro
│   │   ├── EcosystemGrid.astro
│   │   ├── Footer.astro
│   │   ├── FooterWatermark.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Icon.astro
│   │   ├── Logo.astro
│   │   ├── SEOHead.astro
│   │   └── TrustStrip.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── privacy.astro
│   │   └── terms.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── tsconfig.json
└── wrangler.jsonc
```

## Commands

| Command         | Action                                       |
| :-------------- | :------------------------------------------- |
| `pnpm install`  | Install dependencies                         |
| `pnpm dev`      | Start the dev server at `localhost:4321`     |
| `pnpm build`    | Build the static production site to `dist/`  |
| `pnpm preview`  | Preview the production build locally         |
| `pnpm astro ...`| Run Astro CLI commands                       |

## Deployment (Cloudflare)

The build is fully static. Deploy `dist/` to Cloudflare Workers static assets or Cloudflare
Pages:

```sh
pnpm deploy                # runs pnpm build, then npx wrangler deploy
```

Or run them separately:

```sh
pnpm build
npx wrangler deploy        # uses wrangler.jsonc -> ./dist
```

For Cloudflare Workers Builds, set the **Build command** to `pnpm build` and keep the
**Deploy command** as `npx wrangler deploy` (or use `pnpm deploy`). Because `dist/` is
gitignored, `wrangler deploy` will fail with a missing directory if the build command is empty.

Or connect the repository to Cloudflare Pages with build command `pnpm build` and output
directory `dist`.

## Editing Theme Tokens

Semantic design tokens live in `src/styles/global.css` under `:root` (light) and
`html[data-theme="dark"]` (dark), then are exposed to Tailwind via `@theme inline`. Theme
preference is stored in `localStorage` under the key `theme` (`light`, `dark`, or `system`).
