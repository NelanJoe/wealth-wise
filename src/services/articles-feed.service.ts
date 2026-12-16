import {
  ARTICLE_CATEGORIES,
  type ArticleCategory,
} from "../schemas/article.schema.ts";

export type FeedArticle = {
  id: string;
  title: string;
  category: ArticleCategory;
  desc: string;
  link: string;
  source: string;
  imageUrl?: string;
  publishedAt?: string;
};

const feeds = [
  "https://www.cnbcindonesia.com/market/rss",
  "https://www.cnbcindonesia.com/news/rss",
  "https://www.cnbcindonesia.com/lifestyle/rss",
  "https://www.cnbcindonesia.com/entrepreneur/rss",
] as const;

const categoryMatchers: {
  category: ArticleCategory;
  pattern: RegExp;
}[] = [
  {
    category: "dana-pensiun",
    pattern:
      /\b(dana pensiun|pensiun|jht|dplk|jaminan hari tua|bpjs ketenagakerjaan|retirement|purna tugas)\b/i,
  },
  {
    category: "dana-darurat",
    pattern:
      /\b(dana darurat|dana cadangan|emergency fund|rekening darurat|biaya tak terduga)\b/i,
  },
  {
    category: "investasi",
    pattern:
      /\b(investasi|investor|saham|reksa ?dana|obligasi|sukuk|ihsg|pasar modal|dividen|ipo|bursa efek|portofolio|emas|kripto|bitcoin|deposito|imbal hasil)\b/i,
  },
];

const categorizeArticle = (title: string, desc: string) => {
  const content = `${title} ${desc}`;
  return categoryMatchers.find(({ pattern }) => pattern.test(content))
    ?.category;
};

const decodeXml = (value: string) =>
  value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(
      /&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi,
      (entity, value: string) => {
        if (value.startsWith("#x")) {
          return String.fromCodePoint(Number.parseInt(value.slice(2), 16));
        }
        if (value.startsWith("#")) {
          return String.fromCodePoint(Number.parseInt(value.slice(1), 10));
        }

        return {
          amp: "&",
          lt: "<",
          gt: ">",
          quot: '"',
          apos: "'",
        }[value.toLowerCase()] ?? entity;
      }
    )
    .replace(/\s+/g, " ")
    .trim();

const readElement = (xml: string, name: string) => {
  const element = new RegExp(
    `<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`,
    "i"
  ).exec(xml);

  return element?.[1] ? decodeXml(element[1]) : "";
};

const readImageUrl = (xml: string) => {
  const image =
    /<(?:enclosure|media:content|media:thumbnail)\b[^>]*\burl=["']([^"']+)["'][^>]*>/i.exec(
      xml
    )?.[1] ?? /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i.exec(xml)?.[1];
  const imageUrl = image ? decodeXml(image) : "";

  return /^https:\/\//i.test(imageUrl) ? imageUrl : undefined;
};

const parseFeed = (xml: string): FeedArticle[] => {
  return [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)].flatMap(
    ([, item]) => {
      const title = readElement(item, "title");
      const link = readElement(item, "link");
      const desc = readElement(item, "description");
      const source = readElement(item, "source") || "CNBC Indonesia";
      const published = readElement(item, "pubDate");
      const publishedDate = published ? new Date(published) : undefined;
      const category = categorizeArticle(title, desc);

      if (
        !title ||
        !link ||
        !/^https?:\/\//i.test(link) ||
        !category ||
        (publishedDate && Number.isNaN(publishedDate.getTime()))
      ) {
        return [];
      }

      return [{
        id: link,
        title,
        category,
        desc:
          desc ||
          `Baca artikel terbaru dari ${source} untuk informasi selengkapnya.`,
        link,
        source,
        imageUrl: readImageUrl(item),
        publishedAt: publishedDate?.toISOString(),
      }];
    }
  );
};

export const getLatestArticles = async (): Promise<FeedArticle[]> => {
  const results = await Promise.allSettled(
    feeds.map(async (feedUrl) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      try {
        const response = await fetch(feedUrl, {
          headers: {
            Accept: "application/rss+xml, application/xml, text/xml",
            "User-Agent": "Mozilla/5.0 (compatible; WealthWise/1.0)",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`RSS feed returned HTTP ${response.status}`);
        }

        return parseFeed(await response.text());
      } finally {
        clearTimeout(timeout);
      }
    })
  );

  const articles = results.flatMap((result) =>
    result.status === "fulfilled" ? result.value : []
  );

  if (articles.length === 0) {
    const failures = results
      .filter(
        (result): result is PromiseRejectedResult =>
          result.status === "rejected"
      )
      .map((result) => result.reason);

    throw Object.assign(
      new Error("Unable to load articles from the RSS feeds."),
      { cause: failures }
    );
  }

  const uniqueArticles = [
    ...new Map(articles.map((article) => [article.link, article])).values(),
  ];

  const sortedArticles = uniqueArticles.sort(
    (first, second) =>
      (Date.parse(second.publishedAt ?? "") || 0) -
      (Date.parse(first.publishedAt ?? "") || 0)
  );

  return ARTICLE_CATEGORIES.flatMap((category) =>
    sortedArticles
      .filter((article) => article.category === category)
      .slice(0, 6)
  );
};
