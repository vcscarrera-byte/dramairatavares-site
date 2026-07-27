#!/usr/bin/env node
/**
 * Submete URLs ao IndexNow (Bing e parceiros).
 *
 * Por que isso existe: o ChatGPT recupera páginas pelo índice do BING.
 * Esperar o rastreamento natural leva semanas; o IndexNow avisa em minutos.
 * Não exige cadastro em painel: valida pelo arquivo de chave no domínio.
 *
 * Uso: node scripts/indexnow.mjs            → todas as URLs do sitemap em produção
 *      node scripts/indexnow.mjs <url> ...  → URLs específicas
 *
 * Rodar DEPOIS do deploy, quando o sitemap novo já está no ar.
 */

const KEY = "91fd6626088032c905b1cb194168075f";
const HOST = "dramairatavares.com.br";
const SITE_URL = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10000; // limite do protocolo por requisição

async function urlsFromSitemap() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!res.ok) {
    console.error(`✗ sitemap inacessível (${res.status}) em ${SITE_URL}/sitemap.xml`);
    process.exit(1);
  }
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urls = args.length > 0 ? args : await urlsFromSitemap();

// Guard de domínio: uma URL de outro host faria o IndexNow rejeitar o lote inteiro.
const foreign = urls.filter((u) => !u.startsWith(SITE_URL));
if (foreign.length > 0) {
  console.error(`✗ URLs fora de ${HOST}:\n${foreign.join("\n")}`);
  process.exit(1);
}

// Pré-checa a chave publicada — submeter antes do deploy falharia na validação.
const keyRes = await fetch(`${SITE_URL}/${KEY}.txt`);
const published = keyRes.ok ? (await keyRes.text()).trim() : null;
if (published !== KEY) {
  console.error(
    `✗ chave IndexNow não publicada em ${SITE_URL}/${KEY}.txt — faça o deploy antes de submeter.`
  );
  process.exit(1);
}

for (let i = 0; i < urls.length; i += BATCH) {
  const urlList = urls.slice(i, i + BATCH);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList,
    }),
  });
  // 202 = aceito com chave em validação; ambos são sucesso.
  if (res.status === 200 || res.status === 202) {
    console.log(`✓ ${urlList.length} URL(s) submetidas (HTTP ${res.status})`);
  } else {
    console.error(`✗ falha (HTTP ${res.status}): ${await res.text()}`);
    process.exit(1);
  }
}
