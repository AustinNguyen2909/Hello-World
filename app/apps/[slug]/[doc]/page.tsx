import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apps, docs, getApp, type Doc } from "@/content/apps";

const descriptions: Record<Doc, (name: string) => string> = {
  privacy: (name) => `How ${name} handles your information: what it collects, where it is stored and how to delete it.`,
  terms: (name) => `The terms that apply when you download and use ${name} on iOS or Android.`,
  support: (name) => `Get help with ${name}: answers to common questions and how to contact the developer.`,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.flatMap((a) => Object.keys(docs).map((doc) => ({ slug: a.slug, doc })));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]/[doc]">): Promise<Metadata> {
  const { slug, doc } = await params;
  const app = getApp(slug);
  return app && doc in docs ? { title: `${docs[doc as Doc]} — ${app.name}`, description: descriptions[doc as Doc](app.name) } : {};
}

export default async function DocPage({ params }: PageProps<"/apps/[slug]/[doc]">) {
  const { slug, doc } = await params;
  const app = getApp(slug);
  if (!app || !(doc in docs)) notFound();

  // Missing .mdx fails the build, so a store-linked URL can never 404.
  const { default: Content } = await import(`@/content/apps/${slug}/${doc}.mdx`);
  return (
    <article className="stagger mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-20">
      <Link href={`/apps/${slug}`} className="link-underline text-caption text-link">← {app.name}</Link>
      <div className="mt-4"><Content /></div>
    </article>
  );
}
