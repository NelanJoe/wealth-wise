import { getLatestArticles } from "../src/services/articles-feed.service.ts";

export const config = {
  runtime: "edge",
};

export default async function handler(request: Request) {
  if (request.method !== "GET") {
    return Response.json(
      { message: "Metode request tidak didukung." },
      { status: 405, headers: { Allow: "GET" } }
    );
  }

  try {
    const articles = await getLatestArticles();

    return Response.json(articles, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
      },
    });
  } catch (error) {
    console.error("Failed to fetch article feeds:", error);

    return Response.json(
      { message: "Artikel terbaru sedang tidak tersedia." },
      {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }
}
