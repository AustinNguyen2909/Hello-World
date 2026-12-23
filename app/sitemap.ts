import type { MetadataRoute } from "next";
import { apps, docs } from "@/content/apps";
import { profile } from "@/content/profile";

export const dynamic = "force-static"; // required by output: "export"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/apps", ...apps.flatMap((a) => [`/apps/${a.slug}`, ...Object.keys(docs).map((d) => `/apps/${a.slug}/${d}`)])];
  return paths.map((p) => ({ url: `${profile.siteUrl}${p}` }));
}
