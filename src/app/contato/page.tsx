"use client";

import { useState } from "react";
import {
  Phone,
  MapPin,
  Instagram,
  ExternalLink,
  Send,
  CheckCircle,
} from "lucide-react";
import { CONTACT, LOCATIONS } from "@/lib/data";

export default function Contato() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Agendamentos",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    // Build WhatsApp message
    const text = `Olá, Dra. Maíra! Meu nome é ${formData.name}.%0A%0AAssunto: ${formData.category}%0A%0A${formData.message}%0A%0AContato: ${formData.phone || formData.email}`;
    window.open(
      `https://wa.me/5571997279125?text=${text}`,
      "_blank"
    );

    setTimeout(() => setFormState("sent"), 500);
  };

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark/30 to-sage/5" />
        <div className="absolute -top-20 -left-32 w-[500px] h-[500px] bg-sage/4 organic-blob-alt" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <span className="text-xs tracking-[0.3em] uppercase text-sage font-semibold">
            Contato
          </span>
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold text-charcoal mt-3 leading-tight">
            Fale <span className="text-sage">Comigo</span>
          </h1>
          <div className="mt-4 w-20 h-0.5 bg-gradient-to-r from-blush to-sage-light rounded-full" />
        </div>
      </section>

      {/* ═══════ CONTACT CONTENT ═══════ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-semibold text-charcoal mb-6">
                  Contatos Diretos
                </h2>

                <div className="space-y-4">
                  <a
                    href={CONTACT.phoneHref}
                    className="group flex items-center gap-4 p-4 rounded-xl bg-cream/50 border border-cream-dark/50 hover:bg-sage/5 hover:border-sage/20 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-sage/10 text-sage flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-all duration-300">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-light uppercase tracking-wider">
                        Telefone
                      </p>
                      <p className="font-heading text-lg font-semibold text-charcoal">
                        {CONTACT.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 rounded-xl bg-cream/50 border border-cream-dark/50 hover:bg-[#25D366]/5 hover:border-[#25D366]/20 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-light uppercase tracking-wider">
                        WhatsApp
                      </p>
                      <p className="font-heading text-lg font-semibold text-charcoal">
                        {CONTACT.whatsapp}
                      </p>
                    </div>
                  </a>

                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-4 rounded-xl bg-cream/50 border border-cream-dark/50 hover:bg-pink-50 hover:border-pink-200 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-pink-100 text-pink-500 flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white transition-all duration-300">
                      <Instagram size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-charcoal-light uppercase tracking-wider">
                        Instagram
                      </p>
                      <p className="font-heading text-lg font-semibold text-charcoal">
                        {CONTACT.instagramHandle}
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* External profiles */}
              <div className="flex gap-3">
                <a
                  href={CONTACT.doctoralia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-cream rounded-full text-sm text-charcoal-light hover:text-sage transition-colors"
                >
                  Doctoralia <ExternalLink size={12} />
                </a>
                <a
                  href={CONTACT.lattes}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-cream rounded-full text-sm text-charcoal-light hover:text-sage transition-colors"
                >
                  Currículo Lattes <ExternalLink size={12} />
                </a>
              </div>

              {/* Locations */}
              <div>
                <h2 className="font-heading text-2xl font-semibold text-charcoal mb-6">
                  Locais de Atendimento
                </h2>

                <div className="space-y-4">
                  {LOCATIONS.map((loc) => (
                    <div
                      key={loc.name}
                      className="flex items-start gap-3 p-4 rounded-xl bg-cream/50 border border-cream-dark/50"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blush/10 text-blush flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <p className="font-heading text-base font-semibold text-charcoal">
                          {loc.name}
                        </p>
                        {loc.detail && (
                          <p className="text-xs text-charcoal-light">
                            {loc.detail}
                          </p>
                        )}
                        <p className="text-sm text-charcoal-light mt-0.5">
                          {loc.address}, {loc.city}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="p-8 lg:p-10 rounded-2xl bg-cream/40 border border-cream-dark/50">
                <h2 className="font-heading text-2xl font-semibold text-charcoal mb-2">
                  Envie uma mensagem
                </h2>
                <p className="text-sm text-charcoal-light mb-8">
                  Preencha o formulário abaixo e envie via WhatsApp.
                </p>

                {formState === "sent" ? (
                  <div className="text-center py-12">
                    <CheckCircle
                      size={48}
                      className="mx-auto text-sage mb-4"
                    />
                    <h3 className="font-heading text-2xl font-semibold text-charcoal">
                      Mensagem enviada!
                    </h3>
                    <p className="text-charcoal-light mt-2">
                      Você foi redirecionado(a) para o WhatsApp.
                    </p>
                    <button
                      onClick={() => {
                        setFormState("idle");
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          category: "Agendamentos",
                          message: "",
                        });
                      }}
                      className="mt-6 text-sm text-sage hover:text-sage-dark transition-colors"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Nome *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-cream-dark focus:border-sage focus:ring-1 focus:ring-sage/20 outline-none transition-all text-sm text-charcoal"
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          E-mail
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-cream-dark focus:border-sage focus:ring-1 focus:ring-sage/20 outline-none transition-all text-sm text-charcoal"
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-cream-dark focus:border-sage focus:ring-1 focus:ring-sage/20 outline-none transition-all text-sm text-charcoal"
                          placeholder="(00) 00000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1.5">
                          Assunto *
                        </label>
                        <select
                          required
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              category: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-cream-dark focus:border-sage focus:ring-1 focus:ring-sage/20 outline-none transition-all text-sm text-charcoal"
                        >
                          <option>Agendamentos</option>
                          <option>Dúvidas</option>
                          <option>Contato</option>
                          <option>Outro</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-charcoal mb-1.5">
                        Mensagem *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-cream-dark focus:border-sage focus:ring-1 focus:ring-sage/20 outline-none transition-all text-sm text-charcoal resize-none"
                        placeholder="Escreva sua mensagem..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === "sending"}
                      className="inline-flex items-center gap-2 px-8 py-3.5 bg-sage text-white font-medium rounded-full hover:bg-sage-dark transition-all duration-300 shadow-[0_4px_20px_rgba(91,123,106,0.25)] disabled:opacity-60"
                    >
                      {formState === "sending" ? (
                        "Enviando..."
                      ) : (
                        <>
                          Enviar via WhatsApp <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
