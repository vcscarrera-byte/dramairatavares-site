import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { physicianJsonLd } from "@/lib/seo";
import { DOCTOR, OG_IMAGE, SITE_URL } from "@/lib/constants";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dra. Maíra Tavares | Oncologista - Salvador/BA",
    template: "%s | Dra. Maíra Tavares",
  },
  description:
    "Especialista no atendimento de mulheres com câncer de mama e tumores ginecológicos, com ciência, otimismo e leveza. CRM-BA 19598.",
  keywords: [
    "oncologista",
    "câncer de mama",
    "tumores ginecológicos",
    "oncologista Salvador",
    "oncologia clínica Bahia",
    "Dra Maíra Tavares",
  ],
  authors: [{ name: DOCTOR.name }],
  openGraph: {
    title: "Dra. Maíra Tavares | Oncologista",
    description:
      "Médica oncologista especializada no diagnóstico e tratamento do câncer de mama e tumores femininos.",
    locale: "pt_BR",
    type: "website",
    siteName: DOCTOR.name,
    url: SITE_URL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: DOCTOR.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Maíra Tavares | Oncologista",
    description:
      "Médica oncologista especializada no diagnóstico e tratamento do câncer de mama e tumores femininos.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${montserrat.variable} antialiased`}>
        <JsonLd data={physicianJsonLd()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
