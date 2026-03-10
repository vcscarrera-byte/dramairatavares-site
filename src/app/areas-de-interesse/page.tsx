import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Shield,
  Activity,
  ClipboardList,
  Eye,
  Search,
} from "lucide-react";
import { AREAS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Áreas de Interesse | Dra. Maíra Tavares - Oncologista",
  description:
    "Câncer de mama e cânceres ginecológicos: colo do útero, ovário, endométrio, vulva e vagina. Conheça cada tipo e seus tratamentos.",
};

const ICON_MAP: Record<string, React.ReactNode> = {
  heart: <Heart size={28} />,
  shield: <Shield size={28} />,
  activity: <Activity size={28} />,
  clipboard: <ClipboardList size={28} />,
  eye: <Eye size={28} />,
  search: <Search size={28} />,
};

export default function AreasDeInteresse() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/30 to-sage/5" />
        <div className="absolute -top-20 -left-32 w-[500px] h-[500px] bg-blush/5 organic-blob-alt" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
            Áreas de Interesse
          </span>
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-charcoal mt-3 leading-tight">
            Cânceres de Mama e
            <br />
            <span className="text-sage">Ginecológicos</span>
          </h1>
          <div className="mt-4 w-20 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
          <p className="mt-6 text-charcoal-light text-lg max-w-2xl leading-relaxed">
            Conheça mais sobre cada tipo de câncer, seus sintomas, diagnóstico e
            opções de tratamento. Informação é o primeiro passo na luta contra a
            doença.
          </p>
        </div>
      </section>

      {/* ═══════ DESTAQUE: CÂNCER DE MAMA ═══════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/areas-de-interesse/cancer-de-mama"
            className="group block p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-sage/5 via-cream to-blush-light/20 border border-sage/10 hover:shadow-[0_12px_48px_rgba(91,123,106,0.1)] transition-all duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-sage/10 text-sage flex items-center justify-center mb-6 group-hover:bg-sage group-hover:text-white transition-all duration-400">
                  <Heart size={32} />
                </div>
                <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal">
                  Câncer de Mama
                </h2>
                <p className="mt-4 text-charcoal-light leading-relaxed text-lg">
                  O câncer de mama não é uma doença única. Existem vários tipos e
                  subtipos, cada um com características próprias. É o câncer mais
                  comum entre as mulheres no Brasil e no mundo.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sage font-medium group-hover:gap-3 transition-all duration-300">
                  Saiba mais <ArrowRight size={18} />
                </span>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-sage/8 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-sage/8 flex items-center justify-center">
                    <Heart size={64} className="text-sage/40" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══════ CÂNCERES GINECOLÓGICOS ═══════ */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-12">
            <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
              Cânceres Ginecológicos
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3">
              Outras Áreas
            </h2>
            <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
            <p className="mt-4 text-charcoal-light max-w-2xl leading-relaxed">
              Os cânceres ginecológicos se desenvolvem nos órgãos do sistema
              reprodutor feminino. São diagnosticados cerca de 30 mil novos
              casos todos os anos, muitas vezes em estágios já avançados.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AREAS.filter((a) => a.slug !== "cancer-de-mama").map((area) => (
              <Link
                key={area.slug}
                href={`/areas-de-interesse/${area.slug}`}
                className="group p-8 rounded-2xl bg-white border border-cream-dark/50 hover:shadow-[0_8px_40px_rgba(91,123,106,0.08)] hover:border-sage/20 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-sage/10 text-sage flex items-center justify-center mb-5 group-hover:bg-sage group-hover:text-white transition-all duration-400">
                  {ICON_MAP[area.icon]}
                </div>
                <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">
                  {area.title}
                </h3>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {area.shortDescription}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sage opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Saiba mais <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
