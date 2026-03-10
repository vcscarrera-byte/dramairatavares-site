import Link from "next/link";
import {
  ArrowRight,
  Phone,
  MapPin,
  Heart,
  Shield,
  Activity,
  ClipboardList,
  Eye,
  Search,
} from "lucide-react";
import { CONTACT, LOCATIONS, AREAS } from "@/lib/data";

const ICON_MAP: Record<string, React.ReactNode> = {
  heart: <Heart size={24} />,
  shield: <Shield size={24} />,
  activity: <Activity size={24} />,
  clipboard: <ClipboardList size={24} />,
  eye: <Eye size={24} />,
  search: <Search size={24} />,
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/40 to-blush-light/30" />
        <div className="absolute top-20 -right-32 w-[600px] h-[600px] bg-sage/5 organic-blob" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-blush/8 organic-blob-alt" />
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-sage/30 rounded-full" />
        <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-blush/20 rounded-full" />
        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-sage/20 rounded-full" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-32 pb-20">
          <div className="max-w-3xl">
            <div className="animate-fade-up">
              <span className="inline-block text-xs tracking-[0.3em] uppercase text-sage font-semibold mb-6 bg-sage/8 px-4 py-1.5 rounded-full">
                Oncologia Clínica — Salvador/BA
              </span>
            </div>

            <h1 className="animate-fade-up delay-100 font-heading text-5xl sm:text-6xl lg:text-7xl font-semibold text-charcoal leading-[1.08] tracking-tight">
              Dra. Maíra
              <br />
              <span className="text-sage">Tavares</span>
            </h1>

            <p className="animate-fade-up delay-200 mt-6 text-lg sm:text-xl text-charcoal-light leading-relaxed max-w-xl">
              Médica oncologista especializada no diagnóstico e tratamento do{" "}
              <strong className="text-charcoal font-medium">
                câncer de mama e tumores femininos
              </strong>
              , acolhendo e respeitando as dores e medos de cada paciente.
            </p>

            <div className="animate-fade-up delay-300 mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.3)] hover:shadow-[0_6px_28px_rgba(91,123,106,0.4)]"
              >
                Agende sua Consulta
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/sobre-mim"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/70 text-charcoal font-medium rounded-full hover:bg-white transition-all duration-300 border border-cream-dark"
              >
                Conheça a Dra. Maíra
              </Link>
            </div>

            <div className="animate-fade-up delay-400 mt-12 flex items-center gap-6 text-sm text-charcoal-light">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sage" />
                {CONTACT.crm}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blush" />
                {CONTACT.rqe}
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <path
              d="M0 60 C360 20 720 90 1080 40 C1260 15 1380 50 1440 60 V100 H0Z"
              fill="var(--color-white)"
            />
          </svg>
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO */}
      <section className="relative bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center mb-14">
            <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
              Áreas de Interesse
            </span>
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3">
              Cânceres de Mama e<br className="hidden sm:block" /> Ginecológicos
            </h2>
            <div className="mx-auto mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/areas-de-interesse/${area.slug}`}
                className="group relative p-8 rounded-2xl bg-cream/50 border border-cream-dark/50 hover:bg-white hover:shadow-[0_8px_40px_rgba(91,123,106,0.08)] hover:border-sage/20 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-sage/10 text-sage flex items-center justify-center mb-5 group-hover:bg-sage group-hover:text-white transition-all duration-400">
                  {ICON_MAP[area.icon]}
                </div>
                <h3 className="font-heading text-2xl font-semibold text-charcoal mb-3">
                  {area.title}
                </h3>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {area.shortDescription}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-sage opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Saiba mais <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUEM SOU */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-sage/4 organic-blob-alt" />
        <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] bg-blush/6 organic-blob" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-sage/10 via-blush-light/30 to-cream-dark">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-10">
                    <div className="w-32 h-32 mx-auto rounded-full bg-sage/15 flex items-center justify-center mb-6">
                      <span className="font-heading text-5xl text-sage font-semibold">
                        MT
                      </span>
                    </div>
                    <p className="font-heading text-2xl text-sage-dark font-medium">
                      Dra. Maíra Tavares
                    </p>
                    <p className="text-sm text-charcoal-light mt-1">
                      Oncologista Clínica
                    </p>
                  </div>
                </div>
                <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-sage/20 rounded-tl-xl" />
                <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-blush/30 rounded-br-xl" />
              </div>
              <div className="absolute -bottom-4 -right-4 lg:right-8 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] rounded-2xl px-6 py-4">
                <p className="text-xs text-charcoal-light uppercase tracking-wider">
                  Fellowship
                </p>
                <p className="font-heading text-lg font-semibold text-charcoal mt-0.5">
                  Univ. de Miami
                </p>
                <p className="text-xs text-sage">Silvester Cancer Center</p>
              </div>
            </div>

            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
                Quem Sou
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3 leading-tight">
                Ciência, otimismo
                <br />e acolhimento
              </h2>
              <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />

              <p className="mt-8 text-charcoal-light leading-relaxed">
                Médica oncologista especializada no diagnóstico e tratamento do
                câncer de mama e tumores femininos, acolhendo e respeitando as
                dores e medos de cada paciente, promovendo otimismo e caminhos
                seguros, em busca da melhor resposta ao tratamento e da qualidade
                de vida.
              </p>

              <blockquote className="mt-8 pl-5 border-l-2 border-blush italic text-charcoal/80 font-heading text-xl leading-relaxed">
                &ldquo;Para mim, foi muito natural escolher a medicina como
                profissão. Desde que entrei na faculdade, sabia que queria ser
                oncologista e tratar o câncer com toda minha força!&rdquo;
              </blockquote>

              <Link
                href="/sobre-mim"
                className="mt-10 inline-flex items-center gap-2 px-7 py-3.5 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.25)]"
              >
                Saiba mais sobre mim
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MISSÃO */}
      <section className="relative bg-sage-dark py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border border-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white rounded-full" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-blush-light font-semibold">
            Missão
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mt-4 leading-tight">
            Cuidado e empatia além da medicina
          </h2>
          <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            No diagnóstico e tratamento do câncer de mama e tumores femininos,
            acolhendo e respeitando as dores e medos de cada paciente,
            promovendo otimismo e caminhos seguros para melhor resposta ao
            tratamento e qualidade de vida.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[
              "Competência",
              "Humanização",
              "Acolhimento",
              "Ciência",
              "Leveza",
              "Otimismo",
              "Integridade",
            ].map((value) => (
              <span
                key={value}
                className="px-5 py-2 border border-white/15 rounded-full text-sm text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDAMENTO & LOCAIS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
                Agendamento
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3">
                Fale Comigo
              </h2>
              <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />

              <div className="mt-10 space-y-6">
                <a
                  href={CONTACT.phoneHref}
                  className="group flex items-center gap-5 p-5 rounded-2xl bg-cream/50 border border-cream-dark/50 hover:bg-sage/5 hover:border-sage/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-sage/10 text-sage flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-light uppercase tracking-wider">
                      Telefone
                    </p>
                    <p className="font-heading text-xl font-semibold text-charcoal">
                      {CONTACT.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 p-5 rounded-2xl bg-cream/50 border border-cream-dark/50 hover:bg-sage/5 hover:border-sage/20 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-charcoal-light uppercase tracking-wider">
                      WhatsApp
                    </p>
                    <p className="font-heading text-xl font-semibold text-charcoal">
                      {CONTACT.whatsapp}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
                Locais de Atendimento
              </span>
              <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal mt-3">
                Onde Atendo
              </h2>
              <div className="mt-4 w-16 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />

              <div className="mt-10 space-y-6">
                {LOCATIONS.map((loc) => (
                  <div
                    key={loc.name}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-cream/50 border border-cream-dark/50"
                  >
                    <div className="w-10 h-10 rounded-lg bg-blush/10 text-blush flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="font-heading text-lg font-semibold text-charcoal">
                        {loc.name}
                      </p>
                      {loc.detail && (
                        <p className="text-xs text-charcoal-light mt-0.5">
                          {loc.detail}
                        </p>
                      )}
                      <p className="text-sm text-charcoal-light mt-1">
                        {loc.address}, {loc.city}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blush-light/40 via-cream to-sage/5" />
        <div className="absolute top-10 right-10 w-40 h-40 bg-sage/5 organic-blob" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-10 text-center">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-charcoal leading-tight">
            O primeiro passo é o
            <br />
            <span className="text-sage">acolhimento</span>
          </h2>
          <p className="mt-6 text-charcoal-light text-lg max-w-xl mx-auto">
            Agende sua consulta e receba um atendimento humanizado e
            especializado em oncologia.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.3)]"
            >
              Fale pelo WhatsApp
              <ArrowRight size={18} />
            </a>
            <Link
              href="/contato"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-charcoal font-medium rounded-full hover:bg-cream-dark transition-all duration-300 border border-cream-dark"
            >
              Ver todos os contatos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
