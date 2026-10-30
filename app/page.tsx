import Link from "next/link";
import { AppCard } from "@/components/AppCard";
import { apps } from "@/content/apps";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <div className="space-y-16">
      <section className="pt-12 pb-4 sm:pt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
          <span className="mr-2 inline-block size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {profile.role}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-balance sm:text-6xl">{profile.name}</h1>
        <p className="mt-6 max-w-[60ch] text-lg leading-8 text-pretty text-foreground/70">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/apps"
            className="rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            See my apps →
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg border border-foreground/15 px-5 py-2.5 text-sm font-medium transition-colors hover:bg-foreground/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Get in touch
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-4 gap-y-2 border-t border-foreground/10 pt-6 font-mono text-xs text-foreground/50">
          {profile.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">My apps</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {apps.map((app) => <AppCard key={app.slug} app={app} />)}
        </div>
      </section>

      <section id="projects">
        <h2 className="mb-4 text-xl font-semibold">Projects</h2>
        <ul className="space-y-6">
          {projects.map((p) => (
            <li key={p.title}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-semibold">
                  {p.url ? <a href={p.url} className="underline underline-offset-4">{p.title}</a> : p.title}
                </h3>
                <span className="text-sm text-foreground/60">{p.year}</span>
              </div>
              <p className="text-sm text-foreground/60">{p.role} · {p.stack.join(", ")}</p>
              <p className="mt-1 leading-7 text-foreground/80">{p.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Contact</h2>
        <p className="text-foreground/80">
          Email <a href={`mailto:${profile.email}`} className="underline underline-offset-4">{profile.email}</a>
          {profile.socials.map((s) => (
            <span key={s.label}> · <a href={s.url} className="underline underline-offset-4">{s.label}</a></span>
          ))}
        </p>
      </section>
    </div>
  );
}
