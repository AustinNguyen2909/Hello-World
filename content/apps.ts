// Your own apps. Each slug needs content/apps/<slug>/{privacy,terms,support}.mdx (copy _template).
export type App = {
  slug: string;
  name: string;
  title: string; // browser-tab and search-result title
  tagline: string;
  description: string;
  status: "live" | "coming-soon";
  icon?: string; // e.g. "/apps/<slug>/icon.webp"
  screenshots?: { src: string; alt: string }[];
  features?: { title: string; text: string }[];
  appStore?: string;
  playStore?: string;
};

export const apps: App[] = [
  {
    slug: "colly",
    name: "Colly",
    title: "Colly: Private Baby Journal & Milestone Diary",
    tagline: "A private baby journal.",
    description:
      "A calm diary for your baby’s first years. Save notes, photos, voice notes and milestones, get play ideas week by week, keep track of vaccines, growth and first foods, and turn it all into a PDF memory book. No account, no ads: your diary stays on your phone.",
    status: "coming-soon",
    icon: "/apps/colly/icon.webp",
    screenshots: [
      { src: "/apps/colly/1.webp", alt: "Colly home screen with a baby’s week 31 card and safety, play and health ideas" },
      { src: "/apps/colly/2.webp", alt: "Colly calendar with photos and entries marked through December" },
      { src: "/apps/colly/3.webp", alt: "Colly growth chart of a baby’s weight over six months, with measurements below" },
      { src: "/apps/colly/4.webp", alt: "Colly week-by-week chart with a baby face for the average mood at each age and week 31 marked as now" },
      { src: "/apps/colly/5.webp", alt: "Colly vaccine screen with the last recorded vaccines, the next routine age and a timeline from birth" },
    ],
    features: [
      { title: "Diary and milestones", text: "Write notes, add photos and record voice notes, then find them again on a monthly calendar." },
      { title: "Week by week", text: "See play ideas and what many babies do at each age, through the first 78 weeks. It is general information, not a forecast for your baby." },
      { title: "Vaccine guide", text: "See routine vaccines for the US, England, Vietnam or Australia, record the ones given, add your own and turn on optional reminders. Check your child’s plan with your clinic." },
      { title: "Health, growth and first foods", text: "Note temperatures, medicines and doctor visits, chart weight, length and head size, and keep track of first foods. Show the doctor one clear screen." },
      { title: "PDF memory book", text: "Turn your entries into a PDF memory book you can keep or share." },
      { title: "Private by design", text: "No account, ads or tracking. Your diary is stored only on your phone, with an optional app lock. Crash and usage reports are off unless you turn them on." },
      { title: "Backup and restore", text: "Export everything to one file and restore it on a new phone, including between iPhone and Android." },
      { title: "Your look, your language", text: "Choose dark or light mode in orange, pink or green, and use Colly in six languages." },
    ],
  },
  {
    slug: "sooner",
    name: "Sooner",
    title: "Sooner: Countdown App for Events & Birthdays",
    tagline: "Countdowns for the days you’re looking forward to.",
    description:
      "Count down to trips, birthdays and deadlines, or count up from the days that mattered. Repeat events daily, weekly, monthly or yearly, count working days only, and get reminders before the day arrives. Your events are saved on your device first, so it works offline.",
    status: "coming-soon",
    icon: "/apps/sooner/icon.webp",
    screenshots: [
      { src: "/apps/sooner/1.webp", alt: "Sooner list of colorful countdowns to a new year, a deadline, a birthday, a trip and a wedding" },
      { src: "/apps/sooner/2.webp", alt: "Sooner countdown to a trip to Japan, showing the months, days and time remaining" },
      { src: "/apps/sooner/3.webp", alt: "Sooner edit screen with working days, widget, repeat and reminder options" },
    ],
    features: [
      { title: "Count down or up", text: "See how long is left until a trip, birthday or deadline, or how long ago a day was." },
      { title: "Repeating events", text: "Repeat a countdown daily, weekly, monthly or yearly, so birthdays and anniversaries come back." },
      { title: "Working days only", text: "Skip weekends when you count down to a work deadline." },
      { title: "Reminders", text: "Get a reminder when it happens, a day before or a week before." },
      { title: "Widgets", text: "Pin a countdown to your widgets and see it without opening the app." },
      { title: "Works offline", text: "Countdowns are saved on your device. They are uploaded only if you use Premium sync or share one." },
    ],
  },
];

export const docs = { privacy: "Privacy Policy", terms: "Terms of Use", support: "Support" } as const;
export type Doc = keyof typeof docs;

export const getApp = (slug: string) => apps.find((a) => a.slug === slug);
