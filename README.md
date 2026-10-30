# Portfolio + App Hub

The personal site of an indie mobile developer (7+ years building iOS and Android apps). It does two things:

- **Portfolio:** about me, my skills, and past and client projects.
- **App hub:** a landing page for every app I build, plus the **privacy policy, terms and support** pages that App Store and Google Play require, at stable URLs:
  `https://<domain>/apps/<slug>` · `/privacy` · `/terms` · `/support`

Built with Next.js 16, Tailwind CSS 4 and MDX. It's fully static, self-hosted on a VPS with Docker, and exposed through a Cloudflare Tunnel.

## Quick start
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # also checks that every app has all its legal pages
```

## Docs
| Doc | What's inside |
|-----|---------------|
| [Architecture](docs/architecture.md) | Stack, folder layout, routes, design decisions |
| [Content guide](docs/content-guide.md) | Editing profile, projects, apps and images |
| [Adding an app](docs/adding-an-app.md) | Step-by-step, plus which URL goes in which store field |
| [Deployment](docs/deployment.md) | VPS + Cloudflare Tunnel setup, updates, rollback, troubleshooting |

## Common edits
| I want to… | Edit |
|------------|------|
| Change my bio, skills or links | `content/profile.ts` |
| Add a past project | `content/projects.ts` |
| Add an app | `content/apps.ts` + `content/apps/<slug>/` ([guide](docs/adding-an-app.md)) |
| Change the look of the legal pages | `mdx-components.tsx` |
