"use client";

import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

export default function WhatsAppButton() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[55] group"
      aria-label="Fale pelo WhatsApp"
    >
      <div className="flex items-center justify-center w-14 h-14 bg-bronze text-white rounded-full metallic-shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-bronze-mid active:scale-95">
        <MessageCircle size={24} strokeWidth={1.5} />
      </div>
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-graphite text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Fale pelo WhatsApp
      </span>
    </a>
  );
}
