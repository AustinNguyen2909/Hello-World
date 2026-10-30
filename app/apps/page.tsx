import type { Metadata } from "next";
import { AppCard } from "@/components/AppCard";
import { apps } from "@/content/apps";

export const metadata: Metadata = { title: "Apps" };

export default function AppsPage() {
  return (
    <div className="pt-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Apps</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {apps.map((app) => <AppCard key={app.slug} app={app} />)}
      </div>
    </div>
  );
}
