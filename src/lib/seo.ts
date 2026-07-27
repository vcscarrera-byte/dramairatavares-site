import type { Metadata } from "next";
import type { Article, Category } from "@content/types";
import { articleUrl } from "@/lib/content";
import { DOCTOR, OG_IMAGE, SITE_URL } from "@/lib/constants";
import { CONTACT, LOCATIONS } from "@/lib/data";

/**
 * O Physician completo é emitido uma vez por página, no layout; os demais
 * schemas apenas referenciam este @id — uma entidade só, sem duplicação.
 */
const PHYSICIAN_ID = `${SITE_URL}/#physician`;

export function buildArticleMetadata(article: Article): Metadata {
  const url = `${SITE_URL}${articleUrl(article)}`;
  const ogImage = article.image?.og ? `${SITE_URL}${article.image.og}` : OG_IMAGE;
  return {
    title: article.metadata.title,
    description: article.metadata.description,
    keywords: article.metadata.keywords,
    alternates: { canonical: url },
    openGraph: {
      // O openGraph da página SUBSTITUI o do layout por inteiro — sem
      // redeclarar `images` aqui, a página sairia sem og:image nenhuma.
      title: `${article.metadata.title} | ${DOCTOR.name}`,
      description: article.metadata.description,
      url,
      type: "article",
      locale: "pt_BR",
      siteName: DOCTOR.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.metadata.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.metadata.title} | ${DOCTOR.name}`,
      description: article.metadata.description,
      images: [ogImage],
    },
  };
}

export function buildHubMetadata(category: Category): Metadata {
  const url = `${SITE_URL}/${category.id}`;
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: url },
    openGraph: {
      title: category.title,
      description: category.description,
      url,
      type: "website",
      locale: "pt_BR",
      siteName: DOCTOR.name,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: DOCTOR.name }],
    },
  };
}

export function physicianJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": PHYSICIAN_ID,
    name: DOCTOR.name,
    honorificPrefix: "Dra.",
    jobTitle: "Oncologista Clínica",
    medicalSpecialty: "Oncology",
    description:
      "Médica oncologista dedicada ao cuidado da mulher — câncer de mama e tumores ginecológicos — em Salvador, Bahia.",
    url: SITE_URL,
    image: `${SITE_URL}/images/maira-profissional.jpg`,
    knowsAbout: [
      "Câncer de mama",
      "Câncer do colo do útero",
      "Câncer de ovário",
      "Câncer de endométrio",
      "Câncer de vulva",
      "Câncer de vagina",
      "Quimioterapia",
      "Hormonioterapia",
      "Imunoterapia",
    ],
    alumniOf: [
      {
        "@type": "EducationalOrganization",
        name: "Escola Bahiana de Medicina e Saúde Pública (EBMSP)",
      },
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Registro profissional",
        name: "CRM-BA 19598 — CREMEB",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Título de especialista",
        name: "RQE Nº 11329 — Oncologia Clínica",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Fellowship",
        name: "Fellowship em Oncologia — Sylvester Cancer Center, Universidade de Miami",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Pós-graduação",
        name: "Pós-graduação em Pesquisa Clínica — Harvard Medical School",
      },
    ],
    memberOf: [
      { "@type": "Organization", name: "Sociedade Brasileira de Oncologia Clínica (SBOC)" },
      { "@type": "Organization", name: "American Society of Clinical Oncology (ASCO)" },
      { "@type": "Organization", name: "European Society for Medical Oncology (ESMO)" },
    ],
    // Hospital onde atende ≠ serviço onde fica o consultório (worksFor).
    hospitalAffiliation: [
      {
        "@type": "Hospital",
        name: "Hospital Aliança",
        parentOrganization: { "@type": "Organization", name: "Rede D'Or" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Salvador",
          addressRegion: "BA",
          addressCountry: "BR",
        },
      },
    ],
    worksFor: {
      "@type": "MedicalOrganization",
      name: "Oncologia D'Or",
      parentOrganization: { "@type": "Organization", name: "Rede D'Or" },
    },
    identifier: [
      { "@type": "PropertyValue", propertyID: "CRM-BA", value: "19598" },
      { "@type": "PropertyValue", propertyID: "RQE", value: "11329" },
    ],
    telephone: "+55 71 3003-6424",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${LOCATIONS[0].address} — ${LOCATIONS[0].detail}`,
      addressLocality: "Salvador",
      addressRegion: "BA",
      addressCountry: "BR",
    },
    sameAs: [CONTACT.instagram, CONTACT.lattes, CONTACT.doctoralia],
  };
}

export function medicalWebPageJsonLd(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: `${SITE_URL}${articleUrl(article)}`,
    name: article.metadata.title,
    description: article.metadata.description,
    inLanguage: "pt-BR",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    lastReviewed: article.updatedAt ?? article.publishedAt,
    // author e reviewedBy apontam para a mesma entidade: o conteúdo é
    // escrito e revisado pela própria médica. Motores de resposta leem os dois.
    author: { "@id": PHYSICIAN_ID },
    reviewedBy: { "@id": PHYSICIAN_ID },
    publisher: { "@id": PHYSICIAN_ID },
    isAccessibleForFree: true,
    ...(article.keyAnswer ? { abstract: article.keyAnswer } : {}),
    about: { "@type": "MedicalCondition", name: article.hero.title },
  };
}

export function breadcrumbJsonLd(article: Article, categoryLabel: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: categoryLabel,
        item: `${SITE_URL}/${article.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.metadata.title,
        item: `${SITE_URL}${articleUrl(article)}`,
      },
    ],
  };
}
