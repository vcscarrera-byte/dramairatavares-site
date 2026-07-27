import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  articleUrl,
  categoriesWithArticles,
  getArticlesByCategory,
} from "@/lib/content";
import { DOCTOR, OG_IMAGE, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Artigos e Guias para Pacientes",
  description:
    "Guias educativos sobre câncer de mama, tumores ginecológicos, tratamentos e a jornada da paciente — escritos e revisados por oncologista.",
  alternates: { canonical: `${SITE_URL}/artigos` },
  openGraph: {
    title: `Artigos e Guias para Pacientes | ${DOCTOR.name}`,
    description:
      "Guias educativos sobre câncer de mama, tumores ginecológicos, tratamentos e a jornada da paciente — escritos e revisados por oncologista.",
    url: `${SITE_URL}/artigos`,
    type: "website",
    locale: "pt_BR",
    siteName: DOCTOR.name,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: DOCTOR.name }],
  },
};

export default function ArtigosPage() {
  const categories = categoriesWithArticles();

  return (
    <>
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <span className="label-caps text-bronze-mid tracking-[0.3em]">
            Artigos
          </span>
          <h1 className="mt-5 font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze max-w-2xl">
            Guias escritos para{" "}
            <span className="italic inline-block">quem está vivendo isso</span>
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
          <p className="mt-6 text-base lg:text-lg text-stone leading-relaxed max-w-2xl">
            Conteúdo educativo sobre câncer de mama, tumores ginecológicos e
            cada etapa do tratamento — escrito e revisado pela Dra. Maíra, na
            linguagem de quem precisa entender, não de quem já sabe.
          </p>
        </div>
      </section>

      {/* CATEGORIAS */}
      {categories.map((category, ci) => {
        const articles = getArticlesByCategory(category.id);
        return (
          <section
            key={category.id}
            className={ci % 2 === 0 ? "bg-container-low" : "bg-surface"}
          >
            <div className="mx-auto max-w-[1200px] px-5 lg:px-16 py-14 lg:py-20">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                  <h2 className="flex items-center gap-4 text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-bronze">
                    <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
                    {category.label}
                  </h2>
                  <p className="mt-4 text-sm lg:text-base text-stone leading-relaxed max-w-2xl">
                    {category.heroText}
                  </p>
                </div>
                <Link
                  href={`/${category.id}`}
                  className="inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid hover:text-bronze hover:gap-3.5 transition-all duration-300 shrink-0"
                >
                  Ver tema <ArrowRight size={12} strokeWidth={1.5} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={articleUrl(article)}
                    className={`group rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ${
                      ci % 2 === 0
                        ? "bg-surface metallic-shadow hover:-translate-y-1"
                        : "bg-container-low hover:bg-container"
                    }`}
                  >
                    {article.image && (
                      <div className="relative aspect-[16/9]">
                        <Image
                          src={article.image.src}
                          alt={article.image.alt}
                          fill
                          sizes="(min-width: 1024px) 360px, 100vw"
                          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    )}
                    <span className="flex flex-col gap-3 p-7 flex-1">
                    <span className="label-caps text-[9px] text-bronze-mid">
                      {article.hero.overline}
                    </span>
                    <span className="text-base font-medium tracking-[0.01em] text-ink group-hover:text-bronze transition-colors leading-snug">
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
        );
      })}
    </>
  );
}
