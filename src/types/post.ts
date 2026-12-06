export interface IBlog {
  slug: string;
  code: string;
  title: string;
  date: string;
  lastUpdated?: string;
  description: string;
  github?: string;
  draft?: boolean;
  isExternal?: string;
  header?: boolean;
  isFirst: boolean;
  type: "blog";
  views?: number;
}

export interface IReview {
  slug: string;
  code: string;
  releaseYear: number;
  title: string;
  date: string;
  lastUpdated?: string;
  description: string;
  image: string;
  imageCaption?: string;
  director: string;
  draft?: boolean;
  isExternal?: string;
  isFirst: boolean;
  type: "review";
  views?: number;
}

export interface IBite {
  slug: string;
  date: string;
  lastUpdated?: string;
  description: string;
  link?: string;
  type: "bite";
  views?: number;
}

export const TECHNOLOGIES = [
  "React.js",
  "TypeScript",
  "Python",
  "Django",
  "GenAI",
  "Tanstack Query",
  "Tanstack Start",
  "Cloudflare workers",
  "PostgreSQL",
  "Express.js",
  "MongoDB",
  "Next.js",
  "Tailwind",
  "SCSS",
  "MDX",
  "BeautifulSoup",
  "PYQT5",
  "SciKit-Learn",
  "SpaCy",
] as const;

export type ITechnology = (typeof TECHNOLOGIES)[number];

export interface IProject {
  code: string;
  slug: string;
  id: number;
  title: string;
  date: string;
  description: string;
  technology: Array<ITechnology>;
  colors: {
    main: string;
    bg: string;
  };
  image?: string;
  github?: string;
  live?: string;
  draft?: boolean;
  lastUpdated?: string;
}

export interface IPosts {
  projects: Array<IProject>;
  blogs: Array<IBlog>;
  reviews: Array<IReview>;
  bites: Array<IBite>;
}

export type IPost = IBlog | IReview | IBite | IProject;
