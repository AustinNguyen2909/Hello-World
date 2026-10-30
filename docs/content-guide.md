# Content guide

All content is in `content/`. After editing, run `npm run dev` to preview or `npm run build` to check.

## `content/profile.ts`
| Field | Used for |
|-------|----------|
| `name`, `role` | Header, home intro, page titles |
| `siteUrl` | Canonical URLs, sitemap, robots. **Set this to your domain** with no trailing slash |
| `email` | Contact links |
| `intro` | Home intro and default meta description |
| `skills` | Tags on the home page |
| `socials` | Links in the Contact section |

## `content/projects.ts`
Past, client and employer work, shown on the home page in the order listed (put the newest first).

```ts
{
  title: "Banking App for X",
  role: "Lead Mobile Developer",
  year: "2023",
  stack: ["Flutter", "Firebase"],
  description: "What it is, what you did, the result (users, rating, speed-up…).",
  url: "https://…",          // optional: store link or case study
}
```
For NDA work, leave out `url` and keep client names generic.

## `content/apps.ts`
Your own apps. Each entry creates a landing page and three legal pages.

```ts
{
  slug: "habit-tracker",       // URL part: lowercase, dashes, never change after release
  name: "Habit Tracker",
  tagline: "One line pitch.",
  description: "A short paragraph.",
  status: "live",              // or "coming-soon"
  icon: "/apps/habit-tracker/icon.png",                 // optional
  screenshots: ["/apps/habit-tracker/1.png"],            // optional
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
Put them in `public/apps/<slug>/` and refer to them as `/apps/<slug>/file.png`.
- Icon: square PNG, 512×512 or larger.
- Screenshots: portrait phone images; they're shown at 240×520.
