import { ALL_ARTICLES } from "@content/index";
import { CATEGORIES } from "@content/categories";
import type { Article, Category, CategoryId } from "@content/types";

export function getAllArticles(): Article[] {
  return ALL_ARTICLES;
}

/** Busca global por slug — unicidade garantida por scripts/check-content.mjs. */
export function getArticle(slug: string): Article | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: CategoryId): Article[] {
  return ALL_ARTICLES.filter((article) => article.category === category);
}

export function getCategory(id: CategoryId): Category {
  return CATEGORIES[id];
}

export function isCategoryId(value: string): value is CategoryId {
  return value in CATEGORIES;
}

/** Categorias com pelo menos um artigo, na ordem de exibição. */
export function categoriesWithArticles(): Category[] {
  return Object.values(CATEGORIES)
    .filter((category) => getArticlesByCategory(category.id).length > 0)
    .sort((a, b) => a.order - b.order);
}

export function articleUrl(article: Article): string {
  return `/${article.category}/${article.slug}`;
}

/**
 * Relacionados: primeiro os slugs curados em `related`, depois irmãos da
 * mesma categoria na ordem de declaração, sem duplicar e sem o próprio.
 * Atenção: o corte em `limit` significa que acrescentar um 4º slug ao
 * `related` de um artigo não gera link — é preciso substituir um dos 3.
 */
export function relatedArticles(article: Article, limit = 3): Article[] {
  const seen = new Set<string>([article.slug]);
  const result: Article[] = [];

  for (const slug of article.related ?? []) {
    const found = getArticle(slug);
    if (found && !seen.has(found.slug)) {
      seen.add(found.slug);
      result.push(found);
    }
  }

  for (const sibling of getArticlesByCategory(article.category)) {
    if (result.length >= limit) break;
    if (!seen.has(sibling.slug)) {
      seen.add(sibling.slug);
      result.push(sibling);
    }
  }

  return result.slice(0, limit);
}
