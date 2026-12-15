export type Project = {
  slug: string;
  title: string;
  category: string;
  tags: string[];
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  /** Optional badge shown on the card and case study, e.g. "TeddyTech product". */
  status?: string;
  /** Optional call-to-action link when there is no public repo or live site. */
  demoUrl?: string;
  demoLabel?: string;
  coverImage: string;
  screenshots: string[];
  features: string[];
  challenges: string[];
  lessons: string[];
};
