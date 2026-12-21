import type { ArticleCategory, MaturityLevel, TopicSlug } from "@/config/taxonomy";

export type ArticleFrontmatter = {
  title: string;
  slug: string;
  description: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  category: ArticleCategory;
  tags: TopicSlug[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  draft?: boolean;
  sample?: boolean;
  sources?: string[];
  canonicalUrl?: string;
  seoTitle?: string;
  seoDescription?: string;
  series?: string;
  seriesTitle?: string;
  seriesOrder?: number;
  seriesPart?: string;
};

export type Article = ArticleFrontmatter & {
  content: string;
  readingTime: string;
  readingMinutes: number;
};

export type Capability = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  focus: string[];
};

export type Industry = {
  slug: string;
  title: string;
  summary: string;
  description: string;
};

export type LabProject = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  maturity: MaturityLevel;
  href?: string;
};

export type ResearchArea = {
  slug: string;
  title: string;
  summary: string;
  description: string;
};
