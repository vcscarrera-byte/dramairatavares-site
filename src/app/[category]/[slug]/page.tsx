import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticles, getArticle } from "@/lib/content";
import { buildArticleMetadata } from "@/lib/seo";
import { ArticleTemplate } from "@/components/artigos/ArticleTemplate";

type Props = { params: Promise<{ category: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((article) => ({
    category: article.category,
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article ? buildArticleMetadata(article) : {};
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticle(slug);
  // getArticle busca só por slug — a checagem de categoria garante URL única.
  if (!article || article.category !== category) notFound();
  return <ArticleTemplate article={article} />;
}
