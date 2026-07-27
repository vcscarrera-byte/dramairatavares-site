#!/usr/bin/env node
/**
 * Hash perceptual (dHash 8x8) para detectar foto repetida no acervo.
 *
 * md5 NÃO serve: as imagens são reprocessadas (resize + q80), então a mesma
 * foto em dois tamanhos tem md5 diferente. Distância de Hamming: <=2 duplicata,
 * <=6 suspeita (abrir e comparar visualmente).
 *
 * Uso:
 *   node scripts/dhash.mjs index                 # hash de tudo em public/images
 *   node scripts/dhash.mjs check <arquivo...>    # compara candidatos com o acervo
 */
import { readdirSync, statSync } from "node:fs";
import { join, basename } from "node:path";
import sharp from "sharp";

const DIR = "public/images/artigos";

async function dhash(file) {
  // toColourspace('b-w') é obrigatório: greyscale() sozinho ainda devolve raw
  // com 3 canais, e o hash acaba lendo só as primeiras linhas da imagem.
  const { data, info } = await sharp(file)
    .greyscale()
    .toColourspace("b-w")
    .resize(9, 8, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.channels !== 1) throw new Error(`raw com ${info.channels} canais em ${file}`);
  let bits = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      bits = (bits << 1n) | (data[y * 9 + x] > data[y * 9 + x + 1] ? 1n : 0n);
    }
  }
  return bits;
}

const hamming = (a, b) => {
  let v = a ^ b, n = 0;
  while (v) { n += Number(v & 1n); v >>= 1n; }
  return n;
};

async function acervo() {
  const out = [];
  for (const f of readdirSync(DIR)) {
    const p = join(DIR, f);
    if (!statSync(p).isFile() || !/\.(jpe?g|png|webp)$/i.test(f)) continue;
    out.push({ file: p, hash: await dhash(p) });
  }
  return out;
}

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "index") {
  for (const { file, hash } of await acervo()) console.log(`${hash.toString(16).padStart(16, "0")}\t${basename(file)}`);
} else if (cmd === "check") {
  const base = await acervo();
  for (const cand of args) {
    const h = await dhash(cand);
    const near = base
      .filter((b) => b.file !== cand)
      .map((b) => ({ ...b, d: hamming(h, b.hash) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);
    const min = near[0];
    const flag = min.d <= 2 ? "DUPLICATA" : min.d <= 6 ? "SUSPEITA" : "ok";
    console.log(`${flag}\t${basename(cand)}\tmin=${min.d}\t${near.map((n) => `${basename(n.file)}:${n.d}`).join(" ")}`);
  }
} else {
  console.log("uso: dhash.mjs index | dhash.mjs check <arquivo...>");
}
