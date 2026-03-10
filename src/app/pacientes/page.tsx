import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Snowflake, Palette, Dna } from "lucide-react";

export const metadata: Metadata = {
  title: "Pacientes | Dra. Maíra Tavares - Oncologista",
  description:
    "Informações sobre beleza durante o tratamento oncológico, touca gelada, maquiagem durante quimioterapia e mutação genética.",
};

const SECTIONS = [
  {
    id: "unhas",
    icon: <Sparkles size={24} />,
    title: "Como fazer as unhas durante a quimioterapia",
    content: [
      "Mantenha um kit pessoal de unhas (cortador, lixa, esmalte)",
      "Evite retirar cutículas para prevenir infecções",
      "Use técnicas suaves",
      "Hidrate as mãos regularmente",
      "Consulte sempre seu oncologista sobre cuidados específicos",
    ],
  },
  {
    id: "touca",
    icon: <Snowflake size={24} />,
    title: "Touca Gelada (Scalp Cooling)",
    content: [
      "A alopecia é uma das preocupações mais frequentes entre pacientes em tratamento oncológico",
      "A touca gelada reduz a exposição do couro cabeludo à quimioterapia, diminuindo a temperatura antes, durante e após a infusão",
      "Cuidados pós-tratamento: evitar prender, pentear e usar secador",
      "Consulte seu oncologista sobre a eficácia conforme o tipo de câncer e medicação utilizada",
    ],
  },
  {
    id: "maquiagem",
    icon: <Palette size={24} />,
    title: "Maquiagem durante a quimioterapia",
    content: [
      "Verifique a data de validade dos produtos",
      "Teste para alergias antes de aplicar",
      "Remova a maquiagem completamente para prevenir irritação",
      "Priorize produtos hipoalergênicos",
      "Consulte o médico sobre recomendações de produtos",
    ],
  },
  {
    id: "genetica",
    icon: <Dna size={24} />,
    title: "Mutação Genética",
    content: [
      "Aproximadamente 10% dos cânceres de mama estão relacionados a mutações genéticas hereditárias",
      "A maioria dos cânceres ocorre sem histórico familiar",
      "Mutações comuns em tumores femininos: BRCA 1/2, PTEN, PALB",
      "Entender o histórico familiar é importante, mas a presença de mutação não garante a manifestação da doença",
      "Converse com seu oncologista sobre a indicação de testes genéticos",
    ],
  },
];

export default function Pacientes() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-blush-light/20 to-cream-dark/30" />
        <div className="absolute -top-20 -right-32 w-[500px] h-[500px] bg-blush/5 organic-blob" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
            Pacientes
          </span>
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-charcoal mt-3 leading-tight">
            Beleza e Câncer
          </h1>
          <div className="mt-4 w-20 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
          <p className="mt-6 text-charcoal-light text-lg max-w-2xl leading-relaxed">
            Informações e orientações para cuidar de você durante o tratamento
            oncológico. Porque bem-estar e autoestima fazem parte da
            recuperação.
          </p>
        </div>
      </section>

      {/* ═══════ CONTENT SECTIONS ═══════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 space-y-16">
          {SECTIONS.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="p-8 lg:p-10 rounded-2xl bg-cream/40 border border-cream-dark/50"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-sage/10 text-sage flex items-center justify-center shrink-0">
                  {section.icon}
                </div>
                <h2 className="font-heading text-3xl font-semibold text-charcoal leading-tight">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-4 ml-16">
                {section.content.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-charcoal-light leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blush mt-2.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section className="relative py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blush-light/30 via-cream to-sage/5" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10 text-center">
          <h2 className="font-heading text-4xl font-semibold text-charcoal">
            Tem dúvidas sobre seu tratamento?
          </h2>
          <p className="mt-4 text-charcoal-light text-lg">
            Cada paciente é única. Agende uma consulta para orientações
            personalizadas.
          </p>
          <Link
            href="/contato"
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.3)]"
          >
            Agende sua Consulta
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
