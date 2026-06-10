export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage?: string;
  overview: string;
  benefits: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  deliverables: string[];
  relatedProjects: string[];
}

export interface Industry {
  slug: string;
  title: string;
  shortDescription: string;
  heroHeadline: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  relatedServices: string[];
  relatedProjects: string[];
  stats?: { value: string; label: string }[];
}

export interface PortfolioProject {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[];
  tagline: string;
  heroImage: string;
  challenge: string;
  strategy: string;
  execution: string;
  results: { metric: string; label: string }[];
  gallery: { alt: string; caption?: string }[];
  year: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}
