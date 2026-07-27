import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { AREAS } from "@/lib/data";
import { articleUrl, categoriesWithArticles, getAllArticles } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/sobre-mim`, priority: 0.7 },
    { url: `${SITE_URL}/pacientes`, priority: 0.7 },
    { url: `${SITE_URL}/contato`, priority: 0.8 },
    { url: `${SITE_URL}/artigos`, priority: 0.8 },
    { url: `${SITE_URL}/areas-de-interesse`, priority: 0.8 },
  ];

  const areaPages = AREAS.map((area) => ({
    url: `${SITE_URL}/areas-de-interesse/${area.slug}`,
    priority: 0.8,
  }));

  const hubs = categoriesWithArticles().map((category) => ({
    url: `${SITE_URL}/${category.id}`,
    priority: 0.8,
  }));

  const articles = getAllArticles().map((article) => ({
    url: `${SITE_URL}${articleUrl(article)}`,
    lastModified: article.updatedAt ?? article.publishedAt,
    priority: 0.9,
  }));

  return [...staticPages, ...areaPages, ...hubs, ...articles];
}
