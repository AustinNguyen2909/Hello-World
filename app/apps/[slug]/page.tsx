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
  return app ? { title: app.title, description: app.description } : {};
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const app = getApp((await params).slug);
  if (!app) notFound();

  const stores = [
    { label: "App Store", url: app.appStore },
    { label: "Google Play", url: app.playStore },
  ].filter((s) => s.url);

  return (
    <div className="stagger mx-auto max-w-[980px] space-y-10 px-4 py-12 text-center sm:px-6 sm:py-20">
      <section className="flex flex-col items-center gap-5">
        <AppIcon app={app} size={88} />
        <div>
          <h1 className="text-display">{app.name}</h1>
          <p className="mt-2 text-tagline font-normal text-muted sm:text-lead">{app.tagline}</p>
        </div>
      </section>

      <p className="mx-auto max-w-[60ch] text-pretty">{app.description}</p>

      <div className="flex flex-wrap justify-center gap-3">
        {stores.length > 0 ? (
          stores.map((s) => (
            <a key={s.label} href={s.url} className="btn">
              Get it on {s.label}
            </a>
          ))
        ) : (
          <span className="text-tagline font-semibold">Coming soon</span>
        )}
      </div>

      {app.screenshots && (
        <div className="mx-auto flex w-fit max-w-full gap-8 overflow-x-auto p-8">
          {app.screenshots.map(({ src, alt }) => (
            <Image key={src} src={src} alt={alt} width={240} height={520} className="rounded-lg shadow-product" />
          ))}
        </div>
      )}

      {app.features && (
        <section>
          <h2 className="text-display">What {app.name} does</h2>
          <ul className="mt-8 grid gap-5 text-left sm:grid-cols-2">
            {app.features.map((f) => (
              <li key={f.title} className="rounded-lg border border-hairline p-6">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-caption text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="flex flex-wrap justify-center gap-x-6 border-t border-hairline pt-4 text-caption text-link">
        {Object.entries(docs).map(([doc, label]) => (
          <Link key={doc} href={`/apps/${app.slug}/${doc}`} className="flex min-h-11 items-center"><span className="link-underline">{label}</span></Link>
        ))}
      </nav>
    </div>
  );
}
