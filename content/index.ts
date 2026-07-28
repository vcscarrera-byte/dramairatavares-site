import type { Article } from "./types";
import { CANCER_DE_MAMA_ARTICLES } from "./cancer-de-mama";
import { TUMORES_GINECOLOGICOS_ARTICLES } from "./tumores-ginecologicos";
import { TRATAMENTOS_ARTICLES } from "./tratamentos";
import { JORNADA_DA_PACIENTE_ARTICLES } from "./jornada-da-paciente";
import { MEDICINA_INTEGRATIVA_ARTICLES } from "./medicina-integrativa";

/**
 * Todo artigo precisa estar no index.ts da sua categoria para aparecer no
 * site — o build compila arquivos não registrados sem erro e a URL dá 404.
 * scripts/check-content.mjs valida registro, slugs e links relacionados.
 */
export const ALL_ARTICLES: Article[] = [
  ...CANCER_DE_MAMA_ARTICLES,
  ...TUMORES_GINECOLOGICOS_ARTICLES,
  ...TRATAMENTOS_ARTICLES,
  ...JORNADA_DA_PACIENTE_ARTICLES,
  ...MEDICINA_INTEGRATIVA_ARTICLES,
];
