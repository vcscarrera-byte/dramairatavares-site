# CLAUDE.md — dramairatavares.com.br

Site da Dra. Maíra Tavares, oncologista clínica (mama + tumores ginecológicos), Salvador/BA.
Ler `STATE.md` ao entrar. Design system: `DESIGN.md` (Aura Boutique — verde, rosa e teal proibidos). Produto: `PRODUCT.md`.

## Pipeline de conteúdo médico (obrigatório, sem exceção)

Todo lote de artigos novos em `content/` — é conteúdo médico assinado por oncologista:

1. **Redação multi-agente**: 1 agente por artigo, com briefing clínico detalhado; modelo de qualidade = `content/cancer-de-mama/nodulo-na-mama-quando-se-preocupar.ts`.
2. **2 revisores independentes em paralelo**, sem ver o trabalho um do outro:
   - **A — exatidão clínica**: indicação/mecanismo/conduta, estatística inventada, desatualização, orientação de urgência ausente.
   - **B — técnica + compliance CFM**: schema, limites de SEO (title ≤65, description ≤160), slugs/related, ids duplicados, contradição interna e entre artigos, promessa de cura/superlativo/preço/depoimento.
3. Orquestrador valida achado a achado e aplica (nunca aplicar cego).
4. `npm run check-content` + `npm run build` verdes. Build verde NÃO prova que a página existe — conferir `.next/server/app/<cat>/<slug>.html`.
5. Commit local **sem push**. Push só após revisão clínica da Dra. Maíra / do Vinicius.
6. Pós-deploy: `npm run indexnow` + fila do GSC (`docs/seo-indexacao.md`).

## Regras de conteúdo

- Público: paciente (mulher) ou familiar, ansiosa, no celular, sem vocabulário médico. Tratar a leitora no feminino.
- CFM: sem promessa de cura/êxito, sem superlativo, sem preço, sem depoimento, sem autopromoção. Cura/sobrevida → responder por contexto com ressalva de que estatística não prediz caso individual. Urgência → pronto-socorro.
- `keyAnswer` 40–60 palavras, autossuficiente (é o que a IA cita). FAQs em linguagem de chatbot (longas, 1ª pessoa, com contexto). Nenhum chunk abre com demonstrativo sem antecedente.
- Artigos de emergência → `hideMidCta: true`.
- Registro em 3 níveis: arquivo → `content/<cat>/index.ts` → automático via `content/index.ts`. Arquivo não registrado compila e dá 404 silencioso.
- `related`: o corte é em 3 — acrescentar um 4º slug não gera link; é preciso **substituir**. `npm run check-content` simula órfãos no repo inteiro.

## Convenções técnicas

- Conteúdo = módulos TS (`satisfies Article`), sem markdown. Schema em `content/types.ts`.
- Categoria nova = 3 edições: union em `types.ts`, entrada em `categories.ts` (`order` único), array em `content/index.ts`. Nada em `src/` enumera categorias à mão.
- SEO: fábricas em `src/lib/seo.ts`; `SITE_URL` único em `src/lib/constants.ts`. Página que declara `openGraph` parcial precisa redeclarar `images` (o do layout é substituído inteiro, não mesclado).
- Prosa de artigo NUNCA nasce com `opacity: 0` (nada de scroll-reveal no corpo) — o texto precisa estar no HTML do servidor.
- Tailwind v4 `@theme inline` não emite variáveis em runtime — CSS avulso referencia `var(--font-montserrat)` direto, não `var(--font-sans)`.
- `llms.txt` foi descartado de propósito (nenhum provedor grande confirmou uso); a aposta GEO é keyAnswer + schema + robots liberado + Bing/IndexNow.
