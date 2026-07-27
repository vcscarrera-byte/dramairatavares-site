import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

/**
 * A regra `*` já libera todos os crawlers; a listagem explícita registra a
 * decisão — o conteúdo é educativo e queremos que seja lido e citado por
 * motores de resposta — sem depender da interpretação de cada operador.
 * OAI-SearchBot/ChatGPT-User servem à busca e citação no ChatGPT; GPTBot é
 * treinamento; Google-Extended controla só o Gemini (a Busca e os AI
 * Overviews usam o Googlebot normal).
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
