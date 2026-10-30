import Image from "next/image";
import Link from "next/link";
import type { App } from "@/content/apps";

export function AppIcon({ app, size }: { app: App; size: number }) {
  if (app.icon) return <Image src={app.icon} alt="" width={size} height={size} className="rounded-2xl" />;
  return (
    <div style={{ width: size, height: size }} className="flex shrink-0 items-center justify-center rounded-2xl bg-foreground/10 text-xl font-semibold">
      {app.name[0]}
    </div>
  );
}

export function AppCard({ app }: { app: App }) {
  return (
    <Link href={`/apps/${app.slug}`} className="flex gap-4 rounded-xl border border-foreground/10 p-4 hover:bg-foreground/5">
      <AppIcon app={app} size={56} />
      <div>
        <h3 className="font-semibold">
          {app.name}
          {app.status === "coming-soon" && <span className="ml-2 text-xs font-normal text-foreground/60">Coming soon</span>}
        </h3>
        <p className="text-sm text-foreground/70">{app.tagline}</p>
      </div>
    </Link>
  );
}
