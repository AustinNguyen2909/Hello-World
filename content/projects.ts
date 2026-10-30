// Past work: client, employer, and side projects.
export type Project = {
  title: string;
  role: string;
  year: string;
  stack: string[];
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    title: "Sample Client App",
    role: "Lead Mobile Developer",
    year: "2024",
    stack: ["Flutter", "Firebase"],
    description: "Placeholder — describe the product, your part in it, and the result.",
  },
  {
    title: "Sample Enterprise App",
    role: "Mobile Developer",
    year: "2021",
    stack: ["React Native", "TypeScript"],
    description: "Placeholder — describe the product, your part in it, and the result.",
    url: "https://example.com",
  },
];
