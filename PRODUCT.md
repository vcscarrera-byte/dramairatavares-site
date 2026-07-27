# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primária: mulher adulta em Salvador/BA (ou familiares pesquisando por ela) com diagnóstico ou suspeita de câncer de mama ou tumor ginecológico, comparando especialistas antes de agendar. Chega via Instagram (@dramairatavares), indicação médica, Doctoralia ou busca. Estado emocional frequente: medo, urgência, sobrecarga de informação.

## Product Purpose

Site profissional da Dra. Maíra Tavares, oncologista clínica em Salvador/BA. Trabalho principal: **autoridade + conversão** — validar a Dra. para quem chega de Instagram/indicação/Doctoralia e converter quem já está decidindo. Sucesso = a visitante confiar e iniciar contato pelo WhatsApp.

## Positioning

Liderar com **cuidado dedicado à mulher**: especialização exclusiva em câncer de mama e tumores ginecológicos como identidade ("oncologia da mulher"). Credenciais internacionais entram como suporte, não como manchete.

## Operating Context

- Atendimento em 3 unidades Oncologia D'Or em Salvador: Pituba (Ed. Millenium Empresarial), Canela/CEHON, Hospital Aliança.
- Conversão primária: WhatsApp (71) 99727-9125 com mensagem pré-preenchida; telefone (71) 3003-6424.
- Presenças externas: Instagram, Doctoralia, Lattes.
- Muitas visitas em mobile, vindas de link no Instagram.

## Capabilities and Constraints

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS v4 (`@theme` em globals.css), lucide-react. Site estático, sem backend.
- Rotas existentes: home, /sobre-mim, /areas-de-interesse (+ 6 páginas por slug), /pacientes, /contato.
- Conteúdo educativo extenso e factual em `src/lib/data.ts` (definição, tipos, fatores de risco, sintomas, diagnóstico, tratamentos por câncer) — preservar no redesign.
- Credenciais factuais: CRM-BA 19598, RQE Nº 11329; residência na Santa Casa da Bahia — Hospital Santa Isabel; fellowship na Universidade de Miami — Sylvester Comprehensive Cancer Center; pós-graduação Harvard (verificar denominação exata antes de publicar); docência EBMSP; membro SBOC, ASCO, ESMO.

## Brand Commitments

Restrições visuais vinculantes do cliente (2026-07-26):

- **Proibido**: verde (paleta sage do site atual) e rosa clássico (clichê "outubro rosa").
- **Anti-referências rejeitadas**: (1) editorial creme/preto tipo revista de moda; (2) creme/vinho serifado centrado; (3) branco/teal clínico-corporativo.
- O redesign é substituição completa do mundo visual atual (sage/blush/cream, Cormorant+DM Sans, blobs orgânicos) — o look antigo é evidência e anti-referência, não base.

## Evidence on Hand

- **Fotos profissionais da Dra.**: ensaio existe ou será feito — o design pode ser construído em torno de retratos reais (arquivos ainda não estão no repo; usar placeholders com direção de arte explícita até chegarem).
- Sem depoimentos de pacientes autorizados e sem material de mídia/palestras confirmado — não fabricar.
- Conteúdo educativo real e completo já escrito em `src/lib/data.ts`.

## Product Principles

1. Confiança antes de conversão: cada dobra deve responder "por que ela?" antes de pedir o clique.
2. Falar com a mulher, não sobre a doença: acolhimento no tom, rigor nos fatos.
3. Credenciais como lastro, nunca como manchete.
4. Zero fabricação: sem depoimentos, números ou selos inventados.
5. Mobile-first: a jornada Instagram → site → WhatsApp é o caminho crítico.
