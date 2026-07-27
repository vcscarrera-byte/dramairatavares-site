import type { Metadata } from "next";
import { Sparkles, Snowflake, Palette, Dna, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pacientes | Dra. Maíra Tavares - Oncologista",
  description:
    "Informações sobre beleza durante o tratamento oncológico, touca gelada, maquiagem durante quimioterapia e mutação genética.",
  alternates: { canonical: "https://dramairatavares.com.br/pacientes" },
};

const SECTIONS = [
  {
    id: "unhas",
    icon: <Sparkles size={26} strokeWidth={1.5} />,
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
    icon: <Snowflake size={26} strokeWidth={1.5} />,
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
    icon: <Palette size={26} strokeWidth={1.5} />,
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
    icon: <Dna size={26} strokeWidth={1.5} />,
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
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <span className="label-caps text-bronze-mid tracking-[0.3em]">
            Pacientes
          </span>
          <h1 className="mt-5 font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze max-w-2xl">
            Beleza e <span className="italic">bem-estar</span> durante o
            tratamento
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
          <p className="mt-6 text-base lg:text-lg text-stone leading-relaxed max-w-2xl">
            Orientações para cuidar de você ao longo do tratamento oncológico —
            porque bem-estar e autoestima fazem parte da recuperação.
          </p>
        </div>
      </section>

      {/* ORIENTAÇÕES */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {SECTIONS.map((section, i) => {
              const inverted = i === 1;
              const cardBg = [
                "bg-container-low",
                "bg-bronze text-white metallic-shadow",
                "bg-white metallic-shadow",
                "bg-bronze-tint/40",
              ][i];
              return (
                <article
                  key={section.id}
                  id={section.id}
                  className={`rounded-[32px] p-8 lg:p-10 ${cardBg}`}
                >
                  <div className="flex items-start gap-5 mb-6">
                    <span
                      className={`shrink-0 mt-1 ${
                        inverted ? "text-bronze-soft" : "text-bronze-metallic"
                      }`}
                    >
                      {section.icon}
                    </span>
                    <h2
                      className={`text-xl lg:text-2xl font-normal tracking-[0.02em] leading-snug ${
                        inverted ? "text-white" : "text-bronze"
                      }`}
                    >
                      {section.title}
                    </h2>
                  </div>
                  <ul className="space-y-3.5 lg:pl-11">
                    {section.content.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-3 text-sm lg:text-base leading-relaxed ${
                          inverted ? "text-bronze-tint" : "text-ink-soft"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
                            inverted ? "bg-bronze-soft" : "bg-bronze-metallic"
                          }`}
                          aria-hidden
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="bg-bronze-metallic rounded-[40px] px-8 py-12 lg:py-16 text-center metallic-shadow-lg">
            <h2 className="text-2xl lg:text-[28px] font-normal tracking-[0.03em] text-on-bronze">
              Dúvidas sobre o seu tratamento?
            </h2>
            <p className="mt-3 text-sm lg:text-base text-on-bronze max-w-md mx-auto leading-relaxed">
              Cada paciente é única. Agende uma consulta para orientações
              personalizadas.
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
