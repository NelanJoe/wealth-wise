import { articlesSchema } from "@/schemas/article.schema";

export const getArticles = async () => {
  const response = await fetch("/api/articles");

  if (!response.ok) {
    throw new Error(`Gagal memuat artikel terbaru (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  return articlesSchema.parse(data);
};
