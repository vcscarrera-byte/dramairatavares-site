# STATE — dramairatavares_site

**Atualizado:** 2026-07-27 (sessão artigos + SEO)

## Foco atual

Redesign completo do design system aplicado: mundo **"Aura Boutique"** (mock autoral do Vinicius no Google Stitch) substituiu o sistema sage/blush/Cormorant. Champagne + bronze + grafite, Montserrat exclusiva, mobile-first. Todas as 6 rotas portadas, build verde (14 páginas estáticas).

## Decisões-chave (2026-07-26)

- Vetos vinculantes: verde (inclusive FAB WhatsApp), rosa clássico, teal, editorial creme/preto, creme/vinho. Registrados em PRODUCT.md.
- Conteúdo real vence o mock: 3 unidades Oncologia D'Or (não os endereços fictícios do Stitch), sem stats fabricadas (15+/3k+ removidos → credenciais reais), posicionamento "cuidado dedicado à mulher" sem jargão VIP/concierge.
- Fluxo impeccable: init → PRODUCT.md → new-work; torneio de direções (2 rolls) superado por direção pinada pelo cliente (Stitch). DESIGN.md documenta o sistema.
- Pitfall técnico: com Tailwind v4 `@theme inline`, variáveis não são emitidas no runtime — `body` deve referenciar `var(--font-montserrat)` direto, não `var(--font-sans)`.

## Blockers

- **Fotos**: ensaio profissional da Dra. ainda não chegou — placeholders art-directed marcados com comentário `FOTO:` em page.tsx e sobre-mim/page.tsx.
- Verificar denominação exata da pós-graduação Harvard antes de publicar.

## Próximo passo

1. Fotos das 3 unidades ainda pendentes (slots `FOTO:` nos cards de Onde Atendo).
2. Retrato atual é 480×480 (`public/images/maira-profissional.jpg`) — pedir versão ≥1000px ao fotógrafo para nitidez em telas retina; fundo verde-folhagem destoa levemente da paleta bronze (ensaio futuro: fundo quente/neutro, ver direção de arte no DESIGN.md).
3. Confirmar denominação exata da pós-graduação Harvard (hoje publica "Harvard Medical School", herdado do site antigo).
4. Commit + deploy (site publicado em dramairatavares.com.br ainda está na versão verde).

## Histórico

- [2026-07-27 21:10] work | Lote 4 — PILAR MEDICINA INTEGRATIVA: 5ª categoria criada (types/categories/index/Header), 10 artigos via Workflow (12 agentes, 940k tokens), 19 achados aplicados (metástase óssea nas listas de exercício, precauções topográficas da acupuntura, hipérico×CYP3A4, vitamina C EV com riscos reais, SGLT2×cetoacidose euglicêmica, benzo+opioide, CHALLENGE 2025, superlativo da fadiga rebaixado, soja estratificada tamoxifeno vs IA). Fotos: 1 curador visual, 10 imagens, dhash limpo (34/34). Bug corrigido: sufixo duplicado nos <title> dos hubs (categories.ts trazia o sufixo que o layout template já adiciona). Build verde, 56 páginas. AGUARDA revisão clínica antes de commit.

- [2026-07-27 19:20] work | Imagens nos 24 artigos: infra Pexels replicada do Site_drvinicius (scripts/pexels.mjs com hero 1600w + OG 1200×630 + cópia p/ banco_imagens; dhash.mjs para dedupe perceptual). Workflow com 4 curadores (1 por categoria) com inspeção visual obrigatória e direção de arte Aura Boutique. dhash pegou 2 colisões entre categorias (15214304 e 8313224) — substituídas por mim com inspeção visual (18364528 campo dourado p/ imunoterapia; 3363111 caderno madeira p/ papanicolau). Templates: hero de artigo + capas nos cards de /artigos e hubs. OG por artigo resolvido de brinde. Build verde, 45 páginas. Lote 3 + fotos AGUARDAM aprovação antes de commit.

- [2026-07-27 18:10] work | Lote 3: 10 artigos via Workflow (12 agentes, 1.02M tokens). 18 achados validados e aplicados — o mais grave era do MEU briefing (MS/INCA é 50-69 bienal, não 50-74); revisores acrescentaram Leis 12.732/2012 (60 dias) e 13.896/2019 (30 dias) no artigo de direitos, Lei 11.664/2008 (mamografia SUS 40+), critérios BRCA atuais (≤65; TN qualquer idade), toranja×CDK4/6-PARP, segurança alimentar na neutropenia, transposição ovariana, rastreamento colorretal. check-content: 24 artigos, zero órfãos. Build verde, 45 páginas. AGUARDA revisão clínica antes de commit.

- [2026-07-27 16:40] work | Lote 2: 10 artigos P1 via Workflow (10 redatores + 2 revisores; 894k tokens). 14 achados validados e aplicados — clínicos: recidiva tardia RH+ 15-20 anos (EBCTCG), imunoterapia TNBC inicial independe de PD-L1, febre na lista de alerta da imunoterapia, TH pós-câncer de mama contraindicada independente do subtipo, opções metastáticas completas, endometrioma/teratoma, vacina HPV até 45 na rede privada; técnicos: registro nos índices, âncora de lista, lâminas como empréstimo (consistência), Ki-67 rebaixado a complementar. check-content: 14 artigos, zero órfãos. Build verde, 32 páginas. Lote 1 commitado (4df6f2f) e aprovado clinicamente; LOTE 2 AGUARDA revisão clínica antes de commit. Foto nova da Dra. pendente (substituir public/images/maira-profissional.jpg).

- [2026-07-27 15:30] ship | Seção de Artigos + pacote SEO completo, replicados do Site_drvinicius: conteúdo TS tipado (content/, 4 categorias, schema Article com keyAnswer/FAQ/related), rotas /artigos + /[category] + /[category]/[slug], guards (check-content no prebuild), JSON-LD (Physician @id + MedicalWebPage + Breadcrumb + FAQPage), sitemap/robots com 12 AI crawlers, canonical em tudo, IndexNow (chave 91fd6626...), docs/seo-indexacao.md com passos GSC/Bing. 4 artigos publicados: nódulo na mama (modelo, escrito inline) + 3 via Workflow (3 redatores + revisor clínico + revisor técnico/CFM); 13 achados dos revisores validados e aplicados (destaque: oncofertilidade pré-1º ciclo, compressão medular, risco endometrial do tamoxifeno, reordenação febre×CTA). Header ajustado para 7 itens (nav xl+). Build verde, 22 páginas. Pipeline editorial gravado no CLAUDE.md do repo. SEM commit/push — aguardando revisão clínica.

- [2026-07-27 00:10] work | Foto profissional real colocada (public/images/maira-profissional.jpg, 480×480): hero da home (next/image fill, 4:5, priority) e sobre-mim (quadrada + figcaption nome/CRM). Placeholders de retrato removidos; slots de foto das unidades continuam pendentes.

- [2026-07-26 23:55] fix | Finish-reviewer (subagente) reprovou com 5 bloqueios — todos aplicados: DESIGN.md reescrito com hexes reais, on-bronze #382810 (CTAs 4.9:1), focus ring bronze, colunas de /pacientes e /[slug] alinhadas ao container 1200, CRM/RQE em text-stone. Polish: glass removido de cards estáticos, label de placeholder em sobre-mim, 1ª dobra mobile enxuta (pill única + retrato visível). Teto: tiles de credencial no card bio, slots de foto nas 3 unidades, /pacientes em grade 2×2 com card invertido. Build verde.
- [2026-07-26 22:30] work | Redesign completo: PRODUCT.md + DESIGN.md criados, 6 rotas + 3 componentes portados para Aura Boutique, build verde, contraste corrigido (bronze-deep→bronze-mid, on-bronze/60→/85), fonte Montserrat fix (@theme inline), screenshots mobile/desktop conferidos vs mock Stitch.
- [2026-07-26 20:00] decision | Cliente rejeitou 3 propostas Claude design + 2 rodadas de direções impeccable; pinou mock próprio do Google Stitch ("Aura Boutique") como mundo visual. Conteúdo real preservado sobre o copy do mock.
