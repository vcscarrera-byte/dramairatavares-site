import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Stethoscope,
  Pill,
  ShieldCheck,
  ListChecks,
} from "lucide-react";
import { CANCER_DETAILS, AREAS } from "@/lib/data";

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
  };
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
      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/30 to-sage/5" />
        <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-sage/5 organic-blob" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10">
          <Link
            href="/areas-de-interesse"
            className="inline-flex items-center gap-2 text-sm text-sage hover:text-sage-dark transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Áreas de Interesse
          </Link>

          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-charcoal leading-tight">
            {detail.title}
          </h1>
          <div className="mt-4 w-20 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
        </div>
      </section>

      {/* ═══════ CONTENT ═══════ */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-16">
          {/* Definition */}
          <div>
            <p className="text-lg text-charcoal-light leading-relaxed">
              {detail.definition}
            </p>
          </div>

          {/* Types */}
          {detail.types && detail.types.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <ListChecks size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Tipos
                </h2>
              </div>
              <div className="space-y-3">
                {detail.types.map((t) => (
                  <div
                    key={t.name}
                    className="p-5 rounded-xl bg-cream/50 border border-cream-dark/50"
                  >
                    <p className="font-medium text-charcoal">{t.name}</p>
                    <p className="text-sm text-charcoal-light mt-1">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Risk Factors */}
          {detail.riskFactors && detail.riskFactors.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-blush/10 text-blush-dark flex items-center justify-center">
                  <AlertTriangle size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Fatores de Risco
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detail.riskFactors.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-charcoal-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blush mt-2 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Symptoms */}
          {detail.symptoms && detail.symptoms.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <Stethoscope size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Sinais e Sintomas
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detail.symptoms.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 text-sm text-charcoal-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sage mt-2 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Diagnosis */}
          {detail.diagnosis && detail.diagnosis.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <Stethoscope size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Diagnóstico
                </h2>
              </div>
              <ul className="space-y-3">
                {detail.diagnosis.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 text-sm text-charcoal-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sage mt-2 shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Treatments */}
          {detail.treatments && detail.treatments.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <Pill size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Tratamentos
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {detail.treatments.map((t) => (
                  <span
                    key={t}
                    className="px-4 py-2 bg-sage/8 rounded-full text-sm text-sage-dark font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prevention */}
          {detail.prevention && detail.prevention.length > 0 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal">
                  Prevenção
                </h2>
              </div>
              <ul className="space-y-3">
                {detail.prevention.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-sm text-charcoal-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sage mt-2 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ═══════ NAVIGATION ═══════ */}
      <section className="py-12 border-t border-cream-dark">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 flex justify-between items-center">
          {prevArea ? (
            <Link
              href={`/areas-de-interesse/${prevArea.slug}`}
              className="flex items-center gap-2 text-sm text-sage hover:text-sage-dark transition-colors"
            >
              <ArrowLeft size={16} />
              {prevArea.title}
            </Link>
          ) : (
            <span />
          )}
          {nextArea ? (
            <Link
              href={`/areas-de-interesse/${nextArea.slug}`}
              className="flex items-center gap-2 text-sm text-sage hover:text-sage-dark transition-colors"
            >
              {nextArea.title}
              <ArrowRight size={16} />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="py-16 bg-sage-dark text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-heading text-3xl font-semibold text-white">
            Tem dúvidas? Agende uma consulta
          </h2>
          <p className="mt-4 text-white/70">
            Cada caso é único. Conte com uma avaliação personalizada.
          </p>
          <Link
            href="/contato"
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-white text-sage-dark font-medium rounded-full hover:bg-cream transition-all duration-300"
          >
            Fale Comigo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
