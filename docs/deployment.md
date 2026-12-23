# Deployment: Cloudflare Workers (static assets)

```
git push to main ──▶ Cloudflare runs `npm run build` ──▶ `npx wrangler deploy` uploads out/ to Cloudflare's network
```
The site is a static export: plain files, with no server to run and no secrets to set. `wrangler.jsonc` tells Cloudflare to upload `out/` and to show `404.html` for unknown URLs.

## One-time setup
1. Push this repo to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create**, connect the repo as a **Worker**, and name it `hello-world`. For another name, change `name` in `wrangler.jsonc` to match. (Menu names may differ slightly.)
3. Use these build settings:

   | Setting | Value |
   |---------|-------|
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Environment variables | none (`.nvmrc` sets the Node version) |

4. Deploy, then check `/apps` and one `/apps/<slug>/privacy` page on the `workers.dev` URL.

## Add the domain
1. Add the domain to the **same Cloudflare account** and change the nameservers at your registrar to the ones Cloudflare gives you.
2. In the Worker, open **Settings → Domains & Routes → Add → Custom domain** and enter it. Cloudflare creates the DNS record and certificate.
3. Repeat for `www.<domain>` if you want it.
4. Set `siteUrl` in `content/profile.ts` to `https://<domain>` and push.
5. Once the domain works, add `"workers_dev": false` to `wrangler.jsonc` so search engines see only one copy of the site, then submit `https://<domain>/sitemap.xml` in Google Search Console.

Give the app stores URLs on your own domain, not on `workers.dev`, so they never have to change.

## Update
Push to `main`.

## Roll back
In the Worker, open **Deployments**, pick a good version and roll back to it. Then revert the bad commit, or the next push will deploy it again.

## Test locally
```bash
npm run build
npx wrangler dev                 # serves out/ the way Cloudflare does
npx wrangler deploy --dry-run    # checks the deploy without publishing
```

## Troubleshooting
| Symptom | Cause / fix |
|---------|-------------|
| Build fails with `Cannot find module '@/content/apps/…'` | An app is missing one of its three legal pages. See [adding-an-app.md](adding-an-app.md) |
| Build fails with `force-static … not configured` | A new metadata route needs `export const dynamic = "force-static"`, like `app/sitemap.ts` |
| Deploy log mentions OpenNext or `pages-manifest.json` | Wrangler didn't find `wrangler.jsonc` and assumed a Next.js server. Check that the file is committed at the repo root |
| Sitemap shows the wrong domain | `siteUrl` in `content/profile.ts` hasn't been updated |
