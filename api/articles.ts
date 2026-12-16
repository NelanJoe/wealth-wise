import type { IncomingMessage, ServerResponse } from "node:http";

import { getLatestArticles } from "../src/services/articles-feed.service.ts";

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse
) {
  response.setHeader("Content-Type", "application/json");

  if (request.method !== "GET") {
    response.statusCode = 405;
    response.setHeader("Allow", "GET");
    response.end(JSON.stringify({ message: "Metode request tidak didukung." }));
    return;
  }

  try {
    const articles = await getLatestArticles();

    response.setHeader(
      "Cache-Control",
      "public, s-maxage=900, stale-while-revalidate=3600"
    );
    response.end(JSON.stringify(articles));
  } catch (error) {
    console.error("Failed to fetch article feeds:", error);

    response.statusCode = 502;
    response.setHeader("Cache-Control", "no-store");
    response.end(
      JSON.stringify({ message: "Artikel terbaru sedang tidak tersedia." })
    );
  }
}
