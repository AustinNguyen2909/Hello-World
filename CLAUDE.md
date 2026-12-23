# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio and app hub for an indie mobile developer. It has a portfolio home page, plus a landing page and privacy/terms/support pages for each app, served at stable URLs (`/apps/<slug>/privacy` etc.) that get pasted into App Store Connect and the Play Console.

## Commands
```bash
npm run dev      # http://localhost:3000
npm run build    # the main check: type-checks and pre-renders every route
npm run lint
npx wrangler dev   # serve the built site the way Cloudflare does
```
There is no test suite. `npm run build` is the verification step.

## Next.js version
This is Next.js 16.5 (React 19.3, Tailwind 4). APIs differ from older versions. Read the bundled docs in `node_modules/next/dist/docs/` before using an unfamiliar API (see `AGENTS.md`, which `next dev` regenerates).
- `cacheComponents` is **deliberately off**: it removes `dynamicParams`, which the app routes rely on. Don't re-enable it.
- Use the global `PageProps<"/route">` / `LayoutProps<"/">` types, and remember that `params` is a Promise.

## Architecture
Everything is static and data-driven. There is no DB, API or CMS.
- `content/apps.ts` is the single source of truth for apps. Its `apps` array drives `generateStaticParams` in `app/apps/[slug]/page.tsx` and `app/apps/[slug]/[doc]/page.tsx`, plus `app/sitemap.ts` and the app cards. `docs` there defines which legal pages exist (privacy/terms/support).
- The legal pages are MDX files at `content/apps/<slug>/<doc>.mdx`, loaded by a dynamic `import()` in the `[doc]` route. A missing file **intentionally fails the build**, so a URL already submitted to a store can never ship broken. `content/apps/_template/` is the copy-source for new apps and is not routed.
- Both dynamic routes set `dynamicParams = false`, so unknown slugs and docs return 404.
- `content/profile.ts` (including `siteUrl`, used for `metadataBase`, sitemap and robots) holds the portfolio data.
- `mdx-components.tsx` (required by `@next/mdx`) styles the MDX content. There's no typography plugin.
- Adding an app should never need code changes: one entry in `content/apps.ts`, a copied MDX folder, and images in `public/apps/<slug>/`.

## Deployment
`output: "export"` → static files in `out/`, built on every push to `main` and uploaded to Cloudflare Workers as static assets by `npx wrangler deploy` (config: `wrangler.jsonc`; `.nvmrc` pins Node). `name` in `wrangler.jsonc` must match the Worker in the dashboard. There is no server at runtime: no route handlers that read the request, server actions, redirects/headers in `next.config.ts`, or image optimization. Metadata routes need `export const dynamic = "force-static"`.

## Constraints
- Never rename an existing app `slug`: its URLs are registered with the app stores.
- Keep dependencies minimal. MDX is the only addition beyond the `create-next-app` scaffold.

Full docs: `docs/architecture.md`, `docs/content-guide.md`, `docs/adding-an-app.md`, `docs/deployment.md`.
