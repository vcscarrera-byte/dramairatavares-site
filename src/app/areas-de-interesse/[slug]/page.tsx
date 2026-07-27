import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { CANCER_DETAILS, AREAS, CONTACT } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(CANCER_DETAILS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = CANCER_DETAILS[slug];
  if (!detail) return {};
  return {
    title: `${detail.title} | Dra. Maíra Tavares - Oncologista`,
    description: detail.definition.slice(0, 160),
    alternates: {
      canonical: `https://dramairatavares.com.br/areas-de-interesse/${slug}`,
    },
  };
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-4 text-xl lg:text-2xl font-normal tracking-[0.03em] text-bronze mb-6">
      <span className="w-8 h-px bg-bronze shrink-0" aria-hidden />
      {children}
    </h2>
  );
}

export default async function CancerDetail({ params }: Props) {
  const { slug } = await params;
  const detail = CANCER_DETAILS[slug];
  if (!detail) notFound();

  const currentIndex = AREAS.findIndex((a) => a.slug === slug);
  const prevArea = currentIndex > 0 ? AREAS[currentIndex - 1] : null;
  const nextArea =
    currentIndex < AREAS.length - 1 ? AREAS[currentIndex + 1] : null;

  return (
    <>
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16"><div className="max-w-3xl">
          <Link
            href="/areas-de-interesse"
            className="inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid hover:text-bronze transition-colors mb-8"
          >
            <ArrowLeft size={13} strokeWidth={1.5} />
            Áreas de Atuação
          </Link>

          <h1 className="font-light text-[36px] leading-[1.15] lg:text-[46px] tracking-[0.04em] text-bronze">
            {detail.title}
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
        </div></div>
      </section>

      {/* CONTEÚDO */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16"><div className="max-w-3xl space-y-14 lg:space-y-16">
          <p className="text-lg text-ink-soft leading-relaxed">
            {detail.definition}
          </p>

          {detail.types && detail.types.length > 0 && (
            <div>
              <SectionHeading>Tipos</SectionHeading>
              <div className="space-y-3">
                {detail.types.map((t) => (
                  <div
                    key={t.name}
                    className="p-5 lg:p-6 rounded-2xl bg-container-low"
                  >
                    <p className="font-medium text-ink tracking-[0.01em]">
                      {t.name}
                    </p>
                    <p className="text-sm text-stone mt-1 leading-relaxed">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {detail.riskFactors && detail.riskFactors.length > 0 && (
            <div>
              <SectionHeading>Fatores de Risco</SectionHeading>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {detail.riskFactors.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-bronze-metallic mt-2 shrink-0"
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {detail.symptoms && detail.symptoms.length > 0 && (
            <div>
              <SectionHeading>Sinais e Sintomas</SectionHeading>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {detail.symptoms.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-bronze-metallic mt-2 shrink-0"
                      aria-hidden
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {detail.diagnosis && detail.diagnosis.length > 0 && (
            <div>
              <SectionHeading>Diagnóstico</SectionHeading>
              <ul className="space-y-3">
                {detail.diagnosis.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-bronze-metallic mt-2 shrink-0"
                      aria-hidden
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {detail.treatments && detail.treatments.length > 0 && (
            <div>
              <SectionHeading>Tratamentos</SectionHeading>
              <div className="flex flex-wrap gap-3">
                {detail.treatments.map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 bg-bronze-tint/60 text-on-bronze-tint rounded-full text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {detail.prevention && detail.prevention.length > 0 && (
            <div>
              <SectionHeading>Prevenção</SectionHeading>
              <ul className="space-y-3">
                {detail.prevention.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-sm text-ink-soft leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-bronze-metallic mt-2 shrink-0"
                      aria-hidden
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div></div>
      </section>

      {/* NAVEGAÇÃO ENTRE ÁREAS */}
      <section className="py-10 border-t border-outline-soft/40">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16"><div className="max-w-3xl flex justify-between items-center gap-4">
          {prevArea ? (
            <Link
              href={`/areas-de-interesse/${prevArea.slug}`}
              className="flex items-center gap-2 text-sm text-bronze-mid hover:text-bronze transition-colors"
            >
              <ArrowLeft size={15} strokeWidth={1.5} />
              <span className="line-clamp-1">{prevArea.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {nextArea ? (
            <Link
              href={`/areas-de-interesse/${nextArea.slug}`}
              className="flex items-center gap-2 text-sm text-bronze-mid hover:text-bronze transition-colors text-right"
            >
              <span className="line-clamp-1">{nextArea.title}</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          ) : (
            <span />
          )}
        </div></div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-24">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="bg-bronze-metallic rounded-[40px] px-8 py-12 lg:py-16 text-center metallic-shadow-lg">
            <h2 className="text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-on-bronze">
              Tem dúvidas? Vamos conversar
            </h2>
            <p className="mt-3 text-sm lg:text-base text-on-bronze max-w-md mx-auto leading-relaxed">
              Cada caso é único. Conte com uma avaliação personalizada.
            </p>
            <a
              href={CONTACT.whatsappHref}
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
