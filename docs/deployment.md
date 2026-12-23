# Deployment: Cloudflare Pages

```
git push to main ──▶ Cloudflare Pages runs `npx next build` ──▶ out/ served from Cloudflare's network
```
The site is a static export: plain files, with no server to run and no secrets to set.

## One-time setup
1. Push this repo to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo. (Menu names may differ slightly.)
3. Use these build settings:

   | Setting | Value |
   |---------|-------|
   | Framework preset | Next.js (Static HTML Export) |
   | Production branch | `main` |
   | Build command | `npx next build` |
   | Build output directory | `out` |
   | Environment variables | none (`.nvmrc` sets the Node version) |

4. Deploy, then check `/apps` and one `/apps/<slug>/privacy` page on `https://<project>.pages.dev`.

## Add the domain
1. Add the domain to the **same Cloudflare account** and change the nameservers at your registrar to the ones Cloudflare gives you.
2. In the Pages project, open **Custom domains → Set up a domain** and enter it. Cloudflare creates the DNS record. Don't add the CNAME by hand first: that causes error 522.
3. Repeat for `www.<domain>` if you want it.
4. Set `siteUrl` in `content/profile.ts` to `https://<domain>` and push.

Give the app stores URLs on your own domain, not on `pages.dev`, so they never have to change.

## Update
Push to `main`. Other branches get their own preview URL.

## Roll back
In the Pages project, open **Deployments**, pick a good one and choose **Rollback**. Then revert the bad commit, or the next push will deploy it again.

## Test locally
```bash
npm run build
npx wrangler pages dev out    # serves out/ the way Cloudflare Pages does
```

## Troubleshooting
| Symptom | Cause / fix |
|---------|-------------|
| Build fails with `Cannot find module '@/content/apps/…'` | An app is missing one of its three legal pages. See [adding-an-app.md](adding-an-app.md) |
| Build fails with `force-static … not configured` | A new metadata route needs `export const dynamic = "force-static"`, like `app/sitemap.ts` |
| Error 522 on the domain | The domain wasn't added under **Custom domains** in the Pages project |
| Sitemap shows the wrong domain | `siteUrl` in `content/profile.ts` hasn't been updated |
