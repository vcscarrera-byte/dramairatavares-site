import type { Category, CategoryId } from "./types";

export const CATEGORIES: Record<CategoryId, Category> = {
  "cancer-de-mama": {
    id: "cancer-de-mama",
    label: "Câncer de Mama",
    title: "Câncer de Mama: Guias para Pacientes",
    description:
      "Guias educativos sobre câncer de mama escritos por oncologista: diagnóstico, subtipos, tratamentos e seguimento, explicados com calma para pacientes.",
    heroText:
      "O câncer mais comum entre as mulheres, explicado sem pressa: do nódulo ao seguimento, o que cada etapa significa e quais decisões vêm pela frente.",
    defaultWhatsappMessage:
      "Olá! Li os guias sobre câncer de mama no site e gostaria de agendar uma consulta com a Dra. Maíra.",
    order: 1,
  },
  "tumores-ginecologicos": {
    id: "tumores-ginecologicos",
    label: "Tumores Ginecológicos",
    title: "Tumores Ginecológicos: Guias para Pacientes",
    description:
      "Colo do útero, ovário, endométrio, vulva e vagina: guias educativos de oncologista sobre sinais, diagnóstico e tratamento dos tumores ginecológicos.",
    heroText:
      "Colo do útero, ovário, endométrio, vulva e vagina — cada um com seus sinais, seus exames e seus caminhos de tratamento, explicados para você.",
    defaultWhatsappMessage:
      "Olá! Li os guias sobre tumores ginecológicos no site e gostaria de agendar uma consulta com a Dra. Maíra.",
    order: 2,
  },
  tratamentos: {
    id: "tratamentos",
    label: "Tratamentos",
    title: "Tratamentos Oncológicos Explicados",
    description:
      "Quimioterapia, hormonioterapia, terapia-alvo e imunoterapia explicadas por oncologista: como funcionam, o que esperar e como se preparar.",
    heroText:
      "Quimioterapia, hormonioterapia, terapia-alvo, imunoterapia: como cada tratamento funciona, o que esperar de cada etapa e como se preparar.",
    defaultWhatsappMessage:
      "Olá! Li os guias sobre tratamentos oncológicos no site e gostaria de agendar uma consulta com a Dra. Maíra.",
    order: 3,
  },
  "medicina-integrativa": {
    id: "medicina-integrativa",
    label: "Medicina Integrativa",
    title: "Medicina Integrativa no Câncer, com Evidência",
    description:
      "Nutrição, atividade física, sono e práticas mente-corpo no cuidado oncológico — o que a evidência sustenta, explicado por oncologista.",
    heroText:
      "Alimentação, movimento, sono e práticas mente-corpo têm lugar no cuidado oncológico — como complemento ao tratamento, nunca no lugar dele. Estes guias separam o que a evidência sustenta do que é promessa.",
    defaultWhatsappMessage:
      "Olá! Li os guias de medicina integrativa no site e gostaria de agendar uma consulta com a Dra. Maíra.",
    order: 5,
  },
  "jornada-da-paciente": {
    id: "jornada-da-paciente",
    label: "Jornada da Paciente",
    title: "Jornada da Paciente com Câncer: Guias Práticos",
    description:
      "Do diagnóstico ao seguimento: primeiros passos, primeira consulta, segunda opinião e direitos da paciente, explicados por oncologista.",
    heroText:
      "O caminho entre o diagnóstico e o seguimento tem etapas que ninguém ensina. Estes guias respondem as perguntas práticas de cada momento.",
    defaultWhatsappMessage:
      "Olá! Li os guias da jornada da paciente no site e gostaria de agendar uma consulta com a Dra. Maíra.",
    order: 4,
  },
};
