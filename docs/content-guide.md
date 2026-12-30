# Content guide

All content is in `content/`. After editing, run `npm run dev` to preview or `npm run build` to check.

## `content/profile.ts`
| Field | Used for |
|-------|----------|
| `name`, `role` | Home intro, home page title (`role`) |
| `brand` | Header, footer and browser-tab titles |
| `siteUrl` | Canonical URLs, sitemap, robots. **Set this to your domain** with no trailing slash |
| `email` | Contact links |
| `intro` | Home intro and default meta description |
| `skills` | Tags on the home page |
| `socials` | Links in the Contact section |

## `content/apps.ts`
Your own apps. Each entry creates a landing page and three legal pages.

```ts
{
  slug: "habit-tracker",       // URL part: lowercase, dashes, never change after release
  name: "Habit Tracker",
  title: "Habit Tracker: Simple Daily Habits", // search-result title, about 50 characters
  tagline: "One line pitch.",
  description: "A short paragraph.",  // also the search-result text: put the main point in the first 150 characters
  status: "live",              // or "coming-soon"
  icon: "/apps/habit-tracker/icon.webp",                // optional
  screenshots: [{ src: "/apps/habit-tracker/1.webp", alt: "What the screen shows" }], // optional
  features: [{ title: "Reminders", text: "One sentence." }], // optional
  appStore: "https://apps.apple.com/app/id…",            // optional
  playStore: "https://play.google.com/store/apps/details?id=…", // optional
}
```
- Without an `icon`, the site shows the app's first letter instead.
- Without store links, the app page shows "Coming soon".
- **Never rename a slug after you've submitted its URLs to a store.** The old URLs would return 404.

## `content/apps/<slug>/*.mdx`
These are Markdown files and can include JSX. Write `privacy.mdx`, `terms.mdx` and `support.mdx` for every app. See [adding-an-app.md](adding-an-app.md).

## Images
Put them in `public/apps/<slug>/` and refer to them as `/apps/<slug>/file.webp`.
- Icon: square WebP, 256×256 (shown at up to 88×88).
- Screenshots: portrait WebP phone images; they're shown at 240×520. Export them about 720px wide: images are served as they are, not resized.

The site's own logo is `app/icon.svg`. `app/favicon.ico`, `app/apple-icon.png`, `app/opengraph-image.png` (link previews), `public/logo.png` (1024px: search engines, social avatars) and `public/logo-512.png` (512px, spare) are exports of it: replace them all if the logo changes.
