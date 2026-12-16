import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import type { Plugin } from "vite";

import tailwindcss from "@tailwindcss/vite";
import { getLatestArticles } from "./src/services/articles-feed.service.ts";

const localArticlesApi: Plugin = {
  name: "local-articles-api",
  configureServer(server) {
    server.middlewares.use("/api/articles", async (request, response, next) => {
      if (request.method !== "GET") {
        next();
        return;
      }

      try {
        const articles = await getLatestArticles();
        response.setHeader(
          "Cache-Control",
          "public, s-maxage=900, stale-while-revalidate=3600"
        );
        response.setHeader("Content-Type", "application/json");
        response.end(JSON.stringify(articles));
      } catch (error) {
        console.error("Failed to fetch article feeds:", error);
        response.statusCode = 502;
        response.setHeader("Content-Type", "application/json");
        response.end(
          JSON.stringify({ message: "Artikel terbaru sedang tidak tersedia." })
        );
      }
    });
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localArticlesApi,
    ViteImageOptimizer({
      test: /\.(jpe?g|png|gif|tiff|webp|svg|avif)$/i,
      exclude: undefined,
      include: undefined,
      includePublic: true,
      logStats: true,
      ansiColors: true,
      svg: {
        multipass: true,
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                cleanupNumericValues: false,
              },
            },
          },
          "sortAttrs",
          {
            name: "addAttributesToSVGElement",
            params: {
              attributes: [{ xmlns: "http://www.w3.org/2000/svg" }],
            },
          },
        ],
      },
      png: {
        // https://sharp.pixelplumbing.com/api-output#png
        quality: 82,
        compressionLevel: 9,
        palette: true,
      },
      jpeg: {
        // https://sharp.pixelplumbing.com/api-output#jpeg
        quality: 82,
      },
      jpg: {
        // https://sharp.pixelplumbing.com/api-output#jpeg
        quality: 82,
      },
      tiff: {
        // https://sharp.pixelplumbing.com/api-output#tiff
        quality: 100,
      },
      // gif does not support lossless compression
      // https://sharp.pixelplumbing.com/api-output#gif
      gif: {},
      webp: {
        // https://sharp.pixelplumbing.com/api-output#webp
        quality: 82,
        lossless: false,
      },
      avif: {
        // https://sharp.pixelplumbing.com/api-output#avif
        quality: 82,
        lossless: false,
      },
      cache: false,
      cacheLocation: undefined,
    }),
  ],
  resolve: {
    alias: {
    "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 3000,
  },
  build: {
    rolldownOptions: {
      output: {
        strictExecutionOrder: true,
        codeSplitting: {
          minSize: 20 * 1024,
          groups: [
            {
              name: "vendor",
              test: /node_modules/,
              maxSize: 400 * 1024,
            },
          ],
        },
      },
    },
  },
});
