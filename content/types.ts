/**
 * Conteúdo de artigos como módulos TypeScript tipados (sem markdown).
 * Modelo herdado do Site_drvinicius: type-safety permite revisão técnica
 * automatizada de conteúdo médico assinado; a ausência de markup inline
 * elimina erros de formatação em texto YMYL. Use `satisfies Article`.
 */

export type CategoryId =
  | "cancer-de-mama"
  | "tumores-ginecologicos"
  | "tratamentos"
  | "jornada-da-paciente"
  | "medicina-integrativa";

export type Category = {
  id: CategoryId;
  /** Nome curto para nav e breadcrumb. */
  label: string;
  /** Title do hub da categoria (SEO, ≤65 caracteres). */
  title: string;
  /** Description do hub (SEO, ≤160 caracteres). */
  description: string;
  /** Texto de abertura do hub. */
  heroText: string;
  /** Mensagem pré-preenchida do WhatsApp nos CTAs do hub. */
  defaultWhatsappMessage: string;
  /** Ordem de exibição — deve ser única entre categorias. */
  order: number;
};

export type ArticleSection = {
  /** Âncora do <section> — única dentro do artigo. */
  id: string;
  /** Eyebrow curto em caixa alta acima do título. */
  label: string;
  /** Título da seção (h2). */
  title: string;
  /** Parágrafos de texto puro — sem markup inline. */
  content: string[];
  /** Lista opcional exibida após os parágrafos. */
  listItems?: string[];
  /**
   * Único caminho para linkar deste artigo para uma página que não é
   * artigo (o corpo é texto puro, sem <a> inline).
   */
  link?: { href: string; label: string };
};

export type FAQItem = {
  /** Pergunta em linguagem natural de paciente (como se falaria a um chatbot). */
  question: string;
  answer: string;
};

export type Article = {
  /** Chave global única — validada por scripts/check-content.mjs. */
  slug: string;
  category: CategoryId;
  /** ISO YYYY-MM-DD. */
  publishedAt: string;
  /** Preencher quando houver revisão de conteúdo posterior à publicação. */
  updatedAt?: string;
  metadata: {
    /** ≤65 caracteres. */
    title: string;
    /** ≤160 caracteres. */
    description: string;
    keywords: string[];
  };
  hero: {
    overline: string;
    /** Primeira linha do h1. */
    title: string;
    /** Segunda linha do h1, destacada em bronze. */
    titleHighlight: string;
    subtitle: string;
  };
  cta: {
    /** Mensagem pré-preenchida do WhatsApp, específica do tema. */
    whatsappMessage: string;
  };
  /**
   * Resposta direta de 40–60 palavras à pergunta do título — é o texto
   * que um motor de resposta/LLM copia ao citar. Vira `abstract` no JSON-LD.
   */
  keyAnswer?: string;
  image?: { src: string; alt: string; og?: string };
  sections: ArticleSection[];
  faq: FAQItem[];
  /** Slugs curados — os 3 primeiros viram links "leia também". */
  related?: string[];
  /**
   * true em artigos de urgência (febre na quimio etc.): suprime o CTA de
   * agendamento no meio do texto para não desviar da orientação de
   * procurar o pronto-socorro.
   */
  hideMidCta?: boolean;
};
