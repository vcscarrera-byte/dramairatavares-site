import Link from "next/link";
import { Phone, MapPin, Instagram } from "lucide-react";
import { CONTACT, LOCATIONS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative bg-sage-dark text-white/80 overflow-hidden">
      {/* Decorative organic shape */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-sage/20 organic-blob" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage/10 organic-blob-alt" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                <span className="font-heading text-white text-lg font-semibold">
                  M
                </span>
              </div>
              <div>
                <p className="font-heading text-xl font-semibold text-white">
                  Dra. Maíra Tavares
                </p>
                <p className="text-xs tracking-[0.2em] uppercase text-white/50">
                  Oncologista
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mt-4">
              {CONTACT.crm} | {CONTACT.rqe}
            </p>
            <p className="text-sm leading-relaxed text-white/60 mt-1">
              Médica oncologista especializada no diagnóstico e tratamento do
              câncer de mama e tumores femininos.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Navegação
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/sobre-mim", label: "Sobre Mim" },
                { href: "/areas-de-interesse", label: "Áreas de Interesse" },
                { href: "/pacientes", label: "Pacientes" },
                { href: "/contato", label: "Contato" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Contato
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone size={14} />
                {CONTACT.phone}
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Phone size={14} />
                {CONTACT.whatsapp} (WhatsApp)
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
              >
                <Instagram size={14} />
                {CONTACT.instagramHandle}
              </a>
            </div>
          </div>

          {/* Locais */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-white mb-4">
              Atendimento
            </h3>
            <div className="flex flex-col gap-4">
              {LOCATIONS.map((loc) => (
                <div key={loc.name} className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-blush" />
                  <div>
                    <p className="text-sm font-medium text-white/80">
                      {loc.name}
                    </p>
                    <p className="text-xs text-white/50">
                      {loc.address}, {loc.city}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} Dra. Maíra Tavares — Todos os
            direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={CONTACT.doctoralia}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Doctoralia
            </a>
            <a
              href={CONTACT.lattes}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Currículo Lattes
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
