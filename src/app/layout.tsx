import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dra. Maíra Tavares | Oncologista - Salvador/BA",
  description:
    "Especialista no atendimento de mulheres com câncer de mama e tumores ginecológicos, com ciência, otimismo e leveza. CRM-BA 19598.",
  keywords:
    "oncologista, câncer de mama, tumores ginecológicos, Salvador, Bahia, Dra Maíra Tavares",
  openGraph: {
    title: "Dra. Maíra Tavares | Oncologista",
    description:
      "Médica oncologista especializada no diagnóstico e tratamento do câncer de mama e tumores femininos.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${cormorant.variable} ${dmSans.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
