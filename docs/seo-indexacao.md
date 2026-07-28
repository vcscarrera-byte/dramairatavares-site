# SEO e indexação — dramairatavares.com.br

Decisões herdadas do Site_drvinicius (onde estão testadas em produção). Tese: **o gargalo de um site novo é indexação, não otimização** — o difícil (SSR com texto completo, robots liberado, JSON-LD, keyAnswer) já está no código.

## O que já está no código (não requer ação)

- `sitemap.xml` e `robots.txt` derivados do conteúdo (`src/app/sitemap.ts`, `robots.ts`); robots libera explicitamente 12 crawlers de IA (GPTBot, ClaudeBot, PerplexityBot…).
- JSON-LD: `Physician` (com CRM/RQE/fellowship/afiliações) em todas as páginas via layout; `MedicalWebPage` (com `abstract` = keyAnswer) + `BreadcrumbList` + `FAQPage` por artigo.
- `keyAnswer` no topo de cada artigo; byline "Escrito e revisado por…" + data visíveis em texto.
- Prosa 100% no HTML do servidor (zero `opacity:0`); FAQ em `<details>` (texto no DOM sem JS).
- Canonical em todas as rotas; metadata por página com OG completo.
- Chave IndexNow publicada: `public/91fd6626088032c905b1cb194168075f.txt`.
- `llms.txt`: **descartado de propósito** (decisão herdada — nenhum provedor grande confirmou uso).

## Checklist pós-deploy (nesta ordem)

### 1. Google Search Console — verificação por arquivo (~10 min, Vinicius)
1. https://search.google.com/search-console → Adicionar propriedade → **Prefixo do URL** `https://dramairatavares.com.br/`.
2. Método "Arquivo HTML": baixar o `googleXXXX.html`, colocar em `public/`, redeploy, verificar.
3. **NÃO remover o arquivo depois.** Enviar o sitemap: `https://dramairatavares.com.br/sitemap.xml`.

### 2. Bing Webmaster Tools — importar do GSC (~5 min, Vinicius)
1. https://www.bing.com/webmasters → login com a conta Google.
2. **"Importar do Google Search Console"** — dispensa BingSiteAuth.xml e meta tag (foi assim no site do Vinicius; entrou como Administrator com sitemap junto).
3. Dados levam até 48h. Conferir depois a seção **AI Performance (BETA)** — mede aparição em respostas de IA (o ChatGPT recupera pelo índice do Bing).

### 3. IndexNow — automático via script
Após cada deploy com conteúdo novo: `npm run indexnow` (valida a chave publicada antes de submeter; 200/202 = sucesso). Primeira execução ativa o protocolo sozinha.

### 4. Fila de indexação do GSC (contínuo)
Cota ~10 URLs/dia em "Inspeção de URL → Solicitar indexação". Priorizar: home → /artigos → hubs → artigos de fundo de funil. (No site do Vinicius isso está automatizado por timer systemd + agent-browser — replicar aqui quando houver volume; script de referência: `~/dev/agents/claude_routines/gsc_indexing.sh`.)

### 5. O que realmente acelera site novo (lição medida lá)
"Detectada, mas não indexada" em massa = autoridade baixa, não problema técnico. O que resolve: links internos a partir de páginas já indexadas, Google Business Profile, menções externas (Doctoralia já está no `sameAs`), e paciência — mais que solicitação manual.

## Pendências

- [ ] Gerar `og-image.png` 1200×630 dedicada (hoje o fallback é o retrato 480×480 — `src/lib/constants.ts:OG_IMAGE`).
- [ ] GSC: verificar propriedade (item 1) → me avisar para eu colocar o arquivo em `public/`.
- [ ] Bing: importar do GSC (item 2).
- [ ] GA4: decidir se o site da Maíra terá analytics (o do Vinicius usa GA4 com eventos whatsapp_click/phone_click — fácil replicar).
- [ ] Fotos por artigo + OG por artigo (campo `image` do schema já existe; artigos atuais estão sem foto).

## Controle de indexação (atualizar a cada lote)

| URL | Status |
|---|---|
| / | ⬜ pendente |
| /artigos | ⬜ pendente |
| /cancer-de-mama | ⬜ pendente |
| /cancer-de-mama/nodulo-na-mama-quando-se-preocupar | ⬜ pendente |
| /tumores-ginecologicos/sangramento-apos-menopausa | ⬜ pendente |
| /tratamentos/quimioterapia-como-funciona | ⬜ pendente |
| /jornada-da-paciente/primeira-consulta-com-oncologista | ⬜ pendente |
| /cancer-de-mama/recebi-o-diagnostico-de-cancer-de-mama-primeiros-passos | ⬜ pendente |
| /cancer-de-mama/tipos-e-subtipos-de-cancer-de-mama | ⬜ pendente |
| /cancer-de-mama/cancer-de-mama-tem-cura | ⬜ pendente |
| /tumores-ginecologicos/hpv-e-cancer-do-colo-do-utero | ⬜ pendente |
| /tumores-ginecologicos/cisto-no-ovario-pode-ser-cancer | ⬜ pendente |
| /tratamentos/hormonioterapia-no-cancer-de-mama | ⬜ pendente |
| /tratamentos/imunoterapia-como-funciona | ⬜ pendente |
| /jornada-da-paciente/segunda-opiniao-oncologica-quando-e-como-pedir | ⬜ pendente |
| /jornada-da-paciente/plano-de-saude-negou-tratamento-o-que-fazer | ⬜ pendente |
| /jornada-da-paciente/preservacao-da-fertilidade-antes-do-tratamento | ⬜ pendente |
| /cancer-de-mama/mamografia-quando-comecar-e-com-que-frequencia | ⬜ pendente |
| /cancer-de-mama/cancer-de-mama-hereditario-brca-e-teste-genetico | ⬜ pendente |
| /cancer-de-mama/cancer-de-mama-na-mulher-jovem | ⬜ pendente |
| /tumores-ginecologicos/papanicolau-alterado-o-que-significa | ⬜ pendente |
| /tumores-ginecologicos/mioma-no-utero-pode-virar-cancer | ⬜ pendente |
| /tratamentos/radioterapia-como-funciona | ⬜ pendente |
| /tratamentos/terapia-alvo-e-anticorpos-como-funcionam | ⬜ pendente |
| /jornada-da-paciente/marcadores-tumorais-o-que-significam | ⬜ pendente |
| /jornada-da-paciente/nutricao-durante-o-tratamento-oncologico | ⬜ pendente |
| /jornada-da-paciente/direitos-da-paciente-com-cancer | ⬜ pendente |
| /medicina-integrativa | ⬜ pendente |
| /medicina-integrativa/medicina-integrativa-o-que-e | ⬜ pendente |
| /medicina-integrativa/atividade-fisica-durante-o-tratamento | ⬜ pendente |
| /medicina-integrativa/atividade-fisica-apos-o-cancer-de-mama | ⬜ pendente |
| /medicina-integrativa/alimentacao-e-prevencao-do-cancer | ⬜ pendente |
| /medicina-integrativa/soja-e-cancer-de-mama | ⬜ pendente |
| /medicina-integrativa/acupuntura-yoga-e-praticas-mente-corpo | ⬜ pendente |
| /medicina-integrativa/suplementos-e-vitaminas-no-cancer | ⬜ pendente |
| /medicina-integrativa/peso-corporal-e-cancer-de-mama | ⬜ pendente |
| /medicina-integrativa/sono-durante-o-tratamento-oncologico | ⬜ pendente |
| /medicina-integrativa/dieta-cetogenica-e-jejum-no-cancer | ⬜ pendente |

Legenda: ✅ solicitada · 🔵 indexada · ⬜ pendente
