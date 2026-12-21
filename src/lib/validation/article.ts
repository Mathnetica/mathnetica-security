import { z } from "zod";
import { articleCategories, topics } from "@/config/taxonomy";

const topicSlugValues = topics.map((t) => t.slug) as [
  (typeof topics)[number]["slug"],
  ...(typeof topics)[number]["slug"][],
];

const categoryValues = [...articleCategories] as [
  (typeof articleCategories)[number],
  ...(typeof articleCategories)[number][],
];

export const articleFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  excerpt: z.string().min(1),
  author: z.string().min(1),
  publishedAt: z.string().min(1),
  updatedAt: z.string().optional(),
  category: z.enum(categoryValues),
  tags: z.array(z.enum(topicSlugValues)).default([]),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  featured: z.boolean().optional().default(false),
  draft: z.boolean().optional().default(false),
  sample: z.boolean().optional().default(false),
  sources: z.array(z.string()).optional(),
  canonicalUrl: z.string().url().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  series: z.string().min(1).optional(),
  seriesTitle: z.string().min(1).optional(),
  seriesOrder: z.number().int().positive().optional(),
  seriesPart: z.string().min(1).optional(),
});

export type ArticleFrontmatterInput = z.infer<typeof articleFrontmatterSchema>;

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  organization: z.string().min(2, "Organization is required"),
  email: z.string().email("Enter a valid work email"),
  interest: z.string().min(2, "Select an area of interest"),
  message: z.string().min(20, "Message should be at least 20 characters"),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
