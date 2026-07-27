import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import {
  articleUrl,
  categoriesWithArticles,
  getArticlesByCategory,
  getCategory,
  isCategoryId,
} from "@/lib/content";
import { buildHubMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoriesWithArticles().map((category) => ({ category: category.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategoryId(category)) return {};
  return buildHubMetadata(getCategory(category));
}

export default async function CategoryHub({ params }: Props) {
  const { category } = await params;
  if (!isCategoryId(category)) notFound();
  const meta = getCategory(category);
  const articles = getArticlesByCategory(category);
  if (articles.length === 0) notFound();

  return (
    <>
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <Link
            href="/artigos"
            className="inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid hover:text-bronze transition-colors mb-8"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Todos os artigos
          </Link>
          <h1 className="font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze max-w-2xl">
            {meta.label}
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
          <p className="mt-6 text-base lg:text-lg text-stone leading-relaxed max-w-2xl">
            {meta.heroText}
          </p>
        </div>
      </section>

      {/* ARTIGOS */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={articleUrl(article)}
                className="group bg-container-low rounded-3xl overflow-hidden flex flex-col hover:bg-container transition-colors duration-300"
              >
                {article.image && (
                  <div className="relative aspect-[16/9]">
                    <Image
                      src={article.image.src}
                      alt={article.image.alt}
                      fill
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                )}
                <span className="flex flex-col gap-3 p-8 flex-1">
                <span className="label-caps text-[9px] text-bronze-mid">
                  {article.hero.overline}
                </span>
                <span className="text-lg font-medium tracking-[0.01em] text-ink group-hover:text-bronze transition-colors leading-snug">
                  {article.hero.title} {article.hero.titleHighlight}
                </span>
                <span className="text-sm text-stone leading-relaxed line-clamp-3">
                  {article.metadata.description}
                </span>
                <span className="mt-auto pt-2 inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid group-hover:gap-3.5 transition-all duration-300">
                  Ler o guia <ArrowRight size={12} strokeWidth={1.5} />
                </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="bg-bronze-metallic rounded-[40px] px-8 py-12 lg:py-16 text-center metallic-shadow-lg">
            <h2 className="text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-on-bronze">
              Uma consulta responde o seu caso
            </h2>
            <p className="mt-3 text-sm lg:text-base text-on-bronze max-w-md mx-auto leading-relaxed">
              Os guias explicam o geral. A sua história merece uma conversa.
            </p>
            <a
              href={`https://wa.me/5571997279125?text=${encodeURIComponent(meta.defaultWhatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-full bg-graphite text-white label-caps hover:bg-ink active:scale-95 transition-all duration-300"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
