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
    slug: "sample-app",
    name: "Sample App",
    tagline: "A one-line pitch for your app.",
    description: "Placeholder — what the app does, who it is for, and why it is useful.",
    status: "coming-soon",
  },
];

export const docs = { privacy: "Privacy Policy", terms: "Terms of Use", support: "Support" } as const;
export type Doc = keyof typeof docs;

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
