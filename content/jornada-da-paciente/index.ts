import type { Article } from "../types";
import { primeiraConsultaComOncologista } from "./primeira-consulta-com-oncologista";
import { segundaOpiniaoOncologicaQuandoEComoPedir } from "./segunda-opiniao-oncologica-quando-e-como-pedir";
import { planoDeSaudeNegouTratamentoOQueFazer } from "./plano-de-saude-negou-tratamento-o-que-fazer";
import { preservacaoDaFertilidadeAntesDoTratamento } from "./preservacao-da-fertilidade-antes-do-tratamento";
import { marcadoresTumoraisOQueSignificam } from "./marcadores-tumorais-o-que-significam";
import { nutricaoDuranteOTratamentoOncologico } from "./nutricao-durante-o-tratamento-oncologico";
import { direitosDaPacienteComCancer } from "./direitos-da-paciente-com-cancer";

// A ordem aqui define a ordem nos cards e o fallback de "leia também".
export const JORNADA_DA_PACIENTE_ARTICLES: Article[] = [
  primeiraConsultaComOncologista,
  segundaOpiniaoOncologicaQuandoEComoPedir,
  planoDeSaudeNegouTratamentoOQueFazer,
  preservacaoDaFertilidadeAntesDoTratamento,
  marcadoresTumoraisOQueSignificam,
  nutricaoDuranteOTratamentoOncologico,
  direitosDaPacienteComCancer,
];
