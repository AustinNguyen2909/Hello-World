# Adding a new app

## 1. Register it
Add an entry to `content/apps.ts` (fields are explained in [content-guide.md](content-guide.md)).

## 2. Create its legal pages
```bash
cp -r content/apps/_template content/apps/<slug>
```
In the three files, replace these placeholders:

| Placeholder | Replace with |
|-------------|--------------|
| `APP_NAME` | App name |
| `DEVELOPER_NAME` | Your name or company |
| `CONTACT_EMAIL` | Support email |
| `YYYY-MM-DD` | Date of this version |

Then **edit the content to match the app:**
- `privacy.mdx`: list every SDK that collects data (Firebase Analytics or Crashlytics, AdMob, RevenueCat, Sentry…) and link to each one's privacy policy. It must match the App Store privacy labels and the Play Data safety form.
- `terms.mdx`: describe subscriptions or in-app purchases if the app has them.
- `support.mdx`: an FAQ for real user questions.

> The template is a starting point, not legal advice.

## 3. Add assets
Put the icon and screenshots in `public/apps/<slug>/`, then set `icon` and `screenshots` in the entry.

## 4. Check
```bash
npm run build
```
The build fails with `Cannot find module '@/content/apps/<slug>/<doc>.mdx'` if any of the three files is missing.

## 5. Deploy and submit
After deploying (see [deployment.md](deployment.md)), use:

| Store field | URL |
|-------------|-----|
| App Store Connect → Privacy Policy URL | `https://<domain>/apps/<slug>/privacy` |
| App Store Connect → Support URL | `https://<domain>/apps/<slug>/support` |
| App Store Connect → Marketing URL | `https://<domain>/apps/<slug>` |
| Play Console → Privacy policy | `https://<domain>/apps/<slug>/privacy` |
| Play Console → Website | `https://<domain>/apps/<slug>` |

## 6. When it goes live
Add the `appStore` / `playStore` links, set `status: "live"`, and deploy again.
