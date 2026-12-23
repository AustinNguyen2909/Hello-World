import Image from "next/image";
import Link from "next/link";
import type { App } from "@/content/apps";

export function AppIcon({ app, size }: { app: App; size: number }) {
  if (app.icon) return <Image src={app.icon} alt="" width={size} height={size} className="rounded-lg" />;
  return (
    <div style={{ width: size, height: size }} className="flex shrink-0 items-center justify-center rounded-lg bg-ink/10 text-tagline font-semibold">
      {app.name[0]}
    </div>
  );
}

export function AppCard({ app }: { app: App }) {
  return (
    <Link href={`/apps/${app.slug}`} className="group flex items-center gap-4 rounded-lg border border-hairline bg-canvas p-6 transition-[scale] duration-200 active:scale-95">
      <AppIcon app={app} size={56} />
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">
          {app.name}
          {app.status === "coming-soon" && <span className="ml-2 text-caption font-normal text-muted">Coming soon</span>}
        </h3>
        <p className="text-caption text-muted">{app.tagline}</p>
      </div>
      <span aria-hidden="true" className="text-link transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
