import type { Metadata } from "next";
import { AppCard } from "@/components/AppCard";
import { apps } from "@/content/apps";

export const metadata: Metadata = { title: "Apps" };

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-[980px] px-4 py-12 sm:px-6 sm:py-20">
      <h1 className="mb-8 text-display">Apps</h1>
      <div className="stagger grid gap-5 sm:grid-cols-2">
        {apps.map((app) => <AppCard key={app.slug} app={app} />)}
      </div>
    </div>
  );
}
