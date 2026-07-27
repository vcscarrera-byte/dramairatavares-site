# Design — Aura Boutique

<!-- impeccable:design-schema 1 -->

Mundo visual escolhido pelo cliente (mock autoral no Google Stitch, 2026-07-26), substituindo integralmente o sistema anterior (sage/blush/Cormorant). Aplicado ao conteúdo real do produto: oncologia dedicada à mulher, sem jargão "VIP/concierge" e sem claims fabricados.

## Essência

Boutique premium quente: champagne, bronze metálico e grafite. "Digital lounge" — espaçoso, silencioso, curado. Exclusividade por tracking amplo e espaço negativo; acolhimento por curvas suaves e sombras atmosféricas; sofisticação pela paleta metálica. Mobile-first: a jornada Instagram → site → WhatsApp é o caminho crítico.

## Cores (tokens em `src/app/globals.css` — fonte da verdade)

| Token | Hex | Papel |
|---|---|---|
| `surface` | #FDFAF8 | fundo padrão |
| `container-low` | #F8F5F2 | camada tonal 1 (cards quietos, inputs) |
| `container` | #F1EEE9 | camada tonal 2 (bandas de seção) |
| `container-high` | #E8E4E1 | camada tonal 3 |
| `container-highest` | #E4E0DB | camada tonal 4 (rodapé) |
| `bronze` | #5B421F | cor primária: títulos-acento, botões sólidos, ícones, focus ring |
| `bronze-mid` | #715B3E | texto-acento pequeno sobre fundos claros (kickers, "saiba mais") |
| `bronze-metallic` | #B49265 | superfícies de destaque, CTA hero (texto `on-bronze`) |
| `bronze-deep` | #8B7355 | ícones decorativos junto a texto legível; nunca texto pequeno sozinho |
| `bronze-soft` | #E5C192 | detalhes/ícones sobre bronze escuro |
| `bronze-tint` | #F2DEC5 | chips, fundos de tag (texto `on-bronze-tint`) |
| `on-bronze` | #382810 | texto sobre bronze-metallic (4.9:1) e bronze-tint |
| `on-bronze-tint` | #664D2D | texto de chip sobre bronze-tint |
| `ink` | #1B1C1C | texto principal |
| `ink-soft` | #4E453B | texto corrido secundário |
| `stone` | #5F5E5B | texto de apoio, legendas (piso de contraste p/ texto pequeno) |
| `graphite` | #2D2D2D | superfícies escuras (tooltip, botão inverso) |
| `outline` / `outline-soft` | #80756A / #CCBFB2 | bordas raras, divisores — nunca como cor de texto |
| `error` | #BA1A1A | erros de formulário |

Regras: nunca texto branco pequeno sobre bronze-metallic — usar `on-bronze` (sem alpha: opacidade quebra o contraste). Texto pequeno em bronze sobre claro usa `bronze` ou `bronze-mid`; `bronze-deep` e `outline` são decorativos. Verde, rosa e teal são proibidos em qualquer papel (compromisso de marca; inclui o verde do WhatsApp — o FAB é bronze). Hierarquia preferencialmente por camadas tonais, não por bordas.

## Tipografia

**Montserrat exclusiva** (next/font, 300–600 + itálico). Display/headlines em Light(300)/Regular(400) — nunca bold em título (evita tom "marketing"). Escala: display 40–48px/300/tracking .05em; headline 24–32px/400/.03em; title 20px/500/.02em; body 16px/1.6; body-sm 14px/1.5; `label-caps` 12px/600/.2em uppercase (utilitário CSS). Itálico light como acento no display (uma frase, não decoração). Kicker em label-caps é assinatura pontual (hero, momentos-chave), não gramática de toda seção — seções internas usam hairline + headline.

## Forma, profundidade, espaço

- Raio: botões/inputs 8px; cards 24px (`rounded-3xl`); containers-feature 32–40px; CTA isolado em pill.
- Sombra-assinatura: `0 10px 40px -10px rgba(91,66,31,0.15)` (utilitário `.metallic-shadow`; variante `-lg`) — ambiente, tingida de bronze, nunca preto duro.
- Glass: `rgba(252,249,248,0.7)` + `backdrop-blur(12px)` (`.glass-card`) — reservado a navegação fixa e cards flutuantes, não decoração genérica.
- Grid: unidade 8px; container 1200px; margens 20px mobile / 64px desktop; gap entre seções ~80px; padding interno de card ≥32px. Zonas vazias são intencionais.
- Hairline: `1px` bronze (`w-12 h-px`) ao lado/abaixo de headings — o divisor da casa.

## Motion

Um momento autoral: entrada orquestrada do hero (fade-up escalonado) + flutuação sutil do retrato (`subtle-float` 4.5s). Resto é estado: hover com lift/sombra aprofundada, `active:scale-95` em botões, drawer mobile com ease-in-out 500ms. Sem entrances idênticos em toda seção; respeitar `prefers-reduced-motion`.

## Componentes

- **Nav**: barra fixa glass, wordmark em label-caps tracking .2em bronze; mobile-first com drawer lateral esquerdo; CTA pill bronze.
- **Botões**: primário sólido `bronze` texto branco OU `bronze-metallic` texto `on-bronze` (hero); secundário ghost com borda fina bronze + label-caps; inverso grafite para CTA sobre superfície bronze.
- **Cards**: sem borda visível — camada tonal ou metallic-shadow; destaque invertido em `bronze` sólido (texto branco 16px+).
- **Inputs**: caixa champagne (`container-low`) raio 8px, sem borda; foco = borda/anel bronze.
- **Chips/tags**: label-caps pequeno, fundo `bronze-tint`, texto `on-bronze`.
- **FAB WhatsApp**: bronze sólido, ícone branco — nunca verde.
- **Ícones**: lucide-react, strokeWidth 1.5, cor bronze.

## Conteúdo e verdade

Copy acolhedora-premium em pt-BR; sem "VIP", "concierge", "boutique" no texto visível. Credenciais reais como lastro (CRM-BA 19598, RQE 11329, Santa Casa BA, Univ. de Miami/Sylvester, Harvard, EBMSP, SBOC/ASCO/ESMO). Zero números ou depoimentos fabricados. Retratos: placeholders art-directed até o ensaio profissional chegar (substituir em `src/components`/páginas marcadas com `FOTO:`).
