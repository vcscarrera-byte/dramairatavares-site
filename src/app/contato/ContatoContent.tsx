"use client";

import { useState } from "react";
import {
  Phone,
  MapPin,
  Instagram,
  ExternalLink,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";
import { CONTACT, LOCATIONS } from "@/lib/data";

const INPUT_CLASSES =
  "w-full px-4 py-3.5 rounded-lg bg-container-low text-sm text-ink placeholder:text-stone/70 border border-transparent focus:border-bronze-metallic focus:ring-1 focus:ring-bronze-metallic/30 outline-none transition-all";

export default function ContatoContent() {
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

    const text = `Olá, Dra. Maíra! Meu nome é ${formData.name}.%0A%0AAssunto: ${formData.category}%0A%0A${formData.message}%0A%0AContato: ${formData.phone || formData.email}`;
    window.open(`https://wa.me/5571997279125?text=${text}`, "_blank");

    setTimeout(() => setFormState("sent"), 500);
  };

  return (
    <>
      {/* HERO */}
      <section className="pt-28 lg:pt-40 pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <span className="label-caps text-bronze-mid tracking-[0.3em]">
            Contato
          </span>
          <h1 className="mt-5 font-light text-[36px] leading-[1.15] lg:text-[48px] tracking-[0.04em] text-bronze">
            Vamos <span className="italic">conversar</span>
          </h1>
          <div className="w-12 h-px bg-bronze-metallic mt-6" />
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1200px] px-5 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Canais + locais */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="flex items-center gap-4 text-xl lg:text-2xl font-normal tracking-[0.03em] text-bronze mb-6">
                  <span className="w-8 h-px bg-bronze shrink-0" aria-hidden />
                  Canais diretos
                </h2>

                <div className="space-y-3">
                  {[
                    {
                      href: CONTACT.whatsappHref,
                      external: true,
                      icon: (
                        <MessageCircle size={18} strokeWidth={1.5} />
                      ),
                      label: "WhatsApp",
                      value: CONTACT.whatsapp,
                    },
                    {
                      href: CONTACT.phoneHref,
                      external: false,
                      icon: <Phone size={18} strokeWidth={1.5} />,
                      label: "Telefone",
                      value: CONTACT.phone,
                    },
                    {
                      href: CONTACT.instagram,
                      external: true,
                      icon: <Instagram size={18} strokeWidth={1.5} />,
                      label: "Instagram",
                      value: CONTACT.instagramHandle,
                    },
                  ].map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      {...(c.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 p-5 rounded-2xl bg-container-low hover:bg-container transition-colors duration-300"
                    >
                      <span className="w-11 h-11 rounded-full bg-bronze-tint/60 text-bronze flex items-center justify-center shrink-0 group-hover:bg-bronze group-hover:text-white transition-colors duration-300">
                        {c.icon}
                      </span>
                      <span>
                        <span className="block label-caps text-[9px] text-stone">
                          {c.label}
                        </span>
                        <span className="mt-1 block text-base font-medium tracking-[0.01em] text-ink">
                          {c.value}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={CONTACT.doctoralia}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-bronze-tint/50 text-on-bronze-tint rounded-full text-xs tracking-[0.05em] hover:bg-bronze-tint transition-colors"
                  >
                    Doctoralia <ExternalLink size={11} strokeWidth={1.5} />
                  </a>
                  <a
                    href={CONTACT.lattes}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-bronze-tint/50 text-on-bronze-tint rounded-full text-xs tracking-[0.05em] hover:bg-bronze-tint transition-colors"
                  >
                    Currículo Lattes <ExternalLink size={11} strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              <div>
                <h2 className="flex items-center gap-4 text-xl lg:text-2xl font-normal tracking-[0.03em] text-bronze mb-6">
                  <span className="w-8 h-px bg-bronze shrink-0" aria-hidden />
                  Onde atendo
                </h2>

                <div className="space-y-3">
                  {LOCATIONS.map((loc) => (
                    <a
                      key={loc.name}
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-4 p-5 rounded-2xl bg-container-low hover:bg-container transition-colors duration-300"
                    >
                      <MapPin
                        size={17}
                        strokeWidth={1.5}
                        className="mt-1 shrink-0 text-bronze-metallic"
                      />
                      <span>
                        <span className="block text-sm font-medium text-ink group-hover:text-bronze transition-colors">
                          {loc.name}
                        </span>
                        {loc.detail && (
                          <span className="block text-xs text-stone mt-0.5">
                            {loc.detail}
                          </span>
                        )}
                        <span className="block text-sm text-stone mt-1">
                          {loc.address}, {loc.city}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulário */}
            <div className="lg:col-span-3">
              <div className="rounded-[32px] bg-surface metallic-shadow p-8 lg:p-12 border border-outline-soft/30">
                <h2 className="text-xl lg:text-2xl font-normal tracking-[0.03em] text-bronze">
                  Envie uma mensagem
                </h2>
                <p className="mt-2 text-sm text-stone mb-8">
                  Preencha o formulário e a mensagem segue direto pelo WhatsApp.
                </p>

                {formState === "sent" ? (
                  <div className="text-center py-12">
                    <CheckCircle
                      size={44}
                      strokeWidth={1.5}
                      className="mx-auto text-bronze-metallic mb-5"
                    />
                    <h3 className="text-xl font-medium tracking-[0.02em] text-ink">
                      Mensagem enviada!
                    </h3>
                    <p className="text-stone mt-2 text-sm">
                      Você foi redirecionada para o WhatsApp.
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
                      className="mt-6 label-caps text-[10px] text-bronze hover:text-bronze-deep transition-colors"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-ink mb-2"
                        >
                          Nome *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className={INPUT_CLASSES}
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-ink mb-2"
                        >
                          E-mail
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className={INPUT_CLASSES}
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-ink mb-2"
                        >
                          Telefone
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className={INPUT_CLASSES}
                          placeholder="(00) 00000-0000"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="category"
                          className="block text-sm font-medium text-ink mb-2"
                        >
                          Assunto *
                        </label>
                        <select
                          id="category"
                          required
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              category: e.target.value,
                            })
                          }
                          className={INPUT_CLASSES}
                        >
                          <option>Agendamentos</option>
                          <option>Dúvidas</option>
                          <option>Contato</option>
                          <option>Outro</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-ink mb-2"
                      >
                        Mensagem *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className={`${INPUT_CLASSES} resize-none`}
                        placeholder="Escreva sua mensagem..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === "sending"}
                      className="inline-flex items-center gap-2.5 px-8 py-5 rounded-full bg-bronze-metallic text-on-bronze label-caps metallic-shadow hover:bg-bronze-soft active:scale-95 transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none"
                    >
                      {formState === "sending" ? (
                        "Enviando..."
                      ) : (
                        <>
                          Enviar via WhatsApp{" "}
                          <Send size={13} strokeWidth={1.5} />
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
