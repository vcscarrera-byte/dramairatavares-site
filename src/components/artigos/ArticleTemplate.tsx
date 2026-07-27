import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import type { Article } from "@content/types";
import { getCategory, relatedArticles, articleUrl } from "@/lib/content";
import { breadcrumbJsonLd, medicalWebPageJsonLd } from "@/lib/seo";
import { CONTACT } from "@/lib/data";
import { DOCTOR } from "@/lib/constants";
import { JsonLd } from "@/components/seo/JsonLd";

/*
 * Regras herdadas do modelo de referência (decisões de SEO medidas lá):
 * - Nenhum wrapper animado na prosa: o texto sai visível no HTML do servidor.
 * - keyAnswer no topo, antes do byline: é o trecho que motores de resposta citam.
 * - FAQ em <details>: conteúdo no DOM sem JS; FAQPage JSON-LD junto.
 * - Autoria + data de revisão visíveis em texto, não só no schema.
 */

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day}/${month}/${year}`;
}

function whatsappHref(message: string) {
  return `https://wa.me/5571997279125?text=${encodeURIComponent(message)}`;
}

function SectionBlock({
  section,
  tone,
}: {
  section: Article["sections"][number];
  tone: "surface" | "low";
}) {
  return (
    <section
      id={section.id}
      className={tone === "low" ? "bg-container-low" : "bg-surface"}
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-16 py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="label-caps text-[10px] text-bronze-mid">{section.label}</p>
          <h2 className="mt-3 text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-bronze leading-snug">
            {section.title}
          </h2>
          <div className="mt-6 space-y-5">
            {section.content.map((paragraph, i) => (
              <p key={i} className="text-base text-ink-soft leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          {section.listItems && (
            <ul className="mt-6 space-y-3.5">
              {section.listItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-ink-soft leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-bronze-metallic mt-2.5 shrink-0"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {section.link && (
            <Link
              href={section.link.href}
              className="mt-8 inline-flex items-center gap-2 label-caps text-[11px] text-bronze hover:gap-3.5 transition-all duration-300"
            >
              {section.link.label}
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function ConsultCTA({
  message,
  variant,
}: {
  message: string;
  variant: "compact" | "full";
}) {
  if (variant === "compact") {
    return (
      <section className="bg-bronze-tint/40">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16 py-10">
          <div className="max-w-3xl flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-base text-on-bronze-tint leading-relaxed flex-1">
              Cada caso é único. Se você está passando por isso, uma consulta dá
              respostas para a sua situação específica.
            </p>
            <a
              href={whatsappHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-bronze-metallic text-on-bronze label-caps whitespace-nowrap metallic-shadow hover:bg-bronze-soft active:scale-95 transition-all duration-300 shrink-0"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              Agendar Consulta
            </a>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
        <div className="bg-bronze-metallic rounded-[40px] px-8 py-12 lg:py-16 text-center metallic-shadow-lg">
          <h2 className="text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-on-bronze">
            Converse com a Dra. Maíra
          </h2>
          <p className="mt-3 text-sm lg:text-base text-on-bronze max-w-md mx-auto leading-relaxed">
            Atendimento dedicado à mulher, em três unidades Oncologia D&apos;Or
            em Salvador.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={whatsappHref(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-full bg-graphite text-white label-caps hover:bg-ink active:scale-95 transition-all duration-300"
            >
              <MessageCircle size={14} strokeWidth={1.5} />
              Agendar pelo WhatsApp
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-full border border-on-bronze/40 text-on-bronze label-caps hover:bg-white/20 active:scale-95 transition-all duration-300"
            >
              <Phone size={14} strokeWidth={1.5} />
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArticleTemplate({ article }: { article: Article }) {
  const category = getCategory(article.category);
  const related = relatedArticles(article);
  const reviewed = article.updatedAt ?? article.publishedAt;
  const firstBlock = article.sections.slice(0, 3);
  const secondBlock = article.sections.slice(3);

  return (
    <>
      <JsonLd data={medicalWebPageJsonLd(article)} />
      <JsonLd data={breadcrumbJsonLd(article, category.label)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />

      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-10 lg:pb-14">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="max-w-3xl">
            <nav aria-label="Trilha de navegação" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.08em] text-stone">
                <li>
                  <Link href="/" className="hover:text-bronze transition-colors">
                    Início
                  </Link>
                </li>
                <li aria-hidden>›</li>
                <li>
                  <Link
                    href={`/${category.id}`}
                    className="hover:text-bronze transition-colors"
                  >
                    {category.label}
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="label-caps text-bronze-mid tracking-[0.3em]">
              {article.hero.overline}
            </p>
            <h1 className="mt-5 font-light text-[32px] leading-[1.18] lg:text-[44px] tracking-[0.04em] text-ink">
              {article.hero.title}{" "}
              <span className="italic text-bronze">
                {article.hero.titleHighlight}
              </span>
            </h1>
            <div className="w-12 h-px bg-bronze-metallic mt-6" />
            <p className="mt-6 text-base lg:text-lg text-stone leading-relaxed">
              {article.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* RESPOSTA DIRETA */}
      {article.keyAnswer && (
        <section className="pb-10">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
            <div className="max-w-3xl bg-bronze-tint/40 rounded-2xl p-7 lg:p-8">
              <p className="label-caps text-[10px] text-bronze-mid">
                Resposta direta
              </p>
              <p className="mt-3 text-base lg:text-lg text-on-bronze-tint leading-relaxed">
                {article.keyAnswer}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* AUTORIA VISÍVEL */}
      <section className="pb-10">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="max-w-3xl border-t border-b border-outline-soft/40 py-4">
            <p className="text-sm text-ink-soft">
              Escrito e revisado por <strong>{DOCTOR.name}</strong>,{" "}
              {DOCTOR.specialty} — {DOCTOR.crm} · {DOCTOR.rqe}
            </p>
            <p className="mt-1 text-xs text-stone">
              <time dateTime={reviewed}>Revisado em {formatDate(reviewed)}</time>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <> · Publicado em {formatDate(article.publishedAt)}</>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* IMAGEM DE ABERTURA */}
      {article.image && (
        <section className="pb-12">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
            <div className="max-w-3xl relative aspect-[16/9] rounded-3xl overflow-hidden metallic-shadow">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* CORPO */}
      {firstBlock.map((section, i) => (
        <SectionBlock
          key={section.id}
          section={section}
          tone={i % 2 === 0 ? "surface" : "low"}
        />
      ))}

      {!article.hideMidCta && <ConsultCTA message={article.cta.whatsappMessage} variant="compact" />}

      {secondBlock.map((section, i) => (
        <SectionBlock
          key={section.id}
          section={section}
          tone={i % 2 === 0 ? "low" : "surface"}
        />
      ))}

      {/* FAQ — <details>: respostas no HTML sem JS */}
      <section className="bg-container-low">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16 py-14 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="flex items-center gap-4 text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-bronze">
              <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
              Perguntas Frequentes
            </h2>
            <div className="mt-8 space-y-3">
              {article.faq.map((item) => (
                <details
                  key={item.question}
                  className="group bg-surface rounded-2xl overflow-hidden"
                >
                  <summary className="cursor-pointer list-none p-6 flex justify-between items-start gap-4 hover:bg-container transition-colors">
                    <span className="text-base font-medium text-ink leading-snug">
                      {item.question}
                    </span>
                    <span
                      className="text-bronze-metallic transition-transform duration-300 group-open:rotate-45 shrink-0 mt-0.5 text-xl leading-none"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-sm lg:text-base text-ink-soft leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEIA TAMBÉM */}
      {related.length > 0 && (
        <section className="py-14 lg:py-20">
          <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
            <h2 className="flex items-center gap-4 text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-bronze">
              <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
              Leia também
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={articleUrl(rel)}
                  className="group bg-container-low rounded-3xl p-7 hover:bg-container transition-colors duration-300 flex flex-col gap-3"
                >
                  <span className="label-caps text-[9px] text-bronze-mid">
                    {getCategory(rel.category).label}
                  </span>
                  <span className="text-base font-medium tracking-[0.01em] text-ink group-hover:text-bronze transition-colors leading-snug">
                    {rel.hero.title} {rel.hero.titleHighlight}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid group-hover:gap-3.5 transition-all duration-300">
                    Ler o guia <ArrowRight size={12} strokeWidth={1.5} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DISCLAIMER */}
      <section className="pb-4">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <p className="max-w-3xl text-xs text-stone leading-relaxed">
            Este conteúdo tem caráter educativo e não substitui a consulta
            médica. Diagnóstico e tratamento exigem avaliação individualizada
            com profissional habilitado. Em caso de sintomas agudos ou situação
            de urgência, procure imediatamente um pronto-socorro.
          </p>
        </div>
      </section>

      <ConsultCTA message={article.cta.whatsappMessage} variant="full" />
    </>
  );
}
