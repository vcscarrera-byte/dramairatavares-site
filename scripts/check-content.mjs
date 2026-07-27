#!/usr/bin/env node
/**
 * Guard do conteúdo — roda os três cheques contra as armadilhas conhecidas
 * do modelo (herdadas do Site_drvinicius, onde ocorreram em vários lotes):
 *
 * 1. Slug duplicado entre categorias: getArticle() busca global por slug e
 *    devolveria o primeiro em silêncio.
 * 2. Artigo não registrado no index.ts da categoria: o build compila o
 *    arquivo mesmo assim e a URL dá 404 sem erro.
 * 3. Artigo órfão de link interno: relatedArticles() corta em 3 na ordem
 *    de declaração — simulamos o corte sobre TODO o repo e listamos quem
 *    não recebe nenhum link de outro artigo.
 *
 * Uso: node scripts/check-content.mjs  (exit 1 em violação dos cheques 1-2;
 * o cheque 3 é aviso, vira erro com --strict-orphans)
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "content");
const strictOrphans = process.argv.includes("--strict-orphans");

const categories = readdirSync(CONTENT).filter((entry) =>
  statSync(join(CONTENT, entry)).isDirectory()
);

let failures = 0;

// ── 1. slugs únicos + inventário de arquivos ─────────────────────────────
const slugToFile = new Map();
const fileSlugs = [];
for (const cat of categories) {
  const dir = join(CONTENT, cat);
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".ts") || file === "index.ts") continue;
    const src = readFileSync(join(dir, file), "utf8");
    const m = src.match(/^\s*slug:\s*"([^"]+)"/m);
    if (!m) continue;
    const slug = m[1];
    fileSlugs.push({ slug, cat, file: `${cat}/${file}` });
    if (slugToFile.has(slug)) {
      console.error(
        `✗ slug duplicado: "${slug}" em ${slugToFile.get(slug)} e ${cat}/${file}`
      );
      failures++;
    } else {
      slugToFile.set(slug, `${cat}/${file}`);
    }
  }
}

// ── 2. registro no index.ts da categoria ─────────────────────────────────
for (const { slug, cat, file } of fileSlugs) {
  const indexSrc = readFileSync(join(CONTENT, cat, "index.ts"), "utf8");
  const fileBase = file.split("/")[1].replace(/\.ts$/, "");
  if (!indexSrc.includes(`./${fileBase}`)) {
    console.error(
      `✗ não registrado: ${file} (slug "${slug}") não é importado em content/${cat}/index.ts — a URL dará 404`
    );
    failures++;
  }
}

// ── 3. órfãos de link interno (simula o corte em 3 do relatedArticles) ───
const articles = fileSlugs.map(({ slug, cat, file }) => {
  const src = readFileSync(join(CONTENT, file), "utf8");
  const relatedBlock = src.match(/related:\s*\[([\s\S]*?)\]/);
  const related = relatedBlock
    ? [...relatedBlock[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])
    : [];
  return { slug, cat, related };
});

for (const a of articles) {
  for (const r of a.related) {
    if (!slugToFile.has(r)) {
      console.error(`✗ related quebrado: "${a.slug}" aponta para slug inexistente "${r}"`);
      failures++;
    }
  }
}

const linked = new Set();
for (const a of articles) {
  const seen = new Set([a.slug]);
  const links = [];
  for (const r of a.related) {
    if (slugToFile.has(r) && !seen.has(r)) {
      seen.add(r);
      links.push(r);
    }
  }
  for (const sib of articles.filter((x) => x.cat === a.cat)) {
    if (links.length >= 3) break;
    if (!seen.has(sib.slug)) {
      seen.add(sib.slug);
      links.push(sib.slug);
    }
  }
  links.slice(0, 3).forEach((s) => linked.add(s));
}

const orphans = articles.filter((a) => !linked.has(a.slug));
if (orphans.length > 0 && articles.length > 1) {
  for (const o of orphans) {
    const msg = `órfão de link interno: nenhum artigo linka para "${o.slug}" após o corte em 3`;
    if (strictOrphans) {
      console.error(`✗ ${msg}`);
      failures++;
    } else {
      console.warn(`⚠ ${msg}`);
    }
  }
}

if (failures > 0) {
  console.error(`\n${failures} problema(s) de conteúdo.`);
  process.exit(1);
}
console.log(`✓ conteúdo ok: ${fileSlugs.length} artigo(s), ${categories.length} categoria(s), slugs únicos, todos registrados.`);
