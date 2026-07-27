import type { Article } from "../types";
import { primeiraConsultaComOncologista } from "./primeira-consulta-com-oncologista";
import { segundaOpiniaoOncologicaQuandoEComoPedir } from "./segunda-opiniao-oncologica-quando-e-como-pedir";
import { planoDeSaudeNegouTratamentoOQueFazer } from "./plano-de-saude-negou-tratamento-o-que-fazer";
import { preservacaoDaFertilidadeAntesDoTratamento } from "./preservacao-da-fertilidade-antes-do-tratamento";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const JORNADA_DA_PACIENTE_ARTICLES: Article[] = [
  primeiraConsultaComOncologista,
  segundaOpiniaoOncologicaQuandoEComoPedir,
  planoDeSaudeNegouTratamentoOQueFazer,
  preservacaoDaFertilidadeAntesDoTratamento,
];
