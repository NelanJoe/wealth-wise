import { Fragment } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import MetaHead from "@/components/common/meta-head";
import { useArticles } from "@/hooks";
import { articles } from "@/libs/contents";
import {
  ARTICLE_CATEGORIES,
  type Article,
  type ArticleCategory,
} from "@/schemas/article.schema";

const categoryLabels: Record<ArticleCategory, string> = {
  investasi: "Investasi",
  "dana-darurat": "Dana Darurat",
  "dana-pensiun": "Dana Pensiun",
};

const getArticleImageProps = (imageUrl?: string) => {
  if (!imageUrl) {
    return { src: "/assets/article.svg" };
  }

  const image = new URL(imageUrl);
  if (image.hostname !== "awsimages.detik.net.id") {
    return { src: imageUrl };
  }

  const getVariant = (width: number) => {
    const variant = new URL(image);
    variant.searchParams.set("w", String(width));
    variant.searchParams.set("q", "75");
    return variant.toString();
  };

  return {
    src: getVariant(640),
    srcSet: `${getVariant(480)} 480w, ${getVariant(768)} 768w`,
    sizes:
      "(min-width: 1024px) 320px, (min-width: 768px) 30vw, calc(100vw - 2rem)",
  };
};

export default function ArticlePage() {
  const { data: latestArticles, isError, isPending } = useArticles();
  const fallbackArticles: Article[] = articles.map((article) => ({
    ...article,
    id: String(article.id),
    source: "Rekomendasi Wealth Wise",
  }));

  return (
    <Fragment>
      <MetaHead title="Artikel" />
      <div className="py-20 bg-blue-500">
        <div className="flex flex-row-reverse items-center justify-between max-w-5xl px-4 mx-auto">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              ease: "easeInOut",
              duration: 0.5,
              x: { duration: 0.5 },
            }}
          >
            <img
              src="/assets/article.svg"
              alt=""
              loading="lazy"
              decoding="async"
              width={500}
              height={500}
              className="object-cover w-40 md:w-95"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              ease: "easeInOut",
              duration: 0.5,
              x: { duration: 0.5 },
            }}
            className="space-y-2"
          >
            <h1 className="text-2xl md:text-4xl font-semibold leading-snug text-white">
              Artikel
            </h1>
            <p className="text-sm md:text-lg text-white">
              Yuk tingkatkan literasi finansialmu
            </p>
          </motion.div>
        </div>
      </div>
      <div className="max-w-5xl px-4 py-20 mx-auto">
        <section
          aria-labelledby="latest-articles-title"
          className="space-y-12"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ ease: "easeInOut", duration: 0.5 }}
            className="flex flex-col gap-2 mb-4"
          >
            <h2
              id="latest-articles-title"
              className="text-xl font-semibold md:text-2xl"
            >
              Artikel Keuangan Terkini
              <span className="text-blue-500">.</span>
            </h2>
            <div className="h-[2px] w-48 bg-blue-500" />
          </motion.div>
          {isPending && (
            <p role="status" className="mb-4 text-sm text-gray-600">
              Memuat artikel terbaru...
            </p>
          )}
          {isError && (
            <p role="status" className="mb-4 text-sm text-amber-700">
              Artikel terbaru belum dapat dimuat. Rekomendasi artikel tetap
              tersedia.
            </p>
          )}
          {ARTICLE_CATEGORIES.map((category) => {
            const currentArticles =
              latestArticles?.filter(
                (article) => article.category === category
              ) ?? [];
            const categoryArticles =
              currentArticles.length > 0
                ? currentArticles
                : fallbackArticles.filter(
                    (article) => article.category === category
                  );

            return (
              <section
                key={category}
                aria-labelledby={`${category}-articles-title`}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ ease: "easeInOut", duration: 0.5 }}
                  className="flex flex-col gap-2 mb-4"
                >
                  <h3
                    id={`${category}-articles-title`}
                    className="text-xl font-semibold md:text-2xl"
                  >
                    {categoryLabels[category]}
                    <span className="text-blue-500">.</span>
                  </h3>
                  <div className="h-[2px] w-48 bg-blue-500" />
                </motion.div>
                {categoryArticles.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-1 md:grid-cols-3">
                    {categoryArticles.map((article) => (
                      <motion.div
                        key={article.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          ease: "easeInOut",
                          duration: 0.5,
                          y: { duration: 0.5 },
                        }}
                        className="p-4 border min-h-[250px] rounded-lg shadow-md flex flex-col justify-between"
                      >
                        <div>
                          <div className="mb-4 aspect-video overflow-hidden rounded-md bg-gray-100">
                            <img
                              {...getArticleImageProps(article.imageUrl)}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              width={768}
                              height={432}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <h3 className="text-lg font-semibold">
                            {article.title}
                          </h3>
                          <p className="mt-3 text-gray-700 line-clamp-3">
                            {article.desc}
                          </p>
                          <p className="mt-3 text-xs text-gray-500">
                            {article.source}
                            {article.publishedAt &&
                              ` · ${new Date(
                                article.publishedAt
                              ).toLocaleDateString("id-ID", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })}`}
                          </p>
                        </div>
                        <div className="flex flex-col items-center justify-center w-full mt-4">
                          <Button
                            asChild
                            className="w-full font-semibold bg-blue-500 hover:bg-blue-500/80"
                          >
                            <Link
                              to={article.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full"
                            >
                              Baca Selengkapnya
                            </Link>
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">
                    Belum ada artikel terbaru untuk kategori ini.
                  </p>
                )}
              </section>
            );
          })}
        </section>
      </div>
    </Fragment>
  );
}
