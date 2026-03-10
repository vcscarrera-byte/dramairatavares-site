import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, Award, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre Mim | Dra. Maíra Tavares - Oncologista",
  description:
    "Conheça a trajetória da Dra. Maíra Tavares, médica oncologista com fellowship na Universidade de Miami e pós-graduação em Harvard.",
};

const CURRICULUM = [
  {
    title: "Oncologista Clínica",
    institution: "Santa Casa de Misericórdia da Bahia — Hospital Santa Isabel",
    icon: <Award size={20} />,
  },
  {
    title: "Fellowship em Oncologia",
    institution: "Universidade de Miami — Silvester Cancer Center",
    icon: <Globe size={20} />,
  },
  {
    title: "Pós-Graduação em Pesquisa Clínica",
    institution: "Harvard Medical School",
    icon: <GraduationCap size={20} />,
  },
  {
    title: "Especialista em Clínica Médica",
    institution: "Hospital Irmã Dulce",
    icon: <Award size={20} />,
  },
  {
    title: "Graduação em Medicina",
    institution: "EBMSP (Escola Baiana de Medicina e Saúde Pública)",
    icon: <GraduationCap size={20} />,
  },
];

const MEMBERSHIPS = [
  "Sociedade Brasileira de Oncologia Clínica (SBOC)",
  "American Society of Clinical Oncology (ASCO)",
  "European Society for Medical Oncology (ESMO)",
];

export default function SobreMim() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/30 to-blush-light/20" />
        <div className="absolute -top-20 -right-32 w-[500px] h-[500px] bg-sage/5 organic-blob" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
            Sobre Mim
          </span>
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-charcoal mt-3 leading-tight">
            Uma história de
            <br />
            <span className="text-sage">força e empatia</span>
          </h1>
          <div className="mt-4 w-20 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
        </div>
      </section>

      {/* ═══════ DEPOIMENTO PESSOAL ═══════ */}
      <section className="relative bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Decorative element */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-sage/8 via-cream-dark to-blush-light/40 flex items-center justify-center">
                <div className="text-center p-10">
                  <div className="w-36 h-36 mx-auto rounded-full bg-sage/12 flex items-center justify-center mb-6">
                    <span className="font-heading text-6xl text-sage font-semibold">
                      MT
                    </span>
                  </div>
                  <p className="font-heading text-2xl text-sage-dark font-medium">
                    Dra. Maíra Tavares
                  </p>
                  <p className="text-sm text-charcoal-light mt-1">
                    CRM-BA 19598 | RQE Nº 11329
                  </p>
                </div>
              </div>
              <div className="absolute top-6 left-6 w-14 h-14 border-t-2 border-l-2 border-sage/15 rounded-tl-2xl" />
              <div className="absolute bottom-6 right-6 w-14 h-14 border-b-2 border-r-2 border-blush/20 rounded-br-2xl" />
            </div>

            {/* Story */}
            <div>
              <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-charcoal">
                Minha Trajetória
              </h2>
              <div className="mt-4 w-14 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />

              <div className="mt-8 space-y-5 text-charcoal-light leading-relaxed">
                <p>
                  Convivo com o câncer desde a barriga da minha mãe. Meu pai
                  teve diagnóstico de câncer de pulmão quando ela descobriu a
                  gravidez. Infelizmente, ele faleceu antes de eu completar 1
                  ano. Minha mãe se formou em psicologia e dedicou sua carreira
                  à oncologia.
                </p>
                <p>
                  Aos 6 anos, quando percebi uma queda de cabelo, pensei que
                  estivesse com câncer — tão presente a doença estava na minha
                  vida desde cedo.
                </p>
                <p>
                  Escolher a medicina foi natural. Desde que entrei na
                  faculdade, sabia que queria ser oncologista.
                </p>
              </div>

              <blockquote className="mt-8 pl-5 border-l-2 border-blush italic text-charcoal/80 font-heading text-xl leading-relaxed">
                &ldquo;Foi assim que começou a paixão, mas o amor mesmo veio e
                ainda vem todos os dias com cada vitória.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ MISSÃO, VISÃO, VALORES ═══════ */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-blush/5 organic-blob" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Missão */}
            <div className="p-8 rounded-2xl bg-white border border-cream-dark/50 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
              <span className="inline-block px-3 py-1 rounded-full bg-sage/8 text-sage text-xs font-semibold tracking-wider uppercase">
                Missão
              </span>
              <p className="mt-5 text-charcoal-light leading-relaxed">
                Cuidado e empatia além da medicina, no diagnóstico e tratamento
                do câncer de mama e tumores femininos, acolhendo e respeitando
                as dores e medos de cada paciente.
              </p>
            </div>

            {/* Visão */}
            <div className="p-8 rounded-2xl bg-sage-dark text-white">
              <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white/80 text-xs font-semibold tracking-wider uppercase">
                Visão
              </span>
              <p className="mt-5 text-white/80 leading-relaxed">
                Ser reconhecida no tratamento oncológico do câncer de mama e
                tumores femininos, como uma referência de profissionalismo,
                competência e acolhimento.
              </p>
            </div>

            {/* Valores */}
            <div className="p-8 rounded-2xl bg-white border border-cream-dark/50 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
              <span className="inline-block px-3 py-1 rounded-full bg-blush/10 text-blush-dark text-xs font-semibold tracking-wider uppercase">
                Valores
              </span>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Competência",
                  "Autoridade",
                  "Humanização",
                  "Acolhimento",
                  "Ciência",
                  "Leveza",
                  "Otimismo",
                  "Integridade",
                ].map((v) => (
                  <span
                    key={v}
                    className="px-3 py-1.5 bg-cream rounded-full text-sm text-charcoal-light"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CURRÍCULO ═══════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
              Currículo
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3">
              Formação Profissional
            </h2>
            <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
          </div>

          <div className="mt-12 space-y-6 max-w-3xl">
            {CURRICULUM.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-5 p-6 rounded-2xl bg-cream/50 border border-cream-dark/50 hover:shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center shrink-0 mt-0.5">
                  {item.icon}
                </div>
                <div>
                  <p className="font-heading text-xl font-semibold text-charcoal">
                    {item.title}
                  </p>
                  <p className="text-sm text-charcoal-light mt-1">
                    {item.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Memberships */}
          <div className="mt-16 max-w-3xl">
            <h3 className="font-heading text-2xl font-semibold text-charcoal mb-6">
              Membro de Sociedades
            </h3>
            <div className="flex flex-wrap gap-3">
              {MEMBERSHIPS.map((m) => (
                <span
                  key={m}
                  className="px-5 py-2.5 bg-sage/8 rounded-full text-sm text-sage-dark font-medium"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/contato"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.25)]"
            >
              Agende sua Consulta
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
