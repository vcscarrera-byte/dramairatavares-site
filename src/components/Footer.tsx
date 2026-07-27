import Link from "next/link";
import { Phone, MapPin, Instagram, MessageCircle } from "lucide-react";
import { CONTACT, LOCATIONS } from "@/lib/data";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/sobre-mim", label: "Sobre" },
  { href: "/areas-de-interesse", label: "Áreas de Atuação" },
  { href: "/pacientes", label: "Pacientes" },
  { href: "/artigos", label: "Artigos" },
  { href: "/contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-container-highest border-t border-outline-soft/40">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-16 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Marca */}
          <div>
            <p className="label-caps text-bronze">Dra. Maíra Tavares</p>
            <p className="mt-3 text-sm text-ink-soft leading-relaxed">
              Oncologia clínica dedicada à mulher — câncer de mama e tumores
              ginecológicos.
            </p>
            <p className="mt-4 text-[11px] tracking-[0.15em] text-stone">
              {CONTACT.crm} · {CONTACT.rqe}
            </p>
          </div>

          {/* Navegação */}
          <div>
            <p className="label-caps text-[10px] text-stone mb-5">Navegação</p>
            <nav className="flex flex-col gap-3">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-ink-soft hover:text-bronze transition-colors duration-300 w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div>
            <p className="label-caps text-[10px] text-stone mb-5">Contato</p>
            <div className="flex flex-col gap-3">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2.5 text-sm text-ink-soft hover:text-bronze transition-colors w-fit"
              >
                <Phone size={14} strokeWidth={1.5} className="text-bronze-deep" />
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-ink-soft hover:text-bronze transition-colors w-fit"
              >
                <MessageCircle
                  size={14}
                  strokeWidth={1.5}
                  className="text-bronze-deep"
                />
                {CONTACT.whatsapp}
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-ink-soft hover:text-bronze transition-colors w-fit"
              >
                <Instagram
                  size={14}
                  strokeWidth={1.5}
                  className="text-bronze-deep"
                />
                {CONTACT.instagramHandle}
              </a>
            </div>
          </div>

          {/* Atendimento */}
          <div>
            <p className="label-caps text-[10px] text-stone mb-5">Onde atendo</p>
            <div className="flex flex-col gap-4">
              {LOCATIONS.map((loc) => (
                <div key={loc.name} className="flex items-start gap-2.5">
                  <MapPin
                    size={14}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0 text-bronze-deep"
                  />
                  <div>
                    <p className="text-sm text-ink-soft">{loc.name}</p>
                    <p className="text-xs text-stone mt-0.5">
                      {loc.address}, {loc.city}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-outline-soft/40 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone">
            &copy; {new Date().getFullYear()} Dra. Maíra Tavares — Todos os
            direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={CONTACT.doctoralia}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-stone hover:text-bronze transition-colors"
            >
              Doctoralia
            </a>
            <a
              href={CONTACT.lattes}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-stone hover:text-bronze transition-colors"
            >
              Currículo Lattes
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
