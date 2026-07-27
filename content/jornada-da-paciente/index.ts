import type { Article } from "../types";
import { primeiraConsultaComOncologista } from "./primeira-consulta-com-oncologista";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const JORNADA_DA_PACIENTE_ARTICLES: Article[] = [
  primeiraConsultaComOncologista,
];
