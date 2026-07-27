import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Ribbon,
  Shield,
  Activity,
  ClipboardList,
  Eye,
  Search,
} from "lucide-react";
import { AREAS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Áreas de Atuação | Dra. Maíra Tavares - Oncologista",
  description:
    "Câncer de mama e cânceres ginecológicos: colo do útero, ovário, endométrio, vulva e vagina. Conheça cada tipo e seus tratamentos.",
  alternates: { canonical: "https://dramairatavares.com.br/areas-de-interesse" },
};

const ICON_MAP: Record<string, React.ReactNode> = {
  heart: <Ribbon size={30} strokeWidth={1.5} />,
  shield: <Shield size={24} strokeWidth={1.5} />,
  activity: <Activity size={24} strokeWidth={1.5} />,
  clipboard: <ClipboardList size={24} strokeWidth={1.5} />,
  eye: <Eye size={24} strokeWidth={1.5} />,
  search: <Search size={24} strokeWidth={1.5} />,
};

export default function AreasDeInteresse() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <span className="label-caps text-bronze-mid tracking-[0.3em]">
            Áreas de Atuação
          </span>
          <h1 className="mt-5 font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze max-w-2xl">
            Câncer de mama e{" "}
            <span className="italic">tumores ginecológicos</span>
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
          <p className="mt-6 text-base lg:text-lg text-stone leading-relaxed max-w-2xl">
            Conheça cada tipo de câncer, seus sintomas, diagnóstico e opções de
            tratamento. Informação clara é o primeiro passo do cuidado.
          </p>
        </div>
      </section>

      {/* DESTAQUE: MAMA */}
      <section className="pb-16 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <Link
            href="/areas-de-interesse/cancer-de-mama"
            className="group block bg-bronze text-white rounded-[40px] p-8 lg:p-14 metallic-shadow-lg hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-bronze-soft">{ICON_MAP.heart}</span>
                <h2 className="mt-6 text-[28px] lg:text-[36px] font-normal tracking-[0.03em] leading-tight">
                  Câncer de Mama
                </h2>
                <p className="mt-5 text-base leading-relaxed text-bronze-tint max-w-xl">
                  O câncer mais comum entre as mulheres no Brasil e no mundo — e
                  não é uma doença única. Existem vários tipos e subtipos, cada
                  um com características e tratamentos próprios.
                </p>
                <span className="mt-8 inline-flex items-center gap-2.5 label-caps text-[11px] text-bronze-soft group-hover:gap-4 transition-all duration-300">
                  Saiba mais <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </div>
              <div className="hidden lg:flex items-center justify-center" aria-hidden>
                <div className="w-56 h-56 rounded-full border border-bronze-soft/30 flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full border border-bronze-soft/40 flex items-center justify-center text-bronze-soft/70">
                    <Ribbon size={56} strokeWidth={1} />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* GINECOLÓGICOS */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="mb-12 max-w-2xl">
            <h2 className="flex items-center gap-4 text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
              <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
              Cânceres Ginecológicos
            </h2>
            <p className="mt-5 text-base text-stone leading-relaxed">
              Desenvolvem-se nos órgãos do sistema reprodutor feminino. São
              cerca de 30 mil novos casos por ano no Brasil, muitas vezes
              diagnosticados em estágios já avançados — por isso a atenção aos
              sinais importa tanto.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {AREAS.filter((a) => a.slug !== "cancer-de-mama").map((area) => (
              <Link
                key={area.slug}
                href={`/areas-de-interesse/${area.slug}`}
                className="group bg-white rounded-3xl p-8 metallic-shadow flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="text-bronze-metallic">
                  {ICON_MAP[area.icon]}
                </span>
                <h3 className="text-lg font-medium tracking-[0.02em] text-bronze">
                  {area.title}
                </h3>
                <p className="text-sm text-stone leading-relaxed">
                  {area.shortDescription}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid group-hover:gap-3.5 transition-all duration-300">
                  Saiba mais <ArrowRight size={12} strokeWidth={1.5} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
