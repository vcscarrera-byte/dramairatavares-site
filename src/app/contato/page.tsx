import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import ContatoContent from "./ContatoContent";

export const metadata: Metadata = {
  title: "Contato e Agendamento",
  description:
    "Agende sua consulta com a Dra. Maíra Tavares, oncologista em Salvador/BA: WhatsApp, telefone e endereços das três unidades Oncologia D'Or.",
  alternates: { canonical: `${SITE_URL}/contato` },
};

export default function ContatoPage() {
  return <ContatoContent />;
}
