// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Equipe DigitalQuest. Licença MIT: veja o arquivo LICENSE, na raiz do projeto.
// Embute as imagens de fontes/personagens no DigitalQuest.html (data URI),
// para o app continuar funcionando offline em um único arquivo.
// Uso: node ferramentas/embutir-personagens.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pastaPersonagens = path.join(raiz, "fontes", "personagens");
const arquivoHtml = path.join(raiz, "outputs", "DigitalQuest.html");
const INICIO = "/*@@SPRITES_INICIO@@*/";
const FIM = "/*@@SPRITES_FIM@@*/";

const sprites = {};
for (const personagem of fs.readdirSync(pastaPersonagens).sort()) {
  const pasta = path.join(pastaPersonagens, personagem);
  if (!fs.statSync(pasta).isDirectory()) continue;
  sprites[personagem] = {};
  for (const arquivo of fs.readdirSync(pasta).filter((a) => a.endsWith(".png")).sort()) {
    const base64 = fs.readFileSync(path.join(pasta, arquivo)).toString("base64");
    sprites[personagem][path.basename(arquivo, ".png")] = `data:image/png;base64,${base64}`;
  }
}

const bloco = [
  INICIO,
  "/* Personagens: Toon Characters 1, de Kenney (www.kenney.nl), licença CC0. Gerado por ferramentas/embutir-personagens.mjs */",
  `const SPRITES = ${JSON.stringify(sprites)};`,
  FIM,
].join("\n");

const html = fs.readFileSync(arquivoHtml, "utf8");
const i = html.indexOf(INICIO);
const f = html.indexOf(FIM);
if (i < 0 || f < 0 || f < i) {
  console.error(`Marcadores ${INICIO} e ${FIM} não encontrados em ${arquivoHtml}`);
  process.exit(1);
}
fs.writeFileSync(arquivoHtml, html.slice(0, i) + bloco + html.slice(f + FIM.length));
const total = Object.values(sprites).reduce((n, poses) => n + Object.keys(poses).length, 0);
console.log(`${total} imagens embutidas (${Object.keys(sprites).join(", ")}).`);
