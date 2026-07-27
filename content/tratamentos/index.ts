import type { Article } from "../types";
import { quimioterapiaComoFunciona } from "./quimioterapia-como-funciona";
import { hormonioterapiaNoCancerDeMama } from "./hormonioterapia-no-cancer-de-mama";
import { imunoterapiaComoFunciona } from "./imunoterapia-como-funciona";
import { radioterapiaComoFunciona } from "./radioterapia-como-funciona";
import { terapiaAlvoEAnticorposComoFuncionam } from "./terapia-alvo-e-anticorpos-como-funcionam";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const TRATAMENTOS_ARTICLES: Article[] = [
  quimioterapiaComoFunciona,
  hormonioterapiaNoCancerDeMama,
  imunoterapiaComoFunciona,
  radioterapiaComoFunciona,
  terapiaAlvoEAnticorposComoFuncionam,
];
