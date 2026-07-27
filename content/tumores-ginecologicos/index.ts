import type { Article } from "../types";
import { sangramentoAposMenopausa } from "./sangramento-apos-menopausa";
import { hpvECancerDoColoDoUtero } from "./hpv-e-cancer-do-colo-do-utero";
import { cistoNoOvarioPodeSerCancer } from "./cisto-no-ovario-pode-ser-cancer";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const TUMORES_GINECOLOGICOS_ARTICLES: Article[] = [
  sangramentoAposMenopausa,
  hpvECancerDoColoDoUtero,
  cistoNoOvarioPodeSerCancer,
];
