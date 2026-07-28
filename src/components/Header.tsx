"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  { href: "/sobre-mim", label: "Sobre" },
  { href: "/areas-de-interesse", label: "Áreas de Atuação" },
  { href: "/pacientes", label: "Pacientes" },
  { href: "/artigos", label: "Artigos" },
  { href: "/contato", label: "Contato" },
];

// Hubs e artigos vivem em rotas de topo (/cancer-de-mama/...) — acendem "Artigos".
const ARTICLE_PREFIXES = [
  "/artigos",
  "/cancer-de-mama",
  "/tumores-ginecologicos",
  "/tratamentos",
  "/jornada-da-paciente",
  "/medicina-integrativa",
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/artigos") {
      return ARTICLE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
    }
    return pathname === href || (href !== "/" && pathname.startsWith(href));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass shadow-[0_10px_30px_rgba(91,66,31,0.05)]">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Wordmark */}
          <Link href="/" className="flex flex-col leading-none py-2">
            <span className="label-caps text-bronze text-[13px] whitespace-nowrap">
              Dra. Maíra Tavares
            </span>
            <span className="mt-1.5 text-[10px] tracking-[0.28em] uppercase text-stone font-medium">
              Oncologia Clínica
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`label-caps text-[11px] whitespace-nowrap transition-colors duration-300 ${
                  isActive(item.href)
                    ? "text-bronze"
                    : "text-stone hover:text-bronze"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-bronze-metallic text-on-bronze label-caps text-[11px] whitespace-nowrap metallic-shadow hover:bg-bronze-soft active:scale-95 transition-all duration-300"
          >
            Agendar Consulta
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="xl:hidden p-2 -mr-2 text-bronze active:scale-95 transition-transform"
            aria-label="Abrir menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`xl:hidden fixed inset-0 z-[70] ${
          mobileOpen ? "" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-graphite/25 transition-opacity duration-500 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute inset-y-0 left-0 w-[85%] max-w-xs bg-surface shadow-2xl flex flex-col p-8 transition-transform duration-500 ease-in-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-10">
            <span className="label-caps text-bronze">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1 text-stone active:scale-95 transition-transform"
              aria-label="Fechar menu"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`label-caps text-[11px] rounded-lg px-4 py-4 transition-colors ${
                  isActive(item.href)
                    ? "text-bronze bg-bronze-tint/40"
                    : "text-stone hover:bg-container"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-bronze-metallic text-on-bronze label-caps text-[11px] metallic-shadow active:scale-95 transition-all"
          >
            <MessageCircle size={14} strokeWidth={1.5} />
            Agendar Consulta
          </a>

          <div className="mt-auto pt-8 border-t border-outline-soft/40">
            <p className="text-[10px] tracking-[0.15em] text-stone">
              {CONTACT.crm} · {CONTACT.rqe}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
