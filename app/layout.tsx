import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ScrollSentinel } from "@/components/ScrollSentinel";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { profile } from "@/content/profile";
import "./globals.css";

// Fallback for non-Apple devices; not preloaded, so Apple devices never download it.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
});

// Runs before first paint so a saved theme never flashes.
const restoreTheme = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — ${profile.role} | ${profile.brand}`, template: `%s | ${profile.brand}` },
  description: profile.intro,
  // "./" resolves to each page's own path. Pages inherit these, and Next fills in their og:title and og:description.
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: profile.brand, locale: "en_US", url: "./" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-body text-ink">
        <ScrollSentinel />
        <header className="site-header pointer-events-none sticky top-0 z-10 text-fine text-white">
          <div className="mx-auto flex h-11 max-w-[980px] items-center justify-between gap-3 px-4 sm:px-6">
            <Link href="/" className="nav-pill flex h-full items-center gap-2 whitespace-nowrap text-body font-semibold"><Image src="/icon.svg" alt="" width={24} height={24} />{profile.brand}</Link>
            <nav className="flex h-full items-center gap-(--nav-gap)">
              <div className="nav-pill nav-links flex h-full items-center gap-4 sm:gap-5">
                <Link href="/apps" className="flex h-full items-center"><span className="link-underline">Apps</span></Link>
                <Link href="/#contact" className="flex h-full items-center"><span className="link-underline">Contact</span></Link>
              </div>
              <div className="nav-theme"><ThemeSwitch /></div>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-parchment py-6 text-fine text-muted">
          <p className="mx-auto max-w-[980px] px-4 sm:px-6">© {new Date().getFullYear()} {profile.brand}</p>
        </footer>
      </body>
    </html>
  );
}
