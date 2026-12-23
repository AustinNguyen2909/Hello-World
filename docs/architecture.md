# Architecture

## Purpose
This site has two jobs:
1. **Portfolio:** who I am, my skills, and how to contact me.
2. **App hub:** a permanent page for each app I ship, with the URLs that App Store Connect and the Google Play Console require (privacy policy, terms, support).

## Stack
| Part | Choice | Why |
|------|--------|-----|
| Framework | Next.js 16 (App Router, TypeScript) | React, file-based routes, static pre-rendering |
| Styling | Tailwind CSS 4 | Utilities in the markup; animations are plain CSS in `app/globals.css`; colors are `light-dark()` tokens from `DESIGN.md`; the theme follows the OS unless the visitor picks one |
| Long text | `@next/mdx` | Legal and support pages are written in Markdown, not code |
| Output | `output: "export"` → static files in `out/` | No server to run or patch |
| Hosting | Cloudflare Workers static assets (`wrangler.jsonc`) | Builds on every push to `main`; HTTPS and CDN included |

There is no database, CMS or API. All content lives in the repo and is rendered to static HTML at build time.

## Folder layout
```
app/                         Routes (Next.js App Router)
  layout.tsx                 Header, footer, site-wide metadata
  page.tsx                   Home: intro, skills, apps, contact
  apps/page.tsx              List of all apps
  apps/[slug]/page.tsx       One app's landing page
  apps/[slug]/[doc]/page.tsx One app's privacy / terms / support page
  not-found.tsx              404 page
  sitemap.ts, robots.ts      Generated /sitemap.xml and /robots.txt
components/AppCard.tsx       App icon + card (shared by home and /apps)
components/ThemeSwitch.tsx   Light / System / Dark control in the header
components/PhoneMockup.tsx   Decorative animated phone in the home hero
content/                     ALL editable content (see content-guide.md)
mdx-components.tsx           Styles for headings, paragraphs and links in .mdx pages
public/apps/<slug>/          App icons and screenshots
wrangler.jsonc               Cloudflare deploy config (uploads out/)
.nvmrc                       Node version for the Cloudflare build
```

## Routes
| URL | Source | Notes |
|-----|--------|-------|
| `/` | `app/page.tsx` | |
| `/apps` | `app/apps/page.tsx` | |
| `/apps/<slug>` | `app/apps/[slug]/page.tsx` | One per entry in `content/apps.ts` |
| `/apps/<slug>/privacy` `/terms` `/support` | `app/apps/[slug]/[doc]/page.tsx` | Renders `content/apps/<slug>/<doc>.mdx` |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | Use `profile.siteUrl` |

Every route is pre-rendered at build time with `generateStaticParams`. `dynamicParams = false` makes unknown slugs or docs return 404 in development; on Cloudflare, any URL without a file gets `404.html`.

## Design decisions
- **Adding an app needs no code.** The app list (`content/apps.ts`) drives the routes, the sitemap and the cards on the home page.
- **A missing legal page fails the build.** The doc page imports `content/apps/<slug>/<doc>.mdx`, so if a file is missing, `next build` stops with `Cannot find module`. This keeps you from shipping a broken privacy URL that a store has already been given.
- **Cache Components is turned off.** The scaffold enabled `cacheComponents`, which removes the `dynamicParams` option in Next 16. The site is fully static, so that cache isn't needed.
- **The theme lives on `<html data-theme>`.** No attribute means "follow the OS". The choice is kept in `localStorage`, and a small inline script in `app/layout.tsx` restores it before first paint so the page never flashes the wrong theme.
- **Only one extra dependency, MDX.** There's no typography plugin; `mdx-components.tsx` styles the few elements the legal pages use.

## Not built (yet)
Blog, CMS or admin UI, contact form backend (the site uses `mailto:`), analytics, i18n, `app-ads.txt` (needed only if you add AdMob), and official store badge images.
