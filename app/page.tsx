import Link from "next/link";
import { AppCard } from "@/components/AppCard";
import { PhoneMockup } from "@/components/PhoneMockup";
import { Reveal } from "@/components/Reveal";
import { apps } from "@/content/apps";
import { profile } from "@/content/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${profile.siteUrl}/#website`, name: profile.brand, url: profile.siteUrl, publisher: { "@id": `${profile.siteUrl}/#organization` } },
    { "@type": "Organization", "@id": `${profile.siteUrl}/#organization`, name: profile.brand, url: profile.siteUrl, logo: `${profile.siteUrl}/logo.png`, founder: { "@id": `${profile.siteUrl}/#person` } },
    { "@type": "Person", "@id": `${profile.siteUrl}/#person`, name: profile.name, jobTitle: profile.role, url: profile.siteUrl, knowsAbout: profile.skills, sameAs: profile.socials.map((s) => s.url) },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="overflow-hidden py-12 text-center sm:py-20">
        <div className="mx-auto max-w-[980px] items-center gap-12 px-6 md:flex md:text-left">
          <div className="stagger flex-1">
            <p className="text-tagline font-semibold">{profile.role}</p>
            <h1 className="mt-2 text-hero text-balance">{profile.name}</h1>
            <p className="mx-auto mt-4 max-w-[50ch] text-pretty md:mx-0 text-muted sm:text-tagline sm:font-normal">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link href="/apps" className="btn">See my apps</Link>
              <a href="#contact" className="btn btn-ghost">Get in touch</a>
            </div>
          </div>
          <div className="mt-16 shrink-0 md:mt-0"><PhoneMockup /></div>
        </div>
      </section>

      <section aria-label="Skills" className="bg-tile py-12 text-tagline font-semibold text-white">
        <div className="marquee">
          <div className="marquee-track">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy}>
                {profile.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-parchment py-12 sm:py-20">
        <div className="mx-auto max-w-[980px] px-4 sm:px-6">
          <Reveal className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="text-display">My apps</h2>
            <Link href="/apps" className="link-underline text-link">All apps</Link>
          </Reveal>
          <Reveal className="grid gap-5 sm:grid-cols-2">
            {apps.map((app) => <AppCard key={app.slug} app={app} />)}
          </Reveal>
        </div>
      </section>

      <section id="contact" className="bg-tile px-6 py-12 text-center text-white sm:py-20">
        <Reveal className="">
          <h2 className="text-display text-balance">Have an app in mind? Let’s talk.</h2>
          <a href={`mailto:${profile.email}`} className="btn mt-6 break-all">{profile.email}</a>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.url} className="group inline-flex min-h-11 items-center gap-1 text-link-on-dark">
                  <span className="link-underline">{s.label}</span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
