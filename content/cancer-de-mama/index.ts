import type { Article } from "../types";
import { noduloNaMamaQuandoSePreocupar } from "./nodulo-na-mama-quando-se-preocupar";
import { recebiODiagnosticoDeCancerDeMamaPrimeirosPassos } from "./recebi-o-diagnostico-de-cancer-de-mama-primeiros-passos";
import { tiposESubtiposDeCancerDeMama } from "./tipos-e-subtipos-de-cancer-de-mama";
import { cancerDeMamaTemCura } from "./cancer-de-mama-tem-cura";
import { mamografiaQuandoComecarEComQueFrequencia } from "./mamografia-quando-comecar-e-com-que-frequencia";
import { cancerDeMamaHereditarioBrcaETesteGenetico } from "./cancer-de-mama-hereditario-brca-e-teste-genetico";
import { cancerDeMamaNaMulherJovem } from "./cancer-de-mama-na-mulher-jovem";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const CANCER_DE_MAMA_ARTICLES: Article[] = [
  noduloNaMamaQuandoSePreocupar,
  recebiODiagnosticoDeCancerDeMamaPrimeirosPassos,
  tiposESubtiposDeCancerDeMama,
  cancerDeMamaTemCura,
  mamografiaQuandoComecarEComQueFrequencia,
  cancerDeMamaHereditarioBrcaETesteGenetico,
  cancerDeMamaNaMulherJovem,
];
