import type { Metadata } from "next";
import { AppCard } from "@/components/AppCard";
import { apps } from "@/content/apps";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "iOS & Android Apps",
  description: `Mobile apps designed and built by ${profile.name}: ${apps.map((a) => a.name).join(", ")}. See what each one does and get support.`,
};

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
