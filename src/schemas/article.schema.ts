import { z } from "zod";

export const ARTICLE_CATEGORIES = [
  "investasi",
  "dana-darurat",
  "dana-pensiun",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export const articleSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(ARTICLE_CATEGORIES),
  desc: z.string(),
  link: z.string().url(),
  source: z.string(),
  imageUrl: z.string().url().optional(),
  publishedAt: z.string().optional(),
});

export const articlesSchema = z.array(articleSchema);

export type Article = z.infer<typeof articleSchema>;
