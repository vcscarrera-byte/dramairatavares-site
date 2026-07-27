#!/usr/bin/env node
/**
 * Busca e baixa fotos do Pexels para os artigos (e para o banco de imagens).
 *
 * Ordem de preferência para imagem nova: banco local → Pexels → IA.
 * Chave em ~/dev/agents/claude_routines/.env.audit (PEXELS_API_KEY).
 * Cloudflare bloqueia o site do Pexels via navegador — por isso a API.
 *
 * Uso:
 *   node scripts/pexels.mjs search "warm portrait woman window light"  # lista candidatos
 *   node scripts/pexels.mjs preview <id> <nome>       # baixa versão pequena p/ inspeção visual
 *   node scripts/pexels.mjs get <id> <slug>           # baixa hero (1600w) + OG (1200x630) + banco
 */
import { readFileSync, copyFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const ENV = join(homedir(), "dev/agents/claude_routines/.env.audit");
const KEY = (readFileSync(ENV, "utf8").match(/^PEXELS_API_KEY=(.+)$/m) || [])[1];
if (!KEY) { console.error("PEXELS_API_KEY não encontrada em " + ENV); process.exit(1); }

const BANCO = "/mnt/c/Users/User/Documents/banco_imagens";
const api = (path) => fetch("https://api.pexels.com/v1/" + path, { headers: { Authorization: KEY } }).then((r) => r.json());

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "search") {
  const d = await api(`search?query=${encodeURIComponent(args.join(" "))}&per_page=15&orientation=landscape`);
  if (d.error) { console.error(d.error); process.exit(1); }
  for (const p of d.photos) console.log(`${p.id}\t${p.photographer}\t${(p.alt || "").slice(0, 90)}`);
} else if (cmd === "preview") {
  const [id, nome] = args;
  const p = await api(`photos/${id}`);
  if (p.error) { console.error(p.error); process.exit(1); }
  mkdirSync("/tmp/pexels-preview", { recursive: true });
  const buf = Buffer.from(await fetch(p.src.medium).then((r) => r.arrayBuffer()));
  const out = `/tmp/pexels-preview/${nome}.jpg`;
  await sharp(buf).jpeg({ quality: 80 }).toFile(out);
  console.log(out);
} else if (cmd === "get") {
  const [id, slug] = args;
  const p = await api(`photos/${id}`);
  if (p.error) { console.error(p.error); process.exit(1); }
  mkdirSync("public/images/artigos", { recursive: true });
  mkdirSync("public/images/og", { recursive: true });
  const buf = Buffer.from(await fetch(p.src.original).then((r) => r.arrayBuffer()));
  await sharp(buf).resize(1600, null, { withoutEnlargement: true }).jpeg({ quality: 82 }).toFile(`public/images/artigos/${slug}.jpg`);
  await sharp(buf).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 82 }).toFile(`public/images/og/${slug}.jpg`);
  // convenção global: toda imagem externa nova entra no banco de imagens
  try { copyFileSync(`public/images/artigos/${slug}.jpg`, `${BANCO}/${slug.replace(/-/g, "_")}.jpg`); } catch (e) { console.warn("banco:", e.message); }
  console.log(`ok: artigos/${slug}.jpg + og/${slug}.jpg | foto ${id} por ${p.photographer} (Pexels)`);
} else {
  console.log('uso: pexels.mjs search "<query>" | preview <id> <nome> | get <id> <slug>');
}
