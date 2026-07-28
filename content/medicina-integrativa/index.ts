import type { Article } from "../types";
import { medicinaIntegrativaOQueE } from "./medicina-integrativa-o-que-e";
import { atividadeFisicaDuranteOTratamento } from "./atividade-fisica-durante-o-tratamento";
import { atividadeFisicaAposOCancerDeMama } from "./atividade-fisica-apos-o-cancer-de-mama";
import { alimentacaoEPrevencaoDoCancer } from "./alimentacao-e-prevencao-do-cancer";
import { sojaECancerDeMama } from "./soja-e-cancer-de-mama";
import { acupunturaYogaEPraticasMenteCorpo } from "./acupuntura-yoga-e-praticas-mente-corpo";
import { suplementosEVitaminasNoCancer } from "./suplementos-e-vitaminas-no-cancer";
import { pesoCorporalECancerDeMama } from "./peso-corporal-e-cancer-de-mama";
import { sonoDuranteOTratamentoOncologico } from "./sono-durante-o-tratamento-oncologico";
import { dietaCetogenicaEJejumNoCancer } from "./dieta-cetogenica-e-jejum-no-cancer";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const MEDICINA_INTEGRATIVA_ARTICLES: Article[] = [
  medicinaIntegrativaOQueE,
  atividadeFisicaDuranteOTratamento,
  atividadeFisicaAposOCancerDeMama,
  alimentacaoEPrevencaoDoCancer,
  sojaECancerDeMama,
  acupunturaYogaEPraticasMenteCorpo,
  suplementosEVitaminasNoCancer,
  pesoCorporalECancerDeMama,
  sonoDuranteOTratamentoOncologico,
  dietaCetogenicaEJejumNoCancer,
];
