import type { Article } from "../types";
import { noduloNaMamaQuandoSePreocupar } from "./nodulo-na-mama-quando-se-preocupar";
import { recebiODiagnosticoDeCancerDeMamaPrimeirosPassos } from "./recebi-o-diagnostico-de-cancer-de-mama-primeiros-passos";
import { tiposESubtiposDeCancerDeMama } from "./tipos-e-subtipos-de-cancer-de-mama";
import { cancerDeMamaTemCura } from "./cancer-de-mama-tem-cura";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const CANCER_DE_MAMA_ARTICLES: Article[] = [
  noduloNaMamaQuandoSePreocupar,
  recebiODiagnosticoDeCancerDeMamaPrimeirosPassos,
  tiposESubtiposDeCancerDeMama,
  cancerDeMamaTemCura,
];
