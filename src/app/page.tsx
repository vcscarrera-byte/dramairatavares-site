import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_URL } from "@/lib/constants";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  MapPin,
  Ribbon,
  Shield,
  Activity,
  ClipboardList,
  Eye,
  Search,
} from "lucide-react";
import { CONTACT, LOCATIONS, AREAS } from "@/lib/data";

const ICON_MAP: Record<string, React.ReactNode> = {
  heart: <Ribbon size={28} strokeWidth={1.5} />,
  shield: <Shield size={22} strokeWidth={1.5} />,
  activity: <Activity size={22} strokeWidth={1.5} />,
  clipboard: <ClipboardList size={22} strokeWidth={1.5} />,
  eye: <Eye size={22} strokeWidth={1.5} />,
  search: <Search size={22} strokeWidth={1.5} />,
};

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

const CREDENTIALS = [
  { label: "Fellowship", value: "Universidade de Miami · Sylvester" },
  { label: "Pós-graduação", value: "Harvard Medical School" },
  { label: "Membro", value: "SBOC · ASCO · ESMO" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-28 lg:pt-40 pb-16 lg:pb-24 overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="animate-fade-up label-caps text-bronze-mid tracking-[0.3em]">
                Oncologia Clínica · Salvador, Bahia
              </span>

              <h1 className="animate-fade-up delay-100 mt-6 font-light text-[40px] leading-[1.12] lg:text-[52px] tracking-[0.04em] text-bronze">
                Cuidado oncológico{" "}
                <span className="italic inline-block">dedicado à mulher</span>
              </h1>

              <p className="animate-fade-up delay-200 mt-6 text-base lg:text-lg text-stone leading-relaxed max-w-md">
                Câncer de mama e tumores ginecológicos, do diagnóstico ao
                seguimento — com ciência, otimismo e o tempo que a sua história
                merece.
              </p>

              <div className="animate-fade-up delay-300 mt-10 flex flex-col sm:flex-row w-full sm:w-auto gap-4">
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-full bg-bronze-metallic text-on-bronze label-caps whitespace-nowrap metallic-shadow hover:bg-bronze-soft active:scale-95 transition-all duration-300"
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  Agendar pelo WhatsApp
                </a>
                <Link
                  href="/sobre-mim"
                  className="hidden sm:inline-flex items-center justify-center gap-2.5 px-8 py-5 rounded-full border border-bronze-metallic text-bronze label-caps whitespace-nowrap hover:bg-bronze-tint/30 active:scale-95 transition-all duration-300"
                >
                  Conheça a Dra. Maíra
                </Link>
              </div>

              <p className="animate-fade-up delay-400 hidden lg:block mt-8 text-[11px] tracking-[0.15em] text-stone">
                {CONTACT.crm} · {CONTACT.rqe}
              </p>
            </div>

            <div className="animate-fade-up delay-200 relative aspect-[4/5] max-w-md w-full mx-auto rounded-3xl overflow-hidden metallic-shadow-lg animate-float bg-gradient-to-br from-container-low via-bronze-tint/40 to-bronze-soft/30">
              <Image
                src="/images/maira-profissional.jpg"
                alt="Dra. Maíra Tavares, oncologista clínica, em retrato profissional de jaleco branco"
                fill
                priority
                sizes="(min-width: 1024px) 448px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/25 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* CREDENCIAIS */}
      <section className="border-y border-outline-soft/40 bg-container-low">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {CREDENTIALS.map((c) => (
              <div
                key={c.label}
                className="flex items-baseline sm:flex-col lg:flex-row gap-2 lg:gap-3 justify-center text-center sm:text-left"
              >
                <span className="label-caps text-[10px] text-bronze-mid shrink-0">
                  {c.label}
                </span>
                <span className="text-sm text-ink-soft">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BIO */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="bg-container-low rounded-[40px] p-8 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
              <div className="lg:col-span-3">
                <h2 className="flex items-center gap-4 text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
                  <span className="w-12 h-px bg-bronze shrink-0" aria-hidden />
                  Dra. Maíra Tavares
                </h2>
                <p className="mt-8 text-base text-ink-soft leading-relaxed">
                  Médica oncologista especializada no diagnóstico e tratamento
                  do câncer de mama e tumores femininos, acolhendo e respeitando
                  as dores e medos de cada paciente — promovendo otimismo e
                  caminhos seguros, em busca da melhor resposta ao tratamento e
                  da qualidade de vida.
                </p>
                <blockquote className="mt-8 text-lg lg:text-xl font-light italic leading-relaxed text-bronze-mid">
                  &ldquo;Para mim, foi muito natural escolher a medicina como
                  profissão. Desde que entrei na faculdade, sabia que queria ser
                  oncologista e tratar o câncer com toda minha força.&rdquo;
                </blockquote>
                <Link
                  href="/sobre-mim"
                  className="mt-10 inline-flex items-center gap-2 label-caps text-[11px] text-bronze hover:gap-3.5 transition-all duration-300"
                >
                  Ler a história completa
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 content-center">
                {[
                  {
                    kicker: "Residência",
                    title: "Oncologia Clínica",
                    place: "Santa Casa da Bahia — Hospital Santa Isabel",
                  },
                  {
                    kicker: "Fellowship",
                    title: "Oncologia",
                    place: "Universidade de Miami — Sylvester Cancer Center",
                  },
                  {
                    kicker: "Pós-graduação",
                    title: "Pesquisa Clínica",
                    place: "Harvard Medical School",
                  },
                ].map((item) => (
                  <div
                    key={item.kicker}
                    className="bg-surface rounded-2xl p-6 metallic-shadow"
                  >
                    <p className="label-caps text-[9px] text-bronze-mid">
                      {item.kicker}
                    </p>
                    <p className="mt-2.5 text-sm font-medium text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-stone leading-relaxed">
                      {item.place}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ÁREAS DE ATUAÇÃO */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
              Áreas de Atuação
            </h2>
            <div className="w-12 h-px bg-bronze-metallic mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Destaque: mama */}
            <Link
              href="/areas-de-interesse/cancer-de-mama"
              className="group bg-white rounded-3xl p-8 lg:p-10 metallic-shadow flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <span className="text-bronze">{ICON_MAP.heart}</span>
              <h3 className="text-xl font-medium tracking-[0.02em] text-bronze">
                Câncer de Mama
              </h3>
              <p className="text-sm text-stone leading-relaxed">
                O câncer mais comum entre as mulheres — e não é uma doença
                única. Vários tipos e subtipos, cada um com características e
                tratamentos próprios.
              </p>
              <span className="mt-auto inline-flex items-center gap-2 label-caps text-[10px] text-bronze-mid group-hover:gap-3.5 transition-all duration-300">
                Saiba mais <ArrowRight size={12} strokeWidth={1.5} />
              </span>
            </Link>

            {/* Destaque invertido: colo do útero */}
            <Link
              href="/areas-de-interesse/cancer-do-colo-do-utero"
              className="group bg-bronze text-white rounded-3xl p-8 lg:p-10 metallic-shadow flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <span className="text-bronze-soft">{ICON_MAP.shield}</span>
              <h3 className="text-xl font-medium tracking-[0.02em]">
                Câncer do Colo do Útero
              </h3>
              <p className="text-sm text-bronze-tint leading-relaxed">
                O terceiro mais comum entre as brasileiras — e considerado
                evitável. Rastreamento e vacinação mudam essa história.
              </p>
              <span className="mt-auto inline-flex items-center gap-2 label-caps text-[10px] text-bronze-soft group-hover:gap-3.5 transition-all duration-300">
                Saiba mais <ArrowRight size={12} strokeWidth={1.5} />
              </span>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {AREAS.filter(
              (a) =>
                !["cancer-de-mama", "cancer-do-colo-do-utero"].includes(a.slug)
            ).map((area) => (
              <Link
                key={area.slug}
                href={`/areas-de-interesse/${area.slug}`}
                className="group flex items-start gap-5 rounded-3xl bg-container-low p-6 lg:p-7 hover:bg-container transition-colors duration-300"
              >
                <span className="text-bronze-metallic mt-0.5 shrink-0">
                  {ICON_MAP[area.icon]}
                </span>
                <span>
                  <span className="block text-base font-medium tracking-[0.02em] text-ink group-hover:text-bronze transition-colors duration-300">
                    {area.title}
                  </span>
                  <span className="mt-1.5 block text-sm text-stone leading-relaxed">
                    {area.shortDescription}
                  </span>
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/areas-de-interesse"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-bronze-metallic text-bronze label-caps text-[11px] hover:bg-bronze-tint/30 active:scale-95 transition-all duration-300"
            >
              Ver todas as áreas
              <ArrowRight size={13} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* UNIDADES */}
      <section className="bg-container py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-bronze">
              Onde Atendo
            </h2>
            <div className="w-12 h-px bg-bronze-metallic mx-auto mt-4" />
            <p className="mt-5 text-sm text-stone">
              Três unidades Oncologia D&apos;Or em Salvador
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.name}
                className="bg-surface rounded-3xl p-8 metallic-shadow flex flex-col overflow-hidden"
              >
                {/* FOTO: fachada/recepção da unidade — substituir por <Image> */}
                <div className="h-36 -mx-8 -mt-8 mb-7 bg-gradient-to-br from-bronze-tint/60 via-container-low to-bronze-soft/40 flex items-end p-4">
                  <span className="label-caps text-[9px] text-bronze-mid bg-surface/85 rounded-full px-3 py-1.5">
                    Foto da unidade
                  </span>
                </div>
                <MapPin
                  size={22}
                  strokeWidth={1.5}
                  className="text-bronze-metallic"
                />
                <h3 className="mt-5 text-lg font-medium tracking-[0.02em] text-bronze">
                  {loc.name}
                </h3>
                {loc.detail && (
                  <p className="mt-1 text-xs text-stone">{loc.detail}</p>
                )}
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                  {loc.address}
                  <br />
                  {loc.city}
                </p>
                <a
                  href={loc.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center w-full border border-bronze/40 text-bronze py-3.5 rounded-lg label-caps text-[10px] hover:bg-bronze hover:text-white active:scale-95 transition-all duration-300"
                >
                  Ver no mapa
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="relative bg-bronze-metallic rounded-[40px] px-8 py-14 lg:py-20 text-center metallic-shadow-lg overflow-hidden">
            <div
              className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"
              aria-hidden
            />
            <h2 className="text-2xl lg:text-[32px] font-normal tracking-[0.03em] text-on-bronze">
              Inicie sua jornada de cuidado
            </h2>
            <p className="mt-4 text-sm lg:text-base text-on-bronze max-w-md mx-auto leading-relaxed">
              O primeiro passo é uma conversa. Agende sua consulta pelo WhatsApp
              ou telefone.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={CONTACT.whatsappHref}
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
            <p className="mt-10 text-[10px] tracking-[0.2em] uppercase text-on-bronze">
              {CONTACT.crm} · {CONTACT.rqe}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
