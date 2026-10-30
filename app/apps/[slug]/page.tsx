import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppCard";
import { apps, docs, getApp } from "@/content/apps";

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const app = getApp((await params).slug);
  return app ? { title: app.name, description: app.tagline } : {};
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const stores = [
    { label: "App Store", url: app.appStore },
    { label: "Google Play", url: app.playStore },
  ].filter((s) => s.url);

  return (
    <div className="space-y-10 pt-8">
      <section className="flex items-center gap-5">
        <AppIcon app={app} size={88} />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{app.name}</h1>
          <p className="text-foreground/70">{app.tagline}</p>
        </div>
      </section>

      <p className="leading-7 text-foreground/80">{app.description}</p>

      <div className="flex flex-wrap gap-3">
        {stores.length > 0 ? (
          stores.map((s) => (
            <a key={s.label} href={s.url} className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background">
              Get it on {s.label}
            </a>
          ))
        ) : (
          <span className="rounded-lg bg-foreground/10 px-4 py-2 text-sm">Coming soon</span>
        )}
      </div>

      {app.screenshots && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {app.screenshots.map((src) => (
            <Image key={src} src={src} alt={`${app.name} screenshot`} width={240} height={520} className="rounded-xl" />
          ))}
        </div>
      )}

      <nav className="flex gap-5 border-t border-foreground/10 pt-6 text-sm text-foreground/70">
        {Object.entries(docs).map(([doc, label]) => (
          <Link key={doc} href={`/apps/${app.slug}/${doc}`}>{label}</Link>
        ))}
      </nav>
    </div>
  );
}
