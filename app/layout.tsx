import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — ${profile.role}`, template: `%s | ${profile.name}` },
  description: profile.intro,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-4 sm:px-6">
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="font-semibold">{profile.name}</Link>
          <nav className="flex gap-5 text-sm text-foreground/70">
            <Link href="/#projects">Projects</Link>
            <Link href="/apps">Apps</Link>
            <a href={`mailto:${profile.email}`}>Contact</a>
          </nav>
        </header>
        <main className="flex-1 pb-16">{children}</main>
        <footer className="border-t border-foreground/10 py-6 text-sm text-foreground/60">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </body>
    </html>
  );
}
