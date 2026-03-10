"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/sobre-mim", label: "Sobre Mim" },
  { href: "/areas-de-interesse", label: "Áreas de Interesse" },
  { href: "/pacientes", label: "Pacientes" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="font-heading text-white text-lg font-semibold">
                M
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl lg:text-2xl font-semibold text-charcoal tracking-tight leading-tight">
                Dra. Maíra Tavares
              </span>
              <span className="text-[11px] tracking-[0.2em] uppercase text-sage font-medium">
                Oncologista
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-full ${
                    isActive
                      ? "text-sage-dark bg-sage/8"
                      : "text-charcoal-light hover:text-sage-dark hover:bg-sage/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA Desktop */}
          <Link
            href="/contato"
            className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 bg-sage text-white text-sm font-medium rounded-full hover:bg-sage-dark transition-colors duration-300 shadow-[0_2px_12px_rgba(91,123,106,0.25)]"
          >
            Agende sua Consulta
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-charcoal"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-400 ${
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-white/98 backdrop-blur-lg border-t border-cream-dark px-6 pb-6 pt-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block py-3 text-base font-medium border-b border-cream-dark/50 transition-colors ${
                  isActive ? "text-sage-dark" : "text-charcoal-light"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/contato"
            className="mt-4 block text-center px-6 py-3 bg-sage text-white rounded-full font-medium"
          >
            Agende sua Consulta
          </Link>
        </nav>
      </div>
    </header>
  );
}
