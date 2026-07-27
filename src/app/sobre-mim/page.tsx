import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sobre | Dra. Maíra Tavares - Oncologista",
  description:
    "Conheça a trajetória da Dra. Maíra Tavares, médica oncologista com fellowship na Universidade de Miami e pós-graduação em Harvard.",
  alternates: { canonical: "https://dramairatavares.com.br/sobre-mim" },
};

const CURRICULUM = [
  {
    title: "Graduação em Medicina",
    institution: "EBMSP — Escola Baiana de Medicina e Saúde Pública",
  },
  {
    title: "Especialização em Clínica Médica",
    institution: "Hospital Irmã Dulce",
  },
  {
    title: "Residência em Oncologia Clínica",
    institution: "Santa Casa de Misericórdia da Bahia — Hospital Santa Isabel",
  },
  {
    title: "Fellowship em Oncologia",
    institution: "Universidade de Miami — Sylvester Cancer Center",
  },
  {
    title: "Pós-graduação em Pesquisa Clínica",
    institution: "Harvard Medical School",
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
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <span className="label-caps text-bronze-mid tracking-[0.3em]">
            Sobre
          </span>
          <h1 className="mt-5 font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze max-w-2xl">
            Uma história que começou{" "}
            <span className="italic">antes de mim</span>
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
        </div>
      </section>

      {/* TRAJETÓRIA */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <figure className="max-w-md w-full mx-auto">
              <div className="relative aspect-square rounded-3xl overflow-hidden metallic-shadow bg-gradient-to-br from-container-low via-bronze-tint/40 to-bronze-soft/30">
                <Image
                  src="/images/maira-profissional.jpg"
                  alt="Dra. Maíra Tavares, oncologista clínica, em retrato profissional de jaleco branco"
                  fill
                  sizes="(min-width: 1024px) 448px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-5 text-center">
                <p className="text-base font-medium tracking-[0.02em] text-bronze">
                  Dra. Maíra Tavares
                </p>
                <p className="mt-1 text-[11px] tracking-[0.15em] text-stone">
                  {CONTACT.crm} · {CONTACT.rqe}
                </p>
              </figcaption>
            </figure>

            <div>
              <h2 className="flex items-center gap-4 text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
                <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
                Minha trajetória
              </h2>

              <div className="mt-8 space-y-5 text-base text-ink-soft leading-relaxed">
                <p>
                  Convivo com o câncer desde a barriga da minha mãe. Meu pai
                  teve diagnóstico de câncer de pulmão quando ela descobriu a
                  gravidez — infelizmente, ele faleceu antes de eu completar um
                  ano. Minha mãe se formou em psicologia e dedicou a carreira à
                  oncologia.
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

              <blockquote className="mt-8 text-lg lg:text-xl font-light italic leading-relaxed text-bronze-mid">
                &ldquo;Foi assim que começou a paixão, mas o amor mesmo veio e
                ainda vem todos os dias com cada vitória.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* MISSÃO / VISÃO / VALORES */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="bg-container-low rounded-[40px] p-8 lg:p-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
              <div>
                <p className="label-caps text-[10px] text-bronze-mid">
                  Missão
                </p>
                <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                  Cuidado e empatia além da medicina, no diagnóstico e
                  tratamento do câncer de mama e tumores femininos, acolhendo e
                  respeitando as dores e medos de cada paciente.
                </p>
              </div>
              <div className="md:border-l md:border-outline-soft/50 md:pl-8 lg:pl-12">
                <p className="label-caps text-[10px] text-bronze-mid">Visão</p>
                <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                  Ser reconhecida no tratamento oncológico do câncer de mama e
                  tumores femininos como referência de profissionalismo,
                  competência e acolhimento.
                </p>
              </div>
              <div className="md:border-l md:border-outline-soft/50 md:pl-8 lg:pl-12">
                <p className="label-caps text-[10px] text-bronze-mid">
                  Valores
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Competência",
                    "Humanização",
                    "Acolhimento",
                    "Ciência",
                    "Leveza",
                    "Otimismo",
                    "Integridade",
                  ].map((v) => (
                    <span
                      key={v}
                      className="px-3.5 py-1.5 bg-bronze-tint/60 text-on-bronze-tint rounded-full text-xs tracking-[0.05em]"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMAÇÃO */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <h2 className="flex items-center gap-4 text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
            <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
            Formação
          </h2>

          <ol className="mt-12 max-w-2xl relative border-l border-outline-soft/60 ml-1.5">
            {CURRICULUM.map((item) => (
              <li key={item.title} className="relative pl-8 pb-10 last:pb-0">
                <span
                  className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-bronze-metallic"
                  aria-hidden
                />
                <p className="text-base font-medium tracking-[0.02em] text-ink">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-stone">{item.institution}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 max-w-2xl">
            <p className="label-caps text-[10px] text-bronze-mid mb-5">
              Membro de sociedades
            </p>
            <div className="flex flex-wrap gap-3">
              {MEMBERSHIPS.map((m) => (
                <span
                  key={m}
                  className="px-5 py-2.5 bg-bronze-tint/60 text-on-bronze-tint rounded-full text-sm"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-14 inline-flex items-center gap-2.5 px-8 py-5 rounded-full bg-bronze-metallic text-on-bronze label-caps metallic-shadow hover:bg-bronze-soft active:scale-95 transition-all duration-300"
          >
            <MessageCircle size={14} strokeWidth={1.5} />
            Agendar Consulta
          </a>
        </div>
      </section>
    </>
  );
}
