// Your own apps. Each slug needs content/apps/<slug>/{privacy,terms,support}.mdx (copy _template).
export type App = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "live" | "coming-soon";
  icon?: string; // e.g. "/apps/<slug>/icon.png"
  screenshots?: string[];
  appStore?: string;
  playStore?: string;
};

export const apps: App[] = [
  {
    slug: "colly",
    name: "Colly",
    tagline: "A private baby journal.",
    description:
      "A calm diary for your baby’s first years. Save notes, photos, voice notes and milestones, follow your country’s vaccine schedule, log growth and first foods, and turn it all into a PDF memory book. No account, no ads: your diary stays on your phone.",
    status: "coming-soon",
    icon: "/apps/colly/icon.png",
    screenshots: ["/apps/colly/1.png", "/apps/colly/2.png", "/apps/colly/3.png"],
  },
  {
    slug: "sooner",
    name: "Sooner",
    tagline: "Countdowns for the days you’re looking forward to.",
    description:
      "Count down to trips, birthdays and deadlines, or count up from the days that mattered. Repeat events daily, weekly, monthly or yearly, count working days only, and get reminders before the day arrives. Your events are saved on your device first, so it works offline.",
    status: "coming-soon",
    icon: "/apps/sooner/icon.png",
    screenshots: ["/apps/sooner/1.png", "/apps/sooner/2.png", "/apps/sooner/3.png"],
  },
];

export const docs = { privacy: "Privacy Policy", terms: "Terms of Use", support: "Support" } as const;
export type Doc = keyof typeof docs;

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
